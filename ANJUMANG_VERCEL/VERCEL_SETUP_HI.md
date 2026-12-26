# Vercel Setup — ANJUMANG

1. इस folder को GitHub repository में upload करें और Vercel में import करें।
2. Vercel Project → Settings → Environment Variables में ये variables set करें: `SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SESSION_SECRET`।
3. `SESSION_SECRET` बनाने के लिए local terminal में चलाएँ: `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`
4. Google Sheet को service account email के साथ Editor access दें।
5. Deploy करें, फिर ANJUMANG Admin username/password से login करें।
6. FPS_Master से FPS चुनें, Month/Year चुनें और मौजूदा Generate Report button दबाएँ।

## Data source
Report सीधे Google Sheets के `Key_Register` tab से पढ़ती है। पूरा `RC_ID` Dashboard, CSV और Print/PDF में आता है। `Transactions` tab में transaction rows आने और matching logic लागू होने तक report को Non-Transaction report न समझें।
