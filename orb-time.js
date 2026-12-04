/* The visitor's local time of day, so the Orb never says "tonight" in the morning.
 * The browser works it out from its own clock; the server only accepts the four known words. */
(function(root) {
  const PARTS = ['morning', 'afternoon', 'evening', 'night'];
  // 5:00–11:59 morning, 12:00–16:59 afternoon, 17:00–20:59 evening, 21:00–4:59 night
  function partOfDay(date = new Date()) {
    const h = date.getHours();
    if (h >= 5 && h < 12) return 'morning';
    if (h >= 12 && h < 17) return 'afternoon';
    if (h >= 17 && h < 21) return 'evening';
    return 'night';
  }
  function clean(value) {
    return PARTS.includes(value) ? value : null;
  }
  // One sentence for an AI's instructions. With no known time, forbid time-of-day words entirely.
  function instruction(value) {
    const part = clean(value);
    if (!part) return 'TIME OF DAY: The visitor\'s local time is unknown. Never mention the time of day (no "tonight", "this evening", "this morning", "good night" or similar).';
    return `TIME OF DAY: It is ${part} where the visitor is. Only mention the time of day if it fits "${part}"; never say "tonight", "this evening", "this morning" or "good night" when it does not. You may simply leave time of day out.`;
  }
  const api = { PARTS, partOfDay, clean, instruction };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.OrbTime = api;
})(globalThis);
