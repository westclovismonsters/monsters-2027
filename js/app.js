{
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LOGO='assets/logo.png';
const NAV=[['home','Home'],['register','Registration'],['nsid','NSID Docs'],['rosters','Rosters'],['schedule','Schedule'],['uniforms','Uniform Fittings'],['combine','Combine Scores'],['attendance','Attendance'],['volunteer','Volunteers & Snacks'],['store','Tickets & Passes'],['chats','Chats'],['merch','Merch'],['contact','Contact']];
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
contact:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
back:'<path d="M15 5l-7 7 7 7"/>'};
const ico=(k,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const TILES=[['register','Registration'],['nsid','NSID Docs'],['rosters','Rosters'],['schedule','Schedule'],['uniforms','Uniform Fittings'],['combine','Combine Scores'],['attendance','Attendance'],['volunteer','Volunteers & Snacks'],['store','Tickets & Passes'],['chats','Chats'],['merch','Merch'],['contact','Contact']];
const TABS=[['home','Home'],['schedule','Schedule'],['rosters','Rosters'],['attendance','Attendance'],['chats','Chats']];
// 2026 season data (from the 2026 Season At-A-Glance and sign-up sites), used for testing.
const ATTEND='https://script.google.com/macros/s/AKfycbztBKXQSnrEXbaYlD-5bPOkwzhYEi8AOVi9GFuZag6vGp-_HbhKeTAQO0lU3S7mVyKO/exec';
const ATTEND_BACKUP='https://westclovismonsters.github.io/Attendance/attendance.html';
const NSID_DOCS=['Birth certificate','School report card','Sports physical','Insurance card','Headshot'];
const NSID_HINT={4:'Plain background. No hats or sunglasses.'};
const NSID_KIDS=[{name:'Jordan Sample',team:'Junior · Football',docs:[{s:'appr',f:'birth-cert.pdf'},{s:'appr',f:'report-card.jpg'},{s:'review',f:'physical.pdf'},{s:'missing'},{s:'appr',f:'jordan-headshot.jpg'}]},
{name:'Ava Sample',team:'Peewee · Cheer',docs:[{s:'review',f:'IMG_2041.jpg'},{s:'missing'},{s:'missing'},{s:'missing'},{s:'missing'}]}];
const SIGNUPS='https://westclovismonsters.github.io/signups-2026/Signup/signup.html';
const COMBINE='https://monsters-combine-2026.vercel.app';
const EVENTS=[
 ['2026-02-28','Early registration opens','Registration'],['2026-03-01','Registration opens','Registration'],
 ['2026-06-06','Monsters Combine & Cheer Showcase','Event'],
 ['2026-07-13','Voluntary football practice begins','Practice','6–8p · Lincoln Elementary'],
 ['2026-07-18','Monsters After Dark','Event','6–10p · Parents only · $$'],
 ['2026-07-19','National Sports ID due','Deadline','By midnight'],
 ['2026-07-21','Cheer practice begins','Practice','6–7:30p · Lincoln Elementary'],
 ['2026-07-27','Regular season football practice begins','Practice','6–8p · No pads'],
 ['2026-07-28','Mandatory parent meeting','Event','6–7p · Lincoln Elementary MPR'],
 ['2026-08-01','Cheer Clinic','Event','10a–12p · Central High School'],
 ['2026-08-03','Full pads football practice begins','Practice','6–8p'],
 ['2026-08-17','First day of school (CUSD)','Practice','No more Monday or Friday practices'],
 ['2026-08-22','GODYFL League Carnival','Event'],
 ['2026-08-29','@ Madtown Mayans','Away game'],
 ['2026-09-05','Bye week','Bye','No game'],
 ['2026-09-12','vs Clovis Sharks','Home game'],
 ['2026-09-12','Fresno State Tailgate','Event','7:30p · Bulldog Stadium · $$'],
 ['2026-09-19','vs Clovis Stampede','Home game'],
 ['2026-09-26','@ Sanger Tribe','Away game'],
 ['2026-10-03','@ Fresno Miners','Away game'],
 ['2026-10-10','vs Clovis Clash','Home game'],
 ['2026-10-17','vs Madera Titans','Home game','Senior Night'],
 ['2026-10-24','@ Dinuba Trojans','Away game'],
 ['2026-10-31','Playoffs: Wildcard','Playoffs'],
 ['2026-11-07','Playoffs: Semi-finals','Playoffs'],
 ['2026-11-14','Playoffs: Championship','Playoffs'],
 ['2026-11-21','Cheer Competition','Event']];
// 2026 game details (from the 2026 Monsters Schedule post). t = kickoff [Peewee, Junior, Senior].
const VO=['Valley Oak Elementary','465 E Chaplain Dr, Fresno, CA 93720'];
const GD={
'2026-08-29':{loc:'MLK Middle School',addr:'601 Lilly St, Madera, CA 93638',t:['1:00 PM','3:00 PM','5:00 PM'],q5:'4:30 PM (Senior)',pay:'Zelle and cash'},
'2026-09-12':{loc:VO[0],addr:VO[1],t:['9:00 AM','11:00 AM','1:00 PM'],q5:'10:30 AM (Junior) · 12:30 PM (Senior)',pay:'Tap Pay (cashless)'},
'2026-09-19':{loc:VO[0],addr:VO[1],t:['9:00 AM','11:00 AM','1:00 PM'],q5:'12:30 PM (Senior)',pay:'Tap Pay (cashless)'},
'2026-09-26':{loc:'Location TBD',addr:'',t:['TBD','TBD','TBD'],q5:'TBD',pay:'GoFan, CashApp, Venmo, Zelle'},
'2026-10-03':{loc:'Fresno High School',addr:'1839 N Echo Ave, Fresno, CA 93704',t:['9:00 AM','11:00 AM','1:00 PM'],q5:'10:30 AM (Junior) · 12:30 PM (Senior)',pay:'Tap Pay and cash'},
'2026-10-10':{loc:VO[0],addr:VO[1],t:['9:00 AM','11:00 AM','1:00 PM'],q5:'10:30 AM (Junior) · 12:30 PM (Senior)',pay:'Tap Pay (cashless)'},
'2026-10-17':{loc:'Clovis West High School',addr:'1070 E Teague Ave, Fresno, CA 93720',t:['3:00 PM','5:00 PM','7:00 PM'],q5:'2:30 PM (Peewee) · 4:30 PM (Junior) · 6:30 PM (Senior)',pay:'Tap Pay (cashless)'},
'2026-10-24':{loc:'Dinuba Intermediate School',addr:'340 E. Kern St., Dinuba, CA 93618',t:['3:00 PM','5:00 PM','7:00 PM'],q5:'6:30 PM (Senior)',pay:'Tap Pay, CashApp, cash'}};
const maps=a=>'https://maps.google.com/?q='+encodeURIComponent(a);
const kick=g=>`<div class="kicks">${['Peewee','Junior','Senior'].map((l,i)=>`<div><small>${l}</small><b>${g.t[i].replace(' PM','p').replace(' AM','a')}</b></div>`).join('')}</div>`;
const gameMore=g=>`<div class="gmore"><div class="slot"><span>Where</span><b>${g.loc}</b></div>${g.addr?`<div class="slot"><span>Address</span><a href="${maps(g.addr)}" target="_blank" rel="noopener">${g.addr}</a></div>`:''}<div class="slot"><span>5th Quarter</span><b>${g.q5}</b></div><div class="slot"><span>Payment</span><b>${g.pay}</b></div></div>`;
const fmt=(iso,o)=>new Date(iso+'T12:00:00').toLocaleDateString('en-US',o);
// Pretend "today" is in season so Home shows a real upcoming game while testing with 2026 data.
// Today's date; add ?today=2026-09-07 to the URL to preview another day.
const QT=new URLSearchParams(location.search).get('today');
const TODAY=QT&&/^\d{4}-\d{2}-\d{2}$/.test(QT)?new Date(QT+'T12:00:00'):new Date();
// Next-game card shows from two weeks before the carnival through the last game.
const CARNIVAL=EVENTS.find(e=>/Carnival/.test(e[1]));
const CARD_FROM=new Date(new Date(CARNIVAL[0]+'T12:00:00').getTime()-14*864e5);
const NEXT=TODAY>=CARD_FROM?EVENTS.find(e=>/game|Playoffs/i.test(e[2])&&new Date(e[0]+'T12:00:00')>=new Date(TODAY.toDateString())):null;
// 2026 rosters (2026_Monsters_All_Rosters.pdf): [jersey, first, last, grade]
const ROSTERS={"Senior": [["0", "Noah", "Sanchez", "5th"], ["1", "Anthony", "Ratliff Jr.", "6th"], ["2", "Donnin", "Williams", "5th"], ["3", "Kaden", "Ivanoff", "5th"], ["4", "William", "Hopkins", "5th"], ["5", "Adrian", "Ochoa", "5th"], ["6", "Nova", "Lamadrid", "6th"], ["7", "Phenix", "Magallan", "5th"], ["8", "Brody", "Myers", "6th"], ["9", "Skyy", "Hubbard Jr.", "6th"], ["10", "Tahj", "Falls", "5th"], ["13", "Noah", "Rader", "5th"], ["14", "Jaxon", "Bencomo", "5th"], ["15", "D’Angelo", "Mackie Jr.", "6th"], ["16", "Jackson", "Taylor", "5th"], ["18", "Greyson", "Laughlin", "5th"], ["21", "Kristopher", "Green", "6th"], ["22", "Noah", "King-Paz", "6th"], ["23", "Eric", "Lopez Jr.", "5th"], ["24", "Camden", "Johnson", "6th"], ["25", "Gabriel", "Rivas", "5th"], ["26", "Elijah", "Fane", "5th"], ["32", "Jeremiah", "Pasillas", "5th"], ["33", "Kyren", "Johnson", "5th"], ["42", "Jaxson", "Ojeda", "6th"], ["53", "Elijah", "Rivas", "6th"], ["54", "Noah", "Sanchez", "6th"], ["62", "Dion", "Fantroy", "6th"], ["73", "Brantley", "Bonsell", "5th"], ["75", "Grayson", "Melton", "6th"], ["85", "Thomas", "Rodriguez", "6th"], ["87", "Hercules", "Valadez", "6th"], ["89", "Miles", "McDonald", "6th"], ["95", "Carter", "Christensen", "6th"], ["99", "Kyle", "Grayson", "5th"]], "Junior": [["0", "Nash", "Garcia", "4th"], ["1", "Josiah", "Toledo", "3rd"], ["2", "Cyrus", "Vasquez", "3rd"], ["3", "Joseph", "Mendoza Jr.", "3rd"], ["4", "Leo", "Gonzalez", "3rd"], ["5", "Rick", "Pinnace Jr.", "3rd"], ["7", "Ryan", "Taylor", "4th"], ["8", "Martin", "Hayes Jr.", "4th"], ["10", "Cayden", "Talbot", "4th"], ["11", "Jase", "Davis", "4th"], ["12", "Jasper", "Velasquez", "4th"], ["13", "Prince Levi", "Martinez", "4th"], ["14", "Nolan", "Paz", "4th"], ["15", "Dominic", "Rivas-Garcia", "3rd"], ["17", "Desmond", "Murff", "4th"], ["18", "Desmond", "Matthews", "4th"], ["19", "Amir", "Shabazz", "3rd"], ["21", "Zeke", "Hernandez", "4th"], ["23", "Niall", "Ferguson", "3rd"], ["24", "Bryson", "Fane", "4th"], ["25", "Xxavior", "Sumler", "3rd"], ["26", "Jonah", "Sanchez", "3rd"], ["32", "Christian", "Ramos", "4th"], ["54", "Petey", "Sullivan", "3rd"], ["55", "Jackson", "Barton", "4th"], ["61", "Kingston", "Sebastian", "3rd"], ["62", "Josiah", "Espana", "3rd"], ["66", "Joseph", "Williams", "3rd"], ["67", "Kalum", "Turner", "3rd"], ["72", "Julian", "Nevarez", "4th"], ["75", "Max", "Shockley", "4th"], ["77", "Noah", "Dodson", "4th"], ["79", "Killian", "Ochoa", "4th"], ["81", "Noah", "Tsehaye", "4th"], ["99", "Damon", "Matus", "2nd"]], "Peewee": [["1", "Jaxon", "Sam", "1st"], ["2", "Olachukwu", "Chidolue", "2nd"], ["3", "Román", "Hopkins", "2nd"], ["5", "Zackary", "Weaver", "K"], ["7", "Joseph", "Johnston", "2nd"], ["8", "Reign", "Gutierrez", "2nd"], ["10", "Bodhi", "Sanchez", "K"], ["11", "Nolan", "Grim", "2nd"], ["12", "Lukas", "Rader", "2nd"], ["16", "Dominic", "Johnston", "K"], ["20", "Mateo", "Gonzalez", "2nd"], ["22", "Levi", "Johnson", "2nd"], ["23", "Carter", "Aguilar", "K"], ["25", "Jonas", "Keys", "1st"], ["26", "Alexzander", "De Leon", "2nd"], ["32", "Matteo", "Sardisco", "K"], ["43", "Emmett", "Hagan", "1st"], ["50", "Johnny", "Flores", "1st"], ["51", "Mateo", "Gonzalez", "2nd"], ["60", "Devin", "Matthews", "1st"], ["69", "Keigan", "McDonald", "1st"], ["77", "Aiden", "Sam", "2nd"], ["87", "Ezra", "Hernandez", "1st"], ["89", "Tommy", "Barsoom", "2nd"], ["98", "Nicholas", "Pasillas", "2nd"]], "Cheer": [["", "Adeline", "Sebastian", "1st"], ["", "Alana", "Gonzalez", "4th"], ["", "Alexis", "Garcia-Rivas", "4th"], ["", "Amelia", "Montoya", "1st"], ["", "Aria", "Fierro", "5th"], ["", "Ariana", "Hernandez", "4th"], ["", "Arya", "Fane", "1st"], ["", "Aubree", "Camacho", "4th"], ["", "Aulani", "Sepulveda", "1st"], ["", "Avery", "Marquez", "3rd"], ["", "Claire", "Talbot", "4th"], ["", "Esme", "Peraza", "4th"], ["", "Faith", "Aguilar", "3rd"], ["", "Gianna", "Segura", "4th"], ["", "Jasmine", "Bottoms", "2nd"], ["", "Josephine", "Sardisco", "K"], ["", "June", "Arroyo", "1st"], ["", "Kehlani", "Rivas", "1st"], ["", "Madeline", "Hering", "3rd"], ["", "Naomi", "De Leon", "5th"], ["", "Natalie", "Grim", "2nd"], ["", "Nora", "Grim", "4th"], ["", "Novelle", "Dillon", "4th"], ["", "Penelope", "Acosta", "1st"], ["", "Raegan", "Dodson", "2nd"], ["", "Roberto", "Rodriguez", "2nd"], ["", "Rosalia", "Barajas", "4th"], ["", "Violet", "Ybarra", "6th"], ["", "Zoey", "Flores Hernandez", "3rd"]]};
const GRADES={"Senior": "Grades 5–6", "Junior": "Grades 3–4", "Peewee": "Grades K–2", "Cheer": "Grades K–6"};
const STORE=[['Volunteer buy-out',50,'Per volunteer spot','#9b0008'],['Monsters After Dark',10,'Sat, Jul 18 · 6–10p · Parents only','#151517'],['Fresno State Tailgate',20,'Sat, Sep 12 · 7:30p · Bulldog Stadium','#3a3a40'],['Super Fan season pass',25,'All 5 home games','#9b0008'],['Banquet ticket',5,'End of season','#3a3a40'],['GODYFL Carnival ticket','gofan','Sat, Aug 22 · sold on GoFan','#151517','https://gofan.co/event/6735911?schoolId=CA101185'],['Playoff ticket','gofan','From Oct 31 · sold on GoFan','#151517','https://gofan.co/event/5255672?schoolId=CA101185'],['Cheer Competition ticket','gofan','Sat, Nov 21 · sold on GoFan','#151517','https://gofan.co/event/7081770']];
const REG_UNUSED=[['Senior football','Season registration','Opens Feb 28'],['Junior football','Season registration','Opens Feb 28'],['Peewee football','Season registration','Opens Feb 28'],['Cheer','All squads','Opens Feb 28'],['Combine','Sat, Jun 6 · Combine & Cheer Showcase','Separate sign-up'],['Cheer Clinic','Sat, Aug 1 · 10a–12p · Central High','Separate sign-up'],['Cheer Competition','Sat, Nov 21','Separate sign-up']];
const REG_URL='https://app.teamlinkt.com/register/find/westclovismonsters';
const CHATS=[['Parent Huddle','https://groupme.com/join_group/113524042/63CVRsBS'],['Senior team chat','https://groupme.com/join_group/113524179/HZr86arN'],['Junior team chat','https://groupme.com/join_group/113524174/6lGpZzlI'],['Peewee team chat','https://groupme.com/join_group/113524144/GisNWqxv'],['Cheer team chat','https://groupme.com/join_group/113524098/wCUEQkrU']];
const st={div:'Senior',cart:{},sent:false,paid:false};
let route=(location.hash||'#home').slice(1);
const tagc=k=>k==='Home game'?'red':k==='Away game'||k==='Playoffs'?'gold':'';

const V={
home(){const n=NEXT;return `<div class="intro"><h2>Welcome to the 2026 Season</h2><p class="lead">Everything Monsters, all in one place</p></div>${n?`<a class="next" href="#schedule"><div class="nextl"><span class="tag gold">Next game · ${n[2]==='Home game'?'Home':n[2]==='Away game'?'Away':'Playoffs'}</span><b>${n[1]}</b><span>${GD[n[0]]?GD[n[0]].loc:''}</span>${n[3]?`<span>${n[3]}</span>`:''}</div><div class="nextr"><small>${fmt(n[0],{weekday:'short'})}</small><span class="t">${fmt(n[0],{day:'numeric'})}</span><small>${fmt(n[0],{month:'short'})}</small></div>${GD[n[0]]?kick(GD[n[0]]):''}</a>`:''}
<nav class="tiles" aria-label="Sections">${TILES.map(([id,n])=>`<a class="tile" href="#${id}"><span class="ti">${ico(id,28)}</span><span>${n}</span></a>`).join('')}</nav>`},
register(){const teams=[['Senior','Grades 5–6'],['Junior','Grades 3–4'],['Peewee','Grades K–2'],['Cheer','Grades K–6']];
 const ev=[['Combine','Sat, Jun 6 · Combine & Cheer Showcase'],['Cheer Clinic','Sat, Aug 1 · 10a–12p · Central High'],['Cheer Competition','Sat, Nov 21']];
 return `<div><h2>Registration</h2><p class="lead">Register each athlete separately.</p></div>
<h3 class="sec">2026 Season Registration</h3><div class="card"><div class="row" style="justify-content:space-between;align-items:baseline;margin-bottom:4px"><span class="price">$400</span><span class="tag gold">$350 if paid in full</span></div><p class="lead" style="margin:0 0 6px">Opens Feb 28 · Pick your athlete's team</p>${teams.map(([t,g])=>`<div class="slot"><div><b>${t}</b><br><span class="lead" style="margin:0;font-size:13px">${g}</span></div><a class="btn" href="${REG_URL}" target="_blank" rel="noopener">Register</a></div>`).join('')}</div>
<h3 class="sec">Combine, Clinic &amp; Comp</h3><div class="grid">${ev.map(([t,d])=>`<div class="card" style="display:flex;flex-direction:column;gap:8px"><h3>${t}</h3><span class="lead" style="margin:0">${d}</span><span class="price" style="font-size:20px">$0</span><a class="btn" href="${REG_URL}" target="_blank" rel="noopener">Register</a></div>`).join('')}</div>`},
store(){const items=Object.entries(st.cart);const total=items.reduce((a,[i,q])=>a+STORE[i][1]*q,0);
 return `<div><h2>Tickets &amp; Passes</h2><p class="lead">Tickets, passes and volunteer buy-outs.</p></div><div class="grid">${STORE.map(([t,p,d,c,u],i)=>`<div class="card" style="display:flex;flex-direction:column;gap:8px"><div class="img" style="background:${c}">${t}</div><h3>${t}</h3><span class="lead" style="margin:0;font-size:14px">${d}</span><div class="row" style="justify-content:space-between"><span class="price">${p==='gofan'?'GoFan':p==null?'$—':'$'+p}</span>${p==='gofan'?(u?`<a class="btn" href="${u}" target="_blank" rel="noopener">Buy on GoFan</a>`:`<button class="btn ghost" disabled>Link coming</button>`):p==null?`<button class="btn ghost" disabled>Price coming</button>`:`<button class="btn" data-add="${i}">${st.cart[i]?'Add another':'Add to cart'}</button>`}</div></div>`).join('')}</div>
 ${items.length?`<div class="cart"><span>${items.map(([i,q])=>`${q} × ${STORE[i][0]}`).join(', ')}</span><div class="row"><b class="price" style="font-size:20px">$${total}</b><button class="btn gold" data-pay>Checkout</button><button class="btn ghost" data-clear>Clear</button></div>${st.paid?`<div class="ok" style="flex-basis:100%">Checkout isn't connected yet.</div>`:''}</div>`:''}`},
volunteer(){return `<div class="embedhead"><div><h2>Volunteers &amp; Snacks</h2><p class="lead">Every family covers 3 volunteer spots and one snack week.</p></div><a class="btn ghost" href="${SIGNUPS}" target="_blank" rel="noopener">Open full screen</a></div><iframe class="embed" src="${SIGNUPS}" title="Volunteer and snack sign-ups" loading="lazy"></iframe>`},
schedule(){let m='';return `<div><h2>Season at a glance</h2><p class="lead">Schedule subject to change. Uniform colors and updates are shared in the Parent Huddle GroupMe. Tap a game for kickoff times and details.</p></div><div class="card adm"><b>League admission</b><p class="lead" style="margin:2px 0 0">$8 general · $5 seniors (65+), veterans and students (K–12). No outside food or drinks, please support each team's snack bar.</p></div><div class="card"><ul class="sched">${EVENTS.map(([d,t,k,x])=>{const mo=fmt(d,{month:'long'});const h=mo!==m?(m=mo,`<li class="mo">${mo}</li>`):'';const g=GD[d];return h+`<li><span class="d">${fmt(d,{month:'short',day:'numeric'})}<small>${fmt(d,{weekday:'short'})}</small></span><span>${t}${g?`<br><span class="lead" style="margin:0;font-size:13px">${g.loc}</span>`:''}${x?`<br><span class="lead" style="margin:0;font-size:13px">${x}</span>`:''}</span><span class="tag ${tagc(k)}">${k}</span>${g?`<details class="gd"><summary>Kickoffs &amp; details</summary>${kick(g)}${gameMore(g)}</details>`:''}</li>`}).join('')}</ul><p class="lead" style="font-size:13px;margin-top:10px">$$ = additional cost</p></div>`},
rosters(){const r=ROSTERS[st.div];const cheer=st.div==='Cheer';return `<div><h2>Rosters</h2></div><div class="tabs">${Object.keys(ROSTERS).map(d=>`<button data-div="${d}" aria-pressed="${st.div===d}">${d}</button>`).join('')}</div><p class="lead" style="margin:0">2026 ${st.div}${cheer?'':' team'} · ${GRADES[st.div]} · ${r.length} ${cheer?'cheerleaders':'players'}</p><div class="card scroll" style="padding:8px 12px"><table class="roster"><thead><tr>${cheer?'':'<th>#</th>'}<th>First</th><th>Last</th><th>Grade</th></tr></thead><tbody>${r.map(([n,f,l,g])=>`<tr>${cheer?'':`<td class="n">${esc(n)}</td>`}<td>${esc(f)}</td><td>${esc(l)}</td><td>${esc(g)}</td></tr>`).join('')}</tbody></table></div>`},
combine(){return `<div class="embedhead"><div><h2>Combine Scores</h2><p class="lead">Results, records and the leaderboard from Combine day.</p></div><a class="btn ghost" href="${COMBINE}" target="_blank" rel="noopener">Open full screen</a></div><iframe class="embed" src="${COMBINE}" title="Monsters Combine" loading="lazy"></iframe>`},
uniforms(){return `<div><h2>Uniform Fittings</h2><p class="lead">Fitting times open before fitting day.</p></div><div class="card"><h3>Not open yet</h3><p class="lead">We'll post fitting day details in the Parent Huddle and here when sign-ups open.</p></div>`},
chats(){return `<div><h2>Chats</h2><p class="lead">Our chats live on GroupMe. Tap to open the app.</p></div><div class="grid">${CHATS.map(([t,u])=>`<div class="card" style="display:flex;flex-direction:column;gap:8px"><h3>${t}</h3>${u?`<a class="btn" href="${u}" target="_blank" rel="noopener">Open in GroupMe</a>`:`<button class="btn ghost" disabled>Link coming</button>`}</div>`).join('')}</div>`},
nsid(){const S={missing:['Missing','red'],review:['Under review','gold'],appr:['Approved','appr']};
return `<div><h2>NSID Docs</h2><p class="lead">Upload 4 documents and a headshot for each child. The board reviews each one before the season.</p></div>
<div class="demo">Preview with sample kids. Nothing is uploaded or saved yet.</div>
${NSID_KIDS.map((k,ki)=>{const done=k.docs.filter(d=>d.s==='appr').length;return `<div class="card kid">
<div class="kidhead"><span class="av">${k.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</span><div><b>${k.name}</b><small>${k.team}</small></div><span class="kc ${done===k.docs.length?'all':''}">${done}/${k.docs.length}</span></div>
<div class="segs">${k.docs.map(d=>`<i class="${d.s}"></i>`).join('')}</div>
${k.docs.map((d,di)=>`<div class="doc"><span class="di ${d.s}">${d.s==='appr'?'✓':d.s==='review'?'•':'!'}</span><div class="dn"><b>${NSID_DOCS[di]}</b>${NSID_HINT[di]?`<em class="hint">${NSID_HINT[di]}</em>`:''}<span class="tag ${S[d.s][1]}">${S[d.s][0]}</span>${d.f?`<small>${d.f}</small>`:''}</div>${d.s==='appr'?'':`<label class="btn ${d.s==='missing'?'':'ghost'} sm">${d.s==='missing'?'Upload':'Replace'}<input type="file" accept="${di===4?'image/*':'image/*,application/pdf'}" data-kid="${ki}" data-doc="${di}" hidden></label>`}</div>`).join('')}
</div>`}).join('')}
<p class="lead" style="margin:0;font-size:14px">Tip: snap a clear photo of each page, or upload a PDF.</p>`},
attendance(){return `<div><h2>Attendance</h2><p class="lead">Take practice and game attendance.</p></div><div class="card" style="display:flex;flex-direction:column;gap:10px"><a class="btn" href="${ATTEND}" target="_blank" rel="noopener">Open attendance</a><a class="btn ghost" href="${ATTEND_BACKUP}" target="_blank" rel="noopener">Backup link</a><p class="lead" style="margin:0">Use the backup link only if the main one won't load.</p></div>`},
merch(){return `<div><h2>Merch</h2><p class="lead">Monsters gear for players, cheer and fans.</p></div><div class="card"><h3>Link coming</h3><p class="lead" style="margin:0">The Monsters merch shop will open from here.</p></div>`},
contact(){return `<div><h2>Contact us</h2><p class="lead">Questions go to the Monsters board.</p></div><div class="two"><div class="card">${st.sent?`<div class="ok"><b>Thanks!</b> The contact form isn't connected yet. Please email westclovismonsters@gmail.com.</div>`:`<form id="cf" class="form"><label>Name<input required></label><label>Email<input type="email" required></label><label>About<select><option>General</option><option>Registration</option><option>Volunteering</option><option>Senior</option><option>Junior</option><option>Peewee</option><option>Cheer</option></select></label><label style="grid-column:1/-1">Question<textarea rows="4" required></textarea></label><div><button class="btn">Send question</button></div></form>`}</div>
<div class="card"><h3>Follow the Monsters</h3><p class="lead">Game photos, announcements and highlights.</p><div class="row" style="margin-top:10px"><a class="btn ghost" href="https://www.instagram.com/wcmonstersfootball/" target="_blank" rel="noopener">Instagram</a><a class="btn ghost" href="https://www.facebook.com/wcmonsters" target="_blank" rel="noopener">Facebook</a></div><p class="lead" style="margin-top:14px">westclovismonsters@gmail.com</p></div></div>`}
};
function render(){if(!V[route])route='home';const home=route==='home';
 const title=(NAV.find(n=>n[0]===route)||['','Monsters'])[1];
 document.getElementById('bar').innerHTML=home?`<div class="brand"><img alt="Monsters" src="${LOGO}"><div><h1>West Clovis Monsters</h1><small>Youth Football &amp; Cheer</small></div></div>`
  :`<a class="backbtn" href="#home" aria-label="Back to home">${ico('back',24)}</a><h1 class="ptitle">${title}</h1>`;
 document.getElementById('tabs').innerHTML=TABS.map(([id,n])=>`<a href="#${id}" ${id===route?'aria-current="page"':''}>${ico(id,22)}<span>${n}</span></a>`).join('');
 const m=document.getElementById('main');m.className=home?'home':'inner';m.innerHTML=V[route]();}
addEventListener('hashchange',()=>{route=location.hash.slice(1);render();scrollTo(0,0)});
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;const d=t.dataset;
 if('div' in d){st.div=d.div}else if('add' in d){st.cart[d.add]=(st.cart[d.add]||0)+1;st.paid=false}
 else if('clear' in d){st.cart={};st.paid=false}else if('pay' in d){st.paid=true}else return;render()});
document.addEventListener('change',e=>{const i=e.target;if(i.dataset&&'kid' in i.dataset&&i.files[0]){NSID_KIDS[i.dataset.kid].docs[i.dataset.doc]={s:'review',f:i.files[0].name};render()}});
document.addEventListener('submit',e=>{e.preventDefault();st.sent=true;render()});
render();
}

if('serviceWorker' in navigator){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
