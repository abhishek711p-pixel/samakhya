import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const preview=process.argv.includes('--preview');
const publicRoot=path.join(root,preview?'dist':'public');
const pagesRoot=path.join(root,preview?'dist/pages':'pages');
const manifest=JSON.parse(await readFile(path.join(pagesRoot,'manifest.json'),'utf8'));
const portFlag=process.argv.indexOf('--port');
const port=Number(process.env.PORT||(portFlag>=0?process.argv[portFlag+1]:5173));
// Index query variants once. Ignore unrelated tracking parameters in requests.
const variants = new Map();
for (const [route, file] of Object.entries(manifest)) {
 const url = new URL(route, 'http://localhost');
 if (!url.search) continue;
 const entries = variants.get(url.pathname) || [];
 entries.push({params:[...url.searchParams], file});
 variants.set(url.pathname, entries);
}
function resolvePage(pathname, search) {
 const normalized = pathname.endsWith('/') ? pathname : pathname + '/';
 const params = new URLSearchParams(search);
 const match = variants.get(normalized)?.find(entry =>
  entry.params.every(([key, value]) => params.get(key) === value));
 return match?.file || manifest[normalized];
}
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif','.woff2':'font/woff2','.json':'application/json'};
const server=http.createServer(async(req,res)=>{
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
  const url=new URL(req.url,'http://localhost');
  const pathname=decodeURIComponent(url.pathname);
  let file;
  if(pathname==='/'||pathname==='/index.html')file=path.join(preview?publicRoot:root,'index.html');
  else{
   const page=resolvePage(pathname,url.search);
   if(page)file=path.join(pagesRoot,page);
   else{
    file=path.resolve(publicRoot,'.'+pathname);
    if(!file.startsWith(publicRoot+path.sep)){res.writeHead(403).end();return}
   }
  }
  const info=await stat(file);
  if(!info.isFile()){res.writeHead(404).end('Not found');return}
  const data=await readFile(file);
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
  res.end(req.method==='HEAD'?undefined:data);
 }catch{res.writeHead(404).end('Not found')}
});
server.listen(port,'127.0.0.1',()=>console.log('Samkhya Studio running at http://localhost:'+port));
server.on('error',e=>{console.error(e.message);process.exitCode=1});
