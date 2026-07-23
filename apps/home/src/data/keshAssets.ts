/**
 * Centralized Kesh illustration assets.
 *
 * Maps each pose from the Design Bible to its real illustration URL.
 * `señalando-alt` is an alternate variant available to avoid repeating
 * the same pose twice in a row on a single page.
 *
 * Any unknown pose falls back to `neutral` (handled in KeshCharacter).
 */
export const KESH_ASSETS: Record<string, string> = {
  'saludando': 'https://i.imgur.com/cbsNDXn.png',
  'señalando': 'https://i.imgur.com/3AVplGW.png',
  'señalando-alt': 'https://i.imgur.com/ygVa2vg.png',
  'con-laptop': 'https://i.imgur.com/Bjc7GQ6.png',
  'sentado-1': 'https://i.imgur.com/46uiaWr.png',
  'sentado-2': 'https://i.imgur.com/3vCC9dD.png',
  'escribiendo-1': 'https://i.imgur.com/KBV7zAz.png',
  'escribiendo-2': 'https://i.imgur.com/A5nirK3.png',
  'neutral': 'https://i.imgur.com/E2sLs9I.png',
};
