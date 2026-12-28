(() => {
  'use strict'
  const root = document.documentElement
  const $ = id => document.getElementById(id)
  const grid = document.querySelector('.collection')
  const entries = Array.from(grid.querySelectorAll('article'))
  const terms = $('query'), sort = $('sort')
  const phrases = Array.from(document.querySelectorAll('[data-en]'), n => [n, n.textContent])
  const controls = Array.from(document.querySelectorAll('[data-label]'), n => [n, n.getAttribute('aria-label')])
  const normalize = value => value.toLocaleLowerCase().normalize('NFC').replace(/[-.\s–_\u200b]/g,'')
  const langIsEN = () => root.lang === 'en'
  const word = (en, th) => langIsEN() ? en : th
  const safeStore = (key,value) => { try { sessionStorage.setItem('ntai.index.'+key,value) } catch {} }
  const recall = key => { try { return sessionStorage.getItem('ntai.index.'+key) } catch { return null } }
  let timer
  function toast(message) {
    $('notice').textContent = message
    $('notice').hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => { $('notice').hidden = true }, 2100)
  }
  for (const item of entries) {
    const link = item.querySelector('h3 a')
    const searchable = [item.textContent, item.dataset.keywords, ...Array.from(item.querySelectorAll('[data-en]'), n => n.dataset.en)]
    item.dataset.searchText = normalize(searchable.join(' '))
    const button = document.createElement('button')
    button.className = 'copy'
    button.type = 'button'
    button.innerHTML = '<svg class="ic" aria-hidden="true"><use href="#chain"/></svg>'
    const order = document.createElement('span')
    order.className = 'order'
    order.hidden = true
    item.prepend(order)
    item.querySelector('.read').append(button)
    let revert
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(link.href)
        button.classList.add('ok')
        button.querySelector('use').setAttribute('href','#check')
        clearTimeout(revert)
        revert = setTimeout(() => {
          button.classList.remove('ok')
          button.querySelector('use').setAttribute('href','#chain')
        }, 2000)
        toast(word('Article link copied','คัดลอกลิงก์บทความแล้ว'))
      } catch {
        window.prompt(word('Copy this article link','คัดลอกลิงก์บทความนี้'),link.href)
      }
    })
  }
  function filter() {
    const words = terms.value.trim().split(/\s+/).map(normalize).filter(Boolean)
    let n = 0
    for (const item of entries) {
      item.hidden = !words.every(w => item.dataset.searchText.includes(w))
      if (!item.hidden) n++
    }
    $('reset').hidden = !terms.value
    $('count').textContent = n
    $('results').textContent = word(n + (n === 1 ? ' article' : ' articles'), 'พบ '+n+' บทความ')
    document.querySelector('.empty').hidden = n > 0
    $('section-title').textContent = words.length ? word('Results','ผลการค้นหา') : word('All articles','บทความทั้งหมด')
    $('guide').hidden = sort.value !== 'guide' || !!words.length
  }
  function arrange() {
    const items = entries.slice()
    if (sort.value === 'first') items.reverse()
    if (sort.value === 'guide') items.sort((a,b) => Number(a.dataset.order)-Number(b.dataset.order))
    for (const item of items) {
      const badge = item.querySelector('.order')
      badge.hidden = sort.value !== 'guide'
      badge.textContent = word('Step ', 'ลำดับที่ ') + item.dataset.order
      grid.append(item)
    }
    filter()
  }
  function setLanguage(lang) {
    root.lang = lang
    $('th').setAttribute('aria-pressed',String(lang==='th'))
    $('en').setAttribute('aria-pressed',String(lang==='en'))
    for (const [el,th] of phrases) el.textContent = word(el.dataset.en,th)
    for (const [el,th] of controls) el.setAttribute('aria-label',word(el.dataset.label,th))
    terms.placeholder = terms.getAttribute('aria-label')
    for (const item of entries) {
      const name = item.querySelector('h3 a').textContent.trim()
      const button = item.querySelector('.copy')
      button.title = word('Copy article link','คัดลอกลิงก์บทความ')
      button.setAttribute('aria-label',button.title + ' ' + name)
    }
    arrange()
  }
  function reset() { terms.value = '';filter();terms.focus() }
  $('reset').addEventListener('click', reset)
  $('clear').addEventListener('click', reset)
  terms.addEventListener('input',filter)
  terms.addEventListener('keydown',e => { if(e.key==='Escape')reset() })
  sort.addEventListener('change', () => {safeStore('sort',sort.value);arrange()})
  for(const lang of ['th','en']) $(lang).addEventListener('click',()=>{safeStore('language',lang);setLanguage(lang)})
  const saved = recall('sort')
  if(['recent','first','guide'].includes(saved))sort.value=saved
  setLanguage(recall('language')==='en' ? 'en' : 'th')
  root.classList.add('ready')
  window.addEventListener('pageshow',filter)
  window.addEventListener('hashchange',() => {
    if (location.hash === '#map') location.replace('./OSI-to-NVIDIA.html' + location.search + '#map')
  })
})()
