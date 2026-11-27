import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { ChapterComponent } from './pages/chapter.component';
import { TopicComponent } from './pages/topic.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'KwikPOS Live User Manual' },
  { path: ':chapter', component: ChapterComponent },
  { path: ':chapter/:topic', component: TopicComponent },
  { path: '**', redirectTo: '' },
];
