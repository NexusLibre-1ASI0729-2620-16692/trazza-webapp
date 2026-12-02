import {DEVIATION_DEGREES, simulateRoute} from './simulated-route';

describe('simulateRoute', () => {
  it('splits each leg into evenly spaced points and ends at the last stop', () => {
    const points = simulateRoute([[-12, -77], [-12.1, -77], [-12.1, -76.9]], 2);
    expect(points).toEqual([[-12, -77], [-12.05, -77], [-12.1, -77], [-12.1, -76.95], [-12.1, -76.9]]);
  });

  it('moves every point about 3 km north when asked to deviate', () => {
    const [first] = simulateRoute([[-12, -77], [-12.1, -77]], 2, true);
    expect(first).toEqual([Number((-12 + DEVIATION_DEGREES).toFixed(6)), -77]);
  });

  it('needs two stops and a valid number of points per leg', () => {
    expect(() => simulateRoute([[-12, -77]], 10)).toThrowError('validation.simulator-stops-required');
    expect(() => simulateRoute([[-12, -77], [-12.1, -77]], 1)).toThrowError('validation.simulator-steps-invalid');
    expect(() => simulateRoute([[-12, -77], [-12.1, -77]], 2.5)).toThrowError('validation.simulator-steps-invalid');
  });
});
