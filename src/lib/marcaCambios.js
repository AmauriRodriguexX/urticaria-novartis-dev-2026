// TEMPORAL · Modo revisión de la ronda del 9-dic.
// Con ?cambios en la URL, cada cambio aparece encuadrado en rojo con una etiqueta que explica qué cambió.
// Sin el parámetro no hace nada. Borrar este archivo (y su llamada en App.svelte) cuando se valide la ronda.
import { routeFromPath } from './siteContent.js'

const C = [
  // Inicio
  { ruta: '', sel: '.hero h1', has: 'detén', nota: 'Antes «para la comezón»; ahora «detén la comezón»' },
  { ruta: '', sel: '.hero-img-note', nota: 'Leyenda nueva de las imágenes' },
  { ruta: '', sel: '.home-definition .home-lead', nota: 'Se agregó la referencia [1]' },
  { ruta: '', sel: '.home-stories h2', nota: 'Antes «Historias reales»' },
  { ruta: '', sel: '.home-stories-note', nota: 'Leyenda nueva: relatos ilustrativos' },
  { ruta: '', sel: '.home-stories article', uno: true, nota: 'Cada tarjeta dice «Relato ilustrativo»' },
  { ruta: '', sel: '.home-stories .button', nota: 'Antes «Ver todos los testimonios»' },
  // Testimonios
  { ruta: 'testimonios', sel: '.community-stat', nota: 'Leyenda nueva. Se quitaron el formulario y «Compartir mi historia»' },
  { ruta: 'testimonios', sel: '#community-ugc-title', nota: 'Antes «Historias compartidas por la comunidad». Se quitó el buscador' },
  { ruta: 'testimonios', sel: '.community-post', uno: true, nota: 'Relatos ficticios rotulados «Relato ilustrativo»' },
  { ruta: 'testimonios', sel: 'details', has: 'pacientes reales', nota: 'Pregunta nueva (antes «¿Puedo compartir mi testimonio…?»)' },
  // Acerca de
  { ruta: 'sobre-nosotros', sel: '.content-card', has: 'Privado', nota: 'Se quitó «Las historias que se comparten son anónimas»' },
  // Recursos
  { ruta: 'recursos-herramientas', sel: '.library-note', nota: 'Leyenda «Imágenes libres de uso»' },
  { ruta: 'recursos-herramientas', sel: 'button.photo-tile', has: 'párpados', nota: 'Ojos cubiertos con una barra' },
  { ruta: 'recursos-herramientas', sel: '.lightbox-credit', nota: 'Crédito: «Modificada: ojos cubiertos»' },
  // Diario
  { ruta: 'diario', sel: '.diary-table-wrap', nota: 'Encabezados «0 a 3 por día»' },
  { ruta: 'diario', sel: '.diary-uas-note', nota: 'Nota nueva: UAS7 de 0 a 42, con referencias' },
  // Síntomas
  { ruta: 'sintomas', sel: '.cmp-card', has: 'crónica inducible', nota: 'Nombre completo: «Urticaria crónica inducible»' },
  // Test (resultado)
  { ruta: '*', sel: '.report-box', nota: 'Cada respuesta lleva su cita IEEE [1]–[5]' },
  { ruta: '*', sel: '.test-fuentes', nota: 'Referencias nuevas al pie del resultado' },
  // Todo el sitio (van al final para que la vista no salte a ellos)
  { ruta: '*', sel: '.cookie-banner', nota: 'Nuevo: aviso de cookies con Aceptar y Rechazar' },
  { ruta: '*', sel: '.footer-legal-links button', nota: 'Nuevo: reabre el aviso de cookies' },
  // Blog
  { ruta: 'blog/', sel: 'figcaption', has: 'no corresponden', nota: 'Leyenda nueva de las imágenes' }
]

function aplica(c, route) {
  if (c.ruta === '*') return true
  if (c.ruta.endsWith('/')) return route.startsWith(c.ruta)
  return route === c.ruta
}

// Los recuadros se dibujan en una capa fija encima de la página (no se recortan dentro de tablas ni ventanas)
const marcados = new Map()
let capa, scrolled = false

function marcar() {
  const route = routeFromPath()
  for (const c of C) {
    if (!aplica(c, route)) continue
    let els = [...document.querySelectorAll(c.sel)]
    if (c.has) els = els.filter(el => el.textContent.includes(c.has))
    if (c.uno) els = els.slice(0, 1)
    for (const el of els) {
      if (marcados.has(el)) continue
      const box = document.createElement('div')
      box.className = 'cambio-caja'
      const tag = document.createElement('span')
      tag.textContent = c.nota
      box.appendChild(tag)
      capa.appendChild(box)
      marcados.set(el, box)
      if (!scrolled && c.ruta !== '*') { scrolled = true; setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'center' }), 400) }
    }
  }
  for (const [el, box] of marcados) if (!el.isConnected) { box.remove(); marcados.delete(el) }
}

function dibujar() {
  // con el test abierto se ve todo; si no, los recuadros no se dibujan encima del menú fijo
  const modal = document.querySelector('.modal')
  const head = modal ? 0 : (document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0)
  capa.style.clipPath = `inset(${Math.max(0, head)}px 0 0 0)`
  for (const [el, box] of marcados) {
    const r = el.getBoundingClientRect()
    // con el test abierto solo se marcan los cambios de adentro del test
    const visible = r.width > 0 && r.height > 0 && (!modal || modal.contains(el)) && getComputedStyle(el).visibility !== 'hidden'
    box.style.display = visible ? '' : 'none'
    if (!visible) continue
    Object.assign(box.style, { left: `${r.left - 5}px`, top: `${r.top - 5}px`, width: `${r.width + 10}px`, height: `${r.height + 10}px` })
    box.classList.toggle('dentro', r.top < head + 26)
  }
  requestAnimationFrame(dibujar)
}

export function initMarcaCambios() {
  if (typeof window === 'undefined' || !new URLSearchParams(location.search).has('cambios')) return
  capa = document.createElement('div')
  capa.className = 'cambios-capa'
  const aviso = document.createElement('div')
  aviso.className = 'cambios-aviso'
  aviso.textContent = 'Modo revisión: los cambios del 9-dic están encuadrados en rojo'
  document.body.append(capa, aviso)
  let t
  new MutationObserver(() => { clearTimeout(t); t = setTimeout(marcar, 250) }).observe(document.body, { childList: true, subtree: true })
  setTimeout(marcar, 600)
  requestAnimationFrame(dibujar)
}
