import { parse } from 'yaml';
import { z } from 'astro:content';
import reviewed from '../data/under-review.yaml?raw';
import { identifiers, slug } from './validate';
import { preview } from './visibility';

const schema=z.array(z.object({
  id:slug,
  title:z.string().trim().min(1),
  authors:z.array(z.string().trim().min(1)).min(1),
  preprint_url:z.string().url().startsWith('https://').optional(),
  draft:z.boolean()
}).strict());

export async function getUnderReview(){
  const records=schema.parse(parse(reviewed));
  if(preview){
    const fixture=await import('../../tests/preview/under-review.yaml?raw');
    records.push(...schema.parse(parse(fixture.default)));
  }
  identifiers(records.map(m=>m.id),'under-review.yaml');
  return records.filter(m=>preview || !m.draft);
}
