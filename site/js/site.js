(() => {
  const root = document.documentElement
  const saved = localStorage.getItem('ag-theme')
  if (saved) root.dataset.theme = saved
  const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches
  const tb = document.getElementById('theme-btn')
  const en = root.lang === 'en'
  const sync = () => tb && tb.setAttribute('aria-label', isDark() ? (en ? 'Switch to light theme' : 'Passer au thème clair') : (en ? 'Switch to dark theme' : 'Passer au thème sombre'))
  sync()
  tb && tb.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark'
    root.dataset.theme = next
    localStorage.setItem('ag-theme', next)
    sync()
  })
  const mb = document.getElementById('menu-btn'), nav = document.getElementById('nav')
  mb && mb.addEventListener('click', () => {
    const open = nav.classList.toggle('open')
    mb.setAttribute('aria-expanded', open)
  })
  const els = document.querySelectorAll('.reveal')
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .12 })
    els.forEach(e => io.observe(e))
  } else els.forEach(e => e.classList.add('in'))
})()
