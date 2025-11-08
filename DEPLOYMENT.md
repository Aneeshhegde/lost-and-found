# Deployment Checklist

## Pre-Deployment

- [ ] Firebase project created
- [ ] All services enabled (Auth, Firestore, Storage, Functions)
- [ ] `.firebaserc` updated with project ID
- [ ] `public/js/firebase.js` updated with Firebase config
- [ ] SendGrid or SMTP configured
- [ ] Functions config set (`sendgrid.api_key`, `mail.from`, `site.base_url`)
- [ ] Service account key downloaded
- [ ] Buildings seeded to Firestore
- [ ] Admin user created with role='admin' custom claim

## Deployment Steps

### 1. Install Dependencies
```bash
npm install
cd functions && npm install && cd ..
```

### 2. Build Functions
```bash
npm run build:functions
```

### 3. Deploy
```bash
firebase deploy
```

### 4. Verify Deployment
- [ ] Hosting URL accessible
- [ ] Authentication working (Google + Email Link)
- [ ] Firestore rules deployed
- [ ] Storage rules deployed
- [ ] Cloud Functions deployed

## Post-Deployment Testing

### Authentication
- [ ] Non-@drait.edu.in email rejected
- [ ] Google Sign-In works
- [ ] Email Link Sign-In works
- [ ] User document created in Firestore

### Item Reporting
- [ ] Can report lost item
- [ ] Can report found item
- [ ] Photos upload to Storage
- [ ] Item appears in Firestore

### Matching
- [ ] computeMatches function callable
- [ ] Matches computed with scores
- [ ] Score breakdown displayed

### Admin Functions
- [ ] Admin dashboard accessible
- [ ] Can approve items
- [ ] Can approve matches
- [ ] Email sent to owner on match approval

### Desk Functions
- [ ] Desk page accessible
- [ ] Can complete handover
- [ ] Items marked returned/closed

### Chat
- [ ] Messages sent between matched parties
- [ ] Chat only visible after approval
- [ ] Messages persisted in Firestore

## Production Checklist

### Security
- [ ] Firestore rules enforcing @drait.edu.in
- [ ] Storage rules limiting uploads
- [ ] Auth rules blocking non-drait accounts
- [ ] No sensitive data in client code
- [ ] API keys rotated if exposed

### Performance
- [ ] Composite indexes created
- [ ] Queries optimized
- [ ] Images compressed
- [ ] Functions optimized

### Monitoring
- [ ] Error logging configured
- [ ] Audit logs enabled
- [ ] Monitoring alerts set up
- [ ] Backup strategy in place

### Documentation
- [ ] README.md complete
- [ ] SETUP.md complete
- [ ] User guide created
- [ ] Admin guide created

## Rollback Plan

If deployment fails:

1. Check Firebase Console logs
2. Verify functions compiled correctly
3. Check Firestore rules syntax
4. Verify Storage rules syntax
5. Redeploy with fixes

```bash
# Rollback to previous version
firebase hosting:disable
firebase deploy --only hosting
```

## Monitoring Post-Deployment

### Daily
- [ ] Check Firebase Console for errors
- [ ] Monitor function execution times
- [ ] Check Firestore read/write counts

### Weekly
- [ ] Review audit logs
- [ ] Check user feedback
- [ ] Monitor storage usage

### Monthly
- [ ] Review analytics
- [ ] Check performance metrics
- [ ] Plan optimizations

## Scaling Considerations

### Firestore
- Composite indexes created for common queries
- Pagination implemented for large result sets
- Batch operations for bulk updates

### Storage
- Image compression on client
- EXIF data stripped
- Size limits enforced

### Functions
- Timeout set appropriately
- Memory allocation sufficient
- Cold start optimization

## Maintenance

### Regular Tasks
- [ ] Monitor error rates
- [ ] Review user feedback
- [ ] Update dependencies
- [ ] Test disaster recovery

### Quarterly
- [ ] Security audit
- [ ] Performance review
- [ ] Capacity planning
- [ ] Documentation update

## Support Contacts

- Firebase Support: https://firebase.google.com/support
- SendGrid Support: https://support.sendgrid.com
- DR AIT IT Team: [contact info]

## Sign-Off

- [ ] Project Manager: _______________
- [ ] Technical Lead: _______________
- [ ] Security Officer: _______________
- [ ] Date: _______________
