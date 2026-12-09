(() => {
  const form = document.getElementById('contact-form')
  if (!form) return
  const msg = document.getElementById('form-msg')
  const sel = form.elements['sujet']
  const wanted = new URLSearchParams(location.search).get('sujet')
  if (wanted && [...sel.options].some(o => o.value === wanted)) sel.value = wanted
  const show = (cls, text) => { msg.className = 'form-msg ' + cls; msg.textContent = text }
  form.addEventListener('submit', async e => {
    e.preventDefault()
    if (!form.checkValidity()) { form.reportValidity(); return }
    const key = form.elements['access_key'].value
    if (!key || key.startsWith('VOTRE_')) {
      show('err', "Le formulaire n'est pas encore activé. Merci de réessayer plus tard.")
      return
    }
    const data = Object.fromEntries(new FormData(form))
    delete data.consent
    data.subject = 'Agentorium — ' + sel.options[sel.selectedIndex].text + ' (' + data.name + ')'
    const btn = form.querySelector('button[type=submit]')
    btn.disabled = true
    show('ok', 'Envoi en cours…')
    try {
      const r = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      })
      const j = await r.json()
      if (r.ok && j.success) { form.reset(); show('ok', 'Merci, votre message est bien parti. Nous vous répondons rapidement.') }
      else show('err', "L'envoi a échoué. Réessayez dans un instant.")
    } catch {
      show('err', "L'envoi a échoué (réseau). Réessayez dans un instant.")
    } finally { btn.disabled = false }
  })
})()
