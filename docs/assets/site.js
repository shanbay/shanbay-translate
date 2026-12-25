(() => {
  'use strict'
  const one = s => document.querySelector(s)
  const all = s => Array.from(document.querySelectorAll(s))
  const en = document.documentElement.lang === 'en'
  const menu = one('#navMenu'), menuButton = one('#menuBtn')
  function toggleMenu(open) {
    menu.classList.toggle('open', open)
    menuButton.setAttribute('aria-expanded', String(open))
  }
  menuButton.onclick = () => toggleMenu(!menu.classList.contains('open'))
  menu.addEventListener('click', e => { if (e.target.closest('a')) toggleMenu(false) })
  window.addEventListener('resize', () => { if (innerWidth > 810) toggleMenu(false) })
  const search = one('#search'), input = one('#query'), results = one('#results')
  const normalize = s => s.toLowerCase().replace(/[\s，。、·「」,?!？！-]/g, '')
  function filter() {
    const keywords = input.value.toLowerCase().trim().split(/\s+/).map(normalize).filter(Boolean)
    const aliases = {
      '保存位置':'新附件', '译文保存':'新附件', '译文在哪':'新附件', '翻译历史':'新附件',
      '怎么安装':'安装', '费用':'积分', '收费':'积分', '双语':'中英对照',
      '全文翻译':'翻译全文', '英译中':'英文', '下载插件':'安装', '长句':'长难句', 'api密钥':'apikey',
      '区域翻译':'选区翻译','划词翻译':'划词','网页翻译':'网页','平板':'ipad','收藏':'生词本','单词高亮':'高亮','苹果浏览器':'safari','翻译网页':'整页翻译',
      'highlighter':'highlights','tablet':'ipad','selection':'select','highlighting':'highlight','pricing':'credits', 'price':'credits', 'files':'attachment', 'key':'apikey'
    }
    const picks = []
    for (const guide of window.guideIndex) {
      let best
      for (const [id,title,body] of guide.sections) {
        const text = normalize(title + body + guide.title + guide.short + guide.topic)
        const score = keywords.reduce((n,w) => {
          const head=normalize(title)
          const match=head.includes(w) ? 7 : normalize(body).includes(w) ? 2 : 0
          return n + match + (normalize(guide.short).includes(w) ? 4 : 0) + (aliases[w] && head.includes(aliases[w]) ? 4 : 0)
        }, 0)
        if (keywords.every(w => text.includes(w) || (aliases[w] && text.includes(aliases[w]))) && (!best || best.score < score)) {
          best = {slug:guide.slug, id, title, body, label:guide.topic + " · " + guide.short, score}
        }
      }
      if (best) picks.push(best)
    }
    results.replaceChildren()
    for (const item of picks.sort((a,b)=>b.score-a.score)) {
      const a=document.createElement('a'),sub=document.createElement('span')
      a.href = document.body.dataset.guide + item.slug + '.html' + (item.id ? '#' + item.id : '')
      a.textContent = item.title
      const preview=item.body.substring(0, en ? 96 : 49)
      sub.textContent = item.label + ' · ' + preview + (preview.length < item.body.length ? '…' : '')
      a.append(sub)
      a.onclick=()=>search.close()
      results.append(a)
    }
    if (!picks.length) {
      const p=document.createElement('p')
      p.textContent=en?'No matches. Try “PDF”, “credits” or “OCR”.':'没有找到相关教程。试试「PDF」「积分」或「划词」。'
      results.append(p)
    }
  }
  function openSearch() {
    toggleMenu(false)
    input.value = ''
    filter()
    search.showModal()
    input.focus()
  }
  if(location.protocol==='file:') all('a[href$="/"]').filter(a=>a.protocol==='file:').forEach(a=>a.href+='index.html')
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) one('kbd').textContent='Ctrl K'
  one('#searchBtn').onclick = openSearch
  input.oninput = filter
  search.onkeydown = e => {
    const items = all('#results a'), idx = items.indexOf(document.activeElement)
    if (e.key==='Enter' && document.activeElement===input && !e.isComposing) items[0]?.click()
    if (['ArrowDown','ArrowUp'].includes(e.key) && items.length) {
      e.preventDefault()
      const next = idx + (e.key==='ArrowDown'?1:-1)
      if(next<0) input.focus()
      else items[Math.min(items.length-1,next)].focus()
    }
  }
  document.addEventListener('keydown', e => {
    if (e.key==='Escape' && !e.isComposing) {
      if (search.open) { e.preventDefault(); search.close(); return }
      toggleMenu(false)
    }
    if((e.key.toLowerCase()==='k' && (e.metaKey || e.ctrlKey)) || (e.key==='/' && !e.metaKey && !e.ctrlKey)) {
      if(one('dialog[open]')) return
      e.preventDefault()
      openSearch()
    }
  })
  all('dialog').forEach(d=>{
    d.querySelector('.close').onclick=()=>d.close()
    d.onclick=e=>{if(e.target===d)d.close()}
  })
  const viewer=one('#viewer'), full=one('#viewer img'), frame=one('#viewer>div')
  all('[data-sample]').forEach(el=>el.onclick=()=>{
    all('[data-sample]').forEach(btn=>btn.setAttribute('aria-pressed', String(btn===el)))
    const img=one('#sample')
    img.src=el.dataset.sample
    img.alt=el.dataset.alt
    all('.demo .zoom').forEach(a=>a.href=img.src)
    one('#sampleGuide').href=el.dataset.link
    one('#sampleGuide span').textContent=el.dataset.label
  })
  all('a.zoom').forEach(a=>a.onclick=e=>{
    if(e.metaKey || e.ctrlKey || !viewer.showModal) return
    e.preventDefault()
    full.alt=(a.querySelector('img')||one('#sample')).alt
    full.src=a.href
    frame.classList.remove('large')
    viewer.showModal()
    frame.scrollTo(0,0)
  })
  full.onclick=e=>{
    const x=e.offsetX/full.width, y=e.offsetY/full.height
    if(frame.classList.toggle('large'))frame.scrollTo(x*full.width-frame.clientWidth/2,y*full.height-frame.clientHeight/2)
  }
  const sections = all('article section')
  const toc = all('.toc a')
  function trackSection() {
    let selected=sections[0]
    for(const s of sections) { if(s.getBoundingClientRect().top<145) selected=s }
    if(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight-3) selected=sections.at(-1)
    toc.forEach(a=>{
      if(a.hash==='#'+selected.id) a.setAttribute('aria-current','location')
      else a.removeAttribute('aria-current')
    })
  }
  if(sections.length){
    trackSection()
    window.addEventListener('scroll',trackSection,{passive:true})
  }
})()
