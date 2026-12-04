(()=>{'use strict';
  function formatted(value) {
    const root=document.createDocumentFragment(), stack=[root];
    for(const token of String(value??'').split(/(<url\s+href="[^"<>]*">|<\/url>|<\/?(?:b|strong|i|em|u|stakeholder|gold|red|green|blue|grey|gray)>|<br\s*\/?>)/gi)) {
      if(!token) continue;
      const m=token.match(/^<(\/?)(b|strong|i|em|u|stakeholder|gold|red|green|blue|grey|gray)>$/i);
      const link=token.match(/^<url\s+href="([^"<>]*)">$/i);
      if(link) {
        let u; try {u=new URL(link[1]);} catch {}
        const valid=u && ['http:','https:','mailto:'].includes(u.protocol) && !stack.some(e=>e.localName==='a');
        const e=document.createElement(valid?'a':'span'); e.dataset.urlTag='true';
        if(valid){e.href=u.href;if(u.protocol!=='mailto:'){e.target='_blank';e.rel='noopener noreferrer';}e.className='excel-inline-link';}
        stack.at(-1).append(e);stack.push(e);
      } else if(/^<\/url>$/i.test(token) && stack.at(-1).dataset?.urlTag) {
        const e=stack.pop();if(e.localName==='a' && e.protocol!=='mailto:')e.append(document.createTextNode(' ↗'));
      } else if(/^<br\s*\/?>$/i.test(token)) stack.at(-1).append(document.createElement('br'));
      else if(m) {
        const tag=m[2].toLowerCase();
        if(!m[1]) {const e=document.createElement(tag);stack.at(-1).append(e);stack.push(e);}
        else if(stack.length>1 && stack.at(-1).localName===tag) stack.pop();
        else stack.at(-1).append(document.createTextNode(token));
      } else stack.at(-1).append(document.createTextNode(token));
    }
    return root;
  }
  function rich(el,value) {el.replaceChildren(formatted(value));}
window.AI4CoDevRich=rich;
window.AI4CoDevFormatted=formatted;
})();
