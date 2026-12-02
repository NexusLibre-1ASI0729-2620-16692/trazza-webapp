import {RoutingApi} from './routing-api';

describe('RoutingApi', () => {
  const okResponse = (body: unknown) => Promise.resolve(new Response(JSON.stringify(body), { status: 200 }));

  it('returns the street path as latitude and longitude and caches it', async () => {
    const fetchSpy = spyOn(window, 'fetch').and.callFake(() => okResponse({
      code: 'Ok', routes: [{ geometry: { coordinates: [[-77.04, -12.05], [-77.0, -12.1]] } }]
    }));
    const api = new RoutingApi();

    const path = await api.route([[-12.05, -77.04], [-12.1, -77.0]]);
    await api.route([[-12.05, -77.04], [-12.1, -77.0]]);

    expect(path).toEqual([[-12.05, -77.04], [-12.1, -77.0]]);
    expect(fetchSpy).toHaveBeenCalledTimes(1);
  });

  it('returns null when the route cannot be found', async () => {
    spyOn(window, 'fetch').and.callFake(() => okResponse({ code: 'NoRoute', routes: [] }));
    expect(await new RoutingApi().route([[-12.05, -77.04], [-12.1, -77.0]])).toBeNull();
  });

  it('needs at least two stops', async () => {
    const fetchSpy = spyOn(window, 'fetch');
    expect(await new RoutingApi().route([[-12.05, -77.04]])).toBeNull();
    expect(fetchSpy).not.toHaveBeenCalled();
  });
});
