/**
 * Meteorological seasons (Northern Hemisphere): Spring Mar–May, Summer Jun–Aug,
 * Autumn Sep–Nov, Winter Dec–Feb.
 */
export function getDayOfSeason(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  let seasonStart: Date;

  if (m >= 2 && m <= 4) {
    seasonStart = new Date(y, 2, 1);
  } else if (m >= 5 && m <= 7) {
    seasonStart = new Date(y, 5, 1);
  } else if (m >= 8 && m <= 10) {
    seasonStart = new Date(y, 8, 1);
  } else if (m === 11) {
    seasonStart = new Date(y, 11, 1);
  } else {
    seasonStart = new Date(y - 1, 11, 1);
  }

  const dayStart = new Date(y, m, d);
  dayStart.setHours(0, 0, 0, 0);
  const seasonNorm = new Date(seasonStart);
  seasonNorm.setHours(0, 0, 0, 0);
  const diffMs = dayStart.getTime() - seasonNorm.getTime();
  return Math.floor(diffMs / 86400000) + 1;
}

export function computeDailyPointsForSeasonDay(dayInSeason: number): number {
  if (dayInSeason <= 1) return 2;
  if (dayInSeason === 2) return 3;
  let prev2 = 2;
  let prev1 = 3;
  for (let d = 3; d <= dayInSeason; d++) {
    const next = Math.round(prev2 + 0.6 * prev1);
    prev2 = prev1;
    prev1 = next;
  }
  return prev1;
}

export function getDailyPointsForDate(date: Date): number {
  const day = getDayOfSeason(date);
  return computeDailyPointsForSeasonDay(day);
}

/**
 * Round points for display; values over 1000 use K suffix (e.g. 28740 -> 29K).
 */
export function formatPoints(points: number): string {
  const rounded = Math.round(points);
  if (rounded <= 1000) {
    return rounded.toLocaleString('en-US');
  }
  const thousands = Math.round(rounded / 1000);
  return `${thousands}K`;
}
