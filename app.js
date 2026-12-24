/* ScholarPress — open-access research journal platform.
   Accounts, submissions, reviews and reading lists stay in this browser (localStorage).
   Passwords are kept only as a salted SHA-256 hash, never in plain text and never sent anywhere. */
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('sp_'+k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){localStorage.setItem('sp_'+k,JSON.stringify(v))}};
const usd=n=>'$'+Number(n).toLocaleString('en-US');
const fmtDate=d=>new Date(d+'T00:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------------- catalogue ---------------- */
const JOURNALS=[
{id:'jbs',name:'Journal of Bengal Studies',field:'Humanities',img:'images/library.jpg',issn:'2413-9021',impact:2.4,accept:28,days:34,apc:180,oa:true,freq:'Quarterly',editor:'Prof. Anisur Rahman, University of Dhaka',desc:'History, language, literature and society of Bengal and South Asia — from medieval manuscripts to contemporary urban life.',topics:['History','Literature','Linguistics','Cultural studies']},
{id:'jph',name:'Journal of Public Health & Society',field:'Medicine & Health',img:'images/medical.jpg',issn:'2413-9048',impact:3.8,accept:22,days:41,apc:320,oa:true,freq:'Bimonthly',editor:'Dr. Farhana Chowdhury, icddr,b',desc:'Epidemiology, health systems, nutrition and community medicine with a focus on low- and middle-income countries.',topics:['Epidemiology','Nutrition','Health policy','Community health']},
{id:'jcs',name:'Journal of Computing Systems',field:'Computer Science',img:'images/data.jpg',issn:'2413-9072',impact:4.6,accept:19,days:38,apc:450,oa:true,freq:'Monthly',editor:'Prof. Tanvir Ahmed, BUET',desc:'Algorithms, machine learning, software engineering, networks and human-computer interaction, with reproducible-code review.',topics:['Machine learning','Software engineering','Networks','HCI']},
{id:'jee',name:'Journal of Environment & Ecology',field:'Environment',img:'images/climate.jpg',issn:'2413-9099',impact:3.1,accept:26,days:36,apc:260,oa:true,freq:'Quarterly',editor:'Dr. Sharmila Das, Jahangirnagar University',desc:'Climate adaptation, riverine ecosystems, biodiversity and environmental policy across the Bengal delta and beyond.',topics:['Climate adaptation','Biodiversity','Water','Policy']},
{id:'jea',name:'Journal of Economics & Development',field:'Social Sciences',img:'images/campus.jpg',issn:'2413-9110',impact:2.9,accept:24,days:44,apc:240,oa:false,freq:'Quarterly',editor:'Prof. Mahmudul Hasan, BRAC University',desc:'Development economics, labour markets, microfinance, trade and public policy — rigorous empirics with open data.',topics:['Development','Labour','Microfinance','Trade']},
{id:'jls',name:'Journal of Life Sciences',field:'Life Sciences',img:'images/lab.jpg',issn:'2413-9137',impact:4.1,accept:21,days:39,apc:390,oa:true,freq:'Monthly',editor:'Dr. Nusrat Jahan, University of Dhaka',desc:'Molecular biology, genetics, microbiology and biotechnology, including a fast-track track for outbreak-relevant work.',topics:['Genetics','Microbiology','Biotechnology','Cell biology']},
{id:'jed',name:'Journal of Education Research',field:'Education',img:'images/team.jpg',issn:'2413-9153',impact:2.2,accept:31,days:29,apc:150,oa:true,freq:'Quarterly',editor:'Prof. Rokeya Sultana, IER, University of Dhaka',desc:'Learning outcomes, teacher education, curriculum and education technology from primary school to university.',topics:['Teacher education','EdTech','Curriculum','Assessment']},
{id:'jag',name:'Journal of Agriculture & Food Security',field:'Agriculture',img:'images/climate.jpg',issn:'2413-9170',impact:2.7,accept:29,days:33,apc:170,oa:true,freq:'Bimonthly',editor:'Dr. Kamrul Islam, Bangladesh Agricultural University',desc:'Crop science, fisheries, livestock and food systems research that reaches farmers, extension workers and policymakers.',topics:['Crop science','Fisheries','Livestock','Food systems']},
{id:'jen',name:'Journal of Engineering & Technology',field:'Engineering',img:'images/lab2.jpg',issn:'2413-9196',impact:3.4,accept:23,days:37,apc:340,oa:false,freq:'Bimonthly',editor:'Prof. Saiful Islam, BUET',desc:'Civil, electrical, mechanical and materials engineering — structures, power systems, robotics and resilient infrastructure.',topics:['Structures','Power systems','Robotics','Materials']},
{id:'jps',name:'Journal of Psychology & Behaviour',field:'Social Sciences',img:'images/desk.jpg',issn:'2413-9218',impact:2.6,accept:27,days:35,apc:210,oa:true,freq:'Quarterly',editor:'Dr. Arif Mahmud, University of Rajshahi',desc:'Clinical, cognitive and social psychology, mental-health services and behavioural interventions in community settings.',topics:['Clinical','Cognitive','Social','Mental health']},
{id:'jma',name:'Journal of Mathematics & Statistics',field:'Mathematics',img:'images/writing.jpg',issn:'2413-9234',impact:2.0,accept:25,days:47,apc:140,oa:true,freq:'Quarterly',editor:'Prof. Dilruba Ahmed, University of Dhaka',desc:'Pure and applied mathematics, statistical methodology and data science theory, with full proof and code supplements.',topics:['Pure maths','Statistics','Data science','Modelling']},
{id:'jla',name:'Journal of Law & Governance',field:'Law & Policy',img:'images/book2.jpg',issn:'2413-9250',impact:1.9,accept:30,days:42,apc:160,oa:false,freq:'Quarterly',editor:'Prof. Sara Hossain, Independent University',desc:'Constitutional law, human rights, local governance and regulatory reform, with case-note and commentary sections.',topics:['Human rights','Governance','Regulation','Case notes']}
];
const ARTICLES=[
{id:'a01',title:'Monsoon variability and rice yield stability in the Bengal delta, 1985–2024',authors:'Sharmila Das, Kamrul Islam, Priya Nair',journal:'jee',date:'2026-11-18',type:'Research article',cites:47,views:8120,oa:true,keywords:['monsoon','rice','climate adaptation','delta'],abstract:'Using four decades of station rainfall and district yield records, we show that yield stability depends less on total monsoon rainfall than on the timing of dry spells during panicle initiation. A two-week dry spell in that window cuts yield by 11–14%, an effect partly offset where farmers have shifted to short-duration varieties.'},
{id:'a02',title:'A lightweight transformer for low-resource Bangla sentiment analysis',authors:'Tanvir Ahmed, Rifat Chowdhury, Mei-Lin Chen',journal:'jcs',date:'2026-12-02',type:'Research article',cites:63,views:12440,oa:true,keywords:['NLP','Bangla','transformer','sentiment'],abstract:'We present BanglaLite, a 38M-parameter transformer distilled for Bangla social-media text. On three public benchmarks it matches models four times its size while running in real time on a mid-range phone, and we release the training corpus under an open licence.'},
{id:'a03',title:'Community health workers and maternal referral completion in rural Chattogram',authors:'Farhana Chowdhury, Abdul Karim, Sarah Mensah',journal:'jph',date:'2026-10-27',type:'Research article',cites:38,views:6930,oa:true,keywords:['maternal health','referral','community health'],abstract:'In a stepped-wedge study across 42 unions, structured accompaniment by community health workers raised completed maternal referrals from 54% to 79%. Transport cost, not distance alone, was the strongest remaining barrier.'},
{id:'a04',title:'Reading the Padma: river narratives in nineteenth-century Bengali periodicals',authors:'Anisur Rahman, Debjani Sen',journal:'jbs',date:'2026-09-14',type:'Review article',cites:19,views:4210,oa:true,keywords:['Padma','periodicals','literary history'],abstract:'Drawing on digitised runs of six periodicals, this review traces how the Padma shifted from a figure of divine caprice to an object of engineering and revenue administration between 1850 and 1900.'},
{id:'a05',title:'Microfinance graduation and household resilience after flood shocks',authors:'Mahmudul Hasan, Grace Okafor, Imran Hossain',journal:'jea',date:'2026-11-05',type:'Research article',cites:52,views:9870,oa:false,keywords:['microfinance','resilience','flood','graduation'],abstract:'Panel data from 2,400 households show that asset-transfer graduation programmes raise consumption smoothing after floods, but effects fade where local markets remain thin. Market linkage support doubles the five-year impact.'},
{id:'a06',title:'CRISPR screening identifies host factors for dengue virus replication',authors:'Nusrat Jahan, Kenji Watanabe, Fatema Akter',journal:'jls',date:'2026-12-09',type:'Research article',cites:71,views:15320,oa:true,keywords:['dengue','CRISPR','host factors'],abstract:'A genome-wide CRISPR knockout screen in human hepatic cells identifies 23 host factors required for dengue replication, including two druggable kinases. Validation in primary cells confirms a 90% reduction in viral titre.'},
{id:'a07',title:'What makes a good primary teacher? Classroom observation evidence from 600 schools',authors:'Rokeya Sultana, James Mwangi',journal:'jed',date:'2026-08-21',type:'Research article',cites:29,views:5640,oa:true,keywords:['teachers','observation','primary education'],abstract:'Structured observations in 600 primary classrooms link specific practices — checking for understanding, worked examples, and feedback within the lesson — to learning gains of up to 0.34 standard deviations.'},
{id:'a08',title:'Salinity-tolerant rice varieties under farmer-managed conditions',authors:'Kamrul Islam, Ayesha Siddiqua, Tom Becker',journal:'jag',date:'2026-10-03',type:'Field report',cites:24,views:4880,oa:true,keywords:['rice','salinity','varieties','field trial'],abstract:'Farmer-managed trials in Satkhira and Khulna compare five salinity-tolerant varieties. Two lines out-yield local checks by 0.8 t/ha at moderate salinity, with grain quality scores farmers rated acceptable.'},
{id:'a09',title:'Seismic retrofit of unreinforced masonry schools: a costed design catalogue',authors:'Saiful Islam, Maria Gonzalez, Rakibul Karim',journal:'jen',date:'2026-11-22',type:'Research article',cites:33,views:7210,oa:false,keywords:['seismic','retrofit','schools','masonry'],abstract:'We present tested retrofit details for the most common unreinforced masonry school typology in South Asia, with unit costs from 11 completed projects and a prioritisation method for district engineers.'},
{id:'a10',title:'Sleep, screen time and adolescent anxiety: a three-wave longitudinal study',authors:'Arif Mahmud, Hannah Lee, Sharmin Sultana',journal:'jps',date:'2026-09-30',type:'Research article',cites:44,views:11050,oa:true,keywords:['adolescents','anxiety','sleep','screens'],abstract:'Following 1,850 adolescents over 18 months, we find that late-night screen use predicts anxiety mainly through displaced sleep. A school-based sleep-hygiene module reduced symptoms in the intervention arm.'},
{id:'a11',title:'Bayesian small-area estimation of district poverty with survey and census data',authors:'Dilruba Ahmed, Peter Novak',journal:'jma',date:'2026-08-12',type:'Research article',cites:17,views:3420,oa:true,keywords:['Bayesian','small-area','poverty mapping'],abstract:'We combine household survey microdata with census covariates in a unit-level Bayesian model, producing district poverty estimates with credible intervals narrow enough for targeting decisions.'},
{id:'a12',title:'Local government finance and service delivery: evidence from union parishads',authors:'Sara Hossain, David Osei',journal:'jla',date:'2026-10-19',type:'Policy analysis',cites:15,views:3980,oa:false,keywords:['local government','finance','services'],abstract:'Own-source revenue effort predicts road maintenance and water-point functionality better than transfer volume. We propose a matching-grant design that rewards revenue effort without penalising poor unions.'},
{id:'a13',title:'Groundwater arsenic and cognitive outcomes in school-age children',authors:'Farhana Chowdhury, Li Wei, Nasrin Akter',journal:'jph',date:'2026-07-25',type:'Research article',cites:58,views:9040,oa:true,keywords:['arsenic','cognition','children','groundwater'],abstract:'Children drinking from wells above 50 µg/L arsenic score 0.21 SD lower on working-memory tests. Switching to safe sources for two years is associated with partial recovery.'},
{id:'a14',title:'Federated learning for hospital readmission prediction across six sites',authors:'Mei-Lin Chen, Tanvir Ahmed, Omar Farouk',journal:'jcs',date:'2026-11-29',type:'Research article',cites:49,views:10380,oa:true,keywords:['federated learning','healthcare','prediction'],abstract:'A federated model trained across six hospitals predicts 30-day readmission as accurately as a pooled-data model, without patient records leaving any site. We report communication costs and fairness audits by age and sex.'},
{id:'a15',title:'Mangrove restoration and storm-surge protection: a meta-analysis',authors:'Priya Nair, Sharmila Das',journal:'jee',date:'2026-06-16',type:'Review article',cites:66,views:12760,oa:true,keywords:['mangrove','storm surge','meta-analysis'],abstract:'Across 74 studies, each kilometre of healthy mangrove reduces storm-surge height by an average of 12%. Protection depends strongly on forest width and continuity, with fragmented stands performing far worse.'},
{id:'a16',title:'Antibiotic resistance genes in Dhaka canal water: a seasonal survey',authors:'Fatema Akter, Nusrat Jahan, Erik Johansson',journal:'jls',date:'2026-12-14',type:'Research article',cites:12,views:5210,oa:true,keywords:['antimicrobial resistance','water','surveillance'],abstract:'Metagenomic sampling of 18 canal sites finds clinically important resistance genes year-round, peaking after monsoon flushing. Hospital-adjacent sites carry the highest loads.'},
{id:'a17',title:'Mobile money, remittances and rural consumption smoothing',authors:'Imran Hossain, Grace Okafor',journal:'jea',date:'2026-05-20',type:'Research article',cites:41,views:8340,oa:false,keywords:['mobile money','remittances','consumption'],abstract:'Households receiving remittances by mobile money smooth consumption after income shocks 30% more effectively than cash receivers, an effect concentrated among women recipients.'},
{id:'a18',title:'Formative assessment training at scale: a randomised trial in 300 madrasas',authors:'James Mwangi, Rokeya Sultana, Bilal Ahmed',journal:'jed',date:'2026-11-11',type:'Research article',cites:21,views:6120,oa:true,keywords:['formative assessment','RCT','madrasa'],abstract:'A low-cost training and coaching model raised student mathematics scores by 0.18 SD after one year. Effects were largest where head teachers joined classroom observation cycles.'},
{id:'a19',title:'Pond polyculture with small indigenous fish: nutrition and income outcomes',authors:'Ayesha Siddiqua, Kamrul Islam',journal:'jag',date:'2026-09-08',type:'Research article',cites:18,views:4470,oa:true,keywords:['aquaculture','nutrition','small fish'],abstract:'Adding small indigenous species to carp polyculture raised household fish consumption and micronutrient intake without reducing carp yield, in a two-season trial with 480 pond owners.'},
{id:'a20',title:'Low-cost air-quality sensor networks: calibration drift in humid climates',authors:'Maria Gonzalez, Saiful Islam, Chen Wei',journal:'jen',date:'2026-10-31',type:'Technical note',cites:27,views:5890,oa:false,keywords:['air quality','sensors','calibration'],abstract:'Eighteen months of co-location data show humidity-driven drift in low-cost PM2.5 sensors and a correction model that keeps error within 15% between quarterly calibrations.'},
{id:'a21',title:'The moral economy of the haor: seasonal commons in north-east Bangladesh',authors:'Debjani Sen, Anisur Rahman',journal:'jbs',date:'2026-07-07',type:'Research article',cites:14,views:3610,oa:true,keywords:['haor','commons','ethnography'],abstract:'Ethnographic work in three haor villages shows how seasonal flooding sustains shared fishing and grazing norms — and how embankment projects are quietly rewriting them.'},
{id:'a22',title:'Brief psychological therapy by phone for perinatal depression',authors:'Hannah Lee, Arif Mahmud, Nasrin Akter',journal:'jps',date:'2026-12-05',type:'Research article',cites:9,views:4980,oa:true,keywords:['perinatal','depression','teletherapy'],abstract:'Six phone-delivered therapy sessions by trained lay counsellors reduced perinatal depression scores versus usual care in a trial of 640 mothers, at a cost of $23 per participant.'},
{id:'a23',title:'Graph kernels for molecular property prediction: a benchmark study',authors:'Peter Novak, Dilruba Ahmed, Yuki Tanaka',journal:'jma',date:'2026-06-28',type:'Research article',cites:36,views:6740,oa:true,keywords:['graph kernels','molecules','benchmark'],abstract:'We benchmark 14 graph-kernel methods on nine molecular datasets with nested cross-validation, and identify where kernel methods still beat message-passing networks on small data.'},
{id:'a24',title:'Digital land records and dispute reduction: early evidence',authors:'David Osei, Sara Hossain, Tanvir Ahmed',journal:'jla',date:'2026-11-16',type:'Policy analysis',cites:11,views:4730,oa:false,keywords:['land records','disputes','digital government'],abstract:'Districts completing digital mutation records saw land-dispute filings fall by 17% within two years. Effects are weaker where records were digitised without field verification.'}
];
const CALLS=[
{journal:'jee',title:'Special issue: Living with water — delta futures',deadline:'2027-03-31',guest:'Guest editors: Sharmila Das & Priya Nair'},
{journal:'jcs',title:'Special issue: AI for low-resource languages',deadline:'2027-02-28',guest:'Guest editors: Mei-Lin Chen & Tanvir Ahmed'},
{journal:'jph',title:'Special issue: Climate and health in South Asia',deadline:'2027-04-15',guest:'Guest editors: Farhana Chowdhury & Li Wei'},
{journal:'jed',title:'Special issue: Learning recovery after disruption',deadline:'2027-01-31',guest:'Guest editors: Rokeya Sultana & James Mwangi'}
];
const REVIEW_POOL=[
{name:'Dr. Farhana Chowdhury',role:'Editor, Journal of Public Health & Society',text:'ScholarPress gives our editors a single queue for submissions, reviewers and decisions. Median time to first decision fell from 58 to 41 days in our first year on the platform.'},
{name:'Prof. Tanvir Ahmed',role:'Editor, Journal of Computing Systems',text:'The reproducible-code check is what sold us. Reviewers see the code and data beside the manuscript, and our acceptance quality visibly improved.'},
{name:'Dr. Sharmila Das',role:'Author, Journal of Environment & Ecology',text:'I submitted on a Friday, had reviewer comments in five weeks, and the article was open access with a DOI two weeks after acceptance. No chasing emails needed.'},
{name:'Prof. Rokeya Sultana',role:'Editor, Journal of Education Research',text:'Authors from small colleges tell us the submission wizard is the first one they finished without help. That matters for who gets to publish.'}];
const PLANS=[
{name:'Reader',monthly:0,yearly:0,blurb:'Read everything open access, free forever.',features:['All open-access articles, no paywall','Reading list & citation export','Email alerts for new issues','Author & journal following']},
{name:'Author Plus',monthly:12,yearly:115,pop:true,blurb:'For active researchers who publish often.',features:['Everything in Reader','25% off article processing charges','Priority peer-review matching','Submission & revision tracking','ORCID-linked author profile','Plagiarism & language checks']},
{name:'Institution',monthly:149,yearly:1490,blurb:'For universities, libraries and societies.',features:['Everything in Author Plus','Unlimited seats for your institution','Subscription journals included','Usage & citation reports','APC waiver pool for your authors','Dedicated editorial support']}];
const PROMOS={SCHOLAR20:{off:.20,label:'20% off'},OPENACCESS:{off:.15,label:'15% off'},STUDENT10:{off:.10,label:'10% off'}};
const journalById=id=>JOURNALS.find(j=>j.id===id);
const articleById=id=>ARTICLES.find(a=>a.id===id);
const FIELDS=[...new Set(JOURNALS.map(j=>j.field))];

/* ---------------- shared chrome ---------------- */
function toast(msg,err){let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.className='toast show'+(err?' err':'');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3800)}
async function hashPw(pw,salt){const data=new TextEncoder().encode(salt+':'+pw);if(window.crypto&&crypto.subtle){const buf=await crypto.subtle.digest('SHA-256',data);return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,'0')).join('')}let h=0;for(const c of salt+pw)h=(h*31+c.charCodeAt(0))>>>0;return 'h'+h}
const currentUser=()=>store.get('session',null);
function requireUser(){if(currentUser())return true;toast('Please log in first — it takes 30 seconds.',true);setTimeout(()=>location.href='login.html',800);return false}
function savedList(){return store.get('saved',[])}
function toggleSave(id,btn){let s=savedList();const on=s.includes(id);s=on?s.filter(x=>x!==id):[...s,id];store.set('saved',s);if(btn){btn.classList.toggle('on',!on);btn.textContent=!on?'♥':'♡'}toast(on?'Removed from your reading list.':'Saved to your reading list ♥');return !on}
function compareList(){return store.get('compare',[])}
function toggleCompare(id){let c=compareList();if(c.includes(id)){c=c.filter(x=>x!==id);toast('Removed from compare.')}else{if(c.length>=3){toast('You can compare up to 3 journals. Remove one first.',true);return}c.push(id);toast('Added to compare ('+c.length+'/3).')}store.set('compare',c);renderCompareTray()}
function renderCompareTray(){let tray=$('#compareTray');if(!tray){tray=document.createElement('div');tray.id='compareTray';document.body.appendChild(tray)}const c=compareList();if(!c.length||document.body.dataset.page==='compare'){tray.className='';return}tray.className='show';tray.innerHTML=`<span>⚖️ ${c.length} journal${c.length>1?'s':''} to compare</span><a class="btn small gold" href="compare.html">Compare now</a><button class="btn small ghost" id="trayClear" style="color:#fff!important;border-color:#fff">Clear</button>`;$('#trayClear').onclick=()=>{store.set('compare',[]);renderCompareTray();toast('Compare list cleared.')}}
function initChrome(){
  if(store.get('theme','light')==='dark')document.body.classList.add('dark');
  const page=document.body.dataset.page||'';
  $$('nav.links a').forEach(a=>{if(a.dataset.nav===page)a.classList.add('active')});
  const burger=$('#burger');if(burger)burger.onclick=()=>$('nav.links').classList.toggle('open');
  const theme=$('#themeBtn');
  if(theme){theme.textContent=document.body.classList.contains('dark')?'☀️':'🌙';theme.onclick=()=>{const d=document.body.classList.toggle('dark');store.set('theme',d?'dark':'light');theme.textContent=d?'☀️':'🌙';toast(d?'Dark theme on 🌙':'Light theme on ☀️')}}
  const auth=$('#authArea'),u=currentUser();
  if(auth){auth.innerHTML=u?`<a class="btn small ghost" href="dashboard.html">👋 ${esc(u.name.split(' ')[0])}</a><button class="btn small" id="logoutBtn">Log out</button>`:`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="signup.html">Create account</a>`;
    const lo=$('#logoutBtn');if(lo)lo.onclick=()=>{store.set('session',null);toast('Logged out. See you soon!');setTimeout(()=>location.href='index.html',600)}}
  $$('.faq-q').forEach(q=>q.onclick=()=>q.parentElement.classList.toggle('open'));
  const nl=$('#newsletterForm');if(nl)nl.onsubmit=e=>{e.preventDefault();const em=nl.email.value.trim();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em))return toast('Please enter a valid email address.',true);const list=store.get('newsletter',[]);if(!list.includes(em))list.push(em);store.set('newsletter',list);nl.reset();toast('Subscribed! New issue alerts land in your inbox every Monday.')};
  renderCompareTray();
}
function journalCard(j){
  return `<article class="card">
    <div class="thumb"><img src="${j.img}" alt="${esc(j.name)}"><span class="chip ${j.oa?'gold':''}">${j.oa?'Open access':'Subscription'}</span></div>
    <div class="body">
      <div class="eyebrow">${esc(j.field)} · ${esc(j.freq)}</div>
      <h3 style="margin:0">${esc(j.name)}</h3>
      <div class="meta">ISSN ${j.issn} · Editor: ${esc(j.editor)}</div>
      <p class="meta" style="margin:0">${esc(j.desc)}</p>
      <div class="metrics"><div><b>${j.impact.toFixed(1)}</b><span>Impact factor</span></div><div><b>${j.accept}%</b><span>Acceptance</span></div><div><b>${j.days} days</b><span>To 1st decision</span></div></div>
      <div class="tags">${j.topics.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <div class="meta">Article processing charge: <b>${usd(j.apc)}</b> · waivers available</div>
      <div class="actions">
        <button class="btn small" data-journal="${j.id}">View journal</button>
        <a class="btn small ghost" href="submit.html?journal=${j.id}">Submit</a>
        <button class="btn small ghost" data-compare="${j.id}">⚖️ Compare</button>
      </div>
    </div></article>`;
}
function articleRow(a){
  const j=journalById(a.journal),s=savedList().includes(a.id);
  return `<article class="article-row">
    <div style="display:flex;justify-content:space-between;gap:12px;align-items:start">
      <div><span class="pill ${a.oa?'ok':'info'}">${a.oa?'Open access':'Subscription'}</span> <span class="pill warn">${esc(a.type)}</span>
      <h3>${esc(a.title)}</h3>
      <div class="meta">${esc(a.authors)}</div>
      <div class="meta"><i>${esc(j.name)}</i> · ${fmtDate(a.date)} · DOI 10.5281/sp.${a.id} · Cited by ${a.cites} · ${a.views.toLocaleString()} views</div></div>
      <button class="fav-btn ${s?'on':''}" data-save="${a.id}" aria-label="Save to reading list" style="position:static;flex:none">${s?'♥':'♡'}</button>
    </div>
    <p class="meta">${esc(a.abstract)}</p>
    <div class="tags">${a.keywords.map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>
    <div class="actions">
      <button class="btn small" data-article="${a.id}">Read abstract</button>
      <button class="btn small ghost" data-cite="${a.id}">Cite</button>
      <button class="btn small ghost" data-download="${a.id}">⬇ Download</button>
    </div></article>`;
}
function bindCards(scope=document){
  $$('[data-save]',scope).forEach(b=>b.onclick=()=>toggleSave(b.dataset.save,b));
  $$('[data-journal]',scope).forEach(b=>b.onclick=()=>openJournal(b.dataset.journal));
  $$('[data-article]',scope).forEach(b=>b.onclick=()=>openArticle(b.dataset.article));
  $$('[data-compare]',scope).forEach(b=>b.onclick=()=>toggleCompare(b.dataset.compare));
  $$('[data-cite]',scope).forEach(b=>b.onclick=()=>openCite(b.dataset.cite));
  $$('[data-download]',scope).forEach(b=>b.onclick=()=>downloadArticle(b.dataset.download));
}
function modal(html){
  let bg=$('#modalBg');if(!bg){bg=document.createElement('div');bg.id='modalBg';bg.className='modal-bg';document.body.appendChild(bg);bg.onclick=e=>{if(e.target===bg)bg.classList.remove('open')}}
  bg.innerHTML=`<div class="modal" role="dialog">${html}</div>`;bg.classList.add('open');
  const x=$('#modalClose',bg);if(x)x.onclick=()=>bg.classList.remove('open');
  return bg;
}
function openJournal(id){
  const j=journalById(id);if(!j)return;
  const arts=ARTICLES.filter(a=>a.journal===id);
  const gallery=[j.img,'images/library.jpg','images/conference.jpg','images/team2.jpg'].filter((v,i,a)=>a.indexOf(v)===i);
  modal(`<img class="mimg" id="mImg" src="${j.img}" alt="${esc(j.name)}">
  <div class="mbody"><button class="close-x" id="modalClose" aria-label="Close">✕</button>
  <div class="eyebrow">${esc(j.field)} · ${esc(j.freq)} · ISSN ${j.issn}</div>
  <h2>${esc(j.name)}</h2>
  <p>${esc(j.desc)}</p>
  <div class="gallery">${gallery.map((g,i)=>`<img src="${g}" class="${i===0?'sel':''}" data-gal="${g}" alt="Journal gallery image ${i+1}">`).join('')}</div>
  <div class="metrics" style="margin:14px 0"><div><b>${j.impact.toFixed(1)}</b><span>Impact factor</span></div><div><b>${j.accept}%</b><span>Acceptance rate</span></div><div><b>${j.days} days</b><span>Median to 1st decision</span></div></div>
  <p class="meta"><b>Editor-in-chief:</b> ${esc(j.editor)}<br><b>Access model:</b> ${j.oa?'Fully open access (CC BY 4.0)':'Subscription with open-access option'}<br><b>Article processing charge:</b> ${usd(j.apc)} (full waivers for low-income-country authors; Author Plus members save 25%)<br><b>Peer review:</b> Double-anonymous, two reviewers minimum<br><b>Topics:</b> ${j.topics.join(' · ')}</p>
  <h3>Latest articles in this journal</h3>
  ${arts.length?arts.map(a=>`<p style="margin:8px 0"><a href="#" data-article="${a.id}">${esc(a.title)}</a><br><span class="meta">${esc(a.authors)} · ${fmtDate(a.date)} · Cited by ${a.cites}</span></p>`).join(''):'<p class="meta">New issue in production.</p>'}
  <div class="actions"><a class="btn" href="submit.html?journal=${j.id}">Submit a manuscript</a>
  <a class="btn ghost" href="articles.html?journal=${j.id}">Browse all articles</a>
  <button class="btn ghost" id="followBtn">🔔 Follow this journal</button></div>
  </div>`);
  $$('[data-gal]').forEach(im=>im.onclick=()=>{$('#mImg').src=im.dataset.gal;$$('[data-gal]').forEach(x=>x.classList.toggle('sel',x===im))});
  const fb=$('#followBtn');const follows=store.get('follows',[]);
  if(follows.includes(id))fb.textContent='🔔 Following — tap to unfollow';
  fb.onclick=()=>{let f=store.get('follows',[]);const on=f.includes(id);f=on?f.filter(x=>x!==id):[...f,id];store.set('follows',f);fb.textContent=on?'🔔 Follow this journal':'🔔 Following — tap to unfollow';toast(on?'Unfollowed '+j.name+'.':'Following '+j.name+' — new-issue alerts on 🔔')};
  bindCards($('#modalBg'));
}
function openArticle(id){
  const a=articleById(id);if(!a)return;const j=journalById(a.journal);const s=savedList().includes(id);
  modal(`<div class="mbody"><button class="close-x" id="modalClose" aria-label="Close">✕</button>
  <span class="pill ${a.oa?'ok':'info'}">${a.oa?'Open access':'Subscription'}</span> <span class="pill warn">${esc(a.type)}</span>
  <h2 style="margin-top:12px">${esc(a.title)}</h2>
  <p class="meta"><b>${esc(a.authors)}</b><br><i>${esc(j.name)}</i> · Published ${fmtDate(a.date)} · DOI 10.5281/sp.${a.id}<br>Cited by ${a.cites} · ${a.views.toLocaleString()} views · Peer reviewed (double-anonymous)</p>
  <h3>Abstract</h3><p>${esc(a.abstract)}</p>
  <h3>Keywords</h3><div class="tags">${a.keywords.map(k=>`<span class="tag">${esc(k)}</span>`).join('')}</div>
  <h3 style="margin-top:18px">How to cite</h3>
  <div class="cite-box">${esc(apaCite(a))}</div>
  <div class="actions" style="margin-top:16px">
    <button class="btn" id="mSave">${s?'♥ Saved to reading list':'♡ Save to reading list'}</button>
    <button class="btn ghost" id="mCite">Copy citation</button>
    <button class="btn ghost" id="mDownload">⬇ Download article</button>
    <a class="btn ghost" href="articles.html?journal=${j.id}">More from this journal</a>
  </div></div>`);
  $('#mSave').onclick=e=>{const on=toggleSave(id);e.target.textContent=on?'♥ Saved to reading list':'♡ Save to reading list'};
  $('#mCite').onclick=()=>copyText(apaCite(a),'APA citation copied 📋');
  $('#mDownload').onclick=()=>downloadArticle(id);
}
function apaCite(a){const j=journalById(a.journal);const y=a.date.slice(0,4);return `${a.authors} (${y}). ${a.title}. ${j.name}. https://doi.org/10.5281/sp.${a.id}`}
function bibCite(a){const j=journalById(a.journal);const key=a.authors.split(',')[0].split(' ').pop().toLowerCase()+a.date.slice(0,4)+a.id;return `@article{${key},\n  title = {${a.title}},\n  author = {${a.authors.replace(/, /g,' and ')}},\n  journal = {${j.name}},\n  year = {${a.date.slice(0,4)}},\n  doi = {10.5281/sp.${a.id}}\n}`}
function copyText(text,msg){
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>toast(msg)).catch(()=>toast(msg))}
  else{const ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();toast(msg)}
}
function openCite(id){
  const a=articleById(id);if(!a)return;
  modal(`<div class="mbody"><button class="close-x" id="modalClose" aria-label="Close">✕</button>
  <h2>Cite this article</h2><p class="meta">${esc(a.title)}</p>
  <h3>APA 7th</h3><div class="cite-box">${esc(apaCite(a))}</div>
  <div class="actions"><button class="btn small" id="copyApa">Copy APA</button></div>
  <h3 style="margin-top:18px">BibTeX</h3><div class="cite-box">${esc(bibCite(a))}</div>
  <div class="actions"><button class="btn small" id="copyBib">Copy BibTeX</button>
  <button class="btn small ghost" id="dlBib">⬇ Download .bib</button></div></div>`);
  $('#copyApa').onclick=()=>copyText(apaCite(a),'APA citation copied 📋');
  $('#copyBib').onclick=()=>copyText(bibCite(a),'BibTeX copied 📋');
  $('#dlBib').onclick=()=>downloadText(a.id+'.bib',bibCite(a));
}
function downloadText(name,text){
  const blob=new Blob([text],{type:'text/plain'});const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}
function downloadArticle(id){
  const a=articleById(id);if(!a)return;const j=journalById(a.journal);
  if(!a.oa&&!store.get('plan',null)){toast('This is a subscription article. Choose a plan to unlock full-text downloads.',true);setTimeout(()=>location.href='pricing.html',900);return}
  const text=`${a.title}\n${a.authors}\n${j.name} · ${fmtDate(a.date)} · DOI 10.5281/sp.${a.id}\n${'='.repeat(64)}\n\nABSTRACT\n${a.abstract}\n\nKEYWORDS: ${a.keywords.join(', ')}\n\nHOW TO CITE\n${apaCite(a)}\n\nLicence: ${a.oa?'CC BY 4.0 — free to share with attribution.':'Subscription access via ScholarPress.'}\n`;
  downloadText('scholarpress-'+a.id+'.txt',text);
  const dls=store.get('downloads',[]);if(!dls.includes(id))dls.push(id);store.set('downloads',dls);
  toast('Article downloaded ⬇ Find it in your dashboard reading history.');
}

/* ---------------- home ---------------- */
function initIndex(){
  const sel=$('#hsField');if(sel)FIELDS.forEach(f=>sel.insertAdjacentHTML('beforeend',`<option>${f}</option>`));
  const form=$('#heroSearch');
  if(form)form.onsubmit=e=>{e.preventDefault();const q=$('#hsQ').value.trim(),f=$('#hsField').value,t=$('#hsType').value;
    const p=new URLSearchParams();if(q)p.set('q',q);if(f)p.set('field',f);
    location.href=(t==='journals'?'journals.html':'articles.html')+(p.toString()?'?'+p:'')};
  const fg=$('#featuredJournals');
  if(fg){fg.innerHTML=[...JOURNALS].sort((a,b)=>b.impact-a.impact).slice(0,3).map(journalCard).join('');bindCards(fg)}
  const la=$('#latestArticles');
  if(la){la.innerHTML=[...ARTICLES].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3).map(articleRow).join('');bindCards(la)}
  const cg=$('#fieldGrid');
  if(cg){cg.innerHTML=FIELDS.map(f=>{const js=JOURNALS.filter(j=>j.field===f);return `<article class="card"><div class="body"><div class="eyebrow">${js.length} journal${js.length>1?'s':''}</div><h3 style="margin:0">${esc(f)}</h3><p class="meta" style="margin:0">${js.map(j=>esc(j.name.replace('Journal of ',''))).join(' · ')}</p><div class="actions"><a class="btn small ghost" href="journals.html?field=${encodeURIComponent(f)}">Browse ${esc(f)} →</a></div></div></article>`}).join('')}
  const calls=$('#callsGrid');
  if(calls){calls.innerHTML=CALLS.map(c=>{const j=journalById(c.journal);const days=Math.max(0,Math.ceil((new Date(c.deadline)-new Date())/86400000));
    return `<article class="card"><div class="body"><span class="pill warn">⏰ ${days} days left</span><h3 style="margin:0">${esc(c.title)}</h3><p class="meta" style="margin:0"><i>${esc(j.name)}</i><br>${esc(c.guest)}<br>Submission deadline: <b>${fmtDate(c.deadline)}</b></p><div class="actions"><a class="btn small" href="submit.html?journal=${j.id}">Submit to this issue</a></div></div></article>`}).join('')}
  let ri=0;const rev=$('#homeReview');
  function showRev(){if(!rev)return;const r=REVIEW_POOL[ri];rev.innerHTML=`<div class="stars">★★★★★</div><blockquote>“${esc(r.text)}”</blockquote><b>${esc(r.name)}</b><div class="meta">${esc(r.role)}</div>`}
  showRev();
  const rp=$('#revPrev'),rn=$('#revNext');
  if(rp)rp.onclick=()=>{ri=(ri-1+REVIEW_POOL.length)%REVIEW_POOL.length;showRev()};
  if(rn)rn.onclick=()=>{ri=(ri+1)%REVIEW_POOL.length;showRev()};
  $$('[data-count]').forEach(el=>{const target=+el.dataset.count,suf=el.dataset.suffix||'';let n=0;const step=Math.max(1,Math.round(target/40));
    const iv=setInterval(()=>{n+=step;if(n>=target){n=target;clearInterval(iv)}el.textContent=n.toLocaleString()+suf},30)});
}

/* ---------------- journals ---------------- */
function initJournals(){
  const params=new URLSearchParams(location.search);
  const q=$('#jQ'),field=$('#jField'),oa=$('#jOA'),sort=$('#jSort'),grid=$('#journalGrid'),count=$('#jCount');
  FIELDS.forEach(f=>field.insertAdjacentHTML('beforeend',`<option>${f}</option>`));
  if(params.get('field'))field.value=params.get('field');
  if(params.get('q'))q.value=params.get('q');
  function render(){
    let list=JOURNALS.filter(j=>{
      const text=(j.name+' '+j.field+' '+j.topics.join(' ')+' '+j.editor).toLowerCase();
      return text.includes(q.value.trim().toLowerCase())&&(!field.value||j.field===field.value)&&(!oa.checked||j.oa)});
    const s=sort.value;
    if(s==='impact')list.sort((a,b)=>b.impact-a.impact);
    else if(s==='accept')list.sort((a,b)=>b.accept-a.accept);
    else if(s==='fast')list.sort((a,b)=>a.days-b.days);
    else if(s==='apc')list.sort((a,b)=>a.apc-b.apc);
    else list.sort((a,b)=>a.name.localeCompare(b.name));
    count.textContent=list.length+' of '+JOURNALS.length+' journals';
    grid.innerHTML=list.length?list.map(journalCard).join(''):`<div class="empty" style="grid-column:1/-1"><h3>No journals match</h3><p>Try a different field, or clear the open-access filter.</p><button class="btn small" id="jReset">Reset filters</button></div>`;
    bindCards(grid);
    const r=$('#jReset');if(r)r.onclick=()=>{q.value='';field.value='';oa.checked=false;sort.value='impact';render()};
  }
  [q,field,oa,sort].forEach(el=>el.addEventListener('input',render));
  render();
}

/* ---------------- articles ---------------- */
function initArticles(){
  const params=new URLSearchParams(location.search);
  const q=$('#aQ'),journal=$('#aJournal'),type=$('#aType'),sort=$('#aSort'),oa=$('#aOA'),list=$('#articleList'),count=$('#aCount');
  JOURNALS.forEach(j=>journal.insertAdjacentHTML('beforeend',`<option value="${j.id}">${esc(j.name)}</option>`));
  [...new Set(ARTICLES.map(a=>a.type))].forEach(t=>type.insertAdjacentHTML('beforeend',`<option>${t}</option>`));
  if(params.get('journal'))journal.value=params.get('journal');
  if(params.get('q'))q.value=params.get('q');
  if(params.get('field')){const ids=JOURNALS.filter(j=>j.field===params.get('field')).map(j=>j.id);if(ids.length===1)journal.value=ids[0]}
  function render(){
    let rows=ARTICLES.filter(a=>{
      const text=(a.title+' '+a.authors+' '+a.keywords.join(' ')+' '+journalById(a.journal).name).toLowerCase();
      return text.includes(q.value.trim().toLowerCase())&&(!journal.value||a.journal===journal.value)&&(!type.value||a.type===type.value)&&(!oa.checked||a.oa)});
    const s=sort.value;
    if(s==='cited')rows.sort((a,b)=>b.cites-a.cites);
    else if(s==='views')rows.sort((a,b)=>b.views-a.views);
    else if(s==='old')rows.sort((a,b)=>a.date.localeCompare(b.date));
    else rows.sort((a,b)=>b.date.localeCompare(a.date));
    count.textContent=rows.length+' of '+ARTICLES.length+' articles';
    list.innerHTML=rows.length?rows.map(articleRow).join(''):`<div class="empty"><h3>No articles match</h3><p>Try fewer keywords, or browse a journal instead.</p><button class="btn small" id="aReset">Reset filters</button></div>`;
    bindCards(list);
    const r=$('#aReset');if(r)r.onclick=()=>{q.value='';journal.value='';type.value='';oa.checked=false;sort.value='new';render()};
  }
  [q,journal,type,sort,oa].forEach(el=>el.addEventListener('input',render));
  render();
}

/* ---------------- compare ---------------- */
function initCompare(){
  const wrap=$('#compareWrap');
  function render(){
    const list=compareList().map(journalById).filter(Boolean);
    if(!list.length){wrap.innerHTML=`<div class="empty"><h3>No journals selected yet</h3><p>Add up to 3 journals from the catalogue to compare impact, acceptance, speed and charges side by side.</p><a class="btn" href="journals.html">Browse journals</a></div>`;return}
    const best={impact:Math.max(...list.map(j=>j.impact)),accept:Math.max(...list.map(j=>j.accept)),days:Math.min(...list.map(j=>j.days)),apc:Math.min(...list.map(j=>j.apc))};
    const cell=(v,isBest)=>`<td>${v}${isBest?' <span class="pill ok">Best</span>':''}</td>`;
    wrap.innerHTML=`<div style="overflow:auto"><table><tr><th></th>${list.map(j=>`<th><img src="${j.img}" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:6px"><br>${esc(j.name)}<br><span class="meta">${esc(j.field)}</span></th>`).join('')}</tr>
    <tr><th>Access model</th>${list.map(j=>`<td>${j.oa?'Open access (CC BY)':'Subscription'}</td>`).join('')}</tr>
    <tr><th>Impact factor</th>${list.map(j=>cell(j.impact.toFixed(1),j.impact===best.impact)).join('')}</tr>
    <tr><th>Acceptance rate</th>${list.map(j=>cell(j.accept+'%',j.accept===best.accept)).join('')}</tr>
    <tr><th>Median to 1st decision</th>${list.map(j=>cell(j.days+' days',j.days===best.days)).join('')}</tr>
    <tr><th>Article charge (APC)</th>${list.map(j=>cell(usd(j.apc),j.apc===best.apc)).join('')}</tr>
    <tr><th>Frequency</th>${list.map(j=>`<td>${j.freq}</td>`).join('')}</tr>
    <tr><th>Editor-in-chief</th>${list.map(j=>`<td>${esc(j.editor)}</td>`).join('')}</tr>
    <tr><th>Topics</th>${list.map(j=>`<td>${j.topics.join(', ')}</td>`).join('')}</tr>
    <tr><th></th>${list.map(j=>`<td><a class="btn small" href="submit.html?journal=${j.id}">Submit here</a> <button class="btn small ghost" data-remove="${j.id}">Remove</button></td>`).join('')}</tr>
    </table></div>`;
    $$('[data-remove]',wrap).forEach(b=>b.onclick=()=>{store.set('compare',compareList().filter(x=>x!==b.dataset.remove));renderCompareTray();render()});
  }
  render();
}

/* ---------------- submission wizard ---------------- */
function initSubmit(){
  const params=new URLSearchParams(location.search);
  const journalSel=$('#sJournal');
  JOURNALS.forEach(j=>journalSel.insertAdjacentHTML('beforeend',`<option value="${j.id}">${esc(j.name)} — APC ${usd(j.apc)}</option>`));
  if(params.get('journal'))journalSel.value=params.get('journal');
  let step=1;const total=4;
  const draft=store.get('draft',null);
  if(draft){['sTitle','sAuthors','sAbstract','sKeywords','sCover'].forEach(id=>{if(draft[id])$('#'+id).value=draft[id]});if(draft.journal)journalSel.value=draft.journal;toast('Your saved draft was restored 📝')}
  function show(){
    $$('.wiz-pane').forEach(p=>p.style.display=+p.dataset.step===step?'block':'none');
    $$('#wizSteps span').forEach((s,i)=>{s.className=i+1===step?'on':(i+1<step?'done':'')});
    $('#wizBar').style.width=(step/total*100)+'%';
    $('#wizBack').style.visibility=step===1?'hidden':'visible';
    $('#wizNext').textContent=step===total?'Submit manuscript ✓':'Continue →';
    if(step===total)renderSummary();
  }
  function saveDraft(){const d={journal:journalSel.value};['sTitle','sAuthors','sAbstract','sKeywords','sCover'].forEach(id=>d[id]=$('#'+id).value);store.set('draft',d)}
  function validate(){
    const err=$('#wizErr');err.textContent='';
    if(step===1){
      if($('#sTitle').value.trim().length<12){err.textContent='Please give your manuscript a full title (at least 12 characters).';return false}
      if($('#sAuthors').value.trim().length<3){err.textContent='Please list at least one author.';return false}
      if(!$('#sType').value){err.textContent='Please choose an article type.';return false}
    }
    if(step===2){
      const abs=$('#sAbstract').value.trim();
      if(abs.split(/\s+/).length<40){err.textContent='Your abstract needs at least 40 words (currently '+abs.split(/\s+/).filter(Boolean).length+').';return false}
      if($('#sKeywords').value.split(',').filter(k=>k.trim()).length<3){err.textContent='Please add at least 3 keywords, separated by commas.';return false}
    }
    if(step===3){
      const f=$('#sFile');
      if(!f.files.length&&!$('#sFileName').value.trim()){err.textContent='Please attach your manuscript file, or type its file name.';return false}
      if(!$('#sEthics').checked){err.textContent='Please confirm the ethics and originality declarations.';return false}
      if(!$('#sData').checked){err.textContent='Please confirm your data-availability statement.';return false}
    }
    return true;
  }
  function renderSummary(){
    const j=journalById(journalSel.value);
    const plan=store.get('plan',null);
    const discount=plan&&plan.name!=='Reader'?0.25:0;
    const waiver=$('#sWaiver').checked;
    const fee=waiver?0:Math.round(j.apc*(1-discount));
    $('#summaryBox').innerHTML=`<table>
      <tr><th>Journal</th><td>${esc(j.name)}</td></tr>
      <tr><th>Title</th><td>${esc($('#sTitle').value)}</td></tr>
      <tr><th>Authors</th><td>${esc($('#sAuthors').value)}</td></tr>
      <tr><th>Article type</th><td>${esc($('#sType').value)}</td></tr>
      <tr><th>Keywords</th><td>${esc($('#sKeywords').value)}</td></tr>
      <tr><th>Manuscript file</th><td>${esc($('#sFile').files[0]?.name||$('#sFileName').value||'—')}</td></tr>
      <tr><th>Article charge</th><td>${waiver?'<b>'+usd(0)+'</b> — waiver requested, decided with the editorial decision':usd(j.apc)+(discount?' − 25% Author Plus = <b>'+usd(fee)+'</b>':'')+' <span class="meta">(payable only if accepted)</span>'}</td></tr>
      <tr><th>Expected first decision</th><td>About ${j.days} days (journal median)</td></tr></table>`;
  }
  $('#wizBack').onclick=()=>{if(step>1){step--;show()}};
  $('#wizSave').onclick=()=>{saveDraft();toast('Draft saved — come back any time, it will be here 📝')};
  $('#wizNext').onclick=()=>{
    if(!validate())return;
    saveDraft();
    if(step<total){step++;show();window.scrollTo({top:0,behavior:'smooth'});return}
    if(!requireUser())return;
    const j=journalById(journalSel.value);
    const id='SP-'+new Date().getFullYear()+'-'+String(Math.floor(1000+Math.random()*9000));
    const subs=store.get('submissions',[]);
    subs.unshift({id,title:$('#sTitle').value.trim(),journal:j.id,type:$('#sType').value,date:new Date().toISOString().slice(0,10),stage:1,waiver:$('#sWaiver').checked});
    store.set('submissions',subs);store.set('draft',null);
    $('#submitWrap').innerHTML=`<div class="form-card" style="text-align:center">
      <div style="font-size:3rem">🎓</div><h2>Manuscript submitted</h2>
      <p>Your manuscript <b>“${esc($('#sTitle').value.trim())}”</b> is now with the editors of <i>${esc(j.name)}</i>.</p>
      <p class="meta">Manuscript ID: <b>${id}</b> · Submitted ${fmtDate(new Date().toISOString().slice(0,10))} · Median first decision: ${j.days} days</p>
      <p class="meta">You will be notified at every stage — editor assignment, peer review, and decision. Track it any time in your dashboard.</p>
      <div class="actions" style="justify-content:center"><a class="btn" href="dashboard.html">Track in my dashboard</a><a class="btn ghost" href="journals.html">Browse more journals</a></div></div>`;
    toast('Manuscript '+id+' submitted ✓');
    window.scrollTo({top:0,behavior:'smooth'});
  };
  const abs=$('#sAbstract'),wc=$('#absCount');
  if(abs)abs.addEventListener('input',()=>{wc.textContent=abs.value.trim().split(/\s+/).filter(Boolean).length+' / 40+ words'});
  show();
}

/* ---------------- peer review hub ---------------- */
const REVIEW_TASKS=[
{id:'r1',title:'Heat stress and garment-worker productivity in Dhaka',journal:'jph',dueDays:9,abstract:'Wearable-sensor study of 412 garment workers linking wet-bulb temperature to output and heat-illness symptoms across two summers.'},
{id:'r2',title:'Bangla handwriting recognition with few-shot learning',journal:'jcs',dueDays:14,abstract:'A few-shot approach to Bangla handwriting OCR that reaches 91% character accuracy with 50 labelled examples per writer.'},
{id:'r3',title:'Embankment politics and flood memory in the haor basin',journal:'jbs',dueDays:21,abstract:'Oral-history and archival study of how flood-control embankments reshaped settlement and memory in the north-east haor region.'}];
function initReview(){
  const wrap=$('#reviewWrap');
  function state(){return store.get('reviews',{})}
  function render(){
    const st=state();
    wrap.innerHTML=REVIEW_TASKS.map(t=>{
      const j=journalById(t.journal),s=st[t.id]||{};
      let actions='';
      if(s.done)actions=`<span class="pill ok">✓ Review submitted</span> <span class="meta">Recommendation: <b>${esc(s.recommendation)}</b> · Thank you — your review credit is recorded.</span>`;
      else if(s.accepted)actions=`<button class="btn small" data-review="${t.id}">Write review</button> <span class="pill warn">Due in ${t.dueDays} days</span>`;
      else if(s.declined)actions=`<span class="pill info">Invitation declined</span> <button class="btn small ghost" data-undo="${t.id}">Undo</button>`;
      else actions=`<button class="btn small" data-accept="${t.id}">Accept invitation</button> <button class="btn small ghost" data-decline="${t.id}">Decline</button> <span class="meta">Review due within ${t.dueDays} days of accepting</span>`;
      return `<article class="article-row"><div class="eyebrow">Review invitation · <i>${esc(j.name)}</i></div>
        <h3>${esc(t.title)}</h3><p class="meta">${esc(t.abstract)}</p>
        <p class="meta">Double-anonymous review · authors are not named to you, and you are not named to them.</p>
        <div class="actions">${actions}</div></article>`;
    }).join('');
    $$('[data-accept]',wrap).forEach(b=>b.onclick=()=>{if(!requireUser())return;const st=state();st[b.dataset.accept]={accepted:true};store.set('reviews',st);toast('Invitation accepted — the manuscript is in your queue 📖');render()});
    $$('[data-decline]',wrap).forEach(b=>b.onclick=()=>{const st=state();st[b.dataset.decline]={declined:true};store.set('reviews',st);toast('Invitation declined. The editor will invite another reviewer.');render()});
    $$('[data-undo]',wrap).forEach(b=>b.onclick=()=>{const st=state();delete st[b.dataset.undo];store.set('reviews',st);render()});
    $$('[data-review]',wrap).forEach(b=>b.onclick=()=>openReviewForm(b.dataset.review,render));
  }
  render();
}
function openReviewForm(id,after){
  const t=REVIEW_TASKS.find(x=>x.id===id);const j=journalById(t.journal);
  const criteria=['Originality','Methodology','Clarity of writing','Significance'];
  modal(`<div class="mbody"><button class="close-x" id="modalClose" aria-label="Close">✕</button>
  <div class="eyebrow">Peer review · <i>${esc(j.name)}</i></div>
  <h2>${esc(t.title)}</h2><p class="meta">${esc(t.abstract)}</p>
  ${criteria.map((c,i)=>`<div class="score-row"><label for="score${i}">${c}</label><input type="range" id="score${i}" min="1" max="5" value="3"><b id="scoreVal${i}">3/5</b></div>`).join('')}
  <div style="margin-top:14px"><label for="revRec">Recommendation</label>
  <select id="revRec"><option value="">Choose…</option><option>Accept</option><option>Minor revision</option><option>Major revision</option><option>Reject</option></select></div>
  <div style="margin-top:14px"><label for="revComments">Comments to the authors</label>
  <textarea id="revComments" rows="5" placeholder="What is strong, what must change, and what would make this publishable?"></textarea></div>
  <p class="err" id="revErr"></p>
  <div class="actions"><button class="btn" id="revSubmit">Submit review</button>
  <button class="btn ghost" id="revCancel">Save for later</button></div></div>`);
  criteria.forEach((c,i)=>{$('#score'+i).oninput=e=>$('#scoreVal'+i).textContent=e.target.value+'/5'});
  $('#revCancel').onclick=()=>{$('#modalBg').classList.remove('open');toast('Review saved in your queue — finish it before the deadline.')};
  $('#revSubmit').onclick=()=>{
    const rec=$('#revRec').value,comments=$('#revComments').value.trim();
    if(!rec){$('#revErr').textContent='Please choose a recommendation.';return}
    if(comments.split(/\s+/).filter(Boolean).length<20){$('#revErr').textContent='Please write at least 20 words of comments for the authors.';return}
    const st=store.get('reviews',{});
    st[id]={accepted:true,done:true,recommendation:rec,scores:criteria.map((c,i)=>+$('#score'+i).value),date:new Date().toISOString().slice(0,10)};
    store.set('reviews',st);
    $('#modalBg').classList.remove('open');
    toast('Review submitted ✓ Thank you — the editor has been notified.');
    if(after)after();
  };
}

/* ---------------- pricing ---------------- */
function initPricing(){
  let yearly=false;
  const grid=$('#planGrid'),sw=$('#billingSwitch');
  function render(){
    grid.innerHTML=PLANS.map(p=>{
      const price=yearly?p.yearly:p.monthly;
      const current=store.get('plan',null);
      const isCurrent=current&&current.name===p.name;
      return `<article class="plan ${p.pop?'pop':''}">
        ${p.pop?'<span class="chip gold" style="position:static;align-self:flex-start">Most popular</span>':''}
        <h3 style="margin:0">${p.name}</h3><p class="meta" style="margin:0">${p.blurb}</p>
        <div class="price">${usd(price)}<small style="font-size:.95rem;color:var(--ink2)"> /${yearly?'year':'month'}</small></div>
        ${yearly&&p.monthly?`<div class="meta">Save ${usd(p.monthly*12-p.yearly)} versus monthly billing</div>`:''}
        <ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
        <div class="actions">${isCurrent?'<span class="pill ok">✓ Your current plan</span>':`<button class="btn ${p.pop?'':'ghost'}" data-plan="${p.name}">${p.monthly?'Choose '+p.name:'Start free'}</button>`}</div>
      </article>`}).join('');
    $$('[data-plan]',grid).forEach(b=>b.onclick=()=>checkout(b.dataset.plan,yearly));
  }
  if(sw)sw.onclick=()=>{yearly=!yearly;sw.classList.toggle('on',yearly);$('#billMonthly').style.opacity=yearly?.5:1;$('#billYearly').style.opacity=yearly?1:.5;render()};
  render();
}
function checkout(planName,yearly){
  const p=PLANS.find(x=>x.name===planName);
  if(!p.monthly){store.set('plan',{name:p.name,cycle:'free',since:new Date().toISOString().slice(0,10)});toast('Reader plan active — happy reading 📚');initPricing();return}
  if(!requireUser())return;
  let promo=null,pay='Card';
  modal(`<div class="mbody"><button class="close-x" id="modalClose" aria-label="Close">✕</button>
  <h2>${esc(p.name)} — ${yearly?'yearly':'monthly'}</h2>
  <p class="meta">${esc(p.blurb)} Cancel any time; access continues to the end of the paid period.</p>
  <div style="display:flex;gap:8px;margin:14px 0"><input id="promoInput" placeholder="Promo code (try SCHOLAR20)"><button class="btn small ghost" id="promoApply" style="flex:none">Apply</button></div>
  <label>Payment method</label>
  <div class="checkrow" style="margin-bottom:14px">${['Card','bKash','Nagad'].map((m,i)=>`<label><input type="radio" name="pay" value="${m}" ${i===0?'checked':''}> ${m}</label>`).join('')}</div>
  <div id="checkoutSummary"></div>
  <p class="err" id="checkoutErr"></p>
  <div class="actions"><button class="btn" id="payNow">Pay & activate</button></div></div>`);
  function summary(){
    const base=yearly?p.yearly:p.monthly;
    const off=promo?Math.round(base*promo.off):0;
    $('#checkoutSummary').innerHTML=`<table><tr><th>${esc(p.name)} (${yearly?'1 year':'1 month'})</th><td>${usd(base)}</td></tr>
    ${promo?`<tr><th>Promo (${esc(promo.label)})</th><td>−${usd(off)}</td></tr>`:''}
    <tr><th>Total today</th><td><b>${usd(base-off)}</b></td></tr></table>`;
    return base-off;
  }
  summary();
  $('#promoApply').onclick=()=>{
    const code=$('#promoInput').value.trim().toUpperCase();
    if(PROMOS[code]){promo=PROMOS[code];toast('Promo applied: '+promo.label+' 🎉')}
    else{promo=null;toast('That promo code is not valid.',true)}
    summary();
  };
  $('#payNow').onclick=()=>{
    pay=$('input[name=pay]:checked').value;
    const total=summary();
    const ref='SP-PAY-'+String(Math.floor(100000+Math.random()*900000));
    store.set('plan',{name:p.name,cycle:yearly?'yearly':'monthly',since:new Date().toISOString().slice(0,10),ref});
    const pays=store.get('payments',[]);pays.unshift({ref,label:p.name+' plan ('+(yearly?'yearly':'monthly')+')',amount:total,method:pay,date:new Date().toISOString().slice(0,10)});store.set('payments',pays);
    $('#modalBg').classList.remove('open');
    toast(p.name+' active ✓ Payment '+ref+' via '+pay+'.');
    initPricing();
  };
}

/* ---------------- auth ---------------- */
function initAuth(mode){
  const form=$('#authForm');if(!form)return;
  form.onsubmit=async e=>{
    e.preventDefault();
    const email=$('#email').value.trim().toLowerCase(),pw=$('#password').value,err=$('#authErr');
    err.textContent='';
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent='Please enter a valid email address.';return}
    const users=store.get('users',{});
    if(mode==='signup'){
      const name=$('#name').value.trim(),inst=$('#institution').value.trim();
      if(name.length<2){err.textContent='Please enter your full name.';return}
      if(pw.length<8){err.textContent='Password must be at least 8 characters.';return}
      if(pw!==$('#confirm').value){err.textContent='Passwords do not match.';return}
      if(users[email]){err.textContent='An account with this email already exists. Please log in.';return}
      const salt=Math.random().toString(36).slice(2,10);
      users[email]={name,institution:inst,salt,hash:await hashPw(pw,salt),role:$('#role').value};
      store.set('users',users);
      store.set('session',{name,email});
      toast('Welcome to ScholarPress, '+name.split(' ')[0]+' 🎓');
      setTimeout(()=>location.href='dashboard.html',700);
    }else{
      const u=users[email];
      if(!u){err.textContent='No account found for this email. Please create an account first.';return}
      if(await hashPw(pw,u.salt)!==u.hash){err.textContent='Incorrect password. Please try again.';return}
      store.set('session',{name:u.name,email});
      toast('Welcome back, '+u.name.split(' ')[0]+' 👋');
      setTimeout(()=>location.href='dashboard.html',700);
    }
  };
}
function initForgot(){
  const form=$('#forgotForm');if(!form)return;
  form.onsubmit=e=>{
    e.preventDefault();
    const email=$('#email').value.trim().toLowerCase(),err=$('#authErr');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent='Please enter a valid email address.';return}
    const users=store.get('users',{});
    if(!users[email]){err.textContent='No account found for this email.';return}
    const code=String(Math.floor(100000+Math.random()*900000));
    store.set('resetCode',{email,code});
    $('#resetArea').style.display='block';
    $('#resetHint').textContent='We sent a 6-digit reset code to '+email+'. (For this browser-only account, your code is shown here: '+code+')';
    toast('Reset code sent to '+email+' ✉️');
  };
  const rf=$('#resetForm');
  if(rf)rf.onsubmit=async e=>{
    e.preventDefault();
    const saved=store.get('resetCode',null),err=$('#resetErr');
    if(!saved||$('#resetCode').value.trim()!==saved.code){err.textContent='That code does not match. Please check and try again.';return}
    const pw=$('#newPassword').value;
    if(pw.length<8){err.textContent='Password must be at least 8 characters.';return}
    const users=store.get('users',{});
    const salt=Math.random().toString(36).slice(2,10);
    users[saved.email].salt=salt;users[saved.email].hash=await hashPw(pw,salt);
    store.set('users',users);store.set('resetCode',null);
    toast('Password reset ✓ Please log in with your new password.');
    setTimeout(()=>location.href='login.html',800);
  };
}

/* ---------------- dashboard ---------------- */
const STAGES=['Submitted','Editor assigned','Under peer review','Decision','Production & DOI'];
function initDashboard(){
  const u=currentUser();
  if(!u){$('#dashWrap').innerHTML=`<div class="empty"><h3>Please log in</h3><p>Your submissions, reading list and reviews live in your dashboard.</p><a class="btn" href="login.html">Log in</a> <a class="btn ghost" href="signup.html">Create account</a></div>`;return}
  const users=store.get('users',{}),me=users[u.email]||{};
  const subs=store.get('submissions',[]),saved=savedList().map(articleById).filter(Boolean),
        follows=store.get('follows',[]).map(journalById).filter(Boolean),
        plan=store.get('plan',null),pays=store.get('payments',[]),
        reviews=store.get('reviews',{}),dls=store.get('downloads',[]);
  const reviewDone=Object.values(reviews).filter(r=>r.done).length;
  $('#dashHead').innerHTML=`<span class="eyebrow">Researcher dashboard</span><h1>Welcome, ${esc(u.name)}</h1>
    <p class="lead">${esc(me.institution||'Independent researcher')}${me.role?' · '+esc(me.role):''} · ${esc(u.email)} · Plan: <b>${plan?esc(plan.name):'Reader (free)'}</b></p>`;
  $('#dashStats').innerHTML=`
    <div class="stat"><b>${subs.length}</b>Manuscripts submitted</div>
    <div class="stat"><b>${saved.length}</b>Articles in reading list</div>
    <div class="stat"><b>${reviewDone}</b>Peer reviews completed</div>
    <div class="stat"><b>${follows.length}</b>Journals followed</div>`;
  $('#subsWrap').innerHTML=subs.length?subs.map((s,i)=>`
    <article class="article-row"><div class="eyebrow">${esc(s.id)} · <i>${esc(journalById(s.journal).name)}</i></div>
    <h3>${esc(s.title)}</h3>
    <p class="meta">${esc(s.type)} · Submitted ${fmtDate(s.date)}${s.waiver?' · APC waiver requested':''}</p>
    <ul class="timeline">${STAGES.map((st,k)=>`<li class="${k<s.stage?'done':k===s.stage?'now':''}"><b>${st}</b>${k===s.stage?' <span class="pill warn">Current stage</span>':k<s.stage?' <span class="pill ok">Done</span>':''}</li>`).join('')}</ul>
    <div class="actions">${s.stage<STAGES.length-1?`<button class="btn small ghost" data-advance="${i}">Simulate next editorial update</button>`:'<span class="pill ok">✓ Published with DOI</span>'}
    <button class="btn small ghost" data-withdraw="${i}">Withdraw manuscript</button></div></article>`).join('')
    :`<div class="empty"><h3>No manuscripts yet</h3><p>Submit your first paper to any of our 12 journals — median first decision is about five weeks.</p><a class="btn" href="submit.html">Submit a manuscript</a></div>`;
  $$('[data-advance]').forEach(b=>b.onclick=()=>{const s=store.get('submissions',[]);s[+b.dataset.advance].stage=Math.min(STAGES.length-1,s[+b.dataset.advance].stage+1);store.set('submissions',s);toast('Editorial update: your manuscript moved to “'+STAGES[s[+b.dataset.advance].stage]+'”.');initDashboard()});
  $$('[data-withdraw]').forEach(b=>b.onclick=()=>{const s=store.get('submissions',[]);const gone=s.splice(+b.dataset.withdraw,1)[0];store.set('submissions',s);toast('Manuscript '+gone.id+' withdrawn.');initDashboard()});
  $('#savedWrap').innerHTML=saved.length?saved.map(articleRow).join(''):`<div class="empty"><h3>Reading list is empty</h3><p>Tap the heart on any article to save it here for later.</p><a class="btn" href="articles.html">Browse articles</a></div>`;
  bindCards($('#savedWrap'));
  $('#followWrap').innerHTML=follows.length?`<div class="grid">${follows.map(journalCard).join('')}</div>`:`<div class="empty"><h3>No journals followed</h3><p>Follow a journal to get new-issue alerts.</p><a class="btn" href="journals.html">Browse journals</a></div>`;
  bindCards($('#followWrap'));
  $('#payWrap').innerHTML=pays.length?`<table><tr><th>Reference</th><th>Item</th><th>Method</th><th>Date</th><th>Amount</th></tr>${pays.map(p=>`<tr><td>${esc(p.ref)}</td><td>${esc(p.label)}</td><td>${esc(p.method)}</td><td>${fmtDate(p.date)}</td><td><b>${usd(p.amount)}</b></td></tr>`).join('')}</table>
    <p class="meta" style="margin-top:10px">Downloaded articles: ${dls.length} · <a href="pricing.html">Manage plan</a></p>`
    :`<div class="empty"><h3>No payments yet</h3><p>You are on the free Reader plan. Author Plus saves 25% on article charges.</p><a class="btn" href="pricing.html">See plans</a></div>`;
  const prof=$('#profileForm');
  if(prof){$('#pName').value=u.name;$('#pInst').value=me.institution||'';
    prof.onsubmit=e=>{e.preventDefault();const name=$('#pName').value.trim();if(name.length<2)return toast('Please enter your full name.',true);
      const users2=store.get('users',{});users2[u.email].name=name;users2[u.email].institution=$('#pInst').value.trim();store.set('users',users2);
      store.set('session',{name,email:u.email});toast('Profile updated ✓');initChrome();initDashboard()};}
}

/* ---------------- contact ---------------- */
function initContact(){
  const form=$('#contactForm');if(!form)return;
  form.onsubmit=e=>{
    e.preventDefault();
    const name=$('#cName').value.trim(),email=$('#cEmail').value.trim(),msg=$('#cMsg').value.trim(),err=$('#contactErr');
    if(name.length<2){err.textContent='Please enter your name.';return}
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){err.textContent='Please enter a valid email address.';return}
    if(msg.length<15){err.textContent='Please write a little more (at least 15 characters) so we can help.';return}
    const list=store.get('messages',[]);list.unshift({name,email,topic:$('#cTopic').value,msg,date:new Date().toISOString().slice(0,10)});store.set('messages',list);
    form.reset();err.textContent='';
    toast('Message sent ✓ Our editorial office replies within 2 working days.');
  };
}

/* ---------------- boot ---------------- */
document.addEventListener('DOMContentLoaded',()=>{
  initChrome();
  const page=document.body.dataset.page;
  if(page==='index')initIndex();
  else if(page==='journals')initJournals();
  else if(page==='articles')initArticles();
  else if(page==='compare')initCompare();
  else if(page==='submit')initSubmit();
  else if(page==='review')initReview();
  else if(page==='pricing')initPricing();
  else if(page==='login')initAuth('login');
  else if(page==='signup')initAuth('signup');
  else if(page==='forgot')initForgot();
  else if(page==='dashboard')initDashboard();
  else if(page==='contact')initContact();
});
