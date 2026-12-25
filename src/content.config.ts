import {defineCollection,z} from 'astro:content';
import {glob} from 'astro/loaders';
const slug=z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date=z.string().date();
const url=z.string().refine(s=>!/[\\\s]/.test(s) && (/^\/(?!\/)/.test(s) || /^https:\/\//.test(s)));
const common={slug,title:z.string().min(1),draft:z.boolean(),summary:z.string().default('')};
const lessons=z.array(z.object({id:slug,title:z.string(),language:z.string(),youtube_id:z.string().regex(/^[A-Za-z0-9_-]{11}$/).nullish(),transcript:url.nullish(),article_slug:slug.nullish(),resources:z.array(z.object({label:z.string(),type:z.string(),url})).default([])})).refine(items=>new Set(items.map(i=>i.id)).size===items.length,'Duplicate lesson IDs');
function loader(name: string) {
  if (import.meta.env.DEV && process.env.PORTFOLIO_PREVIEW === '1') {
    return glob({
      base: process.cwd(),
      pattern: [`src/content/${name}/**/*.md`, `tests/preview/${name}/**/*.md`],
    });
  }
  return glob({ base: `./src/content/${name}`, pattern: '**/*.md' });
}
export const collections={
research:defineCollection({loader:loader('research'),schema:z.object({...common,theme:z.string(),status:z.string(),paper_ids:z.array(z.string()).default([]),grant_ids:z.array(z.string()).default([])})}),
teaching:defineCollection({loader:loader('teaching'),schema:z.object({...common,category:z.enum(['University courses','Summer training','Workshops','Talks']).default('University courses'),resources:z.array(z.object({label:z.string(),url})).default([]),term:z.string().nullish(),institution:z.string().nullish(),role:z.string().nullish(),topics:z.array(z.string()).default([]),lessons})}),
blog:defineCollection({loader:loader('blog'),schema:z.object({...common,published:date,updated:date.nullish(),topics:z.array(z.string()).default([]),course_slug:slug.nullish()}).refine(p=>!p.updated||p.updated>=p.published,'Revision precedes publication')})
};
