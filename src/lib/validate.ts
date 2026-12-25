import { z } from 'astro:content';

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const optionalText = text.nullish();
const year = z.number().int().min(1000).max(9999).nullable();
const date = z.string().date();
const https = z.string().url().startsWith('https://');
const paper = z.object({
  id:text, slug, title:text, authors:z.array(z.object({name:text,orcid:optionalText})),
  year, venue:text.nullable(), doi:text.nullable(), published:date.nullish(),
  full_text:https.nullish(), code_url:https.nullish(), dataset_url:https.nullish(), summary:optionalText, contribution:optionalText, draft:z.boolean()
});
const grantDate = z.union([date,z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/)]).nullable().default(null);
const grant = z.object({
  id:text,title:text,funder:text.nullable(),award_year:year,award_number:optionalText,role:text.nullable(),
  title_url:https.nullish(),evidence_url:https.nullish(),start_date:grantDate,end_date:grantDate,status_override:optionalText,
  public_amount:z.number().nonnegative().nullish(),currency:optionalText,project_slug:slug.nullish(),
  paper_ids:z.array(text),orcid_put_code:optionalText,draft:z.boolean()
}).refine(g=>!g.start_date||!g.end_date||g.start_date.slice(0,g.end_date.length)<=g.end_date,'Grant dates out of order')
.refine(g=>g.public_amount==null||!!g.currency,'Public amount needs a currency');
const award=z.object({
  id:text,title:text,year,organization:text.nullable(),event:optionalText,start_date:date.nullish(),end_date:date.nullish(),recipients:z.array(text),paper_id:optionalText,
  evidence_url:https.nullish(),show_on_home:z.boolean(),draft:z.boolean()
}).refine(a=>!a.start_date||!a.end_date||a.start_date<=a.end_date,'Award dates out of order')
.refine(a=>a.draft || (a.year!==null && !!a.organization),'Reviewed awards need a year and issuer');
export const recordSchema=z.object({papers:z.array(paper),grants:z.array(grant),awards:z.array(award),selectedIds:z.array(text)});
export function identifiers(values:string[],source:string){
  const known=new Set<string>();
  for(const value of values){
    if(known.has(value))throw new Error(source+': duplicate '+value);
    known.add(value);
  }
  return known;
}
export function references(values:(string|null|undefined)[],known:Set<string>,source:string){
  for(const value of values) if(value && !known.has(value))throw new Error(source+': missing '+value);
}
