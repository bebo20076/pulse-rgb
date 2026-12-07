/* =====================================================================
   Pulse RGB — device catalog (shown in the settings page's searchable list)
   status: 'supported' = tested and working, 'beta' = added but needs testers,
           'planned'   = on the roadmap.  slot: which live status this device maps to.
   Add a device here when support lands; the settings page picks it up automatically.
   ===================================================================== */
"use strict";
const DEVICES = [
  { id: 'aula-hero68he', brand: 'AULA', name: 'HERO 68 HE', type: 'keyboard', status: 'supported', usb: '372e:103e', slot: 'keyboard', notes: 'Live per-key RGB + side strip' },
  { id: 'logi-g502-hero', brand: 'Logitech', name: 'G502 HERO', type: 'mouse', status: 'supported', usb: '046d:c08b', slot: 'mouse', notes: 'Logo + DPI strip' },

  { id: 'logi-g502-lightspeed', brand: 'Logitech', name: 'G502 Lightspeed', type: 'mouse', status: 'planned', version: 'v0.2' },
  { id: 'logi-g502-x-plus', brand: 'Logitech', name: 'G502 X Plus', type: 'mouse', status: 'planned', version: 'v0.2' },
  { id: 'logi-g-pro-wireless', brand: 'Logitech', name: 'G Pro Wireless', type: 'mouse', status: 'planned', version: 'v0.2' },
  { id: 'logi-g203', brand: 'Logitech', name: 'G203 / G102 Lightsync', type: 'mouse', status: 'planned', version: 'v0.2' },
  { id: 'logi-g703', brand: 'Logitech', name: 'G703', type: 'mouse', status: 'planned', version: 'v0.2' },
  { id: 'logi-g903', brand: 'Logitech', name: 'G903', type: 'mouse', status: 'planned', version: 'v0.2' },

  { id: 'aula-hero84he', brand: 'AULA', name: 'HERO 84 HE', type: 'keyboard', status: 'planned', version: 'v0.5' },
  { id: 'aula-win68hemax', brand: 'AULA', name: 'WIN68 HE MAX', type: 'keyboard', status: 'planned', version: 'v0.5' },
  { id: 'aula-f75', brand: 'AULA', name: 'F75 (wired)', type: 'keyboard', status: 'planned', version: 'v0.5', usb: '258a:010c' },
  { id: 'aula-f99', brand: 'AULA', name: 'F99 (wired)', type: 'keyboard', status: 'planned', version: 'v0.5', usb: '258a:010c' },
  { id: 'wooting-60he', brand: 'Wooting', name: '60HE', type: 'keyboard', status: 'planned', version: 'v0.5' },
  { id: 'wooting-80he', brand: 'Wooting', name: '80HE', type: 'keyboard', status: 'planned', version: 'v0.5' },
  { id: 'logi-g213', brand: 'Logitech', name: 'G213', type: 'keyboard', status: 'planned', version: 'v0.5' },
  { id: 'logi-g513', brand: 'Logitech', name: 'G513', type: 'keyboard', status: 'planned', version: 'v0.5' },
  { id: 'logi-g815', brand: 'Logitech', name: 'G815', type: 'keyboard', status: 'planned', version: 'v0.5' },
  { id: 'logi-g915', brand: 'Logitech', name: 'G915', type: 'keyboard', status: 'planned', version: 'v0.5' },
];
