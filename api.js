/**
 * Mock booking API.
 *
 * In the original Meta Front-End Developer capstone, `fetchAPI` and
 * `submitAPI` are injected globally via a <script> tag (api.js) supplied
 * by the course. Since that script isn't available outside the Coursera
 * sandbox, this module re-implements the same contract so the app works
 * standalone and can be unit tested.
 *
 * fetchAPI(date: Date) => string[]  -- available time slots for that date
 * submitAPI(formData: object) => boolean -- true if the booking succeeded
 */

export const fetchAPI = (date) => {
  // Deterministic "randomness" seeded by the date so the same date
  // always returns the same slots (useful for predictable unit tests).
  const seed = date instanceof Date ? date.getDate() : 1;
  const allSlots = [
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
    "22:00",
  ];

  return allSlots.filter((_, index) => (index + seed) % 2 === 0);
};

export const submitAPI = (formData) => {
  // Simulate a network call succeeding whenever required fields exist.
  if (!formData || !formData.date || !formData.time || !formData.guests) {
    return false;
  }
  return true;
};
