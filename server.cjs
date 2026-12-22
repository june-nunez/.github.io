const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const adapters=require('./adapters.cjs');
const types={'.css':'text/css','.html':'text/html','.js':'text/javascript','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'};
const api={
 arcade:()=>['https://www.freetogame.com/api/games?platform=browser'],
 travel:()=>['https://api.travelriskapi.com/api/v1/countries?limit=250',{'X-API-Key':process.env.TRAVEL_RISK_API_KEY}],
 shop:q=>['https://api.buywhere.ai/v1/products/search?country_code=SG&limit=12&q='+encodeURIComponent(q||'headphones'),{Authorization:'Bearer '+process.env.BUYWHERE_API_KEY}],
 menu:()=>['https://healthyfastfood.org/api/v1/menus/five-guys'],
 cook:q=>['https://racion.app/api/recipes?country=DE&lang=en&limit=12&q='+encodeURIComponent(q||'chicken')]
};
http.createServer(async(req,res)=>{
 const reply=(s,v,t='text/plain')=>{res.writeHead(s,{'Content-Type':t,'Cache-Control':'no-store'});res.end(v)};
 if(req.method!=='GET')return reply(405,'GET only');
 const u=new URL(req.url,'http://localhost');
 const file=u.pathname==='/'?'/index.html':u.pathname;
 if(file.startsWith('/api/')){
  const id=file.slice(5);
  if(!Object.hasOwn(api,id))return reply(404,'Unknown project');
  if((id==='travel'&&!process.env.TRAVEL_RISK_API_KEY)||(id==='shop'&&!process.env.BUYWHERE_API_KEY))return reply(503,'Key required');
  try{
   const [endpoint,headers]=api[id]((u.searchParams.get('q')||'').slice(0,80));
   const r=await fetch(endpoint,{headers,signal:AbortSignal.timeout(11000),redirect:'error'});
   if(!r.ok)throw Error(r.status);
   return reply(200,JSON.stringify(adapters[id](await r.json())),'application/json');
  }catch{return reply(502,'Provider unavailable')}
 }
 if(!/^\/(index\.html|(?:assets|projects)\/[a-zA-Z0-9_./-]+)$/.test(file)||file.includes('..'))return reply(404,'Missing');
 const type=types[path.extname(file)];
 if(!type)return reply(404,'Missing');
 fs.readFile(path.join(__dirname,file),(err,b)=>err?reply(404,'Missing'):reply(200,b,type));
}).listen(4173,'127.0.0.1',()=>console.log('http://127.0.0.1:4173'));
