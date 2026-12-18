# Euphoria UI for Pterodactyl 2.0

Native theme extension with a responsive app shell, styled dashboard server cards, and configurable branding/backgrounds. It uses Pterodactyl's supported extension API and does not patch Panel source files.

## Build and package

The Panel SDK must be available at `../panel/packages/sdk`:

```sh
npm install
npm run typecheck
npm run build
```

From the Panel root, package it with:

```sh
php artisan p:extension:pack extensions/euphoria-ui --output=extensions/euphoria-ui-1.1.3.pteroext
```

## Install or update

Install the archive using `php artisan p:extension:install /path/to/euphoria-ui.pteroext --enable`, then activate it using `php artisan p:theme:activate euphoria-ui`.

Keep the source checkout separate from the Panel's managed extension directory when replacing an installed package: `--replace` unpacks runtime files into that directory. Back up or rebuild source before replacing.

## Customize

Open **Admin → Themes → Euphoria UI**:

- Upload a logo, full-screen image, and animated loading GIF.
- Optionally enter an HTTPS MP4/WebM video URL; video takes priority over the image.
- Adjust media opacity and accent colour.
- Add or clear an announcement banner; dismissal lasts for the browser session.

The original Euphoria/Enigma/Reviactyl archives target older Panel source layouts and are not installed or required by this native extension.
