import {GeocodingApi} from './geocoding-api';

describe('GeocodingApi', () => {
  const okResponse = (body: unknown) => Promise.resolve(new Response(JSON.stringify(body), { status: 200 }));

  it('returns the best match in Peru with rounded coordinates', async () => {
    const fetchSpy = spyOn(window, 'fetch').and.callFake(() => okResponse([
      { display_name: 'Av. Arequipa 123, Lima', lat: '-12.0700001234', lon: '-77.0350009876' }
    ]));

    const place = await new GeocodingApi().search('Av. Arequipa 123', 'es-419');

    expect(place).toEqual({ address: 'Av. Arequipa 123, Lima', latitude: -12.07, longitude: -77.035001 });
    const url = String(fetchSpy.calls.mostRecent().args[0]);
    expect(url).toContain('countrycodes=pe');
    expect(url).toContain('accept-language=es-419%2Ces');
  });

  it('returns null when nothing matches', async () => {
    spyOn(window, 'fetch').and.callFake(() => okResponse([]));
    expect(await new GeocodingApi().search('nowhere', 'en-US')).toBeNull();
  });

  it('fails with a translatable error when the service is down', async () => {
    spyOn(window, 'fetch').and.callFake(() => Promise.resolve(new Response('', { status: 503 })));
    await expectAsync(new GeocodingApi().reverse(-12.05, -77.04, 'en-US')).toBeRejectedWithError('errors.geocoding-failed');
  });
});
