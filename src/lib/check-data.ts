import { getCollection } from 'astro:content';
import { identifiers, references, recordSchema } from './validate';
export async function checkData(input:unknown) {
  const records=recordSchema.parse(input);
  const papers=identifiers(records.papers.map(p=>p.id),'publications.json');
  identifiers(records.papers.map(p=>p.slug),'publications.json slugs');
  const grants=identifiers(records.grants.map(g=>g.id),'grants.yaml');
  identifiers(records.awards.map(a=>a.id),'awards.yaml');
  identifiers(records.selectedIds,'highlights.yaml');
  references(records.selectedIds,papers,'highlights.yaml');
  const [projects,courses,articles]=await Promise.all([getCollection('research'),getCollection('teaching'),getCollection('blog')]);
  const projectSlugs=identifiers(projects.map(p=>p.data.slug),'research');
  const articleSlugs=identifiers(articles.map(a=>a.data.slug),'blog');
  const courseSlugs=identifiers(courses.map(c=>c.data.slug),'teaching');
  for(const a of records.awards) references([a.paper_id],papers,'awards.yaml '+a.id);
  for(const g of records.grants){
    references(g.paper_ids,papers,'grants.yaml '+g.id);
    references([g.project_slug],projectSlugs,'grants.yaml '+g.id);
  }
  for(const p of projects){
    references(p.data.paper_ids,papers,p.filePath||p.id);
    references(p.data.grant_ids,grants,p.filePath||p.id);
  }
  for(const c of courses)references(c.data.lessons.map(l=>l.article_slug),articleSlugs,c.filePath||c.id);
  for(const a of articles)references([a.data.course_slug],courseSlugs,a.filePath||a.id);
  return records;
}
