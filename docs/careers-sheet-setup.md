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

## Column layout

Do not insert a column inside **Columns A–M**. Those 13 columns are the original intake fields, and **Columns N–R** (14–18) hold the live CRM pipeline fields (`Status`, `Owner`, `Last Contacted`, `Notes`, `Next Follow-Up`) used by Dashboard formulas and filter views.

`sheet.appendRow(...)` still writes the exact 13 intake columns A–M. The selected **City** stays the city name only (for example `Virginia Beach`), so Dashboard `COUNTIF(Applicants!$F$2:$F, A20)` formulas keep matching.

**ZIP Code** is stored in **Column S** (column 19). After merge, redeploy `docs/careers-sheet-webhook.gs` as **Version 3**. If `S1` is blank, the script writes the header `ZIP Code`; you can also set `S1` to `ZIP Code` yourself.
