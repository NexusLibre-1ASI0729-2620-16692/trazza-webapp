export type RoutePoint = [number, number];

/** About 3 km of latitude: far enough from the corridor to raise a deviation alert. */
export const DEVIATION_DEGREES = 0.027;

/**
 * Builds the points a simulated truck sends along a path: each leg between two stops is split into `stepsPerLeg`
 * evenly spaced points and the last stop closes the path. With `deviate`, every point moves about 3 km north.
 */
export const simulateRoute = (stops: RoutePoint[], stepsPerLeg: number, deviate = false): RoutePoint[] => {
  if (stops.length < 2) throw new Error('validation.simulator-stops-required');
  if (!Number.isInteger(stepsPerLeg) || stepsPerLeg < 2 || stepsPerLeg > 200)
    throw new Error('validation.simulator-steps-invalid');

  const points: RoutePoint[] = [];
  for (let leg = 0; leg < stops.length - 1; leg++) {
    const [from, to] = [stops[leg], stops[leg + 1]];
    for (let step = 0; step < stepsPerLeg; step++) {
      const ratio = step / stepsPerLeg;
      points.push([from[0] + (to[0] - from[0]) * ratio, from[1] + (to[1] - from[1]) * ratio]);
    }
  }
  points.push(stops[stops.length - 1]);
  const offset = deviate ? DEVIATION_DEGREES : 0;
  return points.map(([latitude, longitude]) => [Number((latitude + offset).toFixed(6)), Number(longitude.toFixed(6))]);
};
