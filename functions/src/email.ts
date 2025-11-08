import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import * as sgMail from '@sendgrid/mail';

const db = admin.firestore();

/**
 * Firestore trigger: onMatchApproved
 * When matches.state → 'approved', send email to lost owner
 */
export const onMatchApproved = functions.firestore
  .document('matches/{matchId}')
  .onUpdate(async (change, context) => {
    const before = change.before.data() as any;
    const after = change.after.data() as any;

    // Only trigger on state change to 'approved'
    if (before.state === 'approved' || after.state !== 'approved') {
      return;
    }

    const matchId = context.params.matchId;

    try {
      // Get lost and found items
      const lostDoc = await db.collection('items').doc(after.lostId).get();
      const foundDoc = await db.collection('items').doc(after.foundId).get();

      if (!lostDoc.exists || !foundDoc.exists) {
        console.error('Item not found for match:', matchId);
        return;
      }

      const lostItem = lostDoc.data() as any;
      const foundItem = foundDoc.data() as any;

      // Get lost owner
      const ownerDoc = await db.collection('users').doc(lostItem.postedBy).get();
      if (!ownerDoc.exists) {
        console.error('Owner not found for match:', matchId);
        return;
      }

      const owner = ownerDoc.data() as any;
      const ownerEmail = owner.email;

      // Get config
      const config = functions.config();
      const sendgridKey = config.sendgrid?.api_key;
      const fromEmail = config.mail?.from || 'lostfound@drait.edu.in';
      const baseUrl = config.site?.base_url || 'https://lostfound.drait.edu.in';

      if (!sendgridKey) {
        console.error('SendGrid API key not configured');
        return;
      }

      sgMail.setApiKey(sendgridKey);

      // Compose email
      const subject = `DR AIT Lost & Found: Your item may be found (Ref #${matchId})`;
      const htmlContent = `
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #2c3e50;">Good news!</h2>
              <p>Hi ${owner.name},</p>
              <p>We found a match for your lost item in our system. Here are the details:</p>
              
              <div style="background: #f8f9fa; padding: 15px; border-radius: 5px; margin: 20px 0;">
                <p><strong>Your Lost Item:</strong> ${lostItem.title}</p>
                <p><strong>Found Item:</strong> ${foundItem.title}</p>
                <p><strong>Found at:</strong> ${foundItem.building}</p>
              </div>

              <p><strong>Pickup Location:</strong></p>
              <p>Admin Block – Room 108<br/>
              10:00–17:00 (Mon–Fri)</p>

              <p style="margin: 30px 0;">
                <a href="${baseUrl}/match.html?id=${matchId}" style="background: #3498db; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
                  View Match Details
                </a>
              </p>

              <p style="font-size: 12px; color: #7f8c8d; margin-top: 30px;">
                This is an automated message from DR AIT Lost & Found. Please do not reply to this email.
              </p>
            </div>
          </body>
        </html>
      `;

      const msg = {
        to: ownerEmail,
        from: fromEmail,
        subject: subject,
        html: htmlContent,
      };

      await sgMail.send(msg);
      console.log(`Email sent to ${ownerEmail} for match ${matchId}`);

      // Update match: set notified=true, state='notified'
      await db.collection('matches').doc(matchId).update({
        notified: true,
        state: 'notified',
      });

      // Write audit log
      await db.collection('auditLogs').add({
        actor: 'system',
        action: 'match_approved_email_sent',
        targetType: 'match',
        targetId: matchId,
        meta: { ownerEmail, lostItemId: after.lostId, foundItemId: after.foundId },
        at: admin.firestore.Timestamp.now(),
      });

    } catch (error) {
      console.error('Error in onMatchApproved:', error);
      // Write error log
      await db.collection('auditLogs').add({
        actor: 'system',
        action: 'match_approved_email_failed',
        targetType: 'match',
        targetId: matchId,
        meta: { error: String(error) },
        at: admin.firestore.Timestamp.now(),
      });
    }
  });
