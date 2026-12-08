FLIGHTCHART MOBILE EMERGENCY 1.0 — TEST RELEASE
Clinical baseline: Flight_Clinical_Chart_v3.2.135_READABLE(1).html
NOT approved for live patient documentation until validated on actual devices.

INSTALL (administrator)
1. Extract the contents of this ZIP into a dedicated HTTPS website folder/origin approved by your organization. Do not upload patient charts to the host. The app is static: no backend or login is supplied. Use only an approved device and hosting service. Do not deploy over the existing Windows/iPad application path. Do not deploy the readable and scrambled versions to the same folder or origin during tests.
2. Open the HTTPS URL ending in index.html on Safari (iPhone/iPad) or Chrome (Android). Wait until the app shows Offline files cached. On iOS, Share > Add to Home Screen; on Android, menu > Install app or Add to Home screen. Open the installed icon while still online; check that offline cache is confirmed there too. Close the original browser tab to avoid the one-window lock. On iOS, installed apps may have separate storage from Safari; always chart in the installed copy.
3. Turn on airplane mode and turn off Wi-Fi, then close and relaunch the installed app. Test with synthetic data only.

CHARTING AND BACKUP
- Enter vital signs manually. Monitor import and prescriptions are unavailable. Other FlightChart clinical sections, Flight forms (excluding prescriptions), reanimation and original PDF print logic retained.
- Browser autosave is local, not a durable independent backup. Save data backup after each charting interval. Download JSON or Share / Save to Files if supported. Choose an approved local directory, not personal cloud storage. Select that exact saved file in Verify saved JSON file. Verification compares the entire file with the generated copy and checks current chart content. If the chart changes, repeat. A verified backup is required before switching away from a populated chart; verification is in memory and must be repeated after restart. Restore backup reads JSON and creates a restored chart copy. Backups containing prescriptions are refused; use desktop instead. No server sync or upload-receipt deletion. Separate mobile DB, same desktop schema/appVersion 3.2.135. Compatibility requires testing in Windows and KPI Analyzer. Export PDF uses device printing/share UI, not native PDF generation; test on actual devices.
- Browser storage can be evicted. Secure storage, lock screen, cloud backup exclusion, deletion policy and institutional approval are mandatory for real data. JSON and PDF contain sensitive patient data, are not encrypted by this app, and should only be handled according to policy. Never use a personal cloud account to transfer them. Close the app only after verifying your file.

RELEASE TEST CHECKLIST (synthetic patient)
[ ] Install and open offline from home screen on iPhone, iPad and Android; confirm after reboot.
[ ] Enter name, DOB, transport ID, assigned clinician/initials, progress notes, manual vital signs, medications, I/O, oxygen/vent and lines. Try late entries and long narratives. Verify dates, ET times, initials and trend graphs.
[ ] Save local; background, terminate and reopen. Confirm chart content.
[ ] Download/share JSON, verify exact file, attempt New chart before and after verification; confirm wrong-file verification fails. Restore and compare clinical fields. Repeat in airplane mode.
[ ] Open/export PDF via system print UI, inspect wrap, page breaks, required fields, trends, all clinical sections and identifiers. Ensure no prescription page or controls.
[ ] Restore mobile backup in Windows v3.2.135, validate PDF and KPI Analyzer with test records; ensure existing Windows install/database unchanged.
[ ] Confirm no patient data is sent to hosting site, and security/privacy settings meet policy. Perform approval before clinical use.

CHANGES AND LIMITATIONS
- Existing import and prescription activation listeners removed, controls hidden/inert, prescription fields excluded from form collection. Supporting dormant source/DOM is intentionally retained where shared initialization references it. Easter egg artwork removed to reduce payload. No clinical data model, trends, PDF clinical rendering or chart validation redesign intended.
- Browser autosave retains the original IndexedDB implementation with existing fallback behavior; desktop folder picker/autosave disabled. No background file writes. Data export/verification uses a separate panel and a content hash using original canonicalization. A hash is not encryption or authentication.
- Source and service worker JavaScript syntax checked with Node; external src/href assets inspected; baseline panel and named chart inputs compared. Interactive test was blocked by this environment's browser navigation policy. No real iOS/Android or PDF/Windows/KPI regression test completed. No host or deployed link supplied. This is a PWA package, not an APK or IPA.
- The scrambled variant packs the inline clinical JavaScript in base64; this is reversible obfuscation, not security. Both variants are the same code; install one only.
