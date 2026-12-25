import {existsSync} from 'node:fs';
import {join} from 'node:path';
import { z } from 'astro:content';
import { localUrl } from './links';
import { checkData } from './check-data';
export type Author = { name: string; orcid?: string | null }
export type Paper = {
  id: string; slug: string; title: string; authors: Author[]
  year: number | null; venue: string | null; doi: string | null
  published?: string | null; full_text?: string | null; code_url?: string | null; dataset_url?: string | null
  summary?: string | null; contribution?: string | null; draft: boolean
}
export type Grant = {
  id: string; title: string; funder: string | null; award_year: number | null
  award_number?: string | null; role: string | null
  title_url?: string | null
  evidence_url?: string | null
  start_date: string | null; end_date: string | null
  status_override?: string | null; public_amount?: number | null
  currency?: string | null; project_slug?: string | null
  paper_ids: string[]; orcid_put_code?: string | null; draft: boolean
}
export type Award = {
  id: string; title: string; year: number | null; organization: string | null
  start_date?: string | null; end_date?: string | null
  event?: string | null; recipients: string[]; paper_id?: string | null
  evidence_url?: string | null; show_on_home: boolean; draft: boolean
}
export type Portfolio = {
  papers: Paper[]; selectedIds: string[]; grants: Grant[]; awards: Award[]
  lastSync: string | null; today: string; preview: boolean
}
import { parse } from 'yaml';
import publications from '../data/generated/publications.json';
import grantYaml from '../data/grants.yaml?raw';
import meta from '../data/generated/meta.json';
import awardYaml from '../data/awards.yaml?raw';
import highlights from '../data/highlights.yaml?raw';
import cv from '../data/cv.yaml?raw';
import profile from '../data/profile.yaml?raw';
import { preview, today } from './visibility';
import { grantStatus } from './grants';
export { grantStatus };
export type CVEntry = { title:string; organization?:string; dates?:string; description?:string };
type CV = { education:CVEntry[]; appointments:CVEntry[]; teaching:CVEntry[]; service:CVEntry[]; skills:string[]; pdf_path:string|null; pdf_updated:string|null };
type Profile = {teaching_subjects:string[]; name:string; last_updated_year?:number; tagline:string; intro:string; portrait:string|null; links:{label:string;url:string}[]};
export function getProfile(): Profile {
  const data: Profile = z.object({
    name:z.string().min(1),last_updated_year:z.number().int().min(1000).max(9999).optional(),tagline:z.string(),intro:z.string(),portrait:z.string().nullable(),
    teaching_subjects:z.array(z.string().min(1)).default([]),
    links:z.array(z.object({label:z.string().min(1),url:z.string().url().refine(url=>url.startsWith('https://')||url.startsWith('mailto:'))}))
  }).parse(parse(profile));
  if (data.portrait) localUrl(data.portrait);
  if (preview && !data.intro) data.intro = 'I study how machine learning models interpret medical images and physiological signals. I’m interested in what a model can learn when the evidence it has is incomplete.';
  return data;
}
export function getCV(): CV { return parse(cv); }
export function getCVDownload() {
  const cv = getCV();
  return cv.pdf_path && cv.pdf_updated && existsSync(join(process.cwd(),'public',cv.pdf_path))
    ? localUrl(cv.pdf_path) : null;
}
export async function getPortfolio(): Promise<Portfolio> {
  const input = {
    papers:[...publications] as Paper[], grants:(parse(grantYaml) ?? []) as Grant[],
    awards:parse(awardYaml) as Award[], selectedIds:parse(highlights).publication_ids as string[]
  };
  if (preview) {
    const sample=(await import('../../tests/preview/records.json')).default;
    input.papers.push(...sample.papers);
    input.grants.push(...sample.grants);
    input.awards.push(...sample.awards);
    input.selectedIds.push(...sample.selectedIds);
  }
  const records = await checkData(input);
  const papers = (records.papers as Paper[]).filter(p => preview || !p.draft);
  const grants = (records.grants as Grant[]).filter(g => preview || !g.draft);
  const awards = (records.awards as Award[]).filter(a => preview || !a.draft);
  grants.forEach(g => grantStatus(g,today));
  return {papers,grants,awards,selectedIds:(records.selectedIds as string[]).filter(id=>papers.some(p=>p.id===id)),preview,today,lastSync:meta.last_sync};
}
