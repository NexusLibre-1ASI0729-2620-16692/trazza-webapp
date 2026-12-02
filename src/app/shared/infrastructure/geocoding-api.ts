import {Injectable} from '@angular/core';

export interface GeocodedPlace {
  address: string;
  latitude: number;
  longitude: number;
}

interface NominatimPlace {
  display_name: string;
  lat: string;
  lon: string;
}

/**
 * Free geocoding with OpenStreetMap Nominatim. Its usage policy allows at most one request per second and no
 * autocomplete, so the application only searches when the user asks for it. It uses `fetch` instead of
 * `HttpClient` so the IAM interceptor never sends the Trazza token to a third party.
 * @see https://operations.osmfoundation.org/policies/nominatim/
 */
@Injectable({providedIn: 'root'})
export class GeocodingApi {
  static readonly NOMINATIM_URL = 'https://nominatim.openstreetmap.org';
  static readonly LIMA_VIEWBOX = '-77.25,-11.75,-76.75,-12.35';
  static readonly MIN_INTERVAL_MS = 1000;

  private lastRequestAt = 0;

  /** Best match in Peru, preferring Lima, or null when nothing matches. */
  async search(address: string, language: string): Promise<GeocodedPlace | null> {
    const results = await this.request<NominatimPlace[]>('/search',
      { q: address, countrycodes: 'pe', viewbox: GeocodingApi.LIMA_VIEWBOX, limit: '1' }, language);
    if (!results.length) return null;
    const [best] = results;
    return { address: best.display_name, latitude: GeocodingApi.round(best.lat), longitude: GeocodingApi.round(best.lon) };
  }

  /** Readable address of a point, or null when it has none. */
  async reverse(latitude: number, longitude: number, language: string): Promise<string | null> {
    const result = await this.request<Partial<NominatimPlace>>('/reverse',
      { lat: String(latitude), lon: String(longitude), zoom: '18' }, language);
    return result?.display_name ?? null;
  }

  private async request<T>(path: string, params: Record<string, string>, language: string): Promise<T> {
    const wait = this.lastRequestAt + GeocodingApi.MIN_INTERVAL_MS - Date.now();
    if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
    this.lastRequestAt = Date.now();
    const query = new URLSearchParams({ format: 'jsonv2', ...params, 'accept-language': `${language},${language.split('-')[0]}` });
    const response = await fetch(`${GeocodingApi.NOMINATIM_URL}${path}?${query}`).catch(() => null);
    if (!response?.ok) throw new Error('errors.geocoding-failed');
    return response.json() as Promise<T>;
  }

  private static round(value: string): number {
    return Number(Number(value).toFixed(6));
  }
}
