import {cpSync,copyFileSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {stories} from './stories.mjs';

cpSync('public','dist',{recursive:true});
for (const file of ['three.module.min.js','three.core.min.js']) {
  copyFileSync('node_modules/three/build/'+file,'dist/'+file);
}
copyFileSync('node_modules/three/LICENSE','dist/three-LICENSE.txt');

const site = process.env.PORTFOLIO_ORIGIN || 'https://liferacer.dev';
const html = readFileSync('public/index.html','utf8').replaceAll('https://binyam-portfolio-kohl.vercel.app',site);
writeFileSync('dist/index.html',html);
const urls = [site+'/'];
for(const story of stories){
  const url=site+'/'+story.path+'/';
  urls.push(url);
  const title=story.title+' | Binyam Getachew';
  const schema = {
    '@context':'https://schema.org','@type':'Article',headline:story.title,
    description:story.description,mainEntityOfPage:url,
    author:{'@type':'Person',name:'Binyam Getachew',url:site+'/'}
  };
  const content = story.sections.map(([heading,...paragraphs])=>
    '<section><h2>'+heading+'</h2>'+paragraphs.map(text=>'<p>'+text+'</p>').join('')+'</section>'
  ).join('\n');
  const links = story.links.map(([label,href])=>'<a href="'+href+'">'+label+' ↗</a>').join('');
  const related=stories.filter(item=>item!==story).map(item=>'<a href="/'+item.path+'/">'+item.title+' ↗</a>').join('');
  const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title>
<meta name="description" content="${story.description}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${story.description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/images/preview.jpg">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="/style.css">
<link rel="icon" href="/brand.png">
<script type="application/ld+json">${JSON.stringify(schema)}</script>
</head>
<body class="story">
<header class="scrolled"><a class="brand" href="/" aria-label="Binyam Getachew home"><img src="/brand.png" width="40" height="40" alt=""></a>
<nav><a href="/#experience">Experience</a><a href="/#work">Projects</a></nav>
<a class="social" href="/#contact">Contact ↗</a></header>
<main>
<article>
<a class="label" href="/">Binyam Getachew · Engineering Lead</a>
<h1>${story.title}<span class="accent">.</span></h1>
<p class="lead">${story.intro}</p>
${content}
<div class="links">${links}</div>
</article>
<aside><h2>More of my work</h2>${related}</aside>
</main>
<footer><a href="/">Portfolio ↗</a><a href="https://www.linkedin.com/in/binyam-getachew-92803b197/">LinkedIn ↗</a><a href="https://github.com/liferacer23">GitHub ↗</a></footer>
</body>
</html>`;
  mkdirSync('dist/'+story.path,{recursive:true});
  writeFileSync('dist/'+story.path+'/index.html',page);
}
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n');
writeFileSync('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(url=>'<url><loc>'+url+'</loc></url>').join('\n')+'\n</urlset>\n');
