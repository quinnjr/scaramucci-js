/**
 * @module scaramucci-js
 * @description A module for calculating time in "Scaramuccis" - a unit of time measurement
 * based on Anthony Scaramucci's tenure as White House Director of Communications, which lasted
 * 10 days from July 21, 2017 to July 31, 2017.
 * @author Joseph Quinn
 * @license MIT
 */

/**
 * A "Scaramucci" represents 10 days, the length of Anthony Scaramucci's tenure as
 * White House Director of Communications (July 21, 2017 - July 31, 2017).
 */

/**
 * Calculates the number of "Scaramuccis" between two dates, where 1 Scaramucci equals 10 days
 *
 * @param {Date} start - The starting date for the calculation
 * @param {Date} end - The ending date for the calculation
 * @returns {number} The number of Scaramuccis (10-day periods) between the dates
 * @example
 * // Calculate Scaramuccis between two dates
 * const start = new Date('2023-01-01');
 * const end = new Date('2023-02-10');
 * const result = scaramucci(start, end);
 * // result ≈ 4 (40 days = 4 Scaramuccis)
 */
export function scaramucci(start: Date, end: Date): number {
  if (start > end) {
    [start, end] = [end, start];
  }

  const diffInMs = end.getTime() - start.getTime();

  const diffInDays = diffInMs / (24 * 60 * 60 * 1000);

  // Convert to Scaramuccis (1 Scaramucci = 10 days)
  return diffInDays / 10;
}

/**
 * Calculates the number of "Scaramuccis" between two dates using the exact tenure duration
 * of Anthony Scaramucci as White House Director of Communications (July 21-31, 2017).
 *
 * This method differs from the standard {@link scaramucci} function by using the actual
 * tenure length rather than exactly 10 days.
 *
 * @param {Date} start - The starting date for the calculation
 * @param {Date} end - The ending date for the calculation
 * @returns {number} The number of Scaramuccis between the dates, based on Scaramucci's exact tenure length
 * @example
 * // Calculate exact Scaramuccis between two dates
 * const start = new Date('2023-01-01');
 * const end = new Date('2023-01-11');
 * const result = scaramucciExact(start, end);
 * // result will be based on the exact tenure length
 */
export function scaramucciExact(start: Date, end: Date): number {
  if (start > end) {
    [start, end] = [end, start];
  }

  // The actual tenure of Scaramucci (July 21, 2017 to July 31, 2017)
  const scaramucciStart = new Date('2017-07-21T00:00:00.000Z');
  const scaramucciEnd = new Date('2017-07-31T00:00:00.000Z');

  const scaramucciTenureMs = scaramucciEnd.getTime() - scaramucciStart.getTime();

  const diffInMs = end.getTime() - start.getTime();

  // Return the ratio as Scaramuccis
  return diffInMs / scaramucciTenureMs;
}
