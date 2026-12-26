# ANJUMANG — Independent Key Register Report Desk

यह संस्करण ANJUMANG के अपने backend और Google Sheets से चलता है। इसमें ANIMADHU SEWA login/API का कोई runtime connection नहीं है। मौजूदा Generate Report बटन FPS, Month और Year के आधार पर `Key_Register` tab से डेटा पढ़ता है। Dashboard, CSV और Print/PDF में पूरा राशन कार्ड नंबर दिखता है।

## जरूरी Environment Variables
- `SPREADSHEET_ID` — Google Spreadsheet ID
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` — service account email
- `GOOGLE_PRIVATE_KEY` — service account private key (Vercel में multiline key को `\n` के साथ रखें)
- `ADMIN_USERNAME` — ANJUMANG admin username
- `ADMIN_PASSWORD` — मजबूत admin password
- `SESSION_SECRET` — 32-byte base64 secret

Google Spreadsheet को service account email के साथ Editor access दें। Sheet tabs/headers: `FPS_Master` में FPS_Master headers, `Key_Register` में `FPS_ID, Month, Year, RC_ID, Units, Family_Head, Scheme, Wheat, FRice, Sugar, Source, Updated_At`; `Manual_Service_Log` लॉग के लिए उपयोग होगा।

## जरूरी सीमा
`Key_Register` में राशन कार्ड/यूनिट/स्कीम डेटा है। `Transactions` sheet में transaction data उपलब्ध न होने पर केवल Key_Register से किसी कार्ड को Non-Transaction घोषित नहीं किया जा सकता। इसलिए यह रिपोर्ट Key Register list के रूप में दिखती है; गलत Non-Transaction दावा नहीं करती।
