import {writeFile} from 'node:fs/promises';

export function sitemap(site,base){
  return {
    name:'portfolio-sitemap',
    hooks:{
      'astro:build:done':async({dir,pages})=>{
        if(!site) return;
        const root=new URL(base.replace(/\/$/,'')+'/',site);
        const urls=pages.filter(page=>!/^\/?404(?:\.html|\/)?$/.test(page.pathname)).map(page=>{
          const url=new URL(page.pathname.replace(/^\//,''),root);
          return '<url><loc>'+url.href.replaceAll('&','&amp;')+'</loc></url>';
        });
        await writeFile(new URL('sitemap.xml',dir),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('')+'</urlset>');
      }
    }
  };
}
