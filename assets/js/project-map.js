(()=>{'use strict';
const all=window.AI4CODEV_CONTENT||{};
function renderProjectMap(root,id,embedded){
if(!root)return;
const project=(all.Projects||[]).find(p=>p['Project ID']===id);
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined){if(tag==='p')window.AI4CoDevRich(e,txt);else e.textContent=txt;}return e;};
root.replaceChildren();
if(!id){root.append(el('div','map-empty','Select a project from the Projects page to explore its maps.'));return;}
if(!project){root.append(el('p','','Project not found.'));return;}
const hex=s=>/^#[0-9a-fA-F]{6}$/.test(s||'')?s:'#167C80';
const primary=hex(project['Accent Colour']);const secondary=hex(project['Secondary Colour']||'#E8F5F2');
root.style.setProperty('--map-accent',primary);root.style.setProperty('--map-tint',secondary);
if(embedded){document.body.style.setProperty('--map-accent',primary);document.body.style.setProperty('--map-tint',secondary);}

root.append(el('span','map-eyebrow','PROJECT PROGRESSION'),el(embedded?'h1':'h2','map-title',project.Title),el('p','map-intro',project.Overview||project.Description||''));
const maps=(all.ProjectMaps||[]).filter(m=>m['Project ID']===id&&String(m.Visible||'Yes').toLowerCase()!=='no').sort((a,b)=>(Number(a.Order)||999)-(Number(b.Order)||999));
const nodes=(all.ProjectMap||[]).filter(n=>n['Project ID']===id&&String(n.Visible||'Yes').toLowerCase()!=='no');
const toolbar=el('div','portfolio-tabs');toolbar.setAttribute('aria-label','Project views');
const content=el('div','portfolio-content');root.append(toolbar,content);
function drawMap(m){
 const section=el('section','map-section'),head=el('div','map-section-head');head.append(el('span','map-count',m['Map Label']||('MAP '+(m.Order||''))),el('h2','',m['Map Title']||m['Map ID']),el('p','',m.Description||''));section.append(head);
 const board=el('div','skill-board');section.append(board);
 const mine=nodes.filter(n=>n['Map ID']===m['Map ID']).sort((a,b)=>(Number(a.Order)||999)-(Number(b.Order)||999));
 const ids=new Map(mine.map(n=>[n['Node ID'],n])),children=new Map();
 mine.forEach(n=>{const parent=ids.has(n['Parent ID'])?n['Parent ID']:'';if(!children.has(parent))children.set(parent,[]);children.get(parent).push(n);});
 const detail=el('aside','skill-detail');const dh=el('h3','','Select a node'),dp=el('p','','Click a feature to see its details.'),ds=el('span','skill-status','');ds.hidden=true;detail.append(dh,dp,ds);
 const visited=new Set();function branch(n){if(visited.has(n['Node ID']))return document.createTextNode('');visited.add(n['Node ID']);const wrap=el('div','skill-branch'),b=el('button','skill-node');b.type='button';const stage=String(n.Stage??'').trim(),status=String(n.Status??'').trim();if(stage)b.append(el('span','skill-stage',stage));b.append(el('strong','',n.Title||n['Node ID']));if(status){const sm=el('small','');window.AI4CoDevRich(sm,status);b.append(sm);}b.addEventListener('click',()=>{board.querySelectorAll('.skill-node').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');dh.textContent=n.Title||'';window.AI4CoDevRich(dp,n.Description||'No description added yet.');window.AI4CoDevRich(ds,status);ds.hidden=!status;});wrap.append(b);const kids=children.get(n['Node ID'])||[];if(kids.length){const sub=el('div','skill-children');kids.forEach(k=>sub.append(branch(k)));wrap.append(sub);}return wrap;}
 const tree=el('div','skill-tree');(children.get('')||[]).forEach(n=>tree.append(branch(n)));mine.filter(n=>!visited.has(n['Node ID'])).forEach(n=>tree.append(branch(n)));board.append(tree,detail);board.querySelector('.skill-node')?.click();content.append(section);
}
function outputs(){
 const split=v=>String(v||'').split(/[,;]+/).map(x=>x.trim()).filter(Boolean);
 const papers=(all.Publications||[]).filter(p=>String(p.Visible||'Yes').toLowerCase()!=='no'&&split(p['Project ID']).includes(id)).sort((a,b)=>Number(b.Year)-Number(a.Year));
 content.append(el('p','map-hint','Publications associated with this research project.'));
 const filters=el('div','output-filters'),list=el('div','output-list');filters.setAttribute('aria-label','Filter publications by research strand');content.append(filters,list);
 function show(key){list.replaceChildren();const selected=papers.filter(p=>!key||split(p['Map ID']).includes(key));for(const p of selected){const card=el('article','portfolio-card portfolio-output');const meta=el('div','output-card-meta');meta.append(el('span','skill-stage',p.Year||''));const strandIds=split(p['Map ID']);for(const m of maps){if(strandIds.includes(m['Map ID']))meta.append(el('span','output-strand-tag',m['Map Title']||m['Map ID']));}const venue=el('p','publication-venue');venue.append(el('em','',p.Venue||''));card.append(meta,el('h3','',p.Title),el('p','',p.Authors||''),venue);try{const u=new URL(p['DOI or URL']);if(['http:','https:'].includes(u.protocol)){const a=el('a','output-publication-link','View publication →');a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';card.append(a);}}catch{}list.append(card);}if(!selected.length)list.append(el('p','','No publications linked to this research strand yet.'));}
 for(const [key,label] of [['','All'],...maps.map(m=>[m['Map ID'],m['Map Title']||m['Map ID']])]){const button=el('button','output-filter',label);button.type='button';button.setAttribute('aria-pressed','false');button.addEventListener('click',()=>{filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));show(key);});filters.append(button);}filters.firstElementChild.click();
}
const views=[['Research Map',()=>{if(!maps.length)content.append(el('p','','No maps have been added for this project yet.'));else maps.forEach(drawMap);}],['Research Outputs',outputs]];
for(const [label,render] of views){const b=el('button','portfolio-tab',label);b.type='button';b.setAttribute('aria-pressed','false');b.addEventListener('click',()=>{toolbar.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));content.replaceChildren();render();});toolbar.append(b);}toolbar.firstElementChild.click();
}
window.renderProjectMap=(root,id)=>renderProjectMap(root,id,false);
if(document.body.classList.contains('project-iframe-body'))renderProjectMap(document.getElementById('project-map-root'),new URLSearchParams(location.search).get('project'),true);
})();
