/* AI4CoDev Team: local Excel content. No Google Sheets connection required. */
(() => {
  'use strict';
  const page = (location.pathname.split('/').pop() || 'index.html').replace('.html','');
  const names = {index:'Home',about:'About',research:'Research',projects:'Projects',people:'People',publications:'Publications',news:'News',contact:'Contact'};
  const current = names[page];
  const all = window.AI4CODEV_CONTENT;
  if (!current || !all) return;
  const load = async (sheet) => all[sheet] || [];
  // Only exact, attribute-free formatting tags are interpreted. Everything else is text.
  const rich=window.AI4CoDevRich;
  const formatted=window.AI4CoDevFormatted;
  function safeLink(url) {
    if (!url) return '';
    try { const u = new URL(url, location.href); return ['https:','http:','mailto:'].includes(u.protocol) ? u.href : ''; }
    catch { return ''; }
  }
  const show = row => !['no','false','0','hide','hidden'].includes(String(row.Visible || 'Yes').toLowerCase().trim());
  const sorted = rows => rows.filter(show).sort((a,b) => (Number(a.Order)||9999)-(Number(b.Order)||9999));
  function card(row,index,collection=page) {
    const a = document.createElement('article'); a.className = 'content-card';

    if(collection==='research'){const icons={"developmental-trajectory": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 6 V42 H44 M11 34 L21 24 L31 28 L42 9\"/><g fill=\"none\" stroke-width=\"2\"><circle cx=\"11\" cy=\"34\" r=\"3\"/><circle cx=\"21\" cy=\"24\" r=\"3\"/><circle cx=\"31\" cy=\"28\" r=\"3\"/><circle cx=\"42\" cy=\"9\" r=\"3\"/></g></svg>","brain-circuit": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M12 13h4\" />\n  <path d=\"M12 18h6a2 2 0 012 2v1\" />\n  <path d=\"M12 8h8\" />\n  <path d=\"M12 9a4.17 4.17 0 01-3 4\" />\n  <path d=\"M16 8V5a2 2 0 012-2\" />\n  <path d=\"M6 18a4 4 0 01-2-7.465\" />\n  <path d=\"M6.004 5.125a4 4 0 00-2.526 5.77\" />\n  <path d=\"M6.294 6.294A3 3 0 1112 5v13a4 4 0 11-7.967-.518\" />\n  <circle cx=\"16\" cy=\"13\" r=\"0.5\" fill=\"currentColor\" />\n  <circle cx=\"18\" cy=\"3\" r=\"0.5\" fill=\"currentColor\" />\n  <circle cx=\"20\" cy=\"21\" r=\"0.5\" fill=\"currentColor\" />\n  <circle cx=\"20\" cy=\"8\" r=\"0.5\" fill=\"currentColor\" />\n</svg>\n", "handshake": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"m11 17 2 2a1 1 0 1 0 3-3\" />\n  <path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\" />\n  <path d=\"m21 3 1 11h-2\" />\n  <path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\" />\n  <path d=\"M3 4h8\" />\n</svg>\n", "sprout": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3\" />\n  <path d=\"M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4\" />\n  <path d=\"M5 21h14\" />\n</svg>\n", "clipboard-check": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" />\n  <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" />\n  <path d=\"m9 14 2 2 4-4\" />\n</svg>\n", "presentation": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <path d=\"M2 3h20\" />\n  <path d=\"M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3\" />\n  <path d=\"m7 21 5-5 5 5\" />\n</svg>\n", "workflow": "<svg\n  xmlns=\"http://www.w3.org/2000/svg\"\n  width=\"24\"\n  height=\"24\"\n  viewBox=\"0 0 24 24\"\n  fill=\"none\"\n  stroke=\"currentColor\"\n  stroke-width=\"2\"\n  stroke-linecap=\"round\"\n  stroke-linejoin=\"round\"\n>\n  <rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\" />\n  <path d=\"M7 11v4a2 2 0 0 0 2 2h4\" />\n  <rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\" />\n</svg>\n"};const name=String(row.Icon||'').trim();if(Object.prototype.hasOwnProperty.call(icons,name)){const icon=document.createElement('span');icon.className='research-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=icons[name];a.append(icon);}}
    const photo = safeLink(row['Image URL']);
    if (photo && photo.startsWith('http')) { const img=document.createElement('img'); img.src=photo; img.alt=row.Name || row.Title || ''; img.loading='lazy'; img.className='sheet-card-image'; a.append(img); }
    const title=document.createElement('h3'); rich(title,row.Name || row.Title || ''); a.append(title);
    const role = row.Role || row.Type || ''; if (role) { const el=document.createElement('p'); el.className='sheet-meta'; rich(el,role); a.append(el); }
    const details = page==='publications' ? [row.Authors,row.Year,row.Venue].filter(Boolean).join(' · ') : (row.Biography || row.Description || '');
    if(details) { const p=document.createElement('p'); rich(p,details); if(collection==='contact' && /Study Enquiries/i.test(row.Title || '')) { const walker=document.createTreeWalker(p,NodeFilter.SHOW_TEXT); const nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode); for(const node of nodes) { const match=node.textContent.match(/(?:Prospective students|National Institute of Education)/); if(match) { const offset=match.index; const rest=node.splitText(offset); const br=document.createElement('br'); br.className='study-break'; rest.parentNode.insertBefore(br,rest); } } } a.append(p); }
    if(collection==='contact') {
      const programmes=document.createElement('ul'); programmes.className='contact-programmes';
      for(let n=1;n<=2;n++) {
        const label=row[`Programme ${n} Label`]; const url=safeLink(row[`Programme ${n} URL`]);
        if(!label) continue;
        const li=document.createElement('li');
        if(url) {const link=document.createElement('a'); link.href=url; link.target='_blank'; link.rel='noopener noreferrer'; rich(link,label); li.append(link);}
        else rich(li,label);
        programmes.append(li);
      }
      if(programmes.children.length) a.append(programmes);
      if(row['Programme Note']) {const note=document.createElement('p'); note.className='contact-programme-note'; rich(note,row['Programme Note']); a.append(note);}
    }
    if(page==='news' && row.Date) { const p=document.createElement('p'); p.className='sheet-meta'; p.textContent=row.Date; a.insertBefore(p,title); }
    if (page==='projects' && row['Project ID']) {
      const validHex=v=>/^#[0-9a-fA-F]{6}$/.test(v||'');
      const accent=validHex(row['Accent Colour'])?row['Accent Colour']:'#167C80';
      const tint=validHex(row['Secondary Colour'])?row['Secondary Colour']:'#E8F5F2';
      a.style.setProperty('--project-accent',accent);
      a.style.setProperty('--project-tint',tint);
      a.classList.add('project-colour-card');
    }
    if (page==='projects' && row['Project ID']) {
      a.dataset.projectId=row['Project ID']; a.tabIndex=0; a.setAttribute('role','button'); a.setAttribute('aria-pressed','false');
      const cta=document.createElement('span'); cta.className='project-open'; cta.textContent='Explore research project'; cta.setAttribute('aria-hidden','true'); a.append(cta);
      a.addEventListener('click',()=>selectProject(row['Project ID'],true));
      a.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); selectProject(row['Project ID'],true); } });
    }
    const url = safeLink(row['DOI or URL'] || row['Profile URL'] || row.Link);
    if(url) { const link=document.createElement('a'); link.href=url; link.className=page==='contact'?'card-link contact-enquiry-link':'card-link'; link.textContent=(page==='contact' && row['Link Label'])?row['Link Label']:'Learn more ↗'; if(url.startsWith('http')) { link.target='_blank'; link.rel='noopener noreferrer'; } a.append(link); }
    return a;
  }
  // Projects page: the left list chooses, the right pane shows the skill map.
  function selectProject(id, fromUser) {
    const root=document.getElementById('project-map-root'); if(!root||!window.renderProjectMap) return;
    document.querySelectorAll('[data-project-id]').forEach(c=>{ const on=c.dataset.projectId===id; c.classList.toggle('is-active',on); c.setAttribute('aria-pressed',String(on)); });
    window.renderProjectMap(root,id);
    try{ history.replaceState(null,'','#'+encodeURIComponent(id)); }catch(e){}
    if(fromUser && matchMedia('(max-width:900px)').matches) document.querySelector('.project-viewer')?.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function initialProject() {
    const cards=[...document.querySelectorAll('[data-project-id]')]; if(!cards.length) return;
    const want=decodeURIComponent(location.hash.slice(1)); selectProject(cards.find(c=>c.dataset.projectId===want)?.dataset.projectId||cards[0].dataset.projectId,false);
  }
  function renderPublications(rows) {
    const target=document.querySelector('[data-collection="publications"]');
    if(!target) return;
    const ids=r=>[...new Set(String(r['Project ID']||'').split(/[,;]+/).map(x=>x.trim()).filter(Boolean))];
    // Publication categories are independent of featured project visibility.
    const registry=new Map();
    for(const p of sorted(all.Projects||[])) if(p['Project ID']) registry.set(p['Project ID'],p);
    for(const t of all.PublicationTags||[]){
      const id=String(t['Project ID']||'').trim(); if(!id) continue;
      const base=registry.get(id)||{};
      registry.set(id,{...base,'Project ID':id,Title:t['Short Label']||base.Title||id,
        'Accent Colour':t['Accent Colour']||base['Accent Colour'],
        'Secondary Colour':t['Secondary Colour']||base['Secondary Colour']});
    }
    // Unregistered IDs remain filterable instead of silently losing tags.
    for(const r of rows.filter(show)) for(const id of ids(r)) if(!registry.has(id)) registry.set(id,{'Project ID':id,Title:id});
    const projects=[...registry.values()];
    const year=r=>String(r.Year||'').match(/\b\d{4}\b/)?.[0]||'Undated';
    const papers=sorted(rows).filter(r=>r.Title).sort((a,b)=>(Number(year(b))||0)-(Number(year(a))||0));
    const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
    target.className='publication-list'; target.replaceChildren();
    const toolbar=make('div','publication-toolbar');
    const label=make('label','','Filter by project'); label.htmlFor='publication-filter';
    const select=make('select'); select.id='publication-filter';
    select.add(new Option('All projects',''));
    projects.forEach(p=>select.add(new Option(p.Title,p['Project ID'])));
    const count=make('span','publication-count');count.setAttribute('aria-live','polite');
    toolbar.append(label,select,count); const list=make('div','publication-results');target.append(toolbar,list);
    function render(){
      list.replaceChildren(); const filtered=papers.filter(r=>!select.value||ids(r).includes(select.value));
      count.textContent=`${filtered.length} publication${filtered.length===1?'':'s'} · Newest first`;
      let previous=null;
      filtered.forEach(r=>{
        const y=year(r);if(y!==previous){list.append(make('h3','publication-year',y));previous=y;}
        const article=make('article','publication-entry'); const title=make('h4','publication-title');rich(title,r.Title);article.append(title);
        if(r.Authors){const a=make('p','publication-authors');rich(a,r.Authors);article.append(a);}
        if(r.Venue){const v=make('p','publication-venue');rich(v,r.Venue);article.append(v);}
        const footer=make('div','publication-footer');const tags=make('div','publication-tags');
        projects.filter(p=>ids(r).includes(p['Project ID'])).forEach(p=>{
          const tag=make('button','publication-tag',p.Title);tag.type='button';
          const hex=(v,f)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:f;
          tag.style.setProperty('--tag-accent',hex(p['Accent Colour'],'#167C80'));
          tag.style.setProperty('--tag-tint',hex(p['Secondary Colour'],'#E8F5F2'));
          tag.setAttribute('aria-label','Filter by '+p.Title);tag.setAttribute('aria-pressed',String(select.value===p['Project ID']));
          tag.addEventListener('click',()=>{select.value=p['Project ID'];render();select.focus();});tags.append(tag);
        });footer.append(tags);
        const url=safeLink(r['DOI or URL']);if(url){const a=make('a','card-link','View publication ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';footer.append(a);}
        article.append(footer);list.append(article);
      });
      if(!filtered.length)list.append(make('p','publication-empty','No publications for this selection.'));
    }
    select.addEventListener('change',render);render();
  }
  function applyCollection(rows, collection=page) {
    const target=document.querySelector('[data-collection="'+collection+'"]');
    if (!target) return;
    target.replaceChildren();
    const visible=sorted(rows);
    if (!visible.length) { const p=document.createElement('p'); p.textContent='Updates will be added here soon.'; target.append(p); }
    else visible.forEach((r,i)=>target.append(card(r,i,collection)));
    if(collection==='research' && page==='about' && visible.length) renderPillars(target);
    if(page==='projects') initialProject();
  }
  function renderPillars(target) {
    const cards=Array.from(target.children);
    const framework=document.createElement('div'); framework.className='pillar-framework';
    const building=document.createElement('div'); building.className='pillar-building';
    const roof=document.createElement('div'); roof.className='pillar-roof'; roof.dataset.textId='about_pillar_roof'; roof.textContent='Human Flourishing in an AI-Enabled World';
    const columns=document.createElement('div'); columns.className='pillar-columns'; columns.style.setProperty('--pillar-count',cards.length);
    const base=document.createElement('div'); base.className='pillar-base'; base.dataset.textId='about_pillar_base'; base.textContent='Responsible, Human-Centred and Evidence-Informed Research';
    const detail=document.createElement('div'); detail.className='pillar-detail'; detail.setAttribute('aria-live','polite');
    const buttons=cards.map((card,i)=>{const b=document.createElement('button'); b.type='button'; b.className='pillar-button'; b.setAttribute('aria-pressed','false'); const icon=card.querySelector('.research-icon'); if(icon)b.append(icon.cloneNode(true)); const label=document.createElement('span'); label.className='pillar-label'; label.append(...Array.from(card.querySelector('h3').childNodes).map(n=>n.cloneNode(true))); b.append(label); b.addEventListener('click',()=>select(i)); columns.append(b); return b;});
    const panels=cards.map(card=>{const panel=document.createElement('div'); panel.className='pillar-detail-panel'; panel.append(...Array.from(card.children).map(n=>n.cloneNode(true))); detail.append(panel); return panel;});
    function select(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j))); panels.forEach((panel,j)=>{panel.classList.toggle('is-selected',i===j); panel.setAttribute('aria-hidden',String(i!==j));});}
    building.append(roof,columns,base); framework.append(building,detail); target.classList.remove('content-grid'); target.replaceChildren(framework); select(0);
  }
  function applyKeyValues(rows) {
    const values=Object.fromEntries(rows.map(r=>[r.Key,r.Value]));
    document.querySelectorAll('[data-key]').forEach(el=>{ const key=el.dataset.key; if(Object.hasOwn(values,key) && values[key]) { if(key==='hero_title'){const raw=values[key]; const m=raw.match(/^(.*?)(AI\.?)$/i);if(m){el.replaceChildren(formatted(m[1]),Object.assign(document.createElement('em'),{textContent:m[2]}));}else rich(el,raw);}else if(el.namespaceURI==='http://www.w3.org/2000/svg') el.textContent=values[key];else rich(el,values[key]); } });
  }
  function applyPageText(rows) {
    const values=Object.fromEntries(rows.filter(r=>r.Page===page).map(r=>[r.Key,r.Value]));
    document.querySelectorAll('[data-text-id]').forEach(el=>{
      if (!Object.hasOwn(values, el.dataset.textId)) return;
      // Never overwrite a structural container: doing so removes its entire layout.
      const children = Array.from(el.children);
      if (children.length > 1 || (children.length === 1 && !['SPAN','EM','SMALL'].includes(children[0].tagName))) return;
      const value = values[el.dataset.textId];
      const textNode = Array.from(el.childNodes).find(n => n.nodeType === 3 && n.textContent.trim());
      if (textNode) textNode.replaceWith(formatted(value + (children.length ? ' ' : '')));
      else if (!children.length) rich(el,value);
    });
  }

  function validLocalPhoto(value) {
    const raw=String(value||'').trim().replaceAll('\\','/');
    if(/^https?:\/\//i.test(raw))return safeLink(raw);
    if(/^assets\/images\/[a-zA-Z0-9_./ -]+\.(?:png|jpg|jpeg|webp|gif)(?:\?v=[a-f0-9]{12})?$/i.test(raw)&&!raw.includes('..'))return encodeURI(raw);
    return '';
  }
  function renderAboutTeam(rows, members=[]) {
    const vals={}; for(const r of rows) vals[(r.Section||'')+'|'+(r.Field||'')]=r.Value||'';
    const get=(section,field,fallback='')=>vals[section+'|'+field]??fallback;
    const set=(id,value)=>{const el=document.getElementById(id);if(el)rich(el,value);};
    const director=document.getElementById('about-director');
    const researchers=document.getElementById('researcher-area');
    const no=v=>['no','false','0'].includes(String(v).trim().toLowerCase());
    const heading=document.querySelector('[data-team="director-heading"]');
    if(heading)heading.textContent=get('Team Lead','Section Title','Team Lead');
    if(director && no(get('Display','Show Team Lead','Yes'))) {director.hidden=true; heading?.closest('.team-heading-row')?.setAttribute('hidden','');}
    const name=get('Team Lead','Name','Team Lead name'),role=get('Team Lead','Role','Team Lead');
    set('director-name',name);set('director-role',role);set('director-dialog-name',name);set('director-dialog-role',role);
    set('director-dialog-bio',get('Team Lead','Biography',''));
    const interests=get('Team Lead','Research Interests','');set('director-dialog-interests',interests);
    const ia=document.getElementById('director-interests-area');if(ia)ia.hidden=!interests;
    const email=get('Team Lead','Email','');const emailEl=document.getElementById('director-dialog-email');if(emailEl){emailEl.hidden=!email;emailEl.textContent='Email: '+email;}
    const profile=safeLink(get('Team Lead','Profile Link',''));const link=document.getElementById('director-dialog-link');if(link){link.hidden=!profile; if(profile)link.href=profile;}
    const scholar=document.getElementById('director-dialog-scholar');
    if(scholar){const url=safeLink(get('Team Lead','Google Scholar URL',''));scholar.hidden=!/^https?:/.test(url);if(url)scholar.href=url;}
    const photo=validLocalPhoto(get('Team Lead','Photo Path (local)',get('Team Lead','Photo URL','')));const img=document.getElementById('director-photo');const placeholder=document.querySelector('.director-photo-placeholder');const dialogPhoto=document.getElementById('director-dialog-photo');
    if(img && photo){img.src=photo;img.hidden=false;if(placeholder)placeholder.hidden=true;const copy=document.createElement('img');copy.src=photo;copy.alt=name;dialogPhoto?.replaceChildren(copy);img.onerror=()=>{img.hidden=true;if(placeholder)placeholder.hidden=false;};}
    if(researchers){researchers.hidden=no(get('Display','Show Researchers','Yes'));const h=researchers.querySelector('[data-team="researchers-heading"]');if(h)h.textContent=get('Researchers','Section Title','Researchers');}
    const mode=String(get('Display','Researchers Mode','OFF')).trim().toUpperCase();
    const invitation=document.getElementById('researcher-invitation');
    const grid=document.getElementById('researcher-grid');
    const showMembers=mode==='ON';
    if(invitation) invitation.hidden=showMembers;
    if(grid) {
      grid.hidden=!showMembers;
      grid.replaceChildren();
      if(showMembers){
        const visible=members.filter(r=>!['no','false','0','hide','hidden'].includes(String(r.Visible||'Yes').trim().toLowerCase()))
          .sort((a,b)=>(Number(a.Order)||9999)-(Number(b.Order)||9999));
        if(!visible.length){const empty=document.createElement('p');empty.className='researcher-empty';empty.textContent='Researcher profiles will be added soon.';grid.append(empty);}
        const dialog=document.getElementById('researcher-dialog');
        const setDialog=(id,value)=>{const el=document.getElementById(id);if(el)rich(el,value||'');};
        const validPhoto=value=>{
          return validLocalPhoto(value);
        };
        const avatar=(name,photo)=>{
          const wrap=document.createElement('span');wrap.className='researcher-avatar';
          const url=validPhoto(photo);
          if(url){const img=document.createElement('img');img.src=url;img.alt='';img.loading='lazy';img.onerror=()=>{wrap.textContent=(name||'?').trim().charAt(0).toUpperCase();};wrap.append(img);}
          else wrap.textContent=(name||'?').trim().charAt(0).toUpperCase();
          return wrap;
        };
        visible.forEach(member=>{
          const name=member.Name||'Researcher';
          const btn=document.createElement('button');btn.type='button';btn.className='researcher-card';
          btn.append(avatar(name,(member['Photo Path (local)']||member['Photo URL'])));
          const heading=document.createElement('strong');heading.textContent=name;btn.append(heading);
          const role=document.createElement('span');role.className='researcher-card-role';role.textContent=member.Role||'Researcher';btn.append(role);
          if(member['Research Focus']){const focus=document.createElement('span');focus.className='researcher-card-focus';focus.textContent=member['Research Focus'];btn.append(focus);}
          const hint=document.createElement('span');hint.className='researcher-card-hint';hint.textContent='View profile ↗';btn.append(hint);
          btn.addEventListener('click',()=>{
            setDialog('researcher-dialog-name',name);setDialog('researcher-dialog-role',member.Role||'Researcher');
            setDialog('researcher-dialog-bio',member.Biography);setDialog('researcher-dialog-focus',member['Research Focus']);
            const focus=document.getElementById('researcher-interests-area');if(focus)focus.hidden=!member['Research Focus'];
            const photo=document.getElementById('researcher-dialog-photo');if(photo)photo.replaceChildren(avatar(name,(member['Photo Path (local)']||member['Photo URL'])));
            const email=document.getElementById('researcher-dialog-email');if(email){const value=String(member.Email||'').trim();email.hidden=!value;email.textContent=value?'Email: '+value:'';}
            const scholar=document.getElementById('researcher-dialog-scholar');
            if(scholar){const url=safeLink(member['Google Scholar URL']);scholar.hidden=!/^https?:/.test(url);if(url)scholar.href=url;}
            const link=document.getElementById('researcher-dialog-link');if(link){const value=safeLink(member['Profile Link']);link.hidden=!value;link.href=value||'#';}
            dialog?.showModal();
          });
          grid.append(btn);
        });
      }
    }
    set('researcher-invitation-title',get('Researchers','Invitation Title','Interested in joining the team?'));
    set('researcher-invitation-text',get('Researchers','Invitation Text',''));
    const enquiry=document.getElementById('researcher-enquire-link');if(enquiry){enquiry.firstChild.textContent=get('Researchers','Button Text','Enquire about opportunities')+' ';const form=safeLink(get('Researchers','Google Form URL',''));const contact=get('Researchers','Contact Email','');enquiry.href=form||(contact?'mailto:'+contact:'#');enquiry.hidden=!form&&!contact;if(form){enquiry.target='_blank';enquiry.rel='noopener noreferrer';}else{enquiry.removeAttribute('target');enquiry.removeAttribute('rel');}}
    const dialog=document.getElementById('director-dialog');const trigger=document.getElementById('director-profile-button');const close=document.getElementById('director-dialog-close');
    trigger?.addEventListener('click',()=>dialog?.showModal());
    close?.addEventListener('click',()=>dialog?.close());
    dialog?.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
    const researcherDialog=document.getElementById('researcher-dialog');
    document.getElementById('researcher-dialog-close')?.addEventListener('click',()=>researcherDialog?.close());
    researcherDialog?.addEventListener('click',event=>{if(event.target===researcherDialog)researcherDialog.close();});
  }

  async function run() {
    try {
      const settings=Object.fromEntries((await load('Settings')).map(r=>[r.Setting,r.Value]));
      if (settings.footer_copyright !== undefined) {
        const copyright = String(settings.footer_copyright).replace(/\{year\}/g, String(new Date().getFullYear()));
        document.querySelectorAll('.footer-copyright').forEach(el => { el.textContent = copyright; });
      }
      const peopleEnabled=String(settings['Show People Page']||'No').trim().toLowerCase()==='yes';
      document.querySelectorAll('[data-people-link]').forEach(a=>{a.hidden=!peopleEnabled;});
      if(page==='people'&&!peopleEnabled){ location.replace('index.html'); return; }
      const newsEnabled=String(settings['Show News Page']||'No').trim().toLowerCase()==='yes';
      document.querySelectorAll('[data-news-link],[data-news-section]').forEach(el=>{el.hidden=!newsEnabled;});
      if(page==='news'&&!newsEnabled){location.replace('index.html');return;}
      const rows=await load(current);
      if(page==='index') {
        applyKeyValues(rows);
        try { const news=sorted(await load('News')).slice(0,1); if(news.length) {
          const target=document.querySelector('[data-home-news]'); if(target) {
            const r=news[0]; target.replaceChildren();
            const date=document.createElement('span'); date.className='news-date'; date.textContent=r.Date || 'LATEST';
            const body=document.createElement('div'); const h=document.createElement('h3'); rich(h,r.Title || ''); const p=document.createElement('p'); rich(p,r.Description || ''); body.append(h,p);
            const link=document.createElement('a'); link.href=safeLink(r.Link) || 'news.html'; link.textContent='→'; link.setAttribute('aria-label','Read news'); target.append(date,body,link);
          }
        }} catch(e) { console.warn(e); }
      } else if(page==='about') applyCollection(await load('Research'),'research');
      else if(page==='publications') renderPublications(rows);
      else applyCollection(rows);
      try { applyPageText(await load('PageText')); } catch(e) { console.warn(e); }
      if (page==='about') { try { renderAboutTeam(await load('AboutTeam'),await load('ResearcherProfiles')); } catch(e) { console.warn('Team profile:',e); } }
    } catch(e) { console.warn('AI4CoDev Team: displaying original website content.',e); }
  }
  run();
})();
