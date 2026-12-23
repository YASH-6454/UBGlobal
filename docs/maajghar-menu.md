# Maajghar Menu rollout

Event QR and label: https://ubglobal.in/menu (visible link label "Menu"). The page runs independently of the existing layout and uses the supplied Maajghar logo, animation, and original seven-page tiffin menu.

## Configure before merging / enabling production
Set secrets through hosting environment settings, not source control. Keep existing MongoDB and website variables unchanged.

| Hosting project | Variable | Value |
| --- | --- | --- |
| Existing FastAPI backend | MAAJGHAR_API_SECRET | shared random 32+ character secret |
| Vercel frontend | MAAJGHAR_API_SECRET | exact same secret |
| Vercel frontend | MAAJGHAR_SESSION_SECRET | a different random 32+ character secret |
| Vercel frontend | MAAJGHAR_PDF_KEY | the privately supplied exact 64-character hex key used to encrypt the menu |
| Vercel frontend | MAAJGHAR_ORIGINS | https://ubglobal.in,https://www.ubglobal.in |
| Vercel frontend | MAAJGHAR_API_URL | optional existing HTTPS FastAPI origin; otherwise uses NEXT_PUBLIC_API_URL |

No Google Sheets, Apps Script, or new database is necessary. Public route calls the existing backend server-to-server, then MongoDB records each unique phone in maajghar_event_leads. Backend is authenticated using a dedicated secret; MongoDB credentials never go to the frontend. Admin page /admin/maajghar-leads uses your existing admin authentication and includes search, pagination and CSV.

Deploy the backend first, then frontend. A preview build can be reviewed without real registrations; for a functional staging test configure a test backend/database, the same PDF key, separate API/session secrets, and the exact preview origin. Never point an unauthorized preview at production customer data.

The repository is public, so the original PDF is **not** stored in plaintext: frontend/private/maajghar-menu/ contains AES-256-GCM authenticated ciphertext only. The server decrypts it after authorization and supports HTTP byte-range streaming (PDF is ~12.8 MB). Do not commit the key. For a menu replacement run from frontend: `MAAJGHAR_PDF_KEY=... node scripts/encrypt-maajghar-menu.mjs /private/path/new-menu.pdf` with an environment-supplied key. It replaces only its encrypted part files. For key rotation you must encrypt the document again with the new key.

## Verification
- Run `cd frontend && npm ci && npm run build`.
- Run `cd frontend && node scripts/test-maajghar-registration.mjs` for frontend isolated tests.
- Run `python backend/scripts/test_maajghar.py` from the repository root (requires FastAPI and httpx test dependency; uses an in-memory test double, not a real DB).
- After live deployments, create a test lead, confirm the PDF opens and MongoDB shows exactly one record; submit same phone again and verify last registration is updated. Confirm an invalid phone is rejected, the PDF cannot open anonymously, and admin view/export require your admin login. Delete test entries. Verify on Android and iPhone over the stall network before printing the QR.

Phone format, not ownership, is validated. Consent is optional and the most recent submission is recorded; only use lead information in line with disclosed purposes. Admin CSV escapes spreadsheet-formula prefixes. Configure edge rate limiting on the public POST /menu route for production. Downloaded copies can still be saved or shared by recipients.

## Three-language menu update
The public form defaults to English and offers Hindi and Marathi. Building name and flat number are mandatory on the form. The existing MongoDB collection saves both address values and the language, alongside the existing name, mobile and opt-in. Legacy registrations remain readable and old cached frontends can still submit during rollout.
The translated PDFs are encrypted separately from the English menu. Set MAAJGHAR_LOCALIZED_PDF_KEY only in the production frontend environment, as a sensitive 64-character hexadecimal key. The encrypted files in private/maajghar-menu-hi and private/maajghar-menu-mr use that key. To replace a translated menu, run from frontend (with the localized key supplied privately): node scripts/encrypt-maajghar-menu.mjs /private/path/menu.pdf hi (or mr).
Never commit either PDF key or the plaintext menu. Deploy the backend first; keep the original English encrypted menu and key unchanged. Admin table, search and CSV now include building, flat and language.
