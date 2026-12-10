<script>
  import { casos, LEYENDA_RELATOS } from './testimonios.js'
  import { homeArticles, homeSources, routeHref, blogVacio, BLOG_VACIO } from './siteContent.js'
  import { blogDrafts } from './blogDrafts.js'
  import Icon from './Icon.svelte'
  import PrivacyNote from './PrivacyNote.svelte'
  import Cita from './Cita.svelte'
  import SkinSamples from './SkinSamples.svelte'
  import Fuentes from './Fuentes.svelte'
  import LeyendaProfesional from './LeyendaProfesional.svelte'
  import { reveal } from './reveal.js'

  const baseUrl = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`
  const imageFor = slug => {
    const image = blogDrafts.find(draft => draft.slug === slug)?.image
    return image ? `${baseUrl}${image}` : null
  }

  const facts = [
    { value: '+6', unit: 'semanas', text: 'con habones (ronchas) y/o hinchazón (angioedema) que van y vienen', refs: 1 },
    { value: 'No', unit: 'es contagiosa', text: 'ni es tu culpa', refs: 2 },
    { value: 'Sí', unit: 'tiene tratamiento', text: 'con un especialista médico' }
  ]

  const route = [
    { icon: 'quiz', title: 'Reconoce tus síntomas', text: 'Identifica las diferencias clave entre una urticaria común y la urticaria crónica espontánea realizando nuestro test informativo en menos de 5 minutos.', tag: 'Menos de 5 minutos', cta: 'Hacer el test', href: routeHref('test') },
    { icon: 'download', title: 'Registra tus brotes', text: 'Lleva tu bitácora diaria mediante nuestra Web App gratuita o descargando la plantilla imprimible en PDF para llevarla a tu cita médica.', tag: 'Web App gratuita · Escala UAS7 · PDF', cta: 'Abrir el diario', href: routeHref('diario'), privacy: true },
    { icon: 'stethoscope', title: 'Encuentra tratamiento', text: 'Conoce cómo se aborda la urticaria crónica espontánea y prepara tu conversación con un especialista médico.', tag: 'Médicos certificados', cta: 'Buscar especialista', href: routeHref('directorio-medico') }
  ]

  const stories = casos.filter(caso => caso.homeQuote)

  const pillars = ['Romper el aislamiento', 'Educar a la sociedad', 'Herramientas prácticas para tu bienestar']

</script>

<div class="home-landing" use:reveal>
  <section class="home-definition" aria-labelledby="home-definition-title" data-reveal>
    <div class="home-definition-copy">
      <p class="eyebrow accent">Información para entender lo que pasa en tu piel</p>
      <h2 id="home-definition-title">¿Qué es la urticaria crónica espontánea?</h2>
      <p class="home-lead">La urticaria crónica espontánea es una afección de la piel caracterizada por la aparición recurrente de <strong>habones (ronchas)</strong> y/o <strong>hinchazón (angioedema)</strong> durante más de 6 semanas, sin que exista una causa externa evidente y sin dejar marcas ni cicatrices.<Cita refs={1} prefix="ref" /></p>
      <p>No es contagiosa ni es tu culpa. Se trata de un padecimiento que hoy en día puede tratarse con éxito si acudes con un especialista médico.<Cita refs={1} prefix="ref" /></p>
      <ul class="home-facts" aria-label="Datos clave de la urticaria crónica espontánea">
        {#each facts as fact}
          <li><strong>{fact.value}<small>{fact.unit}</small></strong><span>{fact.text}{#if fact.refs}<Cita refs={fact.refs} prefix="ref" />{/if}</span></li>
        {/each}
      </ul>
      <a class="inline-link" href={routeHref('sintomas')}>Conoce todos los síntomas en detalle <Icon name="arrow_forward" size={18} /></a>
    </div>

    <figure class="home-skin-illustration" aria-labelledby="skin-illustration-caption">
      <SkinSamples />

      <div class="home-timeline" aria-label="Diferencia entre urticaria pasajera y crónica">
        <div class="home-timeline-bar" aria-hidden="true"><span></span><i></i></div>
        <div class="home-timeline-labels">
          <p><strong>Urticaria pasajera</strong><span>Menos de 6 semanas<Cita refs={2} prefix="ref" /></span></p>
          <p><strong>Urticaria crónica</strong><span>Más de 6 semanas, con brotes recurrentes<Cita refs={2} prefix="ref" /></span></p>
        </div>
      </div>
      <figcaption id="skin-illustration-caption">Esquema informativo; la piel puede verse diferente en cada persona.</figcaption>
    </figure>
  </section>

  <section class="home-path" aria-labelledby="home-path-title" data-reveal>
    <div class="home-section-heading"><p class="eyebrow accent">Tres pasos para empezar</p><h2 id="home-path-title">Tu ruta para recuperar el control de tu piel</h2></div>
    <ol class="home-route-grid">
      {#each route as step, i}
        <li>
          <!-- Solo el botón de abajo es liga: así los términos con ayuda (UAS7) pueden llevar su tooltip -->
          <article class="home-route-card">
            <div class="home-route-top">
              <span class="home-route-icon"><Icon name={step.icon} size={24} /></span>
              <span class="home-route-number" aria-hidden="true">0{i + 1}</span>
            </div>
            <span class="home-route-tag">{step.tag}</span>
            <h3>{i + 1}. {step.title}</h3>
            <p>{step.text}</p>
            {#if step.privacy}<PrivacyNote />{/if}
            <a class="home-route-cta" href={step.href}>{step.cta} <Icon name="arrow_forward" size={17} /></a>
          </article>
        </li>
      {/each}
    </ol>
  </section>

  <section class="home-stories" aria-labelledby="home-stories-title" data-reveal>
    <div class="home-stories-intro">
      <p class="eyebrow accent">Testimonios</p>
      <h2 id="home-stories-title">Historias como la tuya: no estás solo en este camino</h2>
      <p>Miles de mexicanos viven con urticaria crónica. Conocer cómo puede ser el camino hacia el control es el primer paso para no perder la esperanza.</p>
      <p class="home-stories-note"><small>{LEYENDA_RELATOS}</small></p>
      <a class="button secondary" href={routeHref('testimonios')}>Ver todos los relatos <Icon name="arrow_forward" size={18} /></a>
    </div>
    <div class="home-story-grid">
      {#each stories as story}
        <article class="home-story-card">
          <span class="home-story-mark" aria-hidden="true">“</span>
          <h3>Relato ilustrativo</h3>
          <blockquote>{story.homeQuote}</blockquote>
          
        </article>
      {/each}
    </div>
  </section>

  <section class="home-blog" aria-labelledby="home-blog-title" data-reveal>
    <div class="home-section-heading home-blog-heading">
      <div><p class="eyebrow accent">Blog</p><h2 id="home-blog-title">Aprende más sobre la urticaria crónica espontánea</h2><p>Conoce más acerca de la urticaria crónica y cómo recuperar tu vida diaria con consejos prácticos.</p></div>
      <a class="inline-link" href={routeHref('blog')}>Ir al blog <Icon name="arrow_forward" size={18} /></a>
    </div>
    {#if blogVacio}
      <div class="blog-empty-state"><Icon name="menu_book" size={28} /><strong>{BLOG_VACIO.titulo}</strong><p>{BLOG_VACIO.texto}</p></div>
    {:else}
    <div class="home-article-grid">
      {#each homeArticles as article}
        <article class="home-article-card">
          {#if imageFor(article.slug)}<div class="home-article-media"><img src={imageFor(article.slug)} alt="" loading="lazy" decoding="async" /></div>{/if}
          <div class="home-article-body">
            <span>Artículo</span>
            <h3><a href={routeHref(`blog/${article.slug}`)}>{article.title}</a></h3>
            <p>{article.text}</p>
            <b aria-hidden="true">Leer artículo completo <Icon name="arrow_forward" size={16} /></b>
          </div>
        </article>
      {/each}
    </div>
    {/if}
  </section>

  <section class="home-about" aria-labelledby="home-about-title" data-reveal>
    <span class="home-about-icon" aria-hidden="true"><Icon name="groups" size={30} /></span>
    <div class="home-about-copy">
      <p class="eyebrow accent">Más que Urticaria</p>
      <h2 id="home-about-title">Conoce a la comunidad 'Más que Urticaria'</h2>
      <p>Somos un sitio informativo sobre la urticaria crónica espontánea en México. Nuestra meta es romper el aislamiento, educar a la sociedad y brindarte herramientas prácticas para que recuperes tu bienestar.</p>
      <ul class="home-pillars">
        {#each pillars as pillar}<li><Icon name="check" size={16} />{pillar}</li>{/each}
      </ul>
    </div>
    <a class="button secondary" href={routeHref('sobre-nosotros')}>Conoce más sobre nosotros <Icon name="arrow_forward" size={18} /></a>
  </section>

  <div class="home-refs"><Fuentes sources={homeSources} prefix="ref" /><LeyendaProfesional /></div>

  <section class="home-final" aria-labelledby="home-final-title" data-reveal>
    <div class="home-final-copy">
      <p class="eyebrow">Más que Urticaria</p>
      <h2 id="home-final-title">Da hoy el primer paso: <em>tu vida es más grande que las ronchas</em></h2>
      <p>No te acostumbres a la comezón ni a la incertidumbre. Explora nuestras herramientas o encuentra a un especialista médico hoy mismo.</p>
    </div>
    <div class="home-final-actions">
      <a class="button" href={routeHref('test')}>Ir al test informativo <Icon name="arrow_forward" size={18} /></a>
      <a class="button home-final-secondary" href={routeHref('directorio-medico')}>Buscar especialista <Icon name="arrow_forward" size={18} /></a>
    </div>
  </section>
</div>
