import { RenderMode, ServerRoute } from '@angular/ssr';
import { CHAPTERS, FLAT_TOPICS } from './manual/content';

// Every manual page is prerendered to static HTML at build time.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  {
    path: ':chapter',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => CHAPTERS.map(c => ({ chapter: c.id })),
  },
  {
    path: ':chapter/:topic',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => FLAT_TOPICS.map(t => ({ chapter: t.chapter.id, topic: t.id })),
  },
  { path: '**', renderMode: RenderMode.Client },
];
