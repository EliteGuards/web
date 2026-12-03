/**
 * Stock photography used on marketing pages.
 *
 * All photos are from Unsplash (https://unsplash.com/license: free for commercial use,
 * no attribution required). They are stand-ins until the business has its own photos.
 * TODO: PLACEHOLDER — replace with real photos of Elite Guards officers, vehicles and sites
 * where possible (put them in /public and use a "/images/..." path instead).
 *
 * Capped at 1600px wide so the next/image optimiser downloads a small source
 * (full-size originals can exceed its 7s fetch timeout); it then resizes per device.
 */

export function stock(id: string): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=75`;
}

export const images = {
  /** Home hero: city street at dusk. */
  hero: stock("1519501025264-65ba15a82390"),
  /** Monitoring / operations (servers and screens). */
  controlRoom: "/images/home/control-room.png",
  /** Client relationship. */
  handshake: stock("1521791136064-7986c2920216"),
  /** Skyline at first light (About). */
  skyline: stock("1480714378408-67cf0d13bc1b"),
  /** Aerial city view (Industries). */
  aerialCity: stock("1477959858617-67f85cf4f1df"),
  /** Industrial plant interior (Services). */
  industrial: stock("1513828583688-c52646db42da"),
  /** Downtown towers (Contact, Request service). */
  towers: stock("1486406146926-c627a92ad1ab"),
} as const;
