<script>
  // Cita [n] que desplaza hasta su referencia sin cambiar la URL.
  // Se usa dentro del test: un enlace con # dispararía el «atrás» del historial y cerraría la ventana.
  export let refs
  export let prefix
  $: list = [].concat(refs)
  function ir(r) {
    const el = document.getElementById(`${prefix}-fuente-${r}`)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    el.classList.add('ref-activa'); setTimeout(() => el.classList.remove('ref-activa'), 1600)
  }
</script>

<span class="cita">{#each list as r, i}{#if i}, {/if}<a href={`#${prefix}-fuente-${r}`} aria-label={`Ver referencia ${r}`} title="Ver referencia" on:click|preventDefault={() => ir(r)}>[{r}]</a>{/each}</span>

<style>
  .cita { margin-left: 3px; white-space: nowrap; }
  .cita a { color: var(--accent); font-weight: 700; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1.5px; }
  .cita a:hover, .cita a:focus-visible { background: var(--accentSoft); border-radius: 3px; outline: none; }
  .cita a:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  :global(.fuentes-list li.ref-activa) { border-color: var(--accent); box-shadow: 0 0 0 3px var(--accentSoft); }
</style>
