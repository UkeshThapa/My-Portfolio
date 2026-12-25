import type {CollectionEntry} from 'astro:content';
type Lesson = CollectionEntry<'teaching'>['data']['lessons'][number];
export function visibleLessons(lessons: Lesson[], articleSlugs: Set<string>) {
  return lessons.filter(l => l.youtube_id || l.transcript || l.resources.length || (l.article_slug && articleSlugs.has(l.article_slug)));
}
