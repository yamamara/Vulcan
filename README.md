# Vulcan Voice 2

A dependency-free static AAC web application. No login, payment, ads, analytics, API keys, cloud storage, or paid speech provider. Includes large and compact boards sharing the same tile data, PIN-protected in-place editing, custom photos, nested folders, text-to-speech using local system voices, typing, drawing, and JSON backup/restore. No photos or personal details from research participants are included.

## Publish at aryanmsingh.com/Vulcan

The `Vulcan/` folder is the entire deployable website. You do not need npm, Next.js, a build step, PythonAnywhere, a database server, or a backend. This is a static replacement of the previous Next.js frontend, not a patch applied to its components. Keep the old source in a separate branch or repository.

1. Identify the repository/hosting project that currently publishes your portfolio at `aryanmsingh.com`.
2. Place the supplied `Vulcan` directory (exact capitalization) inside the **published site root**. For a plain static site or GitHub Pages, this is normally the root of the configured publishing branch or its `docs/` folder. For a framework site, add it to the public/static asset directory or copy it into the final build output via the build script. A framework may need an explicit route or rewrite for `/Vulcan/` to serve `/Vulcan/index.html`; do not allow an SPA fallback to serve the portfolio instead.
3. Commit and deploy through the portfolio's existing host. Do not point DNS at a second site: DNS does not route URL paths. Keep HTTPS enabled. Ensure `/Vulcan` redirects to `/Vulcan/` so relative URLs resolve correctly. Verify `https://aryanmsingh.com/Vulcan/`, `.../Vulcan/app.js`, and `.../Vulcan/sw.js` serve the actual files with the correct content types.
4. On an iPad, open Safari, visit the URL, tap Share > Add to Home Screen. Android Chrome: menu > Add to Home screen or Install app, when offered. Open online once to cache assets; test airplane mode and a system voice before relying on it. The service worker is scoped to `/Vulcan/`, not the whole portfolio.

If the portfolio's host cannot serve a directory route, configure its static route or reverse proxy rather than changing the domain. This package has not been published to the live domain because the hosting account/repository was not provided.

## Run locally

From the directory containing this README:

```sh
python3 -m http.server 8765
```

Open `http://localhost:8765/Vulcan/`. Use localhost or HTTPS for PIN hashing and the service worker. Opening `index.html` directly is not a supported deployment.

## Caregiver workflow

1. Tap Edit board (or Settings). On first use choose a 4–8 digit PIN and confirm it. No preset PIN.
2. Tap any tile to change its label/emoji/photo, or an empty + slot / Add tile to create one. More options exposes folder type, custom spoken text, and color. Save. Edit an existing folder and tap Open folder to edit contents. Move tile allows selecting another cell to swap positions; deleting leaves other positions unchanged.
3. Tap Done / Lock when finished. A reload also locks editing. Switching layouts never deletes vocabulary, but changes its spatial arrangement; select a stable layout with the communicator. A local PIN prevents casual accidental changes, not administrator access, and is not encryption.
4. Use Settings to change column count, tap speech, system voice, speech speed, and backup/restore. Export a JSON backup regularly. It may contain sensitive photos and personal information; store and transfer privately. The backup deliberately excludes the PIN. Import replaces the existing board after confirmation and preserves the current device PIN.

## Existing Vulcan migration

The old app uses IndexedDB `AAC_Database`, store `words`. On the same web origin, the new app attempts to read that store once when no V2 record exists, if the browser supports enumerating databases. It preserves home positions, categories linked from home, and supported embedded photos. Older unlinked categories and unsupported image formats are not migrated automatically. New installs receive the new starter vocabulary, while a migrated install retains its existing layout data. Confirm migration with a backup before switching. A different origin (scheme/host/port) cannot access that database. To export on the old origin, use the included `tools/export-legacy.js` as a developer utility in the browser console on the original app (review it first); then import the resulting JSON into the new app. The old backend's transfer codes are not supported. Do not delete the original app's storage until the import is verified.

## Design and limitations

- Large defaults to 4 columns × 4 rows, compact 10 × 6. Other column counts are configurable. Pages expose remaining words, without auto-reordering on resize. The same vocabulary is shared, not separate independently positioned boards. The default vocab is a starter set rather than a comprehensive clinical language system. Emojis and user-uploaded photos avoid proprietary symbol artwork; emoji appearance varies by device.
- Speech uses only voices flagged local by the browser's Web Speech API. A device without a usable local voice displays an explanation; there is no paid/remote fallback. Test audio, timing and offline voice availability on intended devices. The app cancels the preceding utterance when a new one is requested. No advanced scanning, switch access, eye tracking, predictive grammar, or dedicated AAC symbol library yet.
- IndexedDB stores vocabulary and photo data locally, not encrypted. Browser storage may be removed by the user or the OS; backups are essential. On the same browser origin, multiple tabs can overwrite one another; use one active editing tab. A forgotten PIN needs recovery from backup after deleting the app's local database (do not clear site data without exporting). The app is not a validated clinical product or emergency device.
- No app operating cost from third-party APIs; existing domain/host charges and device/internet costs are outside the app. Keep the app free by avoiding services with per-user charges.
- The original client includes a hard-coded cloud-transfer credential. Remove that integration, rotate/revoke the exposed credential on the old service, and review historical access and retention of uploaded user dictionaries. This rebuild contains none of those secrets.

## Testing

JavaScript syntax checks and isolated Chromium UI smoke tests passed for layout switching, category navigation, message composition, editing/add after simulated unlock, typing and drawing. The environment's browser policies blocked localhost navigation, so real IndexedDB persistence, PIN cryptography, backup download/import and service-worker offline loading could not be tested end-to-end here. `tests/browser-smoke.py` is a Playwright test for those flows, intended to run locally after serving the folder. Install `playwright` and Chromium; change the executable path in the test to your local browser if necessary. Test on actual iPads, Android tablets and with constituents before replacing an existing AAC device. Check both modes, photo upload, moved/deleted tiles, locked edits, voice and volume, navigation, backups, and offline restart. Consult an AAC specialist about symbol comprehension, motor planning and access needs.
