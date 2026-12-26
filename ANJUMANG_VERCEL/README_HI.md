# ANJUMANG — Vercel Manual Operator System v3.0

यह नया standalone operator portal है। दुकानदारों का login नहीं है। केवल Admin/Operator अपने अधिकृत ANIMADHU SEWA FPS account से authenticate करेगा। इसके बाद target FPS, month और year चुनकर Non-Transaction report निकालेगा और स्वयं PDF/CSV डाउनलोड करके भेजेगा।

## तय Architecture
- Vercel: Frontend + serverless backend + authenticated upstream proxy
- Google Sheets: Ration_Cards और Manual_Service_Log database
- Upstream: `https://animadhusewa.in`
- Wallet / Pass / Fee / Payment / Usage Limit: शामिल नहीं
- Automatic WhatsApp/SMS: शामिल नहीं

## ZIP में क्या है
- `public/`: Hindi Admin UI, customer selection, CSV export, print-to-PDF
- `api/session/`: secure login, session check, logout
- `api/fps/check.js`: target FPS status check
- `api/reports/generate.js`: live Non-Transaction API + automatic batch continuation + final validation + Sheets save
- `api/reports/log.js`: Manual Send activity log
- `lib/session.js`: AES-256-GCM encrypted HttpOnly session cookie
- `lib/upstream.js`: server-side ANIMADHU API client
- `lib/sheets.js`: Google Sheets read/append/upsert helpers
- `docs/API_CONTRACT_NOTES_HI.md`: user-provided captures से निकले API contract notes

## महत्वपूर्ण सीमा
इस package में upstream login endpoint और Non-Transaction endpoint का integration source capture पर आधारित है, लेकिन आपके ANIMADHU account के साथ live end-to-end test इस environment से नहीं किया गया। इसलिए इसे deploy करने के बाद पहले एक test FPS/month पर जाँचना अनिवार्य है। Session refresh endpoint capture में प्रमाणित नहीं है; session expire होने पर Admin को दोबारा login करना होगा।


## Key Register — Full RC Dashboard Fix

Dashboard में अब `Key Register (Full RC) देखें` बटन उपलब्ध है।
यह `Key_Register` शीट से FPS_ID, Month और Year के आधार पर रिकॉर्ड पढ़ता है और `RC_ID` को पूरा दिखाता है।
CSV और Print में भी Key Register मोड में पूरा RC नंबर जाता है।
पुरानी Non-Transaction रिपोर्ट का Masked RC व्यवहार अलग रखा गया है; Masked RC से Full RC का अनुमान नहीं लगाया जाता।

आवश्यक `Key_Register` headers: `FPS_ID`, `Month`, `Year`, `RC_ID`, `Units`, `Family_Head`, `Scheme`, `Wheat`, `FRice`, `Sugar`.
