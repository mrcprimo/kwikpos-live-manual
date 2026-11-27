import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CHAPTERS, FLAT_TOPICS, SUPPORT_EMAIL } from '../manual/content';
import { IconComponent } from '../manual/icon.component';
import { GUIDES } from '../manual/guides';

@Component({
  selector: 'app-home',
  imports: [RouterLink, IconComponent],
  template: `
    <section class="hero">
      <p class="eyebrow">User Manual · 2026</p>
      <h1>Learn KwikPOS Live</h1>
      <p class="lede">
        Step-by-step guides for the KwikPOS Live web dashboard: sales analytics, reports,
        product and store setup, inventory, and company administration.
      </p>
      <div class="hero-actions">
        <a class="btn btn-primary" [routerLink]="['/', first.chapter.id, first.id]">Start with the Dashboard</a>
        <span class="hero-count">{{ chapters.length }} chapters · {{ topicCount }} topics</span>
      </div>
    </section>

    <section class="chapter-grid" aria-label="Chapters">
      @for (ch of chapters; track ch.id) {
        <a class="chapter-card" [routerLink]="['/', ch.id]">
          <div class="chapter-card-head">
            <span class="chapter-icon"><app-icon [name]="ch.icon" [size]="20" /></span>
            <span class="chapter-num">{{ ch.number }}</span>
          </div>
          <h2>{{ ch.title }}</h2>
          <p>{{ ch.intro }}</p>
          <span class="chapter-meta">{{ ch.topics.length }} {{ ch.topics.length === 1 ? 'topic' : 'topics' }}</span>
        </a>
      }
    </section>

    <section class="guides-home" aria-labelledby="guides-title">
      <div class="guides-home-head">
        <h2 id="guides-title">Step-by-step guides</h2>
        <p>Numbered screenshots that walk you through common tasks.</p>
      </div>
      <ul class="guide-links">
        @for (g of guides; track g.id) {
          <li>
            <a [routerLink]="['/', g.topic[0], g.topic[1]]" [fragment]="g.id">
              <span class="guide-link-num">{{ g.steps }}</span>
              <span class="guide-link-text">
                <span class="guide-link-title">{{ g.title }}</span>
                <span class="guide-link-where">{{ g.chapter }}</span>
              </span>
              <app-icon name="right" [size]="15" />
            </a>
          </li>
        }
      </ul>
    </section>

    <section class="help-card">
      <app-icon name="help" [size]="22" />
      <div>
        <h2>Need more help?</h2>
        <p>If this manual doesn't answer your question, contact the OneClickTech Helpdesk at
          <a [href]="'mailto:' + support">{{ support }}</a>.</p>
      </div>
    </section>
  `,
})
export class HomeComponent {
  readonly chapters = CHAPTERS;
  readonly first = FLAT_TOPICS[0];
  readonly topicCount = FLAT_TOPICS.length;
  readonly support = SUPPORT_EMAIL;
  readonly guides = GUIDES.map(g => ({
    id: g.id,
    title: g.title,
    topic: g.topic,
    chapter: CHAPTERS.find(c => c.id === g.topic[0])?.title ?? '',
    steps: g.shots.reduce((sum, s) => sum + s.markers.length, 0),
  }));
}
