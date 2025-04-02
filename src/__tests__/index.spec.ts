import { scaramucci, scaramucciExact } from '../index.js';

describe('scaramucci', () => {
  test('should calculate correct Scaramucci units for a 10-day period', () => {
    const start = new Date('2023-01-01T00:00:00Z');
    const end = new Date('2023-01-11T00:00:00Z');

    expect(scaramucci(start, end)).toBe(1);
  });

  test('should calculate correct Scaramucci units for a 15-day period', () => {
    const start = new Date('2023-01-01T00:00:00Z');
    const end = new Date('2023-01-16T00:00:00Z');

    expect(scaramucci(start, end)).toBe(1.5);
  });

  test('should handle dates in reverse order', () => {
    const start = new Date('2023-01-16T00:00:00Z');
    const end = new Date('2023-01-01T00:00:00Z');

    expect(scaramucci(start, end)).toBe(1.5);
  });

  test('should return 0 for same day', () => {
    const date = new Date('2023-01-01T00:00:00Z');

    expect(scaramucci(date, date)).toBe(0);
  });
});

describe('scaramucciExact', () => {
  test('should calculate using exact Scaramucci tenure length', () => {
    // Scaramucci's tenure: July 21, 2017 to July 31, 2017 (10 days)
    const scaramucciStart = new Date('2017-07-21T00:00:00Z');
    const scaramucciEnd = new Date('2017-07-31T00:00:00Z');

    // A period exactly the same as Scaramucci's tenure
    expect(scaramucciExact(scaramucciStart, scaramucciEnd)).toBe(1);
  });

  test('should calculate double the exact tenure', () => {
    // A period twice as long as Scaramucci's tenure
    const start = new Date('2023-01-01T00:00:00Z');
    const end = new Date('2023-01-21T00:00:00Z'); // 20 days, approximately 2 Scaramuccis

    // Should be roughly 2, but might not be exactly due to exact tenure calculation
    const result = scaramucciExact(start, end);
    expect(result).toBeGreaterThan(1.9);
    expect(result).toBeLessThan(2.1);
  });

  test('should handle dates in reverse order', () => {
    const scaramucciStart = new Date('2017-07-21T00:00:00Z');
    const scaramucciEnd = new Date('2017-07-31T00:00:00Z');

    // Reverse the dates but should still get 1 Scaramucci
    expect(scaramucciExact(scaramucciEnd, scaramucciStart)).toBe(1);
  });

  test('should return 0 for same day', () => {
    const date = new Date('2023-01-01T00:00:00Z');

    expect(scaramucciExact(date, date)).toBe(0);
  });
});