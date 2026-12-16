# Vercel Deployment — Step by Step

## 1. Google Sheets service account
1. Google Cloud में project चुनें और Google Sheets API enable करें।
2. एक service account बनाकर JSON key डाउनलोड करें।
3. अपनी मौजूदा `ANIMADHU_SEWA_DATABASE` spreadsheet को service-account email के साथ Editor access में share करें।
4. Spreadsheet ID नोट करें।

## 2. GitHub
1. ZIP extract करें।
2. पूरा `ANJUMANG_VERCEL` folder GitHub की नई/private repository में upload करें।
3. `docs/` के अंदर दिए capture reference files में कोई credential नहीं है; raw browser capture files upload न करें।

## 3. Vercel Environment Variables
Project → Settings → Environment Variables में Production (और जरूरत हो तो Preview) के लिए:

- `SESSION_SECRET`: `openssl rand -base64 32` से बनी 32-byte key
- `ADMIN_FPS_IDS`: केवल अधिकृत Admin ANIMADHU FPS ID, comma-separated allowlist
- `SPREADSHEET_ID`: मौजूदा Google Spreadsheet ID
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`: service account email
- `GOOGLE_PRIVATE_KEY`: JSON key का `private_key` value; newline को `\n` रूप में paste करें

फिर Redeploy करें।

## 4. Admin login
ANJUMANG खोलकर अपने अधिकृत ANIMADHU SEWA FPS account का FPS ID और password डालें। Password केवल login request में जाता है; database या browser localStorage में save नहीं होता। Server upstream से session cookie/token लेता है और AES-GCM encrypted HttpOnly cookie में रखता है।

## 5. Live test
1. Login सफल होने पर Admin Session Active दिखना चाहिए।
2. पहले एक test FPS ID डालकर FPS status जाँचें।
3. एक ऐसा month/year चुनें जिसका report आप मूल ANIMADHU SEWA पर पहले से verify कर सकते हैं।
4. Generate Report चलाएँ।
5. Batch completion, final row count और summary cross-check करें।
6. Google Sheets में `Ration_Cards` data और `Manual_Service_Log` sheet जाँचें।
7. PDF/CSV export और manual log जाँचें।

## 6. Session व्यवहार
- Session browser में HttpOnly, Secure और SameSite=Lax cookie के रूप में रहता है; token/cookie JavaScript से पढ़ा नहीं जा सकता।
- हर report request से पहले upstream `/api/auth/me` के जरिए session validity जाँची जाती है।
- Session expire/revoke होने पर दोबारा Admin login करें। Automatic refresh endpoint उपलब्ध capture से verify नहीं हुआ है; इसलिए कोई fake auto-renew नहीं जोड़ा गया।

## 7. सुरक्षा
- `ADMIN_FPS_IDS` allowlist अनिवार्य है।
- API credentials केवल Vercel server-side environment में रखें।
- Browser capture से निकले पुराने `connect.sid` या `x-auth-token` को कभी environment variable में न डालें। वे temporary secrets हैं।
- Full RC और mobile number को report output/Google Sheets में save नहीं किया जाता; masked RC ही रखा जाता है।
- Target FPS access upstream server तय करेगा। Operator allowlist में होना target FPS access का substitute नहीं है। यदि upstream दूसरे FPS को अनुमति नहीं देता तो ANJUMANG उसे bypass नहीं करेगा।
