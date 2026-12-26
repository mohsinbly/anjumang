# Vercel Setup — ANJUMANG Independent Backend

1. Vercel project का Root Directory `ANJUMANG_VERCEL` रखें।
2. Google Sheets API enable करें और service account को अपनी spreadsheet में Editor share करें।
3. Vercel Environment Variables में `SESSION_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD`, `SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY` configure करें।
4. `FPS_Master` header row में `fps_id`, `fps_name`, `dist_code`, `afso_code` रखें। प्रत्येक FPS की वास्तविक SmartPDS codes भरें।
5. SmartPDS यदि valid authorized session cookie मांगता है तो केवल current authorized session को server-side `SMARTPDS_COOKIE` में रखें। Captured/expired cookies इस्तेमाल न करें।
6. Deploy करें, Admin login करें, एक authorized FPS और known month/year पर Key Register test करें।
7. Google Sheets में `Key_Register` tab और record count verify करें।
8. Failure पर response में दिए HTTP status / rep_message देखें। Authentication controls को bypass न करें।
