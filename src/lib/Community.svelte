<script>
  import Icon from './Icon.svelte'
  import LeyendaProfesional from './LeyendaProfesional.svelte'
  import { routeHref } from './siteContent.js'
  import { casos, LEYENDA_RELATOS } from './testimonios.js'
  import { reveal } from './reveal.js'

  // Solo lectura: por farmacovigilancia el sitio no tiene campos de texto libre (ni formulario ni buscador).
  const topics = [
    { id: 'todos', label: 'Todo' },
    { id: 'historias', label: 'Historias' },
    { id: 'consulta', label: 'Preparar mi consulta' },
    { id: 'dia-a-dia', label: 'Día a día' }
  ]
  const TEMA = { 'caso-1': ['historias', 'Historias'], 'caso-2': ['consulta', 'Preparar mi consulta'], 'caso-3': ['dia-a-dia', 'Día a día'] }
  const posts = casos.map((caso, i) => ({ id: i + 1, topic: TEMA[caso.id][0], tag: TEMA[caso.id][1], title: caso.title, body: `“${caso.story.replace(/\.$/, '')}”.` }))

  let activeTopic = 'todos'
  $: visiblePosts = posts.filter(post => activeTopic === 'todos' || post.topic === activeTopic)
</script>

<section class="community" id="comunidad" aria-labelledby="community-title">
  <div class="community-hero">
    <div class="community-copy">
      <p class="eyebrow">Testimonios</p>
      <h1 id="community-title">No eres el único: historias sobre urticaria crónica espontánea</h1>
      <p>Detrás de cada brote hay una historia de resiliencia. Estos relatos muestran cómo puede ser el camino de quienes enfrentan la incertidumbre, encuentran el tratamiento adecuado y vuelven a tomar el control de su vida.</p>
    </div>
    <div class="community-stat"><span>{LEYENDA_RELATOS}</span></div>
  </div>
</section>

<section class="community community-ugc" aria-labelledby="community-ugc-title">
  <div class="community-copy">
    <h2 id="community-ugc-title">Relatos sobre la urticaria crónica espontánea</h2>
    <p>Cada experiencia suma aliento para quienes recién comienzan su camino hacia el diagnóstico.</p>
  </div>

  <div class="community-toolbar">
    <div class="community-tabs" role="tablist" aria-label="Filtrar relatos por tema">
      {#each topics as topic}<button type="button" role="tab" aria-selected={activeTopic === topic.id} class:active={activeTopic === topic.id} on:click={() => activeTopic = topic.id}>{topic.label}</button>{/each}
    </div>
  </div>

  <div class="community-layout">
    <div class="community-feed" aria-live="polite">
      {#each visiblePosts as post (post.id)}
        <article class="community-post community-post-sample">
          <div class="post-main"><span class="post-tag">{post.tag}</span><h3>{post.title}</h3><blockquote>{post.body}</blockquote><footer><span>Relato ilustrativo</span></footer></div>
        </article>
      {/each}
    </div>
    <aside class="community-aside">
      <div class="community-card"><Icon name="groups" size={22} /><h3>El camino desde el aislamiento hasta el diagnóstico</h3><p>La mayoría de las personas con urticaria crónica atraviesan por etapas de frustración, aislamiento y agotamiento físico. Entender que tus síntomas son reales y que no estás exagerando es parte del camino.</p></div>
      <div class="community-card community-guidelines"><p>El punto de inflexión siempre es el mismo: acudir con un especialista capacitado y seguir el plan de tratamiento que te indique.</p><a class="text" href={routeHref('directorio-medico')}>Buscar especialista <Icon name="arrow_forward" size={17} /></a></div>
    </aside>
  </div>
</section>

<div class="community-followup content-sections" use:reveal>
  <section class="content-section" aria-labelledby="community-faq-title" data-reveal>
    <h2 id="community-faq-title">Preguntas frecuentes</h2>
    <div class="content-faqs">
      <details open><summary><span>¿Estos relatos son de pacientes reales?</span><i aria-hidden="true"></i></summary><p>No. Son relatos ilustrativos, elaborados para mostrar situaciones comunes de quienes viven con urticaria crónica espontánea. Cada caso es distinto y no sustituyen la orientación de un profesional de la salud.</p></details>
      <details><summary><span>¿Cómo puedo ponerme en contacto con un especialista?</span><i aria-hidden="true"></i></summary><p>Puedes acceder directamente a nuestro <a href={routeHref('directorio-medico')}>directorio médico</a> para ubicar especialistas certificados cerca de tu localidad.</p><a class="faq-cta" href={routeHref('directorio-medico')}>Ir al directorio médico <Icon name="arrow_forward" size={16} /></a></details>
    </div>
  </section>
  <LeyendaProfesional />
  <section class="content-closing" data-reveal><div><p class="eyebrow">Más que Urticaria</p><h2>El primer paso es hablar con un especialista</h2><p>Un profesional de la salud puede evaluar tus síntomas y acompañarte para recuperar tu calidad de vida.</p></div><a class="button" href={routeHref('directorio-medico')}>Encuentra un especialista <Icon name="arrow_forward" size={18} /></a></section>
</div>
