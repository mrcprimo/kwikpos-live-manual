import { Component, computed, effect, inject, input } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CHAPTERS } from '../manual/content';
import { IconComponent } from '../manual/icon.component';

@Component({
  selector: 'app-chapter',
  imports: [RouterLink, IconComponent],
  template: `
    @if (chapter(); as ch) {
      <nav class="crumbs"><a routerLink="/">Manual</a><span>/</span>{{ ch.title }}</nav>
      <header class="chapter-head">
        <span class="chapter-icon lg"><app-icon [name]="ch.icon" [size]="26" /></span>
        <div>
          <p class="eyebrow">Chapter {{ ch.number }}</p>
          <h1>{{ ch.title }}</h1>
          <p class="lede">{{ ch.intro }}</p>
        </div>
      </header>
      <ol class="topic-list">
        @for (t of ch.topics; track t.id; let i = $index) {
          <li>
            <a [routerLink]="['/', ch.id, t.id]">
              @if (t.shot) { <img [src]="'screenshots/' + t.shot + '.jpg'" alt="" loading="lazy" /> }
              <div>
                <span class="topic-num">{{ ch.number }}.{{ i + 1 }}</span>
                <h2>{{ t.title }}</h2>
                <p>{{ t.summary }}</p>
              </div>
            </a>
          </li>
        }
      </ol>
    } @else {
      <div class="not-found"><h1>Chapter not found</h1><a routerLink="/">Back to the manual</a></div>
    }
  `,
})
export class ChapterComponent {
  private title = inject(Title);
  readonly chapterId = input.required<string>({ alias: 'chapter' });
  readonly chapter = computed(() => CHAPTERS.find(c => c.id === this.chapterId()));

  constructor() {
    effect(() => {
      const ch = this.chapter();
      this.title.setTitle(ch ? `${ch.title} · KwikPOS Live Manual` : 'KwikPOS Live Manual');
    });
  }
}
