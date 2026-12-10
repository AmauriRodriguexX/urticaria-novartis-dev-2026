// Referencias del resultado del test (estilo IEEE). Comentario de Novartis (lámina 51, 2-dic-2026):
// cada respuesta del reporte lleva su cita y las referencias van al pie.
export const TEST_SOURCES = [
  { n: 1, text: 'T. Zuberbier, A. H. Abdul Latiff, M. Abuzakouk, <em>et al.</em>, &ldquo;The international EAACI/GA&sup2;LEN/EuroGuiDerm/APAAACI guideline for the definition, classification, diagnosis, and management of urticaria,&rdquo; <em>Allergy</em>, vol. 77, no. 3, pp. 734&ndash;766, 2022, doi: 10.1111/all.15090.', url: 'https://doi.org/10.1111/all.15090' },
  { n: 2, text: 'A. M&#322;ynek, A. Zalewska-Janowska, P. Martus, P. Staubach, T. Zuberbier, and M. Maurer, &ldquo;How to assess disease activity in patients with chronic urticaria?,&rdquo; <em>Allergy</em>, vol. 63, no. 6, pp. 777&ndash;780, 2008, doi: 10.1111/j.1398-9995.2008.01726.x.', url: 'https://doi.org/10.1111/j.1398-9995.2008.01726.x' },
  { n: 3, text: 'M. Maurer, M. Abuzakouk, F. B&eacute;rard, W. Canonica, <em>et al.</em>, &ldquo;The burden of chronic spontaneous urticaria is substantial: Real-world evidence from ASSURE-CSU,&rdquo; <em>Allergy</em>, vol. 72, no. 12, pp. 2005&ndash;2016, 2017, doi: 10.1111/all.13209.', url: 'https://doi.org/10.1111/all.13209' },
  { n: 4, text: 'B. Tbakhi, K. Ware, H.-S. Park, J. S. Bernstein, and J. A. Bernstein, &ldquo;An overview of chronic spontaneous urticaria: Diagnosis, management, and treatment,&rdquo; <em>Allergy Asthma Immunol. Res.</em>, vol. 17, no. 5, 2025, doi: 10.4168/aair.2025.17.5.531.', url: 'https://doi.org/10.4168/aair.2025.17.5.531' },
  { n: 5, text: 'J. A. Bernstein, A. Gim&eacute;nez-Arnau, M. Maurer, <em>et al.</em>, &ldquo;Why a complete response is the treatment aim in chronic spontaneous urticaria,&rdquo; <em>J. Clin. Med.</em>, vol. 12, no. 10, Art. no. 3561, 2023, doi: 10.3390/jcm12103561.', url: 'https://doi.org/10.3390/jcm12103561' }
]

// Qué referencias respaldan cada sección del reporte
export const TEST_REFS = {
  seccion2: [1, 2],   // síntomas: número de ronchas y comezón (escala UAS7)
  seccion3: [3],      // impacto en la vida diaria
  seccion4: [4],      // la causa: sin desencadenante externo identificable
  seccion5: [1],      // consultas y tratamientos según la guía
  seccion6: [1, 5],   // ajustar el tratamiento hasta el control completo
  mitos: [4]
}

// Versión en texto plano para el PDF
export const textoPlano = html => html
  .replace(/<[^>]+>/g, '')
  .replace(/&ldquo;|&rdquo;/g, '"').replace(/&ndash;/g, '-').replace(/&sup2;/g, '2')
  .replace(/&eacute;/g, 'é').replace(/&#322;/g, 'l').replace(/&amp;/g, '&')
