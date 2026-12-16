# Save website leads to a Google Sheet

Every chat lead and contact-form enquiry is POSTed by `/api/contact` to `CONTACT_WEBHOOK_URL` (and emailed via Resend if configured).
Point the webhook at a Google Apps Script web app to append each lead as a row.

## 1. Create the sheet and script
1. Create a Google Sheet named "Qulixlabs leads".
2. Extensions → Apps Script. Replace the code with:

```js
const HEADERS = ["Received", "Name", "Email", "Organization", "Org type", "Interest", "Message"];

function doPost(e) {
  const body = JSON.parse(e.postData.contents);
  const q = body.enquiry || {};
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  sheet.appendRow([
    new Date(), q.name || "", q.email || "", q.company || "",
    q.orgSize || "", q.interestLabel || "", q.message || "",
  ]);
  return ContentService.createTextOutput("ok");
}
```

## 2. Deploy it
Deploy → New deployment → type **Web app** → Execute as **Me**, Who has access **Anyone** → Deploy → authorize → copy the **Web app URL**.

## 3. Connect the site
Vercel → website project → Settings → Environment Variables → add `CONTACT_WEBHOOK_URL` = the Web app URL (Production, mark Sensitive) → redeploy.

Treat the URL as a secret: anyone with it can add rows. Email and the sheet both run, so a lead is kept if either one fails.
