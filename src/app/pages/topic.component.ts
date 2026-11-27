import { Component, computed, effect, HostListener, inject, input, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { APP_URL, FLAT_TOPICS, findTopic } from '../manual/content';
import { inline, renderMarkdown } from '../manual/markdown';
import { guideImage, guidesFor } from '../manual/guides';
import { IconComponent } from '../manual/icon.component';

@Component({
  selector: 'app-topic',
  imports: [RouterLink, IconComponent],
  template: `
    @if (topic(); as t) {
      <article class="topic">
        <nav class="crumbs">
          <a routerLink="/">Manual</a><span>/</span>
          <a [routerLink]="['/', t.chapter.id]">{{ t.chapter.title }}</a>
        </nav>

        <header class="topic-head">
          <h1>{{ t.title }}</h1>
          <p class="lede">{{ t.summary }}</p>
          @if (t.appPath) {
            <p class="app-path"><span>Where to find it</span>{{ t.appPath }}</p>
          }
        </header>

        @for (g of guideViews(); track g.id) {
          <section class="guide" [id]="g.id">
            <div class="guide-head">
              <span class="guide-badge">Step by step</span>
              <h2>{{ g.title }}</h2>
              <p class="guide-nav">Go to <strong>{{ g.navigate }}</strong>, then follow the numbers.</p>
            </div>
            @for (s of g.shots; track s.img) {
              <div class="guide-shot">
                <button type="button" class="shot-btn guide-img" (click)="zoomed.set(s.img)" aria-label="Enlarge screenshot">
                  <img [src]="s.img" [alt]="g.title + ', steps ' + s.steps[0].n + ' to ' + s.steps[s.steps.length - 1].n" loading="lazy" />
                  <span class="zoom-hint"><app-icon name="zoom" [size]="15" /> Click to enlarge</span>
                </button>
                <ol class="steps">
                  @for (st of s.steps; track st.n) {
                    <li><span class="step-num">{{ st.n }}</span><span [innerHTML]="st.html"></span></li>
                  }
                </ol>
              </div>
            }
            @if (g.tip) {
              <div class="note"><span class="note-icon" aria-hidden="true">i</span><p [innerHTML]="g.tip"></p></div>
            }
          </section>
        }

        @if (t.shot) {
          @if (guideViews().length) { <h2 class="section-title">About this screen</h2> }
          <figure class="shot">
            <button type="button" class="shot-btn" (click)="zoomed.set('screenshots/' + t.shot + '.jpg')" aria-label="Enlarge screenshot">
              <img [src]="'screenshots/' + t.shot + '.jpg'" [alt]="'Screenshot of ' + t.title" />
              <span class="zoom-hint"><app-icon name="zoom" [size]="15" /> Click to enlarge</span>
            </button>
          </figure>
        }

        <div class="prose" [innerHTML]="html()"></div>

        <nav class="pager" aria-label="Previous and next topic">
          @if (prev(); as p) {
            <a class="pager-link" [routerLink]="['/', p.chapter.id, p.id]">
              <span class="pager-label"><app-icon name="left" [size]="14" /> Previous</span>
              <span class="pager-title">{{ p.title }}</span>
            </a>
          } @else { <span></span> }
          @if (next(); as n) {
            <a class="pager-link next" [routerLink]="['/', n.chapter.id, n.id]">
              <span class="pager-label">Next <app-icon name="right" [size]="14" /></span>
              <span class="pager-title">{{ n.title }}</span>
            </a>
          }
        </nav>
      </article>

      @if (zoomed(); as src) {
        <div class="lightbox" role="dialog" aria-label="Screenshot" (click)="zoomed.set(null)">
          <button type="button" class="icon-btn lightbox-close" aria-label="Close"><app-icon name="close" [size]="22" /></button>
          <img [src]="src" [alt]="'Screenshot of ' + t.title" (click)="$event.stopPropagation()" />
        </div>
      }
    } @else {
      <div class="not-found">
        <h1>Topic not found</h1>
        <a routerLink="/">Back to the manual</a>
      </div>
    }
  `,
})
export class TopicComponent {
  private title = inject(Title);
  readonly chapterId = input.required<string>({ alias: 'chapter' });
  readonly topicId = input.required<string>({ alias: 'topic' });
  readonly zoomed = signal<string | null>(null);
  readonly appUrl = APP_URL;

  readonly topic = computed(() => findTopic(this.chapterId(), this.topicId()));
  readonly guideViews = computed(() =>
    guidesFor(this.chapterId(), this.topicId()).map(g => {
      let n = 1;
      return {
        id: g.id,
        title: g.title,
        navigate: g.navigate,
        tip: g.tip ? inline(g.tip) : '',
        shots: g.shots.map((s, i) => ({
          img: guideImage(g, i),
          steps: s.markers.map(m => ({ n: n++, html: inline(m.text) })),
        })),
      };
    }),
  );
  readonly html = computed(() => renderMarkdown(this.topic()?.body ?? ''));
  readonly prev = computed(() => { const t = this.topic(); return t ? FLAT_TOPICS[t.index - 1] : undefined; });
  readonly next = computed(() => { const t = this.topic(); return t ? FLAT_TOPICS[t.index + 1] : undefined; });

  constructor() {
    effect(() => {
      const t = this.topic();
      this.title.setTitle(t ? `${t.title} · KwikPOS Live Manual` : 'KwikPOS Live Manual');
    });
  }

  @HostListener('document:keydown.escape')
  closeZoom(): void {
    this.zoomed.set(null);
  }
}
