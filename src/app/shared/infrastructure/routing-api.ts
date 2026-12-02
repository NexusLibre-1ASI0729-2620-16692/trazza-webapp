import {Injectable} from '@angular/core';

export type LatLng = [number, number];

interface OsrmResponse {
  code: string;
  routes: { geometry: { coordinates: [number, number][] } }[];
}

/**
 * Free street routing with the public OSRM demo server, meant for demos and tests rather than production traffic.
 * Results are cached per list of stops so the map does not ask again on every redraw.
 * @see https://github.com/Project-OSRM/osrm-backend/wiki/Demo-server
 */
@Injectable({providedIn: 'root'})
export class RoutingApi {
  static readonly OSRM_URL = 'https://router.project-osrm.org/route/v1/driving';

  private readonly cache = new Map<string, Promise<LatLng[] | null>>();

  /** Street path through the stops, in order, or null when it cannot be routed. */
  route(points: LatLng[]): Promise<LatLng[] | null> {
    if (points.length < 2) return Promise.resolve(null);
    const coordinates = points.map(([latitude, longitude]) => `${longitude},${latitude}`).join(';');
    const cached = this.cache.get(coordinates);
    if (cached) return cached;

    const path = fetch(`${RoutingApi.OSRM_URL}/${coordinates}?overview=full&geometries=geojson`)
      .then(response => response.ok ? response.json() as Promise<OsrmResponse> : null)
      .then(data => data?.code === 'Ok'
        ? data.routes[0].geometry.coordinates.map(([longitude, latitude]) => [latitude, longitude] as LatLng)
        : null)
      .catch(() => null)
      .then(result => {
        if (!result) this.cache.delete(coordinates);
        return result;
      });
    this.cache.set(coordinates, path);
    return path;
  }
}
