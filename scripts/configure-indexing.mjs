import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';

// Vite's production mode also builds preview deployments. Only the hosting
// environment may enable indexing; local/preview builds remain restricted.
export function configureIndexing(directory,environment){
 const production=environment==='production';
 const directive=production?'index,follow':'noindex,nofollow';
 const meta=`<meta name="robots" content="${directive}"/>`;
 const robotsMeta=/<meta\b(?=[^>]*\bname\s*=\s*["']robots["'])[^>]*>/gi;
 let count=0;
 function visit(folder){
  for(const entry of readdirSync(folder,{withFileTypes:true})){
   const file=join(folder,entry.name);
   if(entry.isDirectory())visit(file);
   else if(entry.isFile()&&entry.name.endsWith('.html')){
    const html=readFileSync(file,'utf8');
    const updated=robotsMeta.test(html)?html.replace(robotsMeta,meta):html.replace(/<\/head>/i,meta+'</head>');
    robotsMeta.lastIndex=0;
    if(updated===html&&!html.includes(meta))throw new Error(`Cannot configure indexing: ${file}`);
    writeFileSync(file,updated);
    count++;
   }
  }
 }
 visit(directory);
 if(!count)throw new Error('No built HTML pages found for indexing configuration.');
 writeFileSync(join(directory,'robots.txt'),`User-agent: *\n${production?'Allow':'Disallow'}: /\n`);
 return {production,htmlPages:count};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const result=configureIndexing(resolve('dist'),process.env.VERCEL_ENV);
 console.info(`[indexing] ${result.production?'production: allowed':'preview/local: blocked'} (${result.htmlPages} HTML pages)`);
}
