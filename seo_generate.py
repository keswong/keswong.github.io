"""Generate static search metadata and sitemap from the existing workbook data."""
from pathlib import Path
from html import escape
import json,re
BASE='https://keswong.github.io/'
ROOT=Path(__file__).resolve().parent

def generate(data):
    settings={r['Setting']:r['Value'] for r in data['Settings']}
    pages=['index','about','projects','publications','contact']
    for page,key in [('people','Show People Page'),('news','Show News Page')]:
        if settings.get(key,'No').lower()=='yes':pages.append(page)
    urls=[]
    for row in data['SEO']:
        page=row['Page']; assert page in ('index','about','projects','publications','contact','people','news'),page
        url=BASE+('' if page=='index' else page+'.html'); path=ROOT/(page+'.html')
        title=row['Meta Title']; desc=row['Meta Description']; h=path.read_text(encoding='utf-8')
        h=re.sub(r'<!-- SEO GENERATED START -->.*?<!-- SEO GENERATED END -->\s*','',h,flags=re.S)
        h=re.sub(r'<title\b[^>]*>.*?</title>','',h,flags=re.S|re.I)
        h=re.sub(r'<meta\b[^>]*\bname=["\'](?:description|robots)["\'][^>]*>','',h,flags=re.I)
        h=re.sub(r'<link\b[^>]*\brel=["\']canonical["\'][^>]*>','',h,flags=re.I)
        def meta(k,v,prop='name'):return f'<meta {prop}="{k}" content="{escape(v,quote=True)}">'
        graph=[{'@type':'Organization','@id':BASE+'#team','name':'AI4CoDev Team','alternateName':'AI for Competency Development Team','url':BASE},{'@type':'WebSite','@id':BASE+'#website','url':BASE,'name':'AI4CoDev Team','publisher':{'@id':BASE+'#team'}},{'@type':'WebPage','@id':url+'#page','url':url,'name':title,'description':desc,'isPartOf':{'@id':BASE+'#website'}}]
        if page=='about':
            graph.append({'@type':'Person','@id':BASE+'about.html#kester-wong','name':'Kester Wong','url':url,'affiliation':{'@type':'Organization','name':'National Institute of Education, Singapore'}})
            graph[-2]['mainEntity']={'@id':BASE+'about.html#kester-wong'}
        block=['<!-- SEO GENERATED START -->',f'<title>{escape(title)}</title>',meta('description',desc),f'<link rel="canonical" href="{url}">',meta('robots','index, follow' if page in pages else 'noindex, follow'),meta('og:title',title,'property'),meta('og:description',desc,'property'),meta('og:url',url,'property'),meta('og:type','website','property'),meta('og:site_name','AI4CoDev Team','property'),meta('twitter:card','summary'),meta('twitter:title',title),meta('twitter:description',desc),'<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org','@graph':graph},ensure_ascii=False).replace('<','\\u003c')+'</script>','<!-- SEO GENERATED END -->']
        h=h.replace('</head>','\n'+'\n'.join(block)+'\n</head>',1);path.write_text(h,encoding='utf-8')
        if page in pages:urls.append(url)
    for page in ['project-detail','research']:
        path=ROOT/(page+'.html'); h=path.read_text(encoding='utf-8');h=re.sub(r'<meta\b[^>]*\bname=["\']robots["\'][^>]*>','',h,flags=re.I);path.write_text(h.replace('</head>','<meta name="robots" content="noindex, follow"></head>',1),encoding='utf-8')
    (ROOT/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('  <url><loc>'+escape(u)+'</loc></url>\n' for u in urls)+'</urlset>\n',encoding='utf-8')
    (ROOT/'robots.txt').write_text('User-agent: *\nAllow: /\nSitemap: '+BASE+'sitemap.xml\n',encoding='utf-8')
