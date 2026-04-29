// Consolida data/raw/listings.json + proyectos.json en data/listings.js
// que consume el visor.
const fs = require('fs');
const path = require('path');

const LISTINGS_RAW = JSON.parse(fs.readFileSync(path.join(__dirname, 'data/raw/listings.json'), 'utf8'));
const PROYECTOS = JSON.parse(fs.readFileSync(path.join(__dirname, 'proyectos.json'), 'utf8'));

const proyectosById = {};
for (const p of PROYECTOS.proyectos) proyectosById[p.id] = p;

// Normaliza variantes de nombres de comercializador a un nombre canónico
function normalizarComercializador(nombre) {
  if (!nombre) return null;
  const n = nombre.toLowerCase();
  if (n.includes('solar urbano')) return 'Solar Urbano Inversiones Inmobiliarias';
  if (n.includes('vanzini')) return 'Vanzini Propiedades';
  if (n.includes('rouillon')) return 'Rouillon & Asociados';
  if (n.includes('crestale')) return 'Crestale Propiedades';
  if (n.includes('pilay')) return 'Pilay Inmobiliaria';
  if (n.includes('alem')) return 'Alem Propiedades';
  if (n.includes('qala')) return 'Qala Desarrollos';
  if (n.includes('zlt')) return 'ZLT Inversiones (developer)';
  if (n.includes('propia')) return 'Propia';
  if (n.includes('zonaprop') && n.includes('no identific')) return 'Zonaprop (sin identificar)';
  return nombre;
}

// Categoriza al comercializador
function tipoComercializador(nombre) {
  if (!nombre) return 'desconocido';
  const n = nombre.toLowerCase();
  if (n.includes('zlt') || n.includes('qala')) return 'developer';
  if (n.includes('sitio-oficial') || n.includes('developer')) return 'developer';
  return 'broker';
}

// Normalizo cada listing
const listings = LISTINGS_RAW.listings.map(l => {
  const proyecto = proyectosById[l.proyecto_id] || {};
  const comNorm = normalizarComercializador(l.comercializador);
  return {
    ...l,
    comercializador: comNorm,
    comercializador_tipo: tipoComercializador(comNorm),
    proyecto_nombre: proyecto.nombre || l.proyecto_id,
    proyecto_ubicacion: proyecto.ubicacion || null,
    proyecto_tipo: proyecto.tipo || null,
    proyecto_categoria: proyecto.categoria || null
  };
});

// Estadísticas
const comercializadores_unicos = new Set();
const por_proyecto = {};
const por_portal = {};
const por_comercializador = {};

for (const l of listings) {
  if (l.comercializador) comercializadores_unicos.add(l.comercializador);
  por_proyecto[l.proyecto_id] = (por_proyecto[l.proyecto_id] || 0) + 1;
  por_portal[l.portal] = (por_portal[l.portal] || 0) + 1;
  if (l.comercializador) {
    por_comercializador[l.comercializador] = (por_comercializador[l.comercializador] || 0) + 1;
  }
}

const metadata = {
  fecha_scrape: LISTINGS_RAW._meta.fecha_scrape,
  total_listings: listings.length,
  proyectos_con_listings: Object.keys(por_proyecto).length,
  total_proyectos: PROYECTOS.proyectos.length,
  comercializadores_unicos: comercializadores_unicos.size,
  comercializadores_lista: [...comercializadores_unicos].sort(),
  por_proyecto,
  por_portal,
  por_comercializador,
  competencia_detectada: LISTINGS_RAW.comercializadores_competencia_detectados || []
};

const out = `// Generado ${new Date().toISOString()}
window.METADATA = ${JSON.stringify(metadata, null, 2)};
window.PROYECTOS = ${JSON.stringify(PROYECTOS.proyectos, null, 1)};
window.LISTINGS = ${JSON.stringify(listings, null, 1)};
`;

fs.writeFileSync(path.join(__dirname, 'data/listings.js'), out);
console.log(`OK: ${listings.length} listings, ${comercializadores_unicos.size} comercializadores únicos, ${Object.keys(por_proyecto).length}/${PROYECTOS.proyectos.length} proyectos con cobertura.`);
console.log('Por proyecto:', por_proyecto);
console.log('Por portal:', por_portal);
console.log('Comercializadores:', [...comercializadores_unicos].sort().join(', '));
