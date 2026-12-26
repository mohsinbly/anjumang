# ANJUMANG — Independent Backend (Stage 1)

यह build पुराने ANJUMANG frontend और Vercel architecture को आगे बढ़ाता है। ANIMADHU SEWA login/API dependency हटाई गई है। Admin authentication अब ANJUMANG के अपने environment credentials से होती है।

## इस build में
- Vercel frontend + serverless backend
- Google Sheets database (FPS_Master, Key_Register, Manual_Service_Log)
- ANJUMANG Admin username/password session (AES-256-GCM, HttpOnly cookie)
- SmartPDS Key Register endpoint integration: `POST /Epos_Spring/KeyRegister/getfpsKeyRegisterCardsList`
- FPS Master से `dist_code`, `afso_code`, `fps_id` लेकर SmartPDS request
- Key Register rows को `Key_Register` tab में upsert
- CSV / Print-PDF और Manual Send log
- ANIMADHU SEWA upstream login, auth/me, FPS check और Non-Transaction calls हटाए गए

## FPS_Master में आवश्यक columns
`fps_id`, `fps_name` (या `name`), `dist_code`, `afso_code`  
पुराने district/block/gp/status columns भी रख सकते हैं।

## Vercel Environment Variables
- `SESSION_SECRET`: 32-byte base64 secret
- `ADMIN_USERNAME`: अपना ANJUMANG admin username
- `ADMIN_PASSWORD`: मजबूत admin password
- `SPREADSHEET_ID`: Google Spreadsheet ID
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`: service account email
- `GOOGLE_PRIVATE_KEY`: service account private key; newlines को `\n` रूप में रखें
- `SMARTPDS_COOKIE`: केवल तभी, जब SmartPDS आपके अधिकृत portal session के बिना API request स्वीकार न करे। इसमें current session cookie हो; पुराना captured cookie नहीं।

## महत्त्वपूर्ण सीमाएँ
1. आपके दिए capture में SmartPDS API का successful response और payload उपलब्ध है। इस environment में live portal call / account session test नहीं किया गया।
2. Request headers/authentication की पूर्ण पुष्टि अभी नहीं है। इसलिए API failure पर स्पष्ट error आएगा; कोई bypass या fake data नहीं।
3. यह Stage 1 केवल Key Register import और storage है। Non-Transaction / Portability final calculation अभी implement नहीं है, क्योंकि उसके लिए वास्तविक transaction/SRC source contract और matching rules को अलग से जोड़ना होगा।
4. `Key_Register` tab में वास्तविक RC_ID सेव होता है ताकि आगे matching हो सके। इस Sheet को केवल authorized admin/service account तक सीमित रखें।
5. पुरानी `Ration_Cards` और अन्य Sheets delete नहीं की जातीं।
