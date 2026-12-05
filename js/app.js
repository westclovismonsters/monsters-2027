{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LOGO='assets/logo.png';
const NAV=[['home','Home'],['register','Registration'],['nsid','NSID Docs'],['rosters','Rosters'],['schedule','Schedule'],['uniforms','Uniform Fittings'],['combine','Combine Scores'],['volunteer','Volunteers & Snacks'],['store','Tickets & Passes'],['chats','Chats'],['merch','Merch'],['sponsors','Sponsors'],['contact','Contact'],['account','Account'],['admin','Board Admin']];
const IC={home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>',
register:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v3H9zM9 11h6M9 15h4"/>',
store:'<path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
volunteer:'<path d="M12 20s-7-4.4-7-9.6A4 4 0 0 1 12 8a4 4 0 0 1 7 2.4C19 15.6 12 20 12 20z"/>',
schedule:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
rosters:'<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.2c1.8.8 3 2.9 3 5.8"/>',
combine:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 2.5h4M18.5 6.5l1.5-1.5"/>',
uniforms:'<path d="M8.5 3.5 3 6.5l2 4.5 3-1.2V20.5h8V9.8l3 1.2 2-4.5-5.5-3c-.6 1.6-2 2.6-3.5 2.6s-2.9-1-3.5-2.6z"/>',
chats:'<path d="M4 5h16v11H10l-6 4z"/>',
nsid:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13l2 2 4-4"/>',
merch:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
attendance:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
web:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
cart:'<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.6l2.4 11.2h11.2l2-8H6.3"/>',
ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/>',
fb:'<path d="M15.5 3.5h-2.5a4 4 0 0 0-4 4v3H6.5v3.5H9v7h3.5v-7H15l.5-3.5h-3V8a1 1 0 0 1 1-1h2z"/>',
lf:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
sponsors:'<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>',
contact:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
back:'<path d="M15 5l-7 7 7 7"/>',
account:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
admin:'<path d="M12 3l8 3v6c0 4.6-3.4 8.4-8 9-4.6-.6-8-4.4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'};
const ico=(k,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const TILES=[['register','Registration'],['nsid','NSID Docs'],['rosters','Rosters'],['schedule','Schedule'],['uniforms','Uniform Fittings'],['combine','Combine Scores'],['volunteer','Volunteers & Snacks'],['store','Tickets & Passes'],['sponsors','Sponsors'],['chats','Chats'],['merch','Merch'],['contact','Contact']];
const TABS=[['home','Home'],['schedule','Schedule'],['rosters','Rosters'],['_slot','Open Slot'],['chats','Chats']];
// 2026 season data (from the 2026 Season At-A-Glance and sign-up sites), used for testing.
const ATTEND='https://script.google.com/macros/s/AKfycbztBKXQSnrEXbaYlD-5bPOkwzhYEi8AOVi9GFuZag6vGp-_HbhKeTAQO0lU3S7mVyKO/exec';
const ATTEND_BACKUP='https://westclovismonsters.github.io/Attendance/attendance.html';
const NSID_DOCS=['Birth Certificate','School Report Card','Sports Physical','Insurance Card','Headshot'];
const NSID_HINT={0:'Must be a photo or scan of the original. Make sure all 4 corners of the document are in the frame.',1:'Must be from 2025-2026 School Year. Needs to have the school year, child name, and child grade visible.',2:'Must be valid through Dec 1, 2026.',4:'Must be on a plain background. No hats or sunglasses. Must include full shoulders, and have a shirt on.'};
const NF={};
const nsidKids=()=>MY_KIDS&&MY_KIDS.length?MY_KIDS.map(a=>({name:a.first_name+' '+a.last_name,team:a.division+(a.division==='Cheer'?'':' · Football'),files:NF[a.id]||(NF[a.id]={}),real:a})):NSID_KIDS;
const hsRow=a=>{const ph=a.headshot_path&&HEADSHOTS[a.headshot_path];const u=(st.up||{})[a.id];
 return `<div class="doc"><div class="dn"><b>Headshot</b><em class="hint">${NSID_HINT[4]}</em>${u==='busy'?'<small>Uploading…</small>':u==='err'?'<small style="color:#ff8f8f">Upload didn\'t work. Please try again.</small>':u==='ok'?'<small style="color:var(--ok)">Saved. It\'s on the roster now.</small>':''}</div><div class="hsact">${ph?`<img class="hsthumb" src="${ph}" alt="">`:''}<label class="btn ${ph?'ghost':''} sm">${ph?'Replace':'Upload'}<input type="file" accept="image/*" data-hs="${a.id}" hidden${u==='busy'?' disabled':''}></label></div></div>`};
const NSID_KIDS=[{name:'Jordan Sample',team:'Junior · Football',files:{}},{name:'Ava Sample',team:'Peewee · Cheer',files:{}}];
const MI='https://www.jotform.com/uploads/pasillaskeyla/form_files/';
// Keyla Creates merch (read from her Jotform, 2026-12-05). [category, name, detail, from price, sizes, image]
const MERCH_ITEMS=[
['Fall Wear','Monsters Hoodie','Gildan · Maroon',32,'Youth XS–Adult 3XL',MI+'monsters_1_a232fb870ee5575bc5b13856dd589809.png'],
['Fall Wear','Monsters Zip-Up','Gildan · Black',40,'Youth XS–Adult 3XL',MI+'monsters_294_864dff0754b3b47ff7b74b47d4d2d36e.jpg'],
['Fall Wear','Monsters Crewneck','Gildan · Black',30,'Youth XS–Adult 3XL',MI+'monsters_297_a46d295b6a2ce8c656bc18474e966bc2.jpg'],
['Fall Wear','Monsters Crewneck','Gildan · Ash',30,'Adult XS–3XL',MI+'monsters_296_0eeecc831b69ad578e9125a359a6ee73.jpg'],
['Fall Wear','Monsters Hoodie','Gildan · Black',32,'Youth XS–Adult 3XL',MI+'monsters_0b3514c9a54e66de623a154a05c2e7d6.jpg'],
['Fall Wear','Monsters Youth Crewneck','Gildan · Sport Grey',30,'Youth XS–XL',MI+'monsters_5_e45eb4007de8d96a194cc0b3ef178b34.png'],
['Apparel','Monsters RISE Tee','Comfort Colors',25,'Youth XS–Adult 3XL',MI+'monsters_7_8adab871b2e86ac1ff90be21d7f4084b.png'],
['Apparel','Monsters Football Tee','Gildan',25,'Youth XS–Adult 3XL',MI+'monsters_5_8cffec68f6e20ae569f9d7458ba7124f.png'],
['Apparel','Monsters Football Tee','Gildan',25,'Youth XS–Adult 3XL',MI+'8_8779b1146775a318f38b60107c3639cf.png'],
['Apparel','Monsters Football Tee','Bella+Canvas',25,'Youth XS–Adult 3XL',MI+'monsters_16_9f1c4aadb9996a73b24057c39c623de7.png'],
['Apparel','Monsters Football Tee','Gildan',25,'Youth XS–Adult 3XL',MI+'monsters_6_9d2f3a05aaa77aa28eec41c142c89bef.png'],
['Apparel','Monsters 2 Tee','Gildan',25,'Youth XS–Adult 3XL',MI+'monsters_17_4378a1b7b19d47bff3ea9bfa8405f7c0.png'],
['Apparel','Monsters Football Tee','Gildan',25,'Youth XS–Adult 3XL',MI+'monsters_13_2ef922170eb3c7884929cdbff82c44b6.png'],
['Apparel','Monsters Rhinestone Tee','Gildan',28,'Youth XS–Adult 3XL',MI+'untitled_design_9437dc3f5dc37f6501ba474362539c0f.png'],
['Apparel','Monsters Tee','Gildan',25,'Youth XS–Adult 3XL',MI+'monsters_10_d120047717fa2e76fc12c26f383591d5.png'],
['Apparel','Monsters Cheer Tee','Gildan',25,'Youth XS–Adult 3XL',MI+'8_2_b6404452ba2b35cd49d4bb2575f5e6be.png'],
['Apparel','Monsters Cheer Tee','Comfort Colors',25,'Youth XS–Adult 3XL',MI+'monsters_9_6e1699b2a76d8f21ed361a9612d91829.png'],
['Apparel','Monsters Cheer Tee','Bella+Canvas',25,'Youth XS–Adult 3XL',MI+'monsters_11_a68c391096017202b7b57d294dd893d3.png'],
['Hats','Monsters Hat','Snapback',25,'One size',MI+'img_9126_8b6f3072aa12a4dca8f930d471edaa59.jpg'],
['Hats','Monsters Puff Hat','Black/Khaki Snapback',30,'One size',MI+'img_9197_e431c38812c2f54dc61ddb6c7dca9903.jpg'],
['Hats','Monsters Hat','Snapback',25,'One size',MI+'c64aef6d_349f_4596_9d32_a5db4298f3d4_877e1761656f37d9155a558b43929098.png'],
['Hats','Monsters Hat','Snapback',25,'One size',MI+'img_9831_89782333a5a4c736aefa3de3e7f8ff90.jpg'],
['Hats','Monsters Puff Hat','Snapback',30,'One size',MI+'img_2873_da6465d3013392288293dc1f847d6d11.jpg'],
['Hats','Monsters Hat','Neutral/Black Snapback',25,'One size',MI+'img_2874_78c6213c4073cd33a45306d127fed130.jpg'],
['Hats','Monsters Puff Hat','White/Maroon Snapback',30,'One size',MI+'img_2879_783f3d697c92869f398eb08e8f3d52e6.jpg'],
['Hats','Monsters Hat','Neutral/Black Snapback',30,'One size',MI+'img_2876_b5a79ea53d13398f33399f0acf598b40.jpg']];
// Contact form delivery: Apps Script web app deployed under the Monsters Gmail (see apps-script/contact.gs). Empty = not connected yet.
// Square checkout: Apps Script web app (apps-script/square-checkout.gs). Empty until deployed.
const CHECKOUT_URL='https://script.google.com/macros/s/AKfycbzxWn-wLMe2DpV9rInKzDB02IucDqxthhNXQBw-mHjgU-625O003s9W7x17HxuB1AKUQw/exec';
const CONTACT_URL='https://script.google.com/macros/s/AKfycbyTBv5HTc-PPa32LAN7ZkOAprmhFH483wx-I5eoIuki6eZYq4UCOYF48GvnvTWz8Qs7/exec';
const CONTACT_TOPICS=['General','Registration','Payments & Refunds','Volunteering','Uniforms & Equipment','NSID Docs','Sponsorship & Fundraising','Coaching Interest','Feedback','Concern'];
const szTitle=x=>x.replace(/\b(YOUTH|ADULT|ONE SIZE)\b/g,w=>w[0]+w.slice(1).toLowerCase());
let MERCH_CATS=['All','Fall Wear','Apparel','Hats'];
// Daily-synced copy of Keyla's form (tools/sync-merch.mjs). Falls back to the list above if missing.
fetch('data/merch.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(d=>{if(!d||!Array.isArray(d.items)||d.items.length<5)return;
 MERCH_ITEMS.length=0;const tc=t=>t.replace(/(^|[\s-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());d.items.forEach(x=>MERCH_ITEMS.push([x.cat,tc(x.name),x.desc,x.price,x.sizes.length?szTitle(x.sizes[0])+(x.sizes.length>1?'–'+szTitle(x.sizes[x.sizes.length-1]):''):'One size',x.img,x.sizes.length>0||x.varies]));
 if(Array.isArray(d.categories))MERCH_CATS=['All',...d.categories];if(route==='merch')render()}).catch(()=>{});
// Sponsors: placeholders until Kassidee sends the real list and tiers. [tier, name, logo url or '', link or '']
const SPONSOR_TIERS=['Impact Sponsorship', 'Premier Partner', 'Program Partner', 'Community Sponsor', 'Sponsor-a-Monster','Friends of the Monsters'];
const SPONSORS=[['Impact Sponsorship','Rabara Memorial','assets/sponsors/rabara-memorial.png','https://rabaramemorial.com/','Scoreboard Sponsor','https://www.instagram.com/rabaramemorial/'],['Premier Partner','WaterTech','assets/sponsors/water-tech.png','https://watertechinc.net/','','','https://www.facebook.com/watertechincorporated/'],['Premier Partner','Bring the Juice','assets/sponsors/bring-the-juice.png','https://www.bringthejuice.net/','','https://www.instagram.com/bringthejuicepod/',''],['Premier Partner','DoorDash','assets/sponsors/doordash.png','https://www.doordash.com','','https://www.instagram.com/doordash/'],['Program Partner','Fagundes Bros. Dairy','assets/sponsors/fagundes-bros-dairy.png','http://fagundes.net/','','',''],['Program Partner','Lakos Filtration Solutions','assets/sponsors/lakos-filtration.png','https://www.lakos.com/','','',''],['Program Partner','Rao Dermatology','assets/sponsors/rao-dermatology.png','https://www.raodermatology.com/','','https://www.instagram.com/raodermatology_ca/',''],['Program Partner','Suite One Real Estate','assets/sponsors/suite-one-real-estate.png','https://www.suiteoneproperties.com/','','https://www.instagram.com/suiteonerealestateservices/',''],['Program Partner','Guardian Mobile Shredding','assets/sponsors/guardian-mobile-shredding.png','https://www.guardianmobileshredding.com/','','',''],['Program Partner','J&M Barton Financial','assets/sponsors/jm-barton-financial.png','https://www.yelp.com/biz/j-and-m-barton-financial-lodi','','',''],['Program Partner','Wallace & Smith General Contractors','assets/sponsors/wallace-smith.png','https://wallacesmith.com/','','',''],['Community Sponsor','Clovis Truck Center','assets/sponsors/clovis-truck-center.png','https://www.clovistruckcenter.com/','','','https://www.facebook.com/profile.php?id=61566783907835'],['Friends of the Monsters','Michael McDonald Sr.','','',''],['Friends of the Monsters','Roland M Roos & Heidi M Roos','','',''],['Friends of the Monsters','Chad & Lawana Daniels','','',''],['Friends of the Monsters','Leonides A Moreno','','',''],['Friends of the Monsters','Hernandez Family','','',''],['Friends of the Monsters','Grim Family','','',''],['Sponsor-a-Monster','Clearbrook Farms Inc','assets/sponsors/clearbrook-farms.png','https://clearbrookfarms.com/','','https://www.instagram.com/clearbrookfarms',''],['Sponsor-a-Monster','Eye-Q','assets/sponsors/eye-q.png','https://eyeqvc.com/','','https://www.instagram.com/EYEQfresno/',''],['Sponsor-a-Monster','Sagaser, Watkins & Wieland PC','assets/sponsors/sagaser-watkins-wieland.png','https://www.sagaserlaw.com/','','','https://www.facebook.com/SagaserWatkinsWielandPC'],['Sponsor-a-Monster','Gleim Crown Pump','assets/sponsors/gleim-crown-pump.png','https://gleimcrown.com/','','','']];
// Packages from "2026 Monsters Sponsorship Packages" PDF.
const SPONSOR_PKGS=[['Community Sponsor','$250+',['Business name or logo on Monsters website','Group social media sponsor recognition post','Logo on home game sponsor banner (small)']],
['Program Partner','$500+',['Business name or logo on Monsters website','One dedicated social media thank-you post','Logo on home game sponsor banner (medium)','Verbal recognition during home games']],
['Premier Partner','$1,000+',['Business name or logo on Monsters website','Two dedicated social media recognition posts','Logo on home game sponsor banner (large)','Verbal recognition during home games','Two Home Game Superfan Season Passes']],
['Sponsor-a-Monster','$400',['Covers one athlete’s full 2026 season','Recognition as the Official Athlete Sponsor','Business name or logo on the Monsters website','Sponsor spotlight on Monsters social media','Logo placement on our Home Game Sponsor Banner']]];
const IMPACT_OPPS=[['Uniform Title Sponsor','$5,000'],['Cheer Gear Sponsor','$5,000'],['Scoreboard Sponsor','$4,000','Rabara Memorial'],['Helmet Safety Sponsor','$3,000'],['Gameday Sound Sponsor','$3,000']];
const MERCH='https://pci.jotform.com/form/262045909806159';
const SIGNUPS='https://westclovismonsters.github.io/signups-2026/Signup/signup.html';
const COMBINE='https://monsters-combine-2026.vercel.app/parent';
const EVENTS=[
 ['2026-02-28','Early Registration Opens','Registration'],['2026-03-01','Registration Opens','Registration'],
 ['2026-06-06','Monsters Combine & Cheer Showcase','Event'],
 ['2026-07-13','Voluntary Football Practice Begins','Practice','6–8p · Lincoln Elementary'],
 ['2026-07-18','Monsters After Dark','Event','6–10p · Parents only · $$'],
 ['2026-07-19','National Sports ID Due','Deadline','By midnight'],
 ['2026-07-21','Cheer Practice Begins','Practice','6–7:30p · Lincoln Elementary'],
 ['2026-07-27','Regular Season Football Practice Begins','Practice','6–8p · No pads'],
 ['2026-07-28','Mandatory Parent Meeting','Event','6–7p · Lincoln Elementary MPR'],
 ['2026-08-01','Cheer Clinic','Event','10a–12p · Central High School'],
 ['2026-08-03','Full Pads Football Practice Begins','Practice','6–8p'],
 ['2026-08-17','First Day of School (CUSD)','Practice','No more Monday or Friday practices'],
 ['2026-08-22','GODYFL League Carnival','Event'],
 ['2026-08-29','@ Madtown Mayans','Away game'],
 ['2026-09-05','Bye Week','Bye','No game'],
 ['2026-09-12','vs Clovis Sharks','Home game'],
 ['2026-09-12','Fresno State Tailgate','Event','7:30p · Bulldog Stadium · $$'],
 ['2026-09-19','vs Clovis Stampede','Home game'],
 ['2026-09-26','@ Sanger Tribe','Away game'],
 ['2026-10-03','@ Fresno Miners','Away game'],
 ['2026-10-10','vs Clovis Clash','Home game'],
 ['2026-10-17','vs Madera Titans','Home game','Senior Night'],
 ['2026-10-24','@ Dinuba Trojans','Away game'],
 ['2026-10-31','Playoffs: Wildcard','Playoffs'],
 ['2026-11-07','Playoffs: Semi-Finals','Playoffs'],
 ['2026-11-14','Playoffs: Championship','Playoffs'],
 ['2026-11-21','Cheer Competition','Event']];
// 2026 game details (from the 2026 Game Day Details graphics). tm rows are [Peewee, Junior, Senior]; '' = none.
const VO=['Valley Oak Elementary','465 E Champlain Dr, Fresno, CA 93730'];
const BLK='All black',CRD='Cardinal jersey, black pants and socks';
const VON=['Free for Super Fan Season Pass holders','Vendors on site: Me-N-Eds, taco truck, Spooky Sipz Lemonade and the snack bar','Side gate entrance: no wagons'];
const GD={
'2026-08-29':{n:'Game One',loc:'MLK Middle School',addr:'601 Lilly St, Madera, CA 93638',uni:CRD,pay:'Zelle and cash',tm:{arr:['11:30a','1:30p','3:00p'],wi:['12:00p','2:00p','3:30p'],ch:['12:30p','2:30p','4:30p'],q5:['','','4:30p'],g:['1:00p','3:00p','5:00p']},notes:['Field seating: canopies and chairs along the sideline','Snack bar and vendors']},
'2026-09-12':{n:'Game Two',loc:VO[0],addr:VO[1],uni:BLK,pay:'Cashless (card or tap)',tm:{arr:['7:30a','9:00a','11:00a'],wi:['8:00a','9:30a','11:30a'],ch:['8:30a','10:00a','12:00p'],q5:['','10:30a','12:30p'],g:['9:00a','11:00a','1:00p']},notes:VON},
'2026-09-19':{n:'Game Three',loc:VO[0],addr:VO[1],gates:'7:30a',uni:BLK,pay:'Cashless (card or tap)',tm:{arr:['7:30a','9:30a','10:30a'],wi:['8:00a','10:00a','11:30a'],ch:['8:30a','10:30a','12:00p'],q5:['','','12:30p'],g:['9:00a','11:00a','1:00p']},notes:VON},
'2026-09-26':{n:'Game Four',loc:'Dayton Field',addr:'1900 14th St, Sanger, CA 93657',gates:'1:30p',uni:CRD,pay:'Cashless: CashApp, Venmo, Zelle',tm:{arr:['1:00p','3:00p','5:00p'],wi:['2:00p','4:00p','6:00p'],ch:['2:00p','4:00p','6:00p'],q5:['2:30p','4:30p','6:30p'],g:['3:00p','5:00p','7:00p']},notes:['No ice chests','Track seating: canopies and chairs along the sideline']},
'2026-10-03':{n:'Game Five',loc:'Fresno High School',addr:'1839 N Echo Ave, Fresno, CA 93704',gates:'7:00a',uni:CRD,pay:'Cash and tap only, no bills over $20',tm:{arr:['7:00a','8:30a','10:30a'],wi:['8:15a','10:00a','12:00p'],ch:['8:30a','10:00a','12:00p'],q5:['','10:30a','12:25p'],g:['9:00a','11:00a','1:00p']},notes:['Food vendors on site','No ice chests','Bleacher seating: canopies and chairs allowed, please stay off the track','FUSD clear bag policy: clear plastic, vinyl or PVC bags only, no larger than 12" x 6" x 12"']},
'2026-10-10':{n:'Game Six',loc:VO[0],addr:VO[1],uni:BLK,pay:'Cashless (card or tap)',tm:{arr:['7:30a','9:00a','10:30a'],wi:['8:00a','9:30a','11:30a'],ch:['8:30a','10:00a','12:00p'],q5:['','10:30a','12:30p'],g:['9:00a','11:00a','1:00p']},notes:VON},
'2026-10-17':{n:'Game Seven · Senior Night',loc:'Clovis West High School',addr:'1070 E Teague Ave, Fresno, CA 93720',uni:BLK,pay:'Cashless: Venmo, CashApp, tap',tm:{arr:['1:30p','3:30p','5:00p'],wi:['2:00p','4:00p','5:30p'],ch:['2:30p','4:30p','6:00p'],q5:['','','6:30p'],g:['3:00p','5:00p','7:00p']},notes:['Food trucks on site','Seating: bleachers (home) and field (away). Canopies and chairs behind the visitor sideline and track.','Only players and GODYFL badge holders on the track']},
'2026-10-24':{n:'Game Eight',loc:'Dinuba Intermediate School',addr:'340 E Kern St, Dinuba, CA 93618',uni:CRD+'. Pink accessories optional in October (player choice).',pay:'Cash or card/tap',tm:{arr:['12:30p','2:30p','5:00p'],wi:['1:30p','3:30p','5:30p'],ch:['1:30p','3:30p','6:00p'],q5:['','','6:30p'],g:['2:00p','4:00p','7:00p']},notes:['Food trucks on site','Stadium seating','Only players and GODYFL badge holders on the track']}};
const maps=a=>'https://maps.google.com/?q='+encodeURIComponent(a);
const kick=g=>`<div class="kicks">${['Peewee','Junior','Senior'].map((l,i)=>`<div><small>${l}</small><b>${g.tm.g[i]}</b></div>`).join('')}</div>`;
const TROWS=[['arr','Player Arrival'],['wi','Weigh-Ins'],['ch','Cheer Arrival'],['q5','5th Quarter'],['g','Game']];
const gameMore=g=>`<table class="gtab"><thead><tr><th></th><th>Peewee</th><th>Junior</th><th>Senior</th></tr></thead><tbody>${TROWS.map(([k,l])=>`<tr${k==='g'?' class="gk"':''}><th>${l}</th>${g.tm[k].map(v=>`<td>${v||'–'}</td>`).join('')}</tr>`).join('')}</tbody></table>
<div class="gmore"><div class="slot"><span>Where</span><b>${g.loc}</b><a href="${maps(g.addr)}" target="_blank" rel="noopener">${g.addr}</a></div>${g.gates?`<div class="slot"><span>Gates Open</span><b>${g.gates}</b></div>`:''}<div class="slot"><span>Uniform</span><b>${g.uni}</b></div><div class="slot"><span>Payment</span><b>${g.pay}</b></div>${g.notes.length?`<div class="slot"><span>Good to Know</span><ul class="gnotes">${g.notes.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}</div>`;
const fmt=(iso,o)=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',o);
// Pretend "today" is in season so Home shows a real upcoming game while testing with 2026 data.
// Today's date; add ?today=2026-09-07 to the URL to preview another day.
// Practice phases from the 2026 At-A-Glance: [sport, from, to, weekdays (0=Sun), time, location, note]
const PRACTICE=[
 ['Football','2026-07-13','2026-07-23',[1,2,3,4],'6–8p','Lincoln Elementary','Voluntary practice'],
 ['Football','2026-07-27','2026-08-14',[1,2,3,4,5],'6–8p','','Regular season practice. No pads until Aug 3, full pads from Aug 3.'],
 ['Football','2026-08-17','2026-10-29',[2,3,4],'6–8p','','School is in. No Monday or Friday practices.'],
 ['Football','2026-11-03','2026-11-12',[2,3,4],'6–8p','','Possible practices, only if we are still in the playoffs.'],
 ['Cheer','2026-07-21','2026-07-23',[2,3,4],'6–7:30p','Lincoln Elementary','Cheer practice begins'],
 ['Cheer','2026-07-28','2026-11-19',[2,3,4],'6–7:30p','','']];
// Game day logistics graphics or PDFs, keyed by game date
const LOGISTICS=Object.fromEntries(Object.entries(GD).map(([d,g])=>[d,{title:g.n,file:'assets/logistics/'+d+'.jpg'}]));
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const catOf=([d,t,k])=>k==='Home game'||k==='Away game'||k==='Bye'?'game':k==='Playoffs'?'po':k==='Practice'?(/Cheer/.test(t)?'ch':/Football/.test(t)?'fb':'ev'):'ev';
function dayItems(ds){const out=EVENTS.filter(e=>e[0]===ds).map(e=>({c:catOf(e),t:e[1],x:e[3]||(GD[e[0]]?GD[e[0]].loc:'')}));
 const wd=new Date(ds+'T12:00:00').getDay();
 PRACTICE.forEach(([sp,f,to,days,tm,wh,note])=>{if(ds<f||ds>to||!days.includes(wd))return;const c=sp==='Cheer'?'ch':'fb';if(out.some(o=>o.c===c))return;out.push({c,t:(/Possible/.test(note)?'Possible ':'')+sp+' Practice',x:[tm,wh].filter(Boolean).join(' · ')})});
 const o={game:0,po:0,ev:1,fb:2,ch:3};return out.sort((a,b)=>o[a.c]-o[b.c])}
const CAL_MONTHS=[...new Set(EVENTS.map(e=>e[0].slice(0,7)).concat(PRACTICE.flatMap(p=>[p[1].slice(0,7),p[2].slice(0,7)])))].sort();
const CAT={fb:'Football Practice',ch:'Cheer Practice',game:'Game',ev:'Event',po:'Playoffs'};
const QT=new URLSearchParams(location.search).get('today');
const TODAY=QT&&/^\d{4}-\d{2}-\d{2}$/.test(QT)?new Date(QT+'T12:00:00'):new Date();
// Next-game card shows from two weeks before the carnival through the last game.
const CARNIVAL=EVENTS.find(e=>/Carnival/.test(e[1]));
const CARD_FROM=new Date(new Date(CARNIVAL[0]+'T12:00:00').getTime()-14*864e5);
const GAMEWEEK=(()=>{const t=iso(TODAY);return EVENTS.find(e=>LOGISTICS[e[0]]&&t<=e[0]&&(new Date(e[0]+'T12:00:00')-TODAY)<7*864e5)})();
const NEXT=TODAY>=CARD_FROM?EVENTS.find(e=>/game|Playoffs/i.test(e[2])&&new Date(e[0]+'T12:00:00')>=new Date(TODAY.toDateString())):null;
// ---- Logins (Supabase). Only Registration is public; everything else needs an approved account. ----
// The anon key is meant to be public: the database rules (supabase/schema.sql) decide what each login can see.
const SUPABASE_URL='https://cameasbrxqxujroqmlfl.supabase.co';
const SUPABASE_ANON_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhbWVhc2JyeHF4dWpyb3FtbGZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY1MDExODMsImV4cCI6MjExMjA3NzE4M30.Ddxwp2uiiqVcIDC8bUF-q6L9zlsBt9Wm2Auv6iHDuX8';
const PUBLIC_ROUTES=['register','account'];
const sb=SUPABASE_URL&&SUPABASE_ANON_KEY&&window.supabase?window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
const A={ready:!sb,user:null,profile:null,mode:'in',msg:'',err:'',busy:false,recovery:false};
const RANKS={parent:1,coach:2,board:3};
const rank=()=>A.profile&&A.profile.status==='approved'?RANKS[A.profile.role]||0:0;
const approved=()=>rank()>=1;
const RL={parent:'Parent',coach:'Coach',board:'Board'};
let ROSTERS={Senior:[],Junior:[],Peewee:[],Cheer:[]};let ROSTER_STATE='idle';let HEADSHOTS={};
let CHATS=[];let MY_KIDS=null;
const ADM={tab:'pending',list:null,links:[],athletes:null,err:'',team:{},sel:{}};
// Board Admin: pick a team, then check one or more athletes to link to this person.
function linkPicker(p,kids){const all=ADM.athletes||[];const linked=new Set(kids.map(k=>k.id));
 if(!ADM.sel[p.id]){const said=(p.athletes||'').toLowerCase();ADM.sel[p.id]=new Set(all.filter(a=>!linked.has(a.id)&&said.includes((a.first_name+' '+a.last_name).toLowerCase())).map(a=>a.id))}
 const sel=ADM.sel[p.id];const team=ADM.team[p.id];const list=team?all.filter(a=>a.division===team&&!linked.has(a.id)):[];
 return `<b class="lab">Add Athletes</b><div class="tabs">${['Senior','Junior','Peewee','Cheer'].map(d=>{const n=all.filter(a=>a.division===d&&sel.has(a.id)).length;return `<button data-lteam="${p.id}|${d}" aria-pressed="${team===d}">${d}${n?` (${n})`:''}</button>`}).join('')}</div>
${team?(list.length?`<div class="pick">${list.map(a=>`<label><input type="checkbox" data-pick="${p.id}|${a.id}"${sel.has(a.id)?' checked':''}> ${esc(a.first_name+' '+a.last_name)}</label>`).join('')}</div>`:`<small>Everyone on the ${team} roster is already linked.</small>`):(sel.size?'':`<small>Pick a team to see its athletes.</small>`)}
${sel.size?`<button class="btn sm" data-link="${p.id}">Link ${sel.size} Athlete${sel.size===1?'':'s'}</button>`:''}`}
const authErr=e=>{const m=String(e&&e.message||e||'');
 if(/invalid login/i.test(m))return 'That email and password don\'t match. Try again, or reset your password.';
 if(/not confirmed/i.test(m))return 'Please confirm your email first. Check your inbox for the link we sent.';
 if(/already registered/i.test(m))return 'That email already has an account. Sign in instead.';
 if(/password/i.test(m)&&/6|characters|short/i.test(m))return 'Passwords need at least 8 characters.';
 if(/rate|too many/i.test(m))return 'Too many tries. Please wait a minute and try again.';
 if(/fetch|network/i.test(m))return 'Can\'t reach the server. Check your connection and try again.';
 return m||'Something went wrong. Please try again.'};
async function loadProfile(){
 if(!sb||!A.user){A.profile=null;return}
 const {data,error}=await sb.from('profiles').select('*').eq('id',A.user.id).maybeSingle();
 A.profile=error?null:data;
 if(approved())loadPrivate();}
async function loadPrivate(){
 const c=await sb.from('content').select('key,data');
 if(!c.error)c.data.forEach(r=>{if(r.key==='chat_links')CHATS=r.data});
 const k=await sb.from('athlete_guardians').select('athletes(*)').eq('user_id',A.user.id);
 MY_KIDS=k.error?[]:k.data.map(r=>r.athletes).filter(Boolean);
 await signHeadshots(MY_KIDS);if(rank()>=3)loadAdmin();
 ROSTER_STATE='idle';render();}
async function loadRosters(){
 if(!sb||ROSTER_STATE!=='idle')return;ROSTER_STATE='busy';
 const {data,error}=await sb.from('athletes').select('*').eq('season',2026).order('last_name');
 if(error){ROSTER_STATE='err';render();return}
 ROSTERS={Senior:[],Junior:[],Peewee:[],Cheer:[]};
 const num=j=>j===''||j==null?999:+j;
 data.forEach(a=>(ROSTERS[a.division]||(ROSTERS[a.division]=[])).push(a));
 Object.values(ROSTERS).forEach(r=>r.sort((x,y)=>num(x.jersey)-num(y.jersey)||x.last_name.localeCompare(y.last_name)));
 await signHeadshots(data);ROSTER_STATE='done';render();}
async function signHeadshots(list){
 const paths=list.map(a=>a.headshot_path).filter(Boolean);if(!paths.length)return;
 const {data}=await sb.storage.from('headshots').createSignedUrls(paths,3600);
 (data||[]).forEach(d=>{if(d.signedUrl)HEADSHOTS[d.path]=d.signedUrl});}
// Shrink phone photos to a light JPEG before upload (also turns iPhone HEIC into JPEG).
async function shrink(file){try{const b=await createImageBitmap(file);const s=Math.min(1,1000/Math.max(b.width,b.height));
 const c=document.createElement('canvas');c.width=Math.round(b.width*s);c.height=Math.round(b.height*s);c.getContext('2d').drawImage(b,0,0,c.width,c.height);
 return await new Promise(r=>c.toBlob(x=>r(x||file),'image/jpeg',.85))}catch(e){return file}}
async function uploadHeadshot(kid,file){
 st.up={...(st.up||{}),[kid.id]:'busy'};render();
 try{const blob=await shrink(file);const ext=blob.type==='image/jpeg'?'jpg':(file.name.split('.').pop()||'jpg').toLowerCase();
  const path=`${kid.id}/headshot-${Date.now()}.${ext}`;
  const u=await sb.storage.from('headshots').upload(path,blob,{contentType:blob.type||file.type,upsert:true});if(u.error)throw u.error;
  const r=await sb.rpc('set_headshot',{athlete:kid.id,path});if(r.error)throw r.error;
  kid.headshot_path=path;await signHeadshots([kid]);ROSTER_STATE='idle';st.up[kid.id]='ok'}
 catch(e){st.up[kid.id]='err'}render();}
async function loadAdmin(){
 if(!sb||rank()<3)return;
 const [p,l,a]=await Promise.all([sb.from('profiles').select('*').order('created_at',{ascending:false}),
  sb.from('athlete_guardians').select('athlete_id,user_id'),sb.from('athletes').select('id,division,first_name,last_name').eq('season',2026).order('last_name')]);
 if(p.error){ADM.err=authErr(p.error)}else{ADM.list=p.data;ADM.err=''}
 ADM.links=l.data||[];ADM.athletes=a.data||[];render();}
if(sb){
 sb.auth.onAuthStateChange((ev,session)=>{
  if(ev==='PASSWORD_RECOVERY'){A.recovery=true;location.hash='#account'}
  const was=A.user&&A.user.id;A.user=session?session.user:null;
  if((A.user&&A.user.id)!==was||ev==='USER_UPDATED'||!A.ready){
   setTimeout(()=>loadProfile().finally(()=>{A.ready=true;render()}),0)}});
}
const pendingCount=()=>ADM.list?ADM.list.filter(p=>p.status==='pending').length:0;
const GRADES={"Senior": "Grades 5–6", "Junior": "Grades 3–4", "Peewee": "Grades K–2", "Cheer": "Grades K–6"};
const EVIC={ball:'<ellipse cx="12" cy="12" rx="9.5" ry="6" transform="rotate(-35 12 12)"/><path d="M9.5 14.5l5-5M10.5 11.5l2 2M12 10l2 2"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',pin:'<path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',ticket:'<path d="M3 8a2 2 0 002-2h14a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H5a2 2 0 00-2-2v-2a2 2 0 000-4z"/>',star:'<path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"/>'};
const STORE=[['Volunteer Buy-Out',50,'Per volunteer spot','#9b0008','',{img:'assets/events/volunteer-buyout.png'}],['Monsters After Dark',10,'Sat, Jul 18 · 6–10p · Parents only','#151517','',{img:'assets/events/monsters-after-dark.png'}],['Fresno State Tailgate',20,'Fresno State Football: Bulldog Football Outing','#3a3a40','',{img:'assets/events/fresno-state-tailgate-2026.jpg',card:'assets/events/fresno-state-header.png',info:[['cal','Saturday, September 12 · 7:30 PM'],['ball','Fresno State vs. San Jose State'],['pin','Bulldog Stadium','https://maps.google.com/?q=Bulldog+Stadium,+Fresno,+CA'],['ticket','Tickets $20 · A portion of every ticket sold benefits Monsters Youth Football'],['clock','RSVP by August 29']]}],['Super Fan Season Pass',25,'All 5 home games','#9b0008','',{img:'assets/events/superfan-season-pass.png'}],['Banquet Ticket',5,'End of season','#3a3a40','',{img:'assets/events/banquet.png'}],['GODYFL Carnival Ticket','gofan','Sat, Aug 22 · sold on GoFan','#151517','https://gofan.co/event/6735911?schoolId=CA101185',{img:'assets/events/godyfl-carnival.png'}],['Playoff Ticket','gofan','From Oct 31 · sold on GoFan','#151517','https://gofan.co/event/5255672?schoolId=CA101185',{img:'assets/events/wildcard-playoffs.png'}],['Cheer Competition Ticket','gofan','GOD-YFL Cheer Competition: Lights, Camera, Cheer!','#151517','https://gofan.co/event/7081770',{img:'assets/events/cheer-competition-2026.jpg',card:'assets/events/cheer-comp-header.png',price:'$10',info:[['cal','Saturday, November 21, 2026'],['clock','Doors open to the public at 8:30 AM · Event starts at 9:00 AM'],['pin','Fresno High School, 1839 N. Echo Ave, Fresno, CA 93704','https://maps.google.com/?q=Fresno+High+School,+1839+N+Echo+Ave,+Fresno,+CA+93704'],['ticket','$10 entry fee · Kids under 4 free'],['star','Free entry with league badge & players with jerseys']]}]];
const REG_UNUSED=[['Senior football','Season registration','Opens Feb 28'],['Junior football','Season registration','Opens Feb 28'],['Peewee football','Season registration','Opens Feb 28'],['Cheer','All squads','Opens Feb 28'],['Combine','Sat, Jun 6 · Combine & Cheer Showcase','Separate sign-up'],['Cheer Clinic','Sat, Aug 1 · 10a–12p · Central High','Separate sign-up'],['Cheer Competition','Sat, Nov 21','Separate sign-up']];
const REG_URL='https://app.teamlinkt.com/register/find/westclovismonsters';
// Native chat spaces: sample data only until sign-in and a backend exist.
const CH_LEVELS=['Parent Huddle','Senior','Junior','Peewee','Cheer'];
const CH_POSTERS={'Parent Huddle':'Board only','Senior':'Board and Senior head coach','Junior':'Board and Junior head coach','Peewee':'Board and Peewee head coach','Cheer':'Board and Cheer head coach'};
const ANN={'Parent Huddle':[{by:'Monsters Board',ago:'2h',t:'Picture day is Tuesday at practice. Athletes wear full uniform, no cleats on the turf.'},{by:'Monsters Board',ago:'Mon',t:'Volunteer spots for the Sep 19 home game are open. Check Volunteers & Snacks.'}],
 'Senior':[{by:'Senior Head Coach',ago:'5h',t:'All black uniforms Saturday. Arrival 10:30 AM for weigh-ins.'}],
 'Junior':[{by:'Junior Head Coach',ago:'1d',t:'Bring water and a light jacket. Practice runs until 8 PM.'}],
 'Peewee':[{by:'Peewee Head Coach',ago:'1d',t:'Great hustle this week, Peewee! Mouthguards required at every practice.'}],
 'Cheer':[{by:'Cheer Head Coach',ago:'3h',t:'Bows and white shoes for Saturday. Arrive 30 minutes before kickoff.'}]};
const LF=[{k:'Found',t:'Black Nike hoodie, youth M',w:'Lincoln Elementary, Tue practice',ago:'1d',hid:false},{k:'Lost',t:'Purple water bottle with name tag',w:'Valley Oak, Sep 12 game',ago:'3d',hid:false},{k:'Found',t:'Car keys with a Monsters keychain',w:'Snack bar, Sep 12',ago:'3d',hid:false}];
const ALBUMS=[{t:'vs Clovis Stampede',d:'2026-09-19',n:0},{t:'vs Clovis Sharks',d:'2026-09-12',n:24},{t:'@ Madtown Mayans',d:'2026-08-29',n:31},{t:'GODYFL League Carnival',d:'2026-08-22',n:18}];
const st={cf:null,cfall:false,mc:'All',cv:'ann',ch:'Parent Huddle',role:'board',lfo:false,la:null,mon:null,day:null,div:'Senior',cart:{},sent:false,paid:false,cartopen:false};
if(new URLSearchParams(location.search).has('paid')){st.paid='done';history.replaceState(null,'',location.pathname+location.hash)}
let route=(location.hash||'#home').slice(1);
const tagc=k=>k==='Home game'?'red':k==='Away game'||k==='Playoffs'?'gold':'';

function calView(){const ms=CAL_MONTHS;const tm=iso(TODAY).slice(0,7);if(st.mon==null)st.mon=Math.max(0,ms.indexOf(ms.includes(tm)?tm:'2026-07'));
 const m=ms[st.mon];const [y,mo]=m.split('-').map(Number);const first=new Date(y,mo-1,1);const n=new Date(y,mo,0).getDate();
 if(!st.day||st.day.slice(0,7)!==m){const t=iso(TODAY);st.day=t.slice(0,7)===m?t:([...Array(n)].map((_,i)=>m+'-'+String(i+1).padStart(2,'0')).find(d=>dayItems(d).length)||m+'-01')}
 let cells='';for(let i=0;i<first.getDay();i++)cells+='<span class="cd empty"></span>';
 for(let d=1;d<=n;d++){const ds=m+'-'+String(d).padStart(2,'0');const it=dayItems(ds);const big=it.find(x=>x.c==='game'||x.c==='po');
  cells+=`<button class="cd${ds===st.day?' sel':''}${ds===iso(TODAY)?' today':''}${big?' big':''}" data-day="${ds}" aria-label="${fmt(ds,{month:'long',day:'numeric'})}${it.length?', '+it.map(x=>x.t).join(', '):''}"><span class="n">${d}</span><span class="bars">${it.slice(0,4).map(x=>`<i class="c-${x.c}"></i>`).join('')}</span></button>`}
 const it=dayItems(st.day);
 return `<div class="card cal"><div class="calh"><button class="iconbtn" data-mon="${st.mon-1}" ${st.mon?'':'disabled'} aria-label="Previous month">‹</button><b>${fmt(m+'-01',{month:'long',year:'numeric'})}</b><button class="iconbtn" data-mon="${st.mon+1}" ${st.mon<ms.length-1?'':'disabled'} aria-label="Next month">›</button></div>
<div class="cgrid">${['S','M','T','W','T','F','S'].map(x=>`<span class="wd">${x}</span>`).join('')}${cells}</div>
<div class="legend">${Object.entries(CAT).map(([k,v])=>`<span><i class="c-${k}"></i>${v}</span>`).join('')}</div></div>
<div class="cfilt"><span>Show Upcoming</span><div class="cchips">${Object.entries(CAT).map(([k,v])=>`<button data-cf="${k}" aria-pressed="${st.cf===k}"><i class="c-${k}"></i>${CATP[k]}</button>`).join('')}</div></div>
${st.cf?catList(st.cf):`<div class="card dayd"><b>${fmt(st.day,{weekday:'long',month:'long',day:'numeric'})}</b>${it.length?it.map(x=>`<div class="ditem"><i class="c-${x.c}"></i><div><span>${x.t}</span>${x.x?`<small>${x.x}</small>`:''}</div></div>`).join(''):'<p class="lead" style="margin:6px 0 0">Nothing scheduled.</p>'}</div>`}
<p class="lead" style="font-size:13px;margin:0">$$ = additional cost</p>`}
const CATP={game:'Games',po:'Playoffs',ev:'Events',fb:'Football Practices',ch:'Cheer Practices'};
function catList(c){const t=iso(TODAY);const all=[];const [y0,m0]=CAL_MONTHS[0].split('-').map(Number);const [y1,m1]=CAL_MONTHS[CAL_MONTHS.length-1].split('-').map(Number);
 for(let d=new Date(y0,m0-1,1);d<=new Date(y1,m1,0);d.setDate(d.getDate()+1)){const ds=iso(d);dayItems(ds).filter(x=>x.c===c).forEach(x=>all.push({ds,...x}))}
 const up=all.filter(x=>x.ds>=t);const lim=st.cfall?up.length:10;
 const row=x=>`<button class="clrow" data-day="${x.ds}"><span class="d">${fmt(x.ds,{month:'short',day:'numeric'})}<small>${fmt(x.ds,{weekday:'short'})}</small></span><span><b>${x.t}</b>${x.x?`<small>${x.x}</small>`:''}</span></button>`;
 return `<div class="card dayd"><b>Upcoming ${CATP[c]}</b>${up.length?`<div class="clist2">${up.slice(0,lim).map(row).join('')}</div>${up.length>lim?`<button class="btn ghost sm" data-cfmore style="margin-top:10px">Show All ${up.length}</button>`:''}`:`<p class="lead" style="margin:6px 0 0">No upcoming ${CATP[c].toLowerCase()} this season.</p>`}</div>`}
function pracView(){const t=iso(TODAY);const dn=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
 const days=a=>a.length>2&&a.every((d,i)=>!i||d===a[i-1]+1)?dn[a[0]]+'–'+dn[a[a.length-1]]:a.map(d=>dn[d]).join(', ');
 return ['Football','Cheer'].map(sp=>`<h3 class="sec">${sp} Practice</h3><div class="card">${PRACTICE.filter(p=>p[0]===sp).map(([_,f,to,d,tm,wh,note])=>`<div class="phase${t>=f&&t<=to?' now':''}"><div class="ph1"><b>${fmt(f,{month:'short',day:'numeric'})} – ${fmt(to,{month:'short',day:'numeric'})}</b>${t>=f&&t<=to?'<span class="tag gold">This Week</span>':''}</div><div class="ph2"><span>${days(d)}</span><span>${tm}</span>${wh?`<span>${wh}</span>`:''}</div>${note?`<small>${note}</small>`:''}</div>`).join('')}</div>`).join('')}
function gamesView(){const games=EVENTS.filter(e=>/game|Playoffs|Bye/.test(e[2]));
 return `<div class="card adm"><b>League Admission</b><p class="lead" style="margin:2px 0 0">$8 general · $5 seniors (65+), veterans and students (K–12). No outside food or drinks, please support each team's snack bar.</p></div>
<div class="card"><ul class="sched">${games.map(([d,t,k,x])=>{const g=GD[d];const L=LOGISTICS[d];return `<li><span class="d">${fmt(d,{month:'short',day:'numeric'})}<small>${fmt(d,{weekday:'short'})}</small></span><span>${g?`<small class="gnum">${g.n}</small>`:''}${t}${g?`<br><span class="lead" style="margin:0;font-size:13px">${g.loc}</span>`:''}${x?`<br><span class="lead" style="margin:0;font-size:13px">${x}</span>`:''}</span><span class="tag ${tagc(k)}">${k==='Home game'?'Home':k==='Away game'?'Away':k}</span>${g?`<div class="gfull">${kick(g)}<details class="gd"><summary>Game Day Details</summary>${gameMore(g)}${L?`<a class="glogi" href="${L.file}" target="_blank" rel="noopener"><img src="${L.file}" alt="${g.n} game day graphic" loading="lazy"><span>Tap to open full size</span></a>`:''}</details></div>`:''}</li>`}).join('')}</ul></div>`}
const V={
home(){const n=NEXT;return `<div class="intro"><h2>Welcome to the 2026 Season</h2><p class="lead">Everything Monsters, all in one place</p></div>${n?`<a class="next" href="#schedule"><div class="nextl"><span class="tag gold">Next game · ${n[2]==='Home game'?'Home':n[2]==='Away game'?'Away':'Playoffs'}</span><b>${n[1]}</b><span>${GD[n[0]]?GD[n[0]].loc:''}</span>${n[3]?`<span>${n[3]}</span>`:''}</div><div class="nextr"><small>${fmt(n[0],{weekday:'short'})}</small><span class="t">${fmt(n[0],{day:'numeric'})}</span><small>${fmt(n[0],{month:'short'})}</small></div>${GD[n[0]]?kick(GD[n[0]]):''}</a>`:''}
<nav class="tiles" aria-label="Sections">${TILES.map(([id,n])=>`<a class="tile" href="#${id}"><span class="ti">${ico(id,28)}</span><span>${n}</span></a>`).join('')}</nav>
${rank()>=3?`<a class="card regcta" href="#admin"><span class="ti">${ico('admin',26)}</span><div><b>Board Admin</b><small>${ADM.list?(pendingCount()?`${pendingCount()} waiting for approval`:'No one waiting for approval'):'Approve logins and set roles'}</small></div><span class="go">›</span></a>`:''}
<p class="acctline">Signed in as ${esc(A.profile&&(A.profile.full_name||A.profile.email)||'')} · <a href="#account">Account</a></p>`},
register(){const teams=[['Senior','Grades 5–6'],['Junior','Grades 3–4'],['Peewee','Grades K–2'],['Cheer','Grades K–6']];
 const ev=[['Combine','Sat, Jun 6 · Combine & Cheer Showcase'],['Cheer Clinic','Sat, Aug 1 · 10a–12p · Central High'],['Cheer Competition','Sat, Nov 21']];
 return `<div><h2>Registration</h2><p class="lead">Register each athlete separately.</p></div>
<h3 class="sec">2026 Season Registration</h3><div class="card"><div class="row" style="justify-content:space-between;align-items:baseline;margin-bottom:4px"><span class="price">$400</span><span class="tag gold">$350 if paid in full</span></div><p class="lead" style="margin:0 0 6px">Opens Feb 28 · Pick your athlete's team</p>${teams.map(([t,g])=>`<div class="slot"><div><b>${t}</b><br><span class="lead" style="margin:0;font-size:13px">${g}</span></div><a class="btn" href="${REG_URL}" target="_blank" rel="noopener">Register</a></div>`).join('')}</div>
<h3 class="sec">Combine, Clinic &amp; Comp</h3><div class="grid">${ev.map(([t,d])=>`<div class="card" style="display:flex;flex-direction:column;gap:8px"><h3>${t}</h3><span class="lead" style="margin:0">${d}</span><span class="price" style="font-size:20px">$0</span><a class="btn" href="${REG_URL}" target="_blank" rel="noopener">Register</a></div>`).join('')}</div>`},
store(){const items=Object.entries(st.cart);const total=items.reduce((a,[i,q])=>a+STORE[i][1]*q,0);
 return `${st.paid==='done'?`<div class="ok">Thank you! Your payment went through. Square will email your receipt.</div>`:''}<div><h2>Tickets &amp; Passes</h2><p class="lead">Tickets, passes and volunteer buy-outs.</p></div><div class="grid">${STORE.map(([t,p,d,c,u,x],i)=>`<div class="card" style="display:flex;flex-direction:column;gap:8px">${x&&x.img?`<a class="evimg" href="${x.img}" target="_blank" rel="noopener" aria-label="Open ${t} graphic full size"><img src="${x.card||x.img}" alt="${t} graphic" loading="lazy"></a>`:`<div class="img" style="background:${c}">${t}</div>`}<h3>${t}</h3><span class="lead" style="margin:0;font-size:14px">${d}</span>${x&&x.info?`<ul class="evinfo">${x.info.map(([ic,tx,l])=>`<li><svg viewBox="0 0 24 24">${EVIC[ic]}</svg>${l?`<a href="${l}" target="_blank" rel="noopener">${tx}</a>`:`<span>${tx}</span>`}</li>`).join('')}</ul>`:''}<div class="row" style="justify-content:space-between"><span class="price">${x&&x.price?x.price:p==='gofan'?'GoFan':p==null?'$—':'$'+p}</span>${p==='gofan'?(u?`<a class="btn" href="${u}" target="_blank" rel="noopener">Buy on GoFan</a>`:`<button class="btn ghost" disabled>Link coming</button>`):p==null?`<button class="btn ghost" disabled>Price coming</button>`:`<button class="btn" data-add="${i}">${st.cart[i]?'Add another':'Add to cart'}</button>`}</div></div>`).join('')}</div>
 ${(()=>{const n=items.reduce((a,[,q])=>a+q,0);const msg=st.paid===true?`<div class="ok">Square checkout is being set up. Check back soon!</div>`:st.paid==='err'?`<div class="ok bad">Couldn't open checkout. Please try again.</div>`:'';
  const pay=`<button class="btn gold" data-pay ${st.paid==='busy'?'disabled':''}>${st.paid==='busy'?'Opening Square…':'Checkout'}</button>`;
  const bar=n&&!st.cartopen?`<div class="cart" id="cart"><button class="cartsum" data-cartgo><b>${n} item${n===1?'':'s'}</b><span>View Cart</span></button><div class="row"><b class="price" style="font-size:20px">$${total}</b>${pay}</div>${msg?`<div style="flex-basis:100%">${msg}</div>`:''}</div>`:'';
  const sheet=st.cartopen?`<button class="sheetbg" data-cartclose aria-label="Close cart"></button><div class="sheet" role="dialog" aria-label="Your Cart"><div class="sheeth"><h3>Your Cart</h3><button class="xbtn" data-cartclose aria-label="Close cart">✕</button></div>
   ${n?`<ul class="clist">${items.map(([i,q])=>`<li><div><b>${STORE[i][0]}</b><small>$${STORE[i][1]} each</small></div><div class="qty"><button data-dec="${i}" aria-label="Remove one">−</button><span>${q}</span><button data-add="${i}" aria-label="Add one">+</button></div><b class="lt">$${STORE[i][1]*q}</b></li>`).join('')}</ul>
   <div class="ctot"><span>Total</span><b class="price">$${total}</b></div>${msg}<div class="row" style="justify-content:flex-end">${'<button class="btn ghost" data-clear>Clear</button>'}${pay}</div><p class="lead" style="margin:0;font-size:12.5px">You'll finish paying on Square's secure checkout page.</p>`:`<p class="lead" style="margin:0">Your cart is empty. Tap Add to Cart on any item.</p>`}</div>`:'';
  return bar+sheet})()}`},
volunteer(){return `<div class="embedhead"><div><h2>Volunteers &amp; Snacks</h2><p class="lead">Every family covers 3 volunteer spots and one snack week.</p></div><a class="btn ghost" href="${SIGNUPS}" target="_blank" rel="noopener">Open full screen</a></div><iframe class="embed" src="${SIGNUPS}" title="Volunteer and snack sign-ups" loading="lazy"></iframe>`},
schedule(){const sv=st.sv;
 const gw=GAMEWEEK?`<a class="card logi" href="${LOGISTICS[GAMEWEEK[0]].file}" target="_blank" rel="noopener"><div class="logih"><span class="tag gold">Game Day Logistics</span><b>${LOGISTICS[GAMEWEEK[0]].title} · ${GAMEWEEK[1]}</b><small>${fmt(GAMEWEEK[0],{weekday:'long',month:'short',day:'numeric'})} · Tap to open full size</small></div><img src="${LOGISTICS[GAMEWEEK[0]].file}" alt="Game day logistics for ${GAMEWEEK[1]}" loading="lazy"></a>`:'';
 return `${gw}<div><h2>Schedule</h2><p class="lead">Schedule subject to change. Updates are shared in the Parent Huddle GroupMe.</p></div>
<div class="seg" role="tablist">${[['cal','Season at a Glance'],['prac','Practices'],['games','Games']].map(([k,n])=>`<button data-sv="${k}" aria-pressed="${sv===k}">${n}</button>`).join('')}</div>
${sv==='cal'?calView():sv==='prac'?pracView():gamesView()}`},
rosters(){if(ROSTER_STATE==='idle')loadRosters();const r=ROSTERS[st.div]||[];const cheer=st.div==='Cheer';return `<div><h2>Rosters</h2></div><div class="tabs">${Object.keys(ROSTERS).map(d=>`<button data-div="${d}" aria-pressed="${st.div===d}">${d}</button>`).join('')}</div>${ROSTER_STATE==='err'?`<div class="ok bad">Couldn't load rosters. Please try again in a minute.</div>`:ROSTER_STATE!=='done'?`<p class="lead">Loading rosters…</p>`:`<p class="lead" style="margin:0">2026 ${st.div}${cheer?'':' team'} · ${GRADES[st.div]} · ${r.length} ${cheer?'cheerleaders':'players'}</p><ul class="rgrid">${r.map(a=>{const ph=a.headshot_path&&HEADSHOTS[a.headshot_path];const f=a.first_name,l=a.last_name;return `<li><div class="hs">${ph?`<img src="${ph}" alt="${esc(f)} ${esc(l)}" loading="lazy">`:`<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="24" r="12"/><path d="M8 62c2-14 12-22 24-22s22 8 24 22z"/></svg>`}${cheer||a.jersey==null?'':`<b class="jn">${esc(a.jersey)}</b>`}</div><b class="rn">${esc(f)}<br>${esc(l)}</b><small>${esc(a.grade)} grade</small></li>`}).join('')}</ul>`}`},
combine(){return `<div class="embedhead"><div><h2>Combine Scores</h2><p class="lead">Results, records and the leaderboard from Combine day.</p></div><a class="btn ghost" href="${COMBINE}" target="_blank" rel="noopener">Open full screen</a></div><iframe class="embed" src="${COMBINE}" title="Monsters Combine" loading="lazy"></iframe>`},
uniforms(){return `<div><h2>Uniform Fittings</h2><p class="lead">Fitting times open before fitting day.</p></div><div class="card"><h3>Not Open Yet</h3><p class="lead">We'll post fitting day details in the Parent Huddle and here when sign-ups open.</p></div>`},
chats(){const board=rank()>=3&&st.role!=='parent';const cv=st.cv;
 const top=`<div><h2>Chats</h2><p class="lead">Announcements, lost and found, game photos and late or absent notes, all in one spot.</p></div>
<div class="demo">Preview with sample posts. Nothing is sent or saved yet. ${rank()>=3?`<span class="rolesw">Preview as <button data-role="parent" aria-pressed="${!board}">Parent</button><button data-role="board" aria-pressed="${board}">Board</button></span>`:''}</div>
<div class="seg seg4">${[['ann','Announcements'],['lf','Lost & Found'],['ph','Photos'],['la','Late / Absent']].map(([k,n])=>`<button data-cv="${k}" aria-pressed="${cv===k}">${n}</button>`).join('')}</div>`;
 let body='';
 if(cv==='ann'){const posts=ANN[st.ch];body=`<div class="chips">${CH_LEVELS.map(c=>`<button data-ch="${c}" aria-pressed="${st.ch===c}">${c}</button>`).join('')}</div>
<p class="lead" style="margin:0;font-size:13px">📣 Announcement only · Posts from ${CH_POSTERS[st.ch]}</p>
${board?`<form class="card compose" data-f="ann"><textarea rows="2" placeholder="Post to ${st.ch}" required></textarea><div class="row" style="justify-content:space-between;align-items:center"><span class="lead" style="margin:0;font-size:12px">Sends a notification to everyone in ${st.ch}</span><button class="btn sm">Post</button></div></form>`:''}
<div class="feed2">${posts.map(p=>`<div class="card post"><div class="ph"><span class="av sm">${p.by.split(' ').map(w=>w[0]).join('').slice(0,2)}</span><div><b>${p.by}</b><small>${p.ago}</small></div></div><p>${p.t}</p></div>`).join('')}</div>`}
 else if(cv==='lf'){const items=LF.filter(x=>board||!x.hid);body=`<p class="lead" style="margin:0;font-size:13px">Anyone can post lost or found items. The board moderates this board.</p>
${st.lfo?`<form class="card form1" data-f="lf"><div class="seg2"><label><input type="radio" name="k" value="Lost" checked> Lost</label><label><input type="radio" name="k" value="Found"> Found</label></div><label>What Is It?<input name="t" required></label><label>Where and When?<input name="w" required></label><label>Photo<input type="file" accept="image/*"></label><div class="row"><button class="btn">Post Item</button><button type="button" class="btn ghost" data-lfo="0">Cancel</button></div></form>`:`<button class="btn" data-lfo="1">Post an Item</button>`}
<div class="feed2">${items.map((x,i)=>`<div class="card lf${x.hid?' hid':''}"><span class="lfimg">${ico('lf',26)}</span><div><span class="tag ${x.k==='Lost'?'red':'appr'}">${x.k}</span><b>${x.t}</b><small>${x.w} · ${x.ago}</small>${x.hid?'<small style="color:#ff8f8f">Hidden from parents</small>':''}</div>${board?`<button class="btn ghost sm" data-hide="${LF.indexOf(x)}">${x.hid?'Show':'Hide'}</button>`:''}</div>`).join('')}</div>`}
 else if(cv==='ph'){body=`<p class="lead" style="margin:0;font-size:13px">One album per game or event. Photos only, no comments.</p>
<div class="albums">${ALBUMS.map((al,i)=>`<div class="card album"><div class="thumbs">${[0,1,2,3].map(j=>`<span class="${j<al.n?'':'e'}"></span>`).join('')}</div><b>${al.t}</b><small>${fmt(al.d,{month:'short',day:'numeric'})} · ${al.n} photo${al.n===1?'':'s'}</small><label class="btn ghost sm">Add Photos<input type="file" accept="image/*" multiple data-album="${i}" hidden></label></div>`).join('')}</div>`}
 else {body=st.la?`<div class="card"><div class="ok"><b>Sent to the ${st.la} coaches.</b> (Preview only, nothing was actually sent.)</div><button class="btn ghost" data-la="" style="margin-top:12px">Send Another</button></div>`:`<p class="lead" style="margin:0;font-size:13px">Let coaches know if your athlete will be late or absent. Only that team's coaches and the board see it.</p>
<form class="card form1" data-f="la"><label>Team<select name="lv">${CH_LEVELS.slice(1).map(l=>`<option>${l}</option>`).join('')}</select></label><label>Athlete Name<input required></label><label>Date<input type="date" required></label><div class="seg2"><label><input type="radio" name="s" value="Late" checked> Late</label><label><input type="radio" name="s" value="Absent"> Absent</label></div><label>Note (Optional)<input></label><div><button class="btn">Send to Coaches</button></div></form>`}
 return top+body+`<details class="card gm"><summary>Still on GroupMe for Now</summary><div class="gml">${CHATS.map(([t,u])=>`<a href="${u}" target="_blank" rel="noopener">${t} ›</a>`).join('')}</div></details>`},
nsid(){return `<div><h2>NSID Docs</h2><p class="lead">The GODYFL requires all athletes, both football and cheer, to be registered and verified via National Sports ID. We will need the following documents in order to verify your athlete before July 19, 2026.</p></div>
${(()=>{const real=MY_KIDS&&MY_KIDS.length;return real?`<div class="demo">Headshots upload for real and show on the roster. The other documents are a preview for now, so nothing else is saved yet.</div>`:`<div class="demo">Preview with sample kids. Once the board links your athletes to your login, they'll show here.</div>`})()}
${nsidKids().map((k,ki)=>`<div class="card kid">
<div class="kidhead"><span class="av">${k.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</span><div><b>${k.name}</b><small>${k.team}</small></div></div>
${NSID_DOCS.map((t,di)=>{if(di===4&&k.real)return hsRow(k.real);const f=k.files[di];return `<div class="doc"><div class="dn"><b>${t}</b>${NSID_HINT[di]?`<em class="hint">${NSID_HINT[di]}</em>`:''}${f?`<small>${f}</small>`:''}</div><label class="btn ${f?'ghost':''} sm">${f?'Replace':'Upload'}<input type="file" accept="${di===4?'image/*':'image/*,application/pdf'}" data-kid="${ki}" data-doc="${di}" hidden></label></div>`}).join('')}
</div>`).join('')}
<p class="lead" style="margin:0;font-size:14px">Tip: snap a clear photo of each page, or upload a PDF.</p>`},
attendance(){return `<div><h2>Attendance</h2><p class="lead">Take practice and game attendance.</p></div><div class="card" style="display:flex;flex-direction:column;gap:10px"><a class="btn" href="${ATTEND}" target="_blank" rel="noopener">Open attendance</a><a class="btn ghost" href="${ATTEND_BACKUP}" target="_blank" rel="noopener">Backup link</a><p class="lead" style="margin:0">Use the backup link only if the main one won't load.</p></div>`},
sponsors(){const card=([_,n,logo,web,note,ig,fb])=>{const img=`<img src="${logo}" alt="${n}" loading="lazy">`,main=web||ig||fb;
 const links=(web||ig||fb)?`<span class="slinks">${web?`<a href="${web}" target="_blank" rel="noopener" aria-label="${n} website"><svg viewBox="0 0 24 24">${IC.web}</svg>Website</a>`:''}${ig?`<a href="${ig}" target="_blank" rel="noopener" aria-label="${n} on Instagram"><svg viewBox="0 0 24 24">${IC.ig}</svg>Instagram</a>`:''}${fb?`<a href="${fb}" target="_blank" rel="noopener" aria-label="${n} on Facebook"><svg viewBox="0 0 24 24">${IC.fb}</svg>Facebook</a>`:''}</span>`:'';
 return `<div class="spon">${main?`<a class="slogo" href="${main}" target="_blank" rel="noopener">${img}</a>`:`<span class="slogo">${img}</span>`}${note?`<small>${note}</small>`:''}${links}</div>`};
 return `<div><h2>Sponsors</h2><p class="lead">Thank you to the local businesses and families who keep the Monsters on the field. Please show them some love!</p></div>
${SPONSOR_TIERS.map((t,ti)=>{const L=SPONSORS.filter(x=>x[0]===t),G=L.filter(x=>x[2]),N=L.filter(x=>!x[2]);return L.length?`<h3 class="sec">${t}</h3>${G.length?`<div class="spons t${ti}${ti<2?' wide':''}">${G.map(card).join('')}</div>`:''}${N.length?`<div class="snames">${N.map(x=>`<div>${IC.sponsors?`<svg viewBox="0 0 24 24">${IC.sponsors}</svg>`:''}<span>${x[1]}</span></div>`).join('')}</div>`:''}`:''}).join('')}
<h3 class="sec">Become a Sponsor</h3>
<p class="lead" style="margin:0">Our sponsors help the program run safely and stay accessible for families. Through football and cheer, we teach athletes to RISE with Resilience, Integrity, Strength and Effort, on and off the field.</p>
<div class="pkgs">${SPONSOR_PKGS.map(([n,p,b])=>`<div class="pkg"><div class="pkgh"><h4>${n}</h4><span>${p}</span></div><ul>${b.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}
<div class="pkg"><div class="pkgh"><h4>Impact Sponsorships</h4><span>$3,000+</span></div><p class="pkgn">One sponsor per opportunity. Funds a complete program need. Includes Premier Partner benefits plus direct branding on the item sponsored.</p><ul class="opps">${IMPACT_OPPS.map(([n,p,by])=>`<li><span>${n}</span>${by?`<em>Sponsored</em>`:`<b>${p}</b>`}</li>`).join('')}</ul></div></div>
<div class="card" style="display:flex;flex-direction:column;gap:10px;align-items:flex-start"><p class="lead" style="margin:0">All sponsorships are paid by check made out to <b>West Clovis Monsters Youth Football & Cheer</b>. We are a registered 501(c)(3), so donations are tax deductible.</p><button class="btn" data-sponsor="1">Become a Sponsor</button></div>`},
merch(){const cats=MERCH_CATS;const list=MERCH_ITEMS.filter(x=>st.mc==='All'||x[0]===st.mc);
 return `<div><h2>Merch</h2><p class="lead">Our preferred merch partner is Keyla Creates. A portion of all sales is donated and reinvested back into the program.</p></div>
<div class="socials" style="margin:0"><a href="https://www.instagram.com/keyla.creates/" target="_blank" rel="noopener"><span class="si">${ico('ig',22)}</span><span><small>Instagram</small><b>@keyla.creates</b></span></a><a href="mailto:pasillas.keyla@gmail.com?subject=Monsters%20Merch%20Question"><span class="si">${ico('contact',22)}</span><span><small>Email</small><b>Contact Keyla Creates</b></span></a></div>
<div class="shipnote">${ico('merch',18)}<span>During the regular season, orders are delivered at practice about one week after you place your order. Ordering outside the season? Please coordinate pickup directly with Keyla Creates.</span></div>
<div class="chips">${cats.map(c=>`<button data-mc="${c}" aria-pressed="${st.mc===c}">${c}</button>`).join('')}</div>
<div class="shop">${list.map(([c,n,d,p,sz,img,from])=>`<a class="prod" href="${MERCH}" target="_blank" rel="noopener"><span class="pimg"><img src="${img}" alt="${n}, ${d}" loading="lazy" onerror="this.onerror=null;this.src='assets/logo.png';this.className='ph'"></span><span class="pi"><b>${n}</b><small>${d}</small><span class="pp">${(from??c!=='Hats')?'From ':''}$${p}</span><small class="sz">${sz}</small></span><span class="btn sm">Order</span></a>`).join('')}</div>
<p class="lead" style="margin:0;font-size:13px">Ordering opens Keyla's order form, where you pick sizes and pay.</p>`},
contact(){return `<div><h2>Contact Us</h2><p class="lead">Questions, concerns, or feedback? We'd love to hear from you. Every message goes straight to the West Clovis Monsters board, and we'll get back to you within 24 to 48 hours.</p></div><div class="two"><div class="card">${st.sent==='ok'?`<div class="ok"><b>Thanks!</b> Your message is on its way to the West Clovis Monsters board. We'll reply by email to <b>${(st.cemail||'the email you entered').replace(/[<>&"]/g,'')}</b> within 24 to 48 hours.</div>`:st.sent==='err'?`<div class="ok" style="background:#3a0d10;color:#ff8f8f"><b>Something went wrong.</b> Your message didn't send. Please try again in a minute, or reach out in the Parent Huddle GroupMe.</div>`:st.sent?`<div class="ok"><b>Thanks!</b> This form isn't connected to the board inbox yet, so your message wasn't sent. For now, please reach out in the Parent Huddle GroupMe.</div>`:`<form id="cf" class="form cform"><label>Name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Phone Number<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(559) 555-0123" required></label><label>About<select name="topic">${CONTACT_TOPICS.map(t=>`<option${st.ctopic===t?' selected':''}>${t}</option>`).join('')}</select></label><input name="website" tabindex="-1" autocomplete="off" class="hp" aria-hidden="true">
<label class="full">Athlete Name(s)<input name="athlete" required></label>
<label class="full">Message<textarea name="message" rows="4" required></textarea></label><div><button class="btn">Send Message</button></div></form>`}</div>
<div class="card"><h3>Follow the Monsters</h3><p class="lead">Follow us and tag us in your Monsters content!</p><div class="socials"><a href="https://www.instagram.com/wcmonstersfootball/" target="_blank" rel="noopener"><span class="si">${ico('ig',22)}</span><span><small>Instagram</small><b>@wcmonstersfootball</b></span></a><a href="https://www.facebook.com/wcmonsters" target="_blank" rel="noopener"><span class="si">${ico('fb',22)}</span><span><small>Facebook</small><b>/wcmonsters</b></span></a></div></div></div>`}
};
const lockIco=`<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const regCard=()=>`<a class="card regcta" href="#register"><span class="ti">${ico('register',26)}</span><div><b>New to the Monsters?</b><small>Registration is open to everyone. Register your athlete first, then create your app login.</small></div><span class="go">›</span></a>`;
function authForm(){const m=A.mode,b=A.busy?' disabled':'';
 const msg=A.msg?`<div class="ok">${A.msg}</div>`:'',err=A.err?`<div class="ok bad">${esc(A.err)}</div>`:'';
 if(m==='reset')return `<div class="card authc"><h3>Reset Your Password</h3><p class="lead">We'll email you a link to set a new password.</p>${msg}${err}<form class="form1" data-f="reset"><label>Email<input name="email" type="email" autocomplete="email" required></label><button class="btn"${b}>Send Reset Link</button></form><button class="linkbtn" data-am="in">Back to Sign In</button></div>`;
 if(m==='up')return `<div class="card authc"><h3>Create Your Login</h3><p class="lead">After you sign up, a board member will review and approve your account. You'll get access once you're approved.</p>${msg}${err}<form class="form1" data-f="up"><label>Parent / Guardian Name<input name="full_name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Phone Number<input name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="(559) 555-0123" required></label><label>Athlete Name(s) and Team<input name="athletes" placeholder="Jordan Smith, Junior" required></label><label>Password<input name="password" type="password" autocomplete="new-password" minlength="8" required></label><button class="btn"${b}>Create Account</button></form><p class="lead sm">Already have a login? <button class="linkbtn" data-am="in">Sign In</button></p></div>`;
 return `<div class="card authc"><h3>Sign In</h3><p class="lead">Rosters, schedules, chats and everything else are for approved Monsters families, coaches and board members.</p>${msg}${err}<form class="form1" data-f="in"><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Password<input name="password" type="password" autocomplete="current-password" required></label><button class="btn"${b}>Sign In</button></form><button class="linkbtn" data-am="reset">Forgot Password?</button><p class="lead sm">New here? <button class="linkbtn" data-am="up">Create Your Login</button></p></div>`}
function waitCard(){const p=A.profile;
 if(!p)return `<div class="card authc"><h3>We Couldn't Load Your Account</h3><p class="lead">Please try again in a minute. If it keeps happening, use the Contact page.</p><button class="btn ghost" data-signout>Sign Out</button></div>`;
 if(p.status==='denied')return `<div class="card authc"><span class="lockic">${lockIco}</span><h3>Account Not Approved</h3><p class="lead">The board wasn't able to approve this login. If you think that's a mistake, please reach out at westclovismonsters@gmail.com.</p><p class="lead sm">Signed in as ${esc(p.email)}</p><button class="btn ghost" data-signout>Sign Out</button></div>`;
 return `<div class="card authc"><span class="lockic">${lockIco}</span><h3>Waiting for Approval</h3><p class="lead">Thanks, ${esc((p.full_name||'').split(' ')[0]||'there')}! Your account is pending. A board member will review it soon, usually within a day or two. Once you're approved, everything in the app opens up.</p><p class="lead sm">Signed in as ${esc(p.email)}</p><div class="row"><button class="btn ghost" data-recheck>Check Again</button><button class="btn ghost" data-signout>Sign Out</button></div></div>`}
Object.assign(V,{
gate(){if(!A.ready)return `<div class="card authc"><p class="lead">Loading…</p></div>`;
 const intro=`<div class="intro"><h2>Welcome, Monsters Families</h2>${A.user?'':'<p class="lead">Sign in to see rosters, schedules, chats and more.</p>'}</div>`;
 if(!sb)return `<div class="intro"><h2>Welcome, Monsters Families</h2></div><div class="card authc"><span class="lockic">${lockIco}</span><h3>Parent Logins Are Coming Soon</h3><p class="lead">The rest of the app opens to approved Monsters families once logins are live. Registration is open to everyone now.</p></div>${regCard()}`;
 if(A.user)return intro+waitCard()+regCard();
 return intro+authForm()+regCard()},
account(){const p=A.profile;
 if(A.recovery&&A.user)return `<div><h2>Set a New Password</h2></div><div class="card authc">${A.err?`<div class="ok bad">${esc(A.err)}</div>`:''}<form class="form1" data-f="newpw"><label>New Password<input name="password" type="password" autocomplete="new-password" minlength="8" required></label><button class="btn"${A.busy?' disabled':''}>Save Password</button></form></div>`;
 if(!approved())return V.gate();
 return `<div><h2>Your Account</h2></div>${A.msg?`<div class="ok">${A.msg}</div>`:''}<div class="card authc"><div class="acct"><span class="av">${esc((p.full_name||p.email).split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase())}</span><div><b>${esc(p.full_name||'')}</b><small>${esc(p.email)}</small></div><span class="tag gold">${RL[p.role]}</span></div>
${MY_KIDS&&MY_KIDS.length?`<p class="lead sm">Linked athletes: ${MY_KIDS.map(k=>esc(k.first_name+' '+k.last_name)).join(', ')}</p>`:`<p class="lead sm">No athletes linked to your login yet. The board links them when they approve you.</p>`}
<div class="row">${rank()>=3?`<a class="btn" href="#admin">Board Admin</a>`:''}<button class="btn ghost" data-signout>Sign Out</button></div></div>`},
admin(){if(rank()<3)return `<div class="card authc"><h3>Board Only</h3><p class="lead">This page is for board members.</p></div>`;
 if(!ADM.list){if(!ADM.err)loadAdmin();return `<div><h2>Board Admin</h2></div>${ADM.err?`<div class="ok bad">${esc(ADM.err)}</div>`:'<p class="lead">Loading accounts…</p>'}`}
 const groups={pending:ADM.list.filter(p=>p.status==='pending'),approved:ADM.list.filter(p=>p.status==='approved'),denied:ADM.list.filter(p=>p.status==='denied')};
 const L=groups[ADM.tab];const ath=Object.fromEntries((ADM.athletes||[]).map(a=>[a.id,a]));
 return `<div><h2>Board Admin</h2><p class="lead">Approve new logins, set roles and link parents to their athletes. Parents see Parent pages, coaches also see Coach pages, and board sees everything.</p></div>
${ADM.err?`<div class="ok bad">${esc(ADM.err)}</div>`:''}
<div class="seg seg3">${[['pending','Pending'],['approved','Approved'],['denied','Denied']].map(([k,n])=>`<button data-at="${k}" aria-pressed="${ADM.tab===k}">${n} (${groups[k].length})</button>`).join('')}</div>
${L.length?`<div class="feed2">${L.map(p=>{const me=p.id===A.user.id;const kids=ADM.links.filter(l=>l.user_id===p.id).map(l=>ath[l.athlete_id]).filter(Boolean);
 return `<div class="card mem"><div class="acct"><span class="av">${esc((p.full_name||p.email).split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase())}</span><div><b>${esc(p.full_name||'(No name)')}</b><small>${esc(p.email)}${p.phone?' · '+esc(p.phone):''}</small></div>${p.status==='approved'?`<span class="tag gold">${RL[p.role]}</span>`:''}</div>
${p.athletes?`<p class="lead sm"><b>Says their athletes are:</b> ${esc(p.athletes)}</p>`:''}<p class="lead sm">Signed up ${new Date(p.created_at).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}</p>
${me?`<p class="lead sm">This is you. Another board member has to change your account.</p>`:`<div class="memact"><label>Role<select data-role-for="${p.id}">${Object.entries(RL).map(([k,n])=>`<option value="${k}"${p.role===k?' selected':''}>${n}</option>`).join('')}</select></label>
<div class="row">${p.status!=='approved'?`<button class="btn" data-review="${p.id}" data-st="approved">Approve</button>`:`<button class="btn ghost" data-review="${p.id}" data-st="approved">Save Role</button>`}${p.status!=='denied'?`<button class="btn ghost" data-review="${p.id}" data-st="denied">${p.status==='approved'?'Remove Access':'Deny'}</button>`:''}</div></div>
<div class="kids"><b class="lab">Linked Athletes</b>${kids.length?kids.map(k=>`<span class="chip">${esc(k.first_name+' '+k.last_name)} · ${k.division}<button data-unlink="${p.id}|${k.id}" aria-label="Unlink ${esc(k.first_name)}">×</button></span>`).join(''):'<small>None yet</small>'}
${linkPicker(p,kids)}</div>`}</div>`}).join('')}</div>`:`<div class="card"><p class="lead">${ADM.tab==='pending'?'No one is waiting for approval right now.':'No accounts here yet.'}</p></div>`}`}
});
function render(){if(!V[route])route='home';
 const gated=!approved()&&!PUBLIC_ROUTES.includes(route)||route==='account'&&!approved()&&!A.recovery;
 const home=route==='home'||gated;
 const title=(NAV.find(n=>n[0]===route)||['','Monsters'])[1];
 document.getElementById('bar').innerHTML=home?`<div class="brand"><img alt="Monsters" src="${LOGO}"><div><h1>West Clovis Monsters</h1><small>Youth Football &amp; Cheer</small></div></div>`
  :`<a class="backbtn" href="#home" aria-label="Back to home">${ico('back',24)}</a><div class="brand pbrand"><img alt="Monsters" src="${LOGO}"><div><h1 class="ptitle">${title}</h1><small class="psub">West Clovis Monsters</small></div></div>${route==='store'?(()=>{const n=Object.values(st.cart).reduce((a,b)=>a+b,0);return `<button class="cartbtn" data-cartgo aria-label="Cart, ${n} item${n===1?'':'s'}">${ico('cart',24)}${n?`<b>${n}</b>`:''}</button>`})():''}`;
 const tb=document.getElementById('tabs');tb.hidden=!approved();
 tb.innerHTML=TABS.map(([id,n])=>id==='_slot'?`<span class="tabph" aria-hidden="true"><i></i><span>${n}</span></span>`:`<a href="#${id}" ${id===route?'aria-current="page"':''}>${ico(id,22)}<span>${n}</span></a>`).join('');
 const m=document.getElementById('main');m.className=home?'home':'inner';m.innerHTML=gated?V.gate():V[route]();}
addEventListener('hashchange',()=>{route=location.hash.slice(1);st.cartopen=false;if(route==='admin'||route==='home')loadAdmin();render();scrollTo(0,0)});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if('sponsor' in d){st.ctopic='Sponsorship & Fundraising';st.sent=false;location.hash='#contact';return}else if('mc' in d){st.mc=d.mc}else if('role' in d){st.role=d.role}else if('cv' in d){st.cv=d.cv}else if('ch' in d){st.ch=d.ch}else if('lfo' in d){st.lfo=d.lfo==='1'}else if('hide' in d){LF[d.hide].hid=!LF[d.hide].hid}else if('la' in d){st.la=null}else if('sv' in d){st.sv=d.sv}else if('mon' in d){st.mon=+d.mon;st.day=null}else if('day' in d){st.day=d.day;st.cf=null;const mi=CAL_MONTHS.indexOf(d.day.slice(0,7));if(mi>=0)st.mon=mi}else if('cf' in d){st.cf=st.cf===d.cf?null:d.cf;st.cfall=false}else if('cfmore' in d){st.cfall=true}else if('div' in d){st.div=d.div}else if('add' in d){st.cart[d.add]=(st.cart[d.add]||0)+1;st.paid=false}
 else if('clear' in d){st.cart={};st.paid=false}else if('cartgo' in d){st.cartopen=true}else if('cartclose' in d){st.cartopen=false}else if('dec' in d){const k=d.dec;st.cart[k]=(st.cart[k]||0)-1;if(st.cart[k]<=0)delete st.cart[k];st.paid=false}else if('pay' in d){
  if(!CHECKOUT_URL){st.paid=true}else{const cart={};Object.entries(st.cart).forEach(([i,q])=>cart[STORE[i][0]]=q);st.paid='busy';render();
   fetch(CHECKOUT_URL+'?cart='+encodeURIComponent(JSON.stringify(cart))).then(r=>r.json()).then(j=>{if(j&&j.url){location.href=j.url}else throw 0}).catch(()=>{st.paid='err';render()});return}}else return;render()});
document.addEventListener('change',e=>{const i=e.target;if(i.dataset&&'album' in i.dataset&&i.files.length){ALBUMS[i.dataset.album].n+=i.files.length;render();return}if(i.dataset&&'kid' in i.dataset&&i.files[0]){nsidKids()[i.dataset.kid].files[i.dataset.doc]=i.files[0].name;render()}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,k=f.dataset.f;if(AUTH_F.includes(k))return;
 if(k==='ann'){ANN[st.ch].unshift({by:'Monsters Board',ago:'now',t:f.querySelector('textarea').value})}
 else if(k==='lf'){LF.unshift({k:f.k.value,t:f.t.value,w:f.w.value,ago:'now',hid:false});st.lfo=false}
 else if(k==='la'){st.la=f.lv.value}else if(f.id==='cf'){st.cemail=f.email.value;if(!CONTACT_URL){st.sent=true;render();return}const b=f.querySelector('button.btn');b.disabled=true;b.textContent='Sending…';
  fetch(CONTACT_URL,{method:'POST',mode:'no-cors',body:new URLSearchParams(new FormData(f))}).then(()=>{st.sent='ok'}).catch(()=>{st.sent='err'}).finally(render);return}
 else{st.sent=true}render()});
const AUTH_F=['in','up','reset','newpw'];
document.addEventListener('click',async e=>{const t=e.target.closest('button');if(!t||!sb)return;const d=t.dataset;
 if('am' in d){A.mode=d.am;A.msg='';A.err='';render();return}
 if('signout' in d){await sb.auth.signOut();A.user=null;A.profile=null;A.recovery=false;A.mode='in';A.msg='';A.err='';MY_KIDS=null;CHATS=[];ROSTERS={Senior:[],Junior:[],Peewee:[],Cheer:[]};HEADSHOTS={};ADM.list=null;location.hash='#home';render();return}
 if('recheck' in d){t.disabled=true;await loadProfile();render();return}
 if('at' in d){ADM.tab=d.at;render();return}
 if('review' in d){const id=d.review,sel=document.querySelector(`[data-role-for="${id}"]`);t.disabled=true;
  const {error}=await sb.rpc('review_member',{target:id,new_status:d.st,new_role:sel?sel.value:'parent'});ADM.err=error?authErr(error):'';await loadAdmin();return}
 if('lteam' in d){const [u,tm]=d.lteam.split('|');ADM.team[u]=ADM.team[u]===tm?null:tm;render();return}
 if('link' in d){const ids=[...(ADM.sel[d.link]||[])];if(!ids.length)return;t.disabled=true;t.textContent='Linking…';
  const {error}=await sb.from('athlete_guardians').upsert(ids.map(a=>({athlete_id:a,user_id:d.link})),{onConflict:'athlete_id,user_id',ignoreDuplicates:true});
  ADM.err=error?authErr(error):'';if(!error){ADM.sel[d.link]=new Set();ADM.team[d.link]=null}await loadAdmin();return}
 if('unlink' in d){const [u,a]=d.unlink.split('|');t.disabled=true;
  const {error}=await sb.from('athlete_guardians').delete().eq('user_id',u).eq('athlete_id',a);ADM.err=error?authErr(error):'';await loadAdmin();return}
});
document.addEventListener('submit',async e=>{const f=e.target,k=f.dataset.f;if(!AUTH_F.includes(k)||!sb)return;
 A.busy=true;A.err='';A.msg='';render();const v=Object.fromEntries(new FormData(f));
 // render() rebuilt the form; keep what they typed if we need to show it again
 const back=location.origin+location.pathname;
 try{
  if(k==='in'){const {error}=await sb.auth.signInWithPassword({email:v.email.trim(),password:v.password});if(error)throw error}
  else if(k==='up'){if((v.password||'').length<8)throw new Error('password too short, 8 characters');
   const {data,error}=await sb.auth.signUp({email:v.email.trim(),password:v.password,options:{emailRedirectTo:back,data:{full_name:v.full_name.trim(),phone:v.phone.trim(),athletes:v.athletes.trim()}}});if(error)throw error;
   if(!data.session){A.mode='in';A.msg='Almost done! We sent a confirmation link to <b>'+esc(v.email)+'</b>. Tap it, then sign in here. A board member will approve your account after that.'}}
  else if(k==='reset'){const {error}=await sb.auth.resetPasswordForEmail(v.email.trim(),{redirectTo:back});if(error)throw error;A.msg='If that email has an account, a reset link is on its way. Check your inbox.'}
  else if(k==='newpw'){if((v.password||'').length<8)throw new Error('password too short, 8 characters');const {error}=await sb.auth.updateUser({password:v.password});if(error)throw error;A.recovery=false;A.msg='Your new password is saved.'}
 }catch(err){A.err=authErr(err)}
 A.busy=false;render();
 if(A.err||A.msg){const g=document.querySelector(`form[data-f="${k}"]`);if(g)Object.entries(v).forEach(([n,x])=>{const i=g.elements[n];if(i&&n!=='password')i.value=x})}});
document.addEventListener('change',e=>{const i=e.target;if(i.dataset&&'pick' in i.dataset){const [u,a]=i.dataset.pick.split('|');const s=ADM.sel[u]||(ADM.sel[u]=new Set());i.checked?s.add(a):s.delete(a);render();return}if(i.dataset&&'hs' in i.dataset&&i.files[0]&&MY_KIDS){const kid=MY_KIDS.find(k=>k.id===i.dataset.hs);if(kid)uploadHeadshot(kid,i.files[0])}});
render();
}

if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
