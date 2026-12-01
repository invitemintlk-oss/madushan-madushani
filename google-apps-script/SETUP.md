1. Open the sheet: https://docs.google.com/spreadsheets/d/1RaNXlhbSbWMMpeihf68edq1HuL7HeOL2Invj1ro4vR8/edit
2. Open Extensions > Apps Script.
3. Replace the contents of Code.gs with google-apps-script/code.gs (code.ts in the project root is the same file).
4. Select `setupSheet` in the toolbar and click Run (authorize when asked). This creates the RSVP tab with headers.
5. Click Deploy > New deployment > type: Web app.
6. Execute as: Me. Who has access: Anyone.
7. Deploy and copy the Web App URL (ends in /exec).
8. Paste the URL into SCRIPT_URL in src/lib/sheets.ts (or set VITE_GOOGLE_APPS_SCRIPT_URL in Vercel > Settings > Environment Variables).

9. Restart the Vite dev server / redeploy the site.

Sheet created:
- RSVP: Timestamp | Full Name | Attendance | Adults | Children | Total Guests | Note for the Couple | Invited As | Seats Reserved | Invited By

"Invited As" is the personalised name from the invitation link (e.g. "Mr. & Mrs. Perera"); it is empty when the plain site link is used.

If you change the Apps Script code later, use Deploy > Manage deployments > Edit > Version: New version so the URL stays the same.
