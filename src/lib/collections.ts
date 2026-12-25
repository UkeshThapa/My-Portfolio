import {getCollection} from 'astro:content';
import {preview,today} from './visibility';
export const getVisibleProjects=()=>getCollection('research',({data})=>preview||!data.draft);
export const getVisibleCourses=()=>getCollection('teaching',({data})=>preview||!data.draft);
export const getVisibleArticles=()=>getCollection('blog',({data})=>(preview||!data.draft)&&data.published<=today);
