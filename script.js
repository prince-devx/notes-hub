const BRANCHES=['All branches','Information Technology','Computer Science','Electronics','Mechanical','Civil'];
const TYPES=['All','Notes','PYQ','Exam Update','Resource'];
const IT='Information Technology';
// subject, semester
const SUBJECTS=[['Mathematics I',1],['Programming in C',1],['Physics',2],['Data Structures',3],['Digital Electronics',3],['Discrete Mathematics',3],['Database Management Systems',4],['Operating Systems',4],['Computer Networks',5],['Web Technology',5],['Software Engineering',5],['Python Programming',6],['Information Security',6],['Cloud Computing',7],['Machine Learning',7],['Mobile App Development',8]];
const TOPICS={default:['Unit-wise summary','Important definitions and formulas','Solved examples','Quick revision points']};
let id=0;const DATA=[];
SUBJECTS.forEach(([s,sem])=>{
  DATA.push({id:++id,title:s+': Complete Unit-wise Notes',subject:s,branch:IT,sem,type:'Notes',year:2025,desc:'Handwritten style notes covering every unit with examples and exam tips.'});
  [2023,2024].forEach(y=>DATA.push({id:++id,title:s+' Question Paper '+y,subject:s,branch:IT,sem,type:'PYQ',year:y,desc:'End-semester paper with important repeated questions marked.'}));
});
DATA.push(
{id:++id,title:'Engineering Mathematics Formula Sheet',subject:'Mathematics I',branch:'Computer Science',sem:1,type:'Notes',year:2025,desc:'One-page formula sheet for quick revision.'},
{id:++id,title:'Signals and Systems PYQ 2024',subject:'Signals and Systems',branch:'Electronics',sem:4,type:'PYQ',year:2024,desc:'Previous year paper with answer hints.'},
{id:++id,title:'Thermodynamics Notes',subject:'Thermodynamics',branch:'Mechanical',sem:3,type:'Notes',year:2025,desc:'Laws, cycles and numerical practice.'},
{id:++id,title:'LeetCode Roadmap for Data Structures',subject:'Data Structures',branch:IT,sem:3,type:'Resource',year:2025,desc:'Topic-wise practice problems from easy to hard.'},
{id:++id,title:'SQL Practice Playground Guide',subject:'Database Management Systems',branch:IT,sem:4,type:'Resource',year:2025,desc:'Free tools and exercises to practise queries.'},
{id:++id,title:'Brainstorming Template: Project Ideas',subject:'Design Thinking',branch:'All branches',sem:0,type:'Resource',year:2025,desc:'Template for empathy maps and idea grouping.'},
{id:++id,title:'Semester Exam Form Opens',subject:'Exam notice',branch:'All branches',sem:0,type:'Exam Update',year:2025,desc:'Sample notice: fill the exam form before the last date shown on the official portal.'},
{id:++id,title:'Practical Exam Schedule Released',subject:'Exam notice',branch:'All branches',sem:0,type:'Exam Update',year:2025,desc:'Sample notice: check your lab batch and date on the department notice board.'},
{id:++id,title:'Admit Card Download Instructions',subject:'Exam notice',branch:'All branches',sem:0,type:'Exam Update',year:2025,desc:'Sample notice: carry the printed admit card and college ID.'}
);
const KEY_C='nh_custom',KEY_S='nh_saved';
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch{return d}};
let custom=load(KEY_C,[]),saved=new Set(load(KEY_S,[]));
const st={q:'',branch:BRANCHES[0],sem:'0',type:'All',savedOnly:false};
const $=s=>document.querySelector(s),all=()=>[...custom,...DATA];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fill=(el,arr)=>el.innerHTML=arr.map(v=>`<option>${v}</option>`).join('');
fill($('#branch'),BRANCHES);fill($('#fBranch'),BRANCHES.slice(1));fill($('#fType'),TYPES.slice(1));
$('#sem').innerHTML='<option value="0">All semesters</option>'+[1,2,3,4,5,6,7,8].map(n=>`<option value="${n}">Semester ${n}</option>`).join('');
$('#fSem').innerHTML='<option value="0">Any semester</option>'+[1,2,3,4,5,6,7,8].map(n=>`<option value="${n}">Semester ${n}</option>`).join('');
$('#tabs').innerHTML=TYPES.map(t=>`<button class="tab" role="tab" data-t="${t}" aria-selected="${t==='All'}">${t==='PYQ'?'Past papers':t==='All'?'Everything':t+(t.endsWith('s')||t==='Exam Update'?'':'s')}</button>`).join('');
const hl=(t,q)=>{t=esc(t);if(!q)return t;const r=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');return t.replace(r,'<mark>$1</mark>')};
function filtered(){const q=st.q.trim().toLowerCase();
 return all().filter(r=>(st.type==='All'||r.type===st.type)&&(st.branch===BRANCHES[0]||r.branch===st.branch||r.branch==='All branches')&&(st.sem==='0'||r.sem==+st.sem||r.sem===0)&&(!st.savedOnly||saved.has(String(r.id)))&&(!q||[r.title,r.subject,r.type,r.year,r.branch,'sem '+r.sem].join(' ').toLowerCase().includes(q)))}
function render(){const list=filtered(),q=st.q.trim();
 $('#count').textContent=list.length+(list.length===1?' resource':' resources')+' found';
 $('#items').innerHTML=list.length?list.map(r=>`<li class="item t-${r.type.split(' ')[0]}"><span class="bar"></span><div><h3>${hl(r.title,q)}</h3><div class="meta"><b>${esc(r.type)}</b> | ${esc(r.subject)} | ${esc(r.branch)} | ${r.sem?'Semester '+r.sem:'All semesters'} | ${r.year}</div></div><div class="act"><button class="btn save" data-a="save" data-id="${r.id}" aria-pressed="${saved.has(String(r.id))}">${saved.has(String(r.id))?'Saved':'Save'}</button><button class="btn" data-a="view" data-id="${r.id}">View</button><button class="btn solid" data-a="dl" data-id="${r.id}">Download</button></div></li>`).join(''):'<li class="empty"><b>Nothing matched</b>Try a shorter search, clear the filters, or share the resource you were looking for.</li>';
 const a=all();$('#stats').innerHTML=`<span><b>${a.filter(r=>r.type==='Notes').length}</b>notes</span><span><b>${a.filter(r=>r.type==='PYQ').length}</b>past papers</span><span><b>${a.filter(r=>r.type==='Exam Update').length}</b>exam updates</span><span><b>${saved.size}</b>saved by you</span>`}
const find=i=>all().find(r=>String(r.id)===String(i));
function download(r){if(r.link){window.open(r.link,'_blank','noopener');return}
 const txt=`${r.title}\n${'='.repeat(r.title.length)}\nSubject: ${r.subject}\nBranch: ${r.branch}\nSemester: ${r.sem||'All'}\nYear: ${r.year}\n\n${r.desc}\n\nTopics covered:\n- ${TOPICS.default.join('\n- ')}\n\n(Sample file. Add a real link when you share a resource.)\n`;
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/plain'}));a.download=r.title.replace(/[^\w]+/g,'_')+'.txt';a.click();URL.revokeObjectURL(a.href)}
$('#items').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const r=find(b.dataset.id);
 if(b.dataset.a==='save'){const k=String(r.id);saved.has(k)?saved.delete(k):saved.add(k);localStorage.setItem(KEY_S,JSON.stringify([...saved]));render()}
 if(b.dataset.a==='dl')download(r);
 if(b.dataset.a==='view'){$('#viewBody').innerHTML=`<h2>${esc(r.title)}</h2><p class="meta"><b>${esc(r.type)}</b> | ${esc(r.subject)} | ${esc(r.branch)} | ${r.sem?'Semester '+r.sem:'All semesters'} | ${r.year}</p><p>${esc(r.desc)}</p><b>What you will find</b><ul>${TOPICS.default.map(t=>`<li>${t}</li>`).join('')}</ul><div class="row"><button class="btn solid" id="vdl">${r.link?'Open link':'Download'}</button></div>`;$('#vdl').onclick=()=>download(r);$('#viewDlg').showModal()}});
$('#q').addEventListener('input',e=>{st.q=e.target.value;render()});
$('#branch').onchange=e=>{st.branch=e.target.value;render()};$('#sem').onchange=e=>{st.sem=e.target.value;render()};
$('#savedOnly').onchange=e=>{st.savedOnly=e.target.checked;render()};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;st.type=b.dataset.t;document.querySelectorAll('.tab').forEach(t=>t.setAttribute('aria-selected',t===b));render()});
$('#reset').onclick=()=>{Object.assign(st,{q:'',branch:BRANCHES[0],sem:'0',savedOnly:false});$('#q').value='';$('#branch').value=BRANCHES[0];$('#sem').value='0';$('#savedOnly').checked=false;render()};
$('#addBtn').onclick=()=>$('#addDlg').showModal();$('#cancelAdd').onclick=()=>$('#addDlg').close();
$('#addForm').addEventListener('submit',e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));
 custom.unshift({id:'c'+Date.now(),title:f.title.trim(),subject:f.subject.trim(),branch:f.branch,sem:+f.sem,type:f.type,year:+f.year,desc:f.desc.trim()||'Shared by a student.',link:f.link.trim()});
 localStorage.setItem(KEY_C,JSON.stringify(custom));e.target.reset();$('#addDlg').close();render()});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('#q').focus()}});
render();
