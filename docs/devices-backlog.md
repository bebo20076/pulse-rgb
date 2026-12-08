# Device backlog (long-term, worked on gradually)

Devices that have **no solid public protocol documentation** or are **hard/risky to reverse-engineer**.
They are not on the roadmap yet. We pick them up slowly, together, when there is time.
Rule for all of them: only ever send lighting commands captured from the vendor's own software —
never firmware/update commands, never guessed packets.

| Device | Owner has it? | What we know | Risk | Next step |
|---|---|---|---|---|
| Redragon K617 Fizz (transparent) | ✅ yes | OpenRGB borrows FL ESPORTS F11 code; `fizzctl` (Linux) exists. Redragon boards often share VID/PID with different protocols. Transparent edition may be a different revision. | Medium (wrong packets can brick) | Get Hardware IDs (VID/PID) from Device Manager |
| Redragon K552-RGB (Kumara) | ✅ yes | `dokutan/rgb_keyboard` lists a K552 Kumara (PID 0x5104); not confirmed to be the same revision. Some K552-RGB units have no PC software at all. | Medium | Hardware IDs; check if Redragon's K552 RGB software changes the lighting |

### Findings log
- 2026-12-08: a Redragon keyboard on the owner's PC reports **VID 258A (Sinowealth), PID 002A, REV 9036**, interface MI_00.
  Owner confirmed this is the **K552-RGB**.
- 2026-12-08: the owner found **"K552 Control"**, which is Redragon's own closed-source Windows tool
  (`K552Control.exe` + `HidServ.dll`, built on Sinowealth's "NEO FwCustom" kit, link to redragonzone.com).
  It is not an open-source project and has no protocol docs, but it **controls this exact keyboard**,
  so it is the right program to capture USB traffic from (USBPcap + Wireshark) while changing colors.
  OpenRGB master knows Sinowealth PIDs 0016, 0029, 0033, 0036, 0049, 0090, 010C, 1007, 2011, 2012, 2022, 2023 —
  **not 002A**, so there is no existing open implementation for the K552-RGB. It is **not** the Sonix 0C45:5104 K552 that
  `rgb_keyboard` lists, so that project's protocol may not apply. Sinowealth (258A) is the same chip vendor as the AULA F75.
| Redragon M910-KS (wireless) | ✅ yes | No OpenRGB support found. `mouse_m908` lists M910 Ranger at "generic" level only. Wireless goes through a dongle (extra protocol layer). | High (mouse or dongle could be left unusable) | Last in line; if ever tried, wired mode only |

Sources: OpenRGB GitLab issues, github.com/dokutan/rgb_keyboard, github.com/dokutan/mouse_m908, pypi.org/project/fizzctl.
