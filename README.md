<p align="center"><img src="docs/brand/logo-256.png" width="128" alt="Pulse RGB logo"></p>

# Pulse RGB  ·  `beta`

**Free, lightweight RGB lighting app for the AULA HERO 68 HE keyboard and the Logitech G502 HERO mouse.**

- **Have both?** One effect runs across them as if they were one device: a wave starts on the keyboard and ends on the mouse.
- **Have just one?** That works too. Pulse RGB gives a single keyboard or mouse far more effects than its stock software (67 and counting, plus typing-reactive ones), and you can write your own.

> ⚠️ **Beta.** Tested on one setup (Windows, wired). Expect rough edges and please report what you find: open the settings page, click **📋 Copy log**, and paste it into a GitHub issue.

![Live preview](docs/preview.png)

## Supported devices

| Device | Status | What works |
|---|---|---|
| AULA HERO 68 HE (wired, `372e:103e`) | ✅ Working | Live per-key RGB (no flash writes, no flicker), side light strip (onboard modes) |
| Logitech G502 HERO (wired, `046d:c08b`) | ✅ Working | Both RGB zones (logo + DPI strip) |

More devices are planned. If you want yours supported, open an issue with the model name and a USB/WebHID capture (see *Adding a device*).

## Features

- **67 effects** in the app (46 in the web version): rainbow waves, plasma, aurora, fire, matrix, hypnotoad, tunnel, lava lamp, fireworks, mosaic, starfield, and more
- **Typing-reactive effects** (ripple, splash, cross, heatmap)
- **Music and screen-ambience effects** (web version)
- **Side light strip** follows the keyboard effect automatically
- **Tray app**: keeps running after you close the page, optional start with Windows, ~16 MB, low CPU
- **Searchable device list** in the settings page (supported, beta and coming-soon devices; catalog in `devices.js`)
- **English, Français, العربية**: switch the language from the top bar (tray menu follows the Windows language)
- **Edit effects yourself**: all effects live in one plain `effects.js`, which the app hot-reloads on save

![Settings page](docs/app-settings.png)

## Two ways to use it

### 1. Windows app (recommended)
1. Download `PulseRGB-windows-x64.zip` from **Releases** and extract it to a permanent folder (e.g. `C:\PulseRGB`).
2. Close G HUB, the AULA web driver and any other RGB software (only one program can drive a device).
3. Run `PulseRGB.exe`. A colorful icon appears in the tray; click it to open the settings.

The exe is not code-signed yet, so Windows SmartScreen will warn you the first time (*More info → Run anyway*). You can build it yourself from source instead.

### 2. Web version (no install)
Open `web/index.html` in **Chrome or Edge** (WebHID). Effects only run while the page is open.

![Web version](docs/web-version.png)

## Adding your own effects

Open `effects.js` next to the exe and add an entry to `EFFECTS`:

```js
myEffect: { name: 'My effect', cat: 'Colors', px: (x, y, t, p) => hsv(x / 20 - t * 0.2) },
```

Effect names can be translated in `i18n.js` (optional). `x` is 0–20 across the keyboard and mouse, `y` is 0–5, `t` is time in seconds, `p.c1` / `p.c2` are the two chosen colors. Return `[r, g, b]`. Save the file and the app reloads it within ~2 seconds. A broken edit is reported in the settings page while the previous version keeps running.

## Build from source

Requires Go 1.24+. No cgo, cross-compiles from Linux/macOS:

```sh
cd app
./build.sh        # -> app/release/PulseRGB-windows-x64.zip
```

## How it works

- `app/` — Go tray app. Talks to HID devices with plain Win32 calls, runs `effects.js` in an embedded JS engine ([goja](https://github.com/dop251/goja)), and serves the settings page on `http://127.0.0.1:16969` (localhost only).
- **AULA HERO 68 HE**: report ID 9, 63-byte packets with a checksum. Live colors use the `0x08` command (grouped colors, not saved to flash). The side strip uses the onboard zone-6 setting. Protocol details thanks to **[OpenAula](https://github.com/shizunavn/OpenAula)** (Apache-2.0).
- **Logitech G502 HERO**: HID++ 2.0, feature `0x8070` (color LED effects), with onboard profiles switched to host mode while running.

## Adding a device

Open an issue with:
1. The exact model and USB IDs (`VID:PID`).
2. A capture of the official software changing colors (WebHID hook or Wireshark + USBPcap).

## Roadmap

- [ ] **v0.2** — **OpenRGB integration**: drive any device OpenRGB supports (via its SDK server) with Pulse RGB's effects, + community fixes
- [ ] **v0.3** — Effect Studio: build your own animations without code, share them as short codes
- [ ] **v0.4** — mouse-driven effects (move/click the mouse to send light across the keyboard)
- [ ] **v0.5** — more native devices (no OpenRGB needed): Logitech G mice incl. wireless, AULA F75 / F99 / HERO 84 HE / WIN68 HE MAX, Wooting, Logitech G keyboards
- [ ] **Typing practice** — the keyboard lights the next key to press, flashes mistakes, tracks speed and your weakest keys (English + Arabic layouts)
- [ ] RGB fans (USB controllers) and laptop keyboards
- [ ] Audio-reactive effects in the app
- [ ] Signed releases
- [ ] **v1.0** — stable, once enough devices are community-tested

Long-term device research: [docs/devices-backlog.md](docs/devices-backlog.md)

## Disclaimer

Not affiliated with or endorsed by AULA or Logitech. Product names are used only to describe compatibility. Use at your own risk. The keyboard's side-strip setting is stored in its memory, so the app only writes it when something changes.

## License

[MIT](LICENSE). See [NOTICE](NOTICE) for third-party credits.

---

### بالعربي
**Pulse RGB** برنامج مجاني وخفيف (عربي / English / Français) لإضاءة كيبورد **AULA HERO 68 HE** وماوس **Logitech G502 HERO**، فيه أكثر من 60 نمط. لو عندك الاثنين يزامنهم كأنهم جهاز واحد، ولو عندك واحد بس يعطيه أنماط أكثر بكثير من برنامجه الأصلي. المشروع لسا **تجريبي (Beta)**، وبتنضاف أجهزة أكثر مستقبلاً.
