import {LocaleService} from './locale.service';

describe('LocaleService', () => {
  afterEach(() => localStorage.removeItem(LocaleService.STORAGE_KEY));

  it('defaults to United States English', () => {
    expect(LocaleService.normalize(null)).toBe('en-US');
    expect(LocaleService.normalize('fr')).toBe('en-US');
  });

  it('maps the languages saved by earlier versions to the regional ones', () => {
    expect(LocaleService.normalize('en')).toBe('en-US');
    expect(LocaleService.normalize('es')).toBe('es-419');
  });

  it('keeps a supported regional language', () => {
    localStorage.setItem(LocaleService.STORAGE_KEY, 'es-419');
    expect(LocaleService.preferredLanguage()).toBe('es-419');
  });
});
