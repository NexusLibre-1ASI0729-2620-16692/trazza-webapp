import {inject, Injectable} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop';
import {map} from 'rxjs/operators';
import {TranslateService} from '@ngx-translate/core';

@Injectable({providedIn: 'root'})
export class LocaleService {
  static readonly STORAGE_KEY = 'trazza.language';
  static readonly DEFAULT_LANGUAGE = 'en-US';
  static readonly SUPPORTED_LANGUAGES: readonly string[] = Object.freeze(['en-US', 'es-419']);
  /** Languages saved by earlier versions, mapped to the regional ones. */
  static readonly LEGACY_LANGUAGES: Readonly<Record<string, string>> = Object.freeze({ en: 'en-US', es: 'es-419' });

  static normalize(language: string | null | undefined): string {
    if (!language) return LocaleService.DEFAULT_LANGUAGE;
    const regional = LocaleService.LEGACY_LANGUAGES[language] ?? language;
    return LocaleService.SUPPORTED_LANGUAGES.includes(regional) ? regional : LocaleService.DEFAULT_LANGUAGE;
  }

  static preferredLanguage(): string {
    return LocaleService.normalize(localStorage.getItem(LocaleService.STORAGE_KEY));
  }

  private readonly translate = inject(TranslateService);

  readonly language = toSignal(
    this.translate.onLangChange.pipe(map(event => event.lang)),
    { initialValue: this.translate.getCurrentLang() ?? LocaleService.DEFAULT_LANGUAGE }
  );

  get languages(): readonly string[] {
    return this.translate.getLangs();
  }

  use(requested: string): void {
    const language = LocaleService.normalize(requested);
    this.translate.use(language);
    localStorage.setItem(LocaleService.STORAGE_KEY, language);
    document.documentElement.lang = language;
  }

  instant(key: string, params: Record<string, string | number> = {}): string {
    return this.translate.instant(key, params);
  }

  has(key: string): boolean {
    return !!key && this.translate.instant(key) !== key;
  }
}
