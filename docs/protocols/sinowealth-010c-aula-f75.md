# Sinowealth PID 010C keyboards (AULA F75, AULA F99) — protocol notes

Status: **not implemented, not tested.** Notes written from reading OpenRGB merge request
[!3062 "Add support for Aula F99 and Aula F75"](https://gitlab.com/CalcProgrammer1/OpenRGB/-/merge_requests/3062)
(Rodrigo Tavares, Nov 2025). OpenRGB is **GPL-2.0-or-later**: these notes describe the protocol in our
own words; do not copy OpenRGB code into Pulse RGB (MIT). As of 2026-12-08 the 010C detector is in OpenRGB's master branch (merged); release status unknown.

## Device
- Vendor: Sinowealth (VID `0x258A`, to be confirmed on real hardware), product ID `0x010C`.
- Wired mode only.
- HID interface 1, vendor usage page `0xFF00`, usage `1`.
- Uses **feature reports**, report ID `0x06`, **520 bytes** (including the report ID).

## Detecting the model
1. Send feature report `0x06` (520 bytes) starting with `06 82 01 00 01 00 06`, rest zero.
2. Read feature report `0x06` (520 bytes).
3. Byte 13 of the reply is the model ID:
   - `0xCD` → AULA F75
   - `0xA4` → AULA F99

## Live per-key colors ("direct" mode)
Feature report `0x06`, 520 bytes:

| Offset | Value | Meaning |
|---|---|---|
| 0 | `0x06` | report ID |
| 1 | `0x08` | command: set direct colors |
| 4 | `0x01` | unknown (constant) |
| 6 | `0x7A` | unknown (122 — possibly LED slot count) |
| 7 | `0x01` | unknown (constant) |
| 8 + 3·i | R, G, B | color of LED index `i` |

- The keyboard **falls back out of direct mode unless frames keep coming**, so the app must stream
  continuously (keep-alive), like we already do for the AULA HERO 68 HE.
- OpenRGB waits ~1 ms after each frame.
- Not stated whether this is written to flash; assumed live-only (direct mode).

## LED index map (F75)
LED indexes are sparse and **column-major: `index = column × 6 + row`** (6 rows: F-row, number row,
Tab row, Caps row, Shift row, Ctrl row). Examples: Esc `0`, F1 `12`, F2 `18`, `` ` `` `1`, `1` `7`,
Tab `2`, Caps `3`, LShift `4`, LCtrl `5`, Space `35`.
Right-hand cluster: Up `82`, Left `77`, Down `83`, Del `85`, PgUp `86`, PgDn `87`, End `88`
(Right arrow not captured in these notes — check the source table).

## To do before shipping
- Confirm VID on a real F75, and which firmware versions report PID 010C.
- Full F75 / F99 key → LED tables.
- A tester with the keyboard (mark as `beta` in `devices.js` until then).
