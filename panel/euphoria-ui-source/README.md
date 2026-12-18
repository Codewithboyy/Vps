# Euphoria UI for Pterodactyl 2.0

Native Pterodactyl 2.0 theme extension. It uses the supported SDK and does not patch Panel source files.

## Build and package

From this directory, run `npm install`, `npm run typecheck`, and `npm run build`. The Panel 2.0 SDK is expected at `../packages/sdk`. Copy `extension.json` and `dist/` into a staging directory under `extensions/`, then run `php artisan p:extension:pack <staging-directory>` from the Panel root to create a `.pteroext` installer.

Install with `php artisan p:extension:install /path/to/euphoria-ui.pteroext --enable`, then activate with `php artisan p:theme:activate euphoria-ui`.

## Customize

Open **Admin → Themes → Euphoria UI**:

- Upload a logo, full-screen background image, and animated loading GIF.
- Optionally enter an HTTPS MP4/WebM video URL; it takes priority over the image.
- Adjust the accent colour and background opacity.
- Set or clear a dismissible announcement banner.

Uploaded theme images are stored by the Panel. The video remains a URL to avoid copying large files into browser storage or the extension archive. If no GIF is uploaded, the dashboard uses its standard connection icon.

Legacy Euphoria/Enigma/Reviactyl installers are not required; those packages patch older Panel source layouts.
