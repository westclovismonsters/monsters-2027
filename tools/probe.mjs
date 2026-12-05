const r=await fetch('https://form.jotform.com/262045909806159',{headers:{'user-agent':'Mozilla/5.0'}});
const h=await r.text();const out=[];
const idx=[...h.matchAll(/<span class="form-product-item /g)].map(m=>m.index);out.push('items '+idx.length);
for(const k of [0,idx.length-1]){const a=idx[k],b=idx[k+1]||a+8000;out.push('=== item '+k+'\n'+h.slice(a,Math.min(b,a+9000)).replace(/[\w.+-]+@[\w-]+\.[\w.]+/g,'[email]').replace(/\n\s+/g,'\n'));}
const fs=await import('fs');fs.mkdirSync('probe',{recursive:true});fs.writeFileSync('probe/out2.txt',out.join('\n\n'));
