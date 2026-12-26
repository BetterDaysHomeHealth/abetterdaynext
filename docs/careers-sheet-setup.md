# Caregiver Applicant Tracker setup

Email notifications to `admin@abetterdayforyou.com` work without this step. Connect the Google Sheet when you want a central applicant log.

1. Create a Google Sheet named **Better Days — Caregiver Applicant Tracker**.
2. Open **Extensions → Apps Script**.
3. Paste the contents of `docs/careers-sheet-webhook.gs` and save.
4. Click **Deploy → New deployment → Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Copy the Web app URL.
6. In Vercel, add environment variable `CAREERS_SHEET_WEBHOOK_URL` with that URL.
7. Redeploy the site.

If the webhook is missing or times out, the careers form still emails the application through FormSubmit. Resume files stay on the email only; the sheet stores the filename.

The Apps Script webhook skips a second row when the same email or phone number is submitted again within 10 minutes. After changing `docs/careers-sheet-webhook.gs`, paste the new script into the Apps Script project, then **Deploy → Manage deployments → Edit → New version** so the live web app uses the update.
