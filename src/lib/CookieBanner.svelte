<script>
  // Aviso de cookies (pedido del cliente, correo de la segunda entrega).
  // Por ahora es SIMULADO: el sitio todavía no carga Analytics ni GTM. Solo se guarda la elección
  // para no volver a mostrar la barra. Cuando el cliente entregue su contenedor de GTM, se carga
  // únicamente si cookieConsent() === 'aceptadas'.
  import { onMount } from 'svelte'
  import { fly } from 'svelte/transition'
  import { LEGAL_LINKS } from './site.js'

  export let open = false

  const KEY = 'mqu-cookies'
  const privacyHref = LEGAL_LINKS.find(l => l.label === 'Aviso de privacidad')?.href || '#'

  onMount(() => {
    try { if (!localStorage.getItem(KEY)) open = true } catch { open = true }
  })

  function choose(value) {
    try { localStorage.setItem(KEY, JSON.stringify({ value, date: new Date().toISOString() })) } catch {}
    open = false
  }
</script>

<script context="module">
  export function cookieConsent() {
    try { return JSON.parse(localStorage.getItem('mqu-cookies'))?.value || null } catch { return null }
  }
</script>

{#if open}
  <section class="cookie-banner" role="region" aria-label="Aviso de cookies" transition:fly={{ y: 40, duration: 280 }}>
    <p>
      <strong>Este sitio utiliza cookies.</strong>
      Las usamos para saber cómo se navega el sitio y mejorarlo. No recopilamos datos personales.
      Puedes aceptarlas o rechazarlas; consulta más en el <a href={privacyHref}>Aviso de privacidad</a>.
    </p>
    <div class="cookie-actions">
      <button type="button" class="button secondary" on:click={() => choose('rechazadas')}>Rechazar</button>
      <button type="button" class="button" on:click={() => choose('aceptadas')}>Aceptar</button>
    </div>
  </section>
{/if}
