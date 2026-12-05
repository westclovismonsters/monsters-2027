const r=await fetch('https://form.jotform.com/262045909806159',{headers:{'user-agent':'Mozilla/5.0'}});
const h=await r.text();
const out=[];out.push('status '+r.status+' len '+h.length);
const cls=[...new Set([...h.matchAll(/class="([^"]*product[^"]*)"/gi)].map(m=>m[1]))].slice(0,60);out.push('CLASSES\n'+cls.join('\n'));
for(const k of ['"products"','productList','form-product-item','data-price','pasillaskeyla','Fall Wear','"category"','categories']){const i=h.indexOf(k);out.push('=== '+k+' @'+i+'\n'+(i<0?'':h.slice(Math.max(0,i-600),i+1400).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'[email]')));}
const fs=await import('fs');fs.mkdirSync('probe',{recursive:true});fs.writeFileSync('probe/out.txt',out.join('\n\n'));
