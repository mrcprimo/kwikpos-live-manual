import { Component, computed, inject, PLATFORM_ID, signal } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { APP_URL, CHAPTERS, FLAT_TOPICS, FlatTopic } from './manual/content';
import { plainText } from './manual/markdown';
import { guidesFor } from './manual/guides';
import { IconComponent } from './manual/icon.component';

function readTheme(): string | null {
  try { return localStorage.getItem('kp-theme'); } catch { return null; }
}

const SEARCH_INDEX =FLAT_TOPICS.map(t => {
  const guides = guidesFor(t.chapter.id, t.id);
  return {
    topic: t,
    title: [t.title, ...guides.map(g => g.title)].join(' ').toLowerCase(),
    text: [t.chapter.title, t.summary, plainText(t.body), ...guides.flatMap(g => g.shots.flatMap(s => s.markers.map(m => plainText(m.text))))]
      .join(' ').toLowerCase(),
  };
});

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './app.component.html',
})
export class AppComponent {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);
  private document = inject(DOCUMENT);

  readonly chapters = CHAPTERS;
  readonly appUrl = APP_URL;
  readonly navOpen = signal(false);
  readonly query = signal('');
  readonly searchFocused = signal(false);
  private readonly manualOpen = signal<Record<string, boolean>>({});

  private readonly url = toSignal(
    this.router.events.pipe(filter(e => e instanceof NavigationEnd), map(e => (e as NavigationEnd).urlAfterRedirects)),
    { initialValue: this.router.url },
  );
  readonly currentChapter = computed(() => this.url().split(/[/?#]/)[1] ?? '');

  readonly results = computed<FlatTopic[]>(() => {
    const terms = this.query().toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return SEARCH_INDEX
      .map(e => {
        let score = 0;
        for (const term of terms) {
          if (e.title.includes(term)) score += 10;
          else if (e.text.includes(term)) score += 1;
          else return null;
        }
        return { topic: e.topic, score };
      })
      .filter((r): r is { topic: FlatTopic; score: number } => r !== null)
      .sort((a, b) => b.score - a.score || a.topic.index - b.topic.index)
      .slice(0, 8)
      .map(r => r.topic);
  });

  /** Current theme. Starts from the saved choice, else the system setting. */
  readonly isDark = signal(false);

  constructor() {
    if (!isPlatformBrowser(this.platformId)) return;
    const saved = readTheme();
    this.isDark.set(saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
    // Follow the system setting until the reader picks a theme.
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (!readTheme()) this.isDark.set(e.matches);
    });
  }

  toggleTheme(): void {
    const next = this.isDark() ? 'light' : 'dark';
    this.isDark.set(next === 'dark');
    this.document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('kp-theme', next); } catch { /* storage unavailable: still works for this visit */ }
  }

  isOpen(id: string): boolean {
    const manual = this.manualOpen()[id];
    return manual ?? id === this.currentChapter();
  }

  toggleChapter(id: string): void {
    this.manualOpen.update(s => ({ ...s, [id]: !this.isOpen(id) }));
  }

  closeNav(): void {
    this.navOpen.set(false);
  }

  goToResult(t: FlatTopic): void {
    this.router.navigate(['/', t.chapter.id, t.id]);
    this.query.set('');
    this.searchFocused.set(false);
    this.closeNav();
  }

  onSearchKey(event: KeyboardEvent): void {
    if (event.key === 'Enter' && this.results().length) this.goToResult(this.results()[0]);
    if (event.key === 'Escape') { this.query.set(''); (event.target as HTMLInputElement).blur(); }
  }

  onSearchBlur(): void {
    // Delay so a click on a result registers before the list closes.
    setTimeout(() => this.searchFocused.set(false), 150);
  }
}
