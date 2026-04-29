// Generado 2026-04-29T14:15:57.439Z
window.METADATA = {
  "fecha_scrape": "2026-04-29",
  "total_listings": 20,
  "proyectos_con_listings": 5,
  "total_proyectos": 7,
  "comercializadores_unicos": 10,
  "comercializadores_lista": [
    "Alem Propiedades",
    "Crestale Propiedades",
    "Pilay Inmobiliaria",
    "Propia",
    "Qala Desarrollos",
    "Rouillon & Asociados",
    "Solar Urbano Inversiones Inmobiliarias",
    "Vanzini Propiedades",
    "ZLT Inversiones (developer)",
    "Zonaprop (sin identificar)"
  ],
  "por_proyecto": {
    "lumina": 4,
    "condo-funes": 1,
    "pi-vaca-muerta": 9,
    "nodo-cordoba": 2,
    "onix": 4
  },
  "por_portal": {
    "pilay": 1,
    "zonaprop": 4,
    "sitio-oficial": 3,
    "propia": 1,
    "alem-propiedades": 1,
    "argenprop": 5,
    "icasas": 3,
    "vanzini": 1,
    "rouillon": 1
  },
  "por_comercializador": {
    "Pilay Inmobiliaria": 1,
    "Crestale Propiedades": 2,
    "ZLT Inversiones (developer)": 2,
    "Propia": 1,
    "Alem Propiedades": 1,
    "Solar Urbano Inversiones Inmobiliarias": 8,
    "Zonaprop (sin identificar)": 1,
    "Vanzini Propiedades": 2,
    "Rouillon & Asociados": 1,
    "Qala Desarrollos": 1
  },
  "competencia_detectada": [
    {
      "nombre": "BM Real Estate",
      "proyecto_competencia": "Añelo 80",
      "url": "https://bmrealestate.ar/site/properties/455236/venta-departamento-anelo-vaca-muerta",
      "ubicacion_proyecto": "Ruta 17/7 Añelo",
      "precio_unidad": 139000,
      "moneda": "USD",
      "m2": 52.54,
      "modelo": "Pool de rentas similar a Álamos. 69 unidades + 11 locales.",
      "telefono": "+54 11 6187 5059",
      "email": "contacto@bmrealestate.ar",
      "_nota": "Competencia directa de Álamos en Añelo. Mismo modelo (workers oil & gas + pool de rentas)."
    },
    {
      "nombre": "Viento Sur Inmobiliaria",
      "url": "https://vientosurinmobiliaria.com/anelo-vaca-muerta/",
      "ubicacion": "Añelo (genérico)",
      "oferta": "Parcelas 10.000m² Ruta 17 Añelo",
      "telefono": "(2934) 44 8134",
      "email": "vientosurinmobiliaria@gmail.com",
      "_nota": "Tiene parcelas en Ruta 17 Añelo — podría competir con PIVM. A investigar."
    }
  ]
};
window.PROYECTOS = [
 {
  "id": "lumina",
  "nombre": "Lumina",
  "subtitulo": "Casas en Funes",
  "ubicacion": {
   "ciudad": "Funes",
   "provincia": "Santa Fe",
   "direccion": "Los Girasoles 3231 (entre Av. Fuerza Aérea y Las Margaritas)",
   "lat": -32.9156,
   "lon": -60.8086
  },
  "tipo": "condominio",
  "categoria": "vivienda",
  "specs": {
   "lote_total_m2": 4000,
   "unidades_total": 14,
   "tipologia": "casas de 2 plantas, 3 dormitorios",
   "m2_cubierto_unidad": 127,
   "m2_semicubierto_unidad": 31,
   "lote_unidad_m2_min": 160,
   "lote_unidad_m2_max": 190
  },
  "amenities": [
   "pileta",
   "parrilla",
   "cochera pergolada",
   "control de acceso",
   "CCTV"
  ],
  "sitio_oficial": "luminafunes.com",
  "queries": [
   "Lumina Funes casas",
   "Lumina Los Girasoles Funes",
   "casas Funes Los Girasoles 3231",
   "luminafunes",
   "casas Funes Av Fuerza Aérea"
  ],
  "fingerprints": [
   "Los Girasoles 3231",
   "Lumina",
   "luminafunes.com",
   "14 casas Funes"
  ]
 },
 {
  "id": "condo-funes",
  "nombre": "Condo Funes",
  "subtitulo": "Vivienda en Funes",
  "ubicacion": {
   "ciudad": "Funes",
   "provincia": "Santa Fe",
   "direccion": null,
   "lat": -32.9156,
   "lon": -60.8086
  },
  "tipo": "vivienda",
  "categoria": "vivienda",
  "specs": null,
  "sitio_oficial": "condofunes.ar",
  "queries": [
   "Condo Funes",
   "condofunes",
   "casas Condo Funes",
   "condofunes.ar"
  ],
  "fingerprints": [
   "Condo Funes",
   "condofunes.ar"
  ],
  "_nota": "brochure en condofunes.ar inaccesible (ECONNREFUSED). Completar dirección y specs cuando sitio responda."
 },
 {
  "id": "alamos",
  "nombre": "Álamos",
  "subtitulo": "Álamos de Añelo",
  "ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 158.15",
   "lat": -38.3472,
   "lon": -68.7878
  },
  "tipo": "residencial",
  "categoria": "vivienda + hotel + comercial",
  "specs": {
   "lote_total_m2": 20000,
   "construido_m2": 11000,
   "etapas": {
    "etapa_1": {
     "un_2d": 60,
     "estado": "finalizada"
    },
    "etapa_2": {
     "un_2d": 52,
     "un_1d": 2,
     "estado": "finalizada"
    },
    "etapa_3": {
     "un_1d": 22,
     "un_2d": 30,
     "estado": "en proceso"
    }
   },
   "hotel": {
    "habitaciones": 90,
    "oficinas": 10,
    "locales_comerciales": 4
   },
   "modelo_renta": "Pool de rentas vía Fideicomiso ZLT"
  },
  "amenities": [
   "seguridad",
   "internet",
   "cable TV",
   "alumbrado",
   "estacionamiento",
   "limpieza",
   "cambio ropa blanca"
  ],
  "sitio_oficial": "alamosdeañelo.com",
  "construye": "CITITEK (construcción offsite)",
  "acompana": "Grupo Edisur",
  "queries": [
   "Alamos Añelo departamentos",
   "Alamos de Añelo",
   "alamosdeanelo",
   "Alamos Vaca Muerta hotel",
   "departamento Añelo Alamos",
   "Alamos Ruta 17 Añelo"
  ],
  "fingerprints": [
   "Álamos",
   "Alamos de Añelo",
   "Ruta 17 km 158",
   "alamosdeanelo.com",
   "11.000 m2 Añelo",
   "Pool de rentas Añelo"
  ]
 },
 {
  "id": "pi-vaca-muerta",
  "nombre": "Parque Industrial Vaca Muerta",
  "subtitulo": "PIVM",
  "ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "tipo": "industrial",
  "categoria": "industrial",
  "specs": {
   "superficie_total_ha": 34,
   "superficie_lotes_ha": 24,
   "cantidad_lotes": 103,
   "lote_min_m2": 1350,
   "lote_max_m2": 27000,
   "frente_min_m": 30,
   "fos": 0.7,
   "fot": 0.85,
   "retiros": "frente 5m, fondo 1m, lateral 2m",
   "usos": [
    "industrial",
    "comercial mayorista/minorista con o sin depósito",
    "servicios"
   ]
  },
  "amenities": [
   "red eléctrica",
   "agua",
   "cloacas",
   "fibra óptica",
   "asfalto",
   "cordón cuneta",
   "alumbrado público",
   "seguridad 24h",
   "lotes escriturables",
   "naves llave en mano"
  ],
  "sitio_oficial": "vacamuertaindustria.com",
  "email": "vmindustria_info@somoszlt.com",
  "queries": [
   "Parque Industrial Vaca Muerta",
   "Parque Industrial Añelo",
   "vacamuertaindustria",
   "lote industrial Vaca Muerta Ruta 17",
   "PIVM Añelo",
   "Parque Industrial Añelo Ruta 17 km 5"
  ],
  "fingerprints": [
   "Parque Industrial Vaca Muerta",
   "Parque Industrial Añelo",
   "Ruta 17 km 5",
   "vacamuertaindustria.com",
   "1.350 m2 lotes",
   "103 lotes Añelo",
   "34 ha Añelo"
  ]
 },
 {
  "id": "nodo-cordoba",
  "nombre": "Parque Logístico Nodo",
  "subtitulo": "Nodo Córdoba",
  "ubicacion": {
   "ciudad": "Córdoba",
   "provincia": "Córdoba",
   "direccion": "Ruta Nacional 19, Km 13",
   "lat": -31.4135,
   "lon": -64.0991
  },
  "tipo": "logistico",
  "categoria": "industrial",
  "specs": {
   "superficie_total_m2": 77000,
   "etapas": {
    "etapa_1_m2": 30000,
    "etapa_2_m2": 30000,
    "etapa_3_m2": 17000
   },
   "naves_total": 14,
   "naves_logisticas": "1-9",
   "naves_comerciales": "10-12",
   "edificio_corporativo": "13",
   "centro_convenciones": "14",
   "nodo_flex": {
    "superficie_m2": 14400,
    "modulo_m2": 600,
    "modulos": 24,
    "combinaciones_m2": [
     600,
     1200,
     2400,
     3600
    ]
   }
  },
  "amenities": [
   "red agua",
   "fibra óptica",
   "asfalto hormigón",
   "red eléctrica subterránea",
   "cloacas",
   "seguridad 24h",
   "coworking",
   "gastronomía"
  ],
  "sitio_oficial": "nodocordoba.com",
  "email": "nodo_info@somoszlt.com",
  "queries": [
   "Nodo Córdoba parque logístico",
   "Parque Logístico Nodo",
   "nodocordoba",
   "naves Ruta 19 Córdoba",
   "Nodo Flex Córdoba galpón"
  ],
  "fingerprints": [
   "Nodo Córdoba",
   "Parque Logístico Nodo",
   "Ruta 19 km 13 Córdoba",
   "nodocordoba.com",
   "Nodo Flex"
  ]
 },
 {
  "id": "onix",
  "nombre": "Ónix",
  "subtitulo": "Edificio Ónix Rosario",
  "ubicacion": {
   "ciudad": "Rosario",
   "provincia": "Santa Fe",
   "direccion": "Junín 820",
   "lat": -32.9389,
   "lon": -60.6627
  },
  "tipo": "corporativo",
  "categoria": "vivienda + corporativo",
  "specs": {
   "pisos": 10,
   "tipologias": {
    "1d": {
     "m2": 47.7,
     "pisos": "1-7"
    },
    "2d_a": {
     "m2": 80.9,
     "pisos": "1-7"
    },
    "2d_b": {
     "m2": 86.75,
     "pisos": "1-7"
    },
    "2d_alto": {
     "m2": 83.35,
     "pisos": "8-10"
    },
    "3d": {
     "m2": 103,
     "pisos": "8-10"
    }
   }
  },
  "amenities": [
   "quincho",
   "pileta",
   "2 ascensores",
   "ladrillo termoeficiente",
   "puertas blindadas",
   "balcones vidrio/hormigón",
   "gas natural",
   "calefacción caldera"
  ],
  "sitio_oficial": "qaladesarrollos.com.ar",
  "desarrolla": "Qala Desarrollos",
  "email": "info@qaladesarrollos.com.ar",
  "telefono": "+54 341 527 1310 / +54 9 341 389 0505",
  "instagram": "@qala.desarrollos",
  "oficina": "Mitre 907 Piso 8, Rosario",
  "queries": [
   "Onix Junin 820 Rosario",
   "Edificio Onix Rosario",
   "Qala desarrollos Onix",
   "departamento Junin 820 Rosario",
   "Onix Rosario Alto Rosario Shopping"
  ],
  "fingerprints": [
   "Ónix",
   "Junín 820",
   "Junin 820 Rosario",
   "Qala Desarrollos",
   "qaladesarrollos.com.ar"
  ]
 },
 {
  "id": "french",
  "nombre": "French",
  "subtitulo": "French 781 - Arroyito",
  "ubicacion": {
   "ciudad": "Rosario",
   "provincia": "Santa Fe",
   "barrio": "Arroyito",
   "direccion": "French 781 (a metros Bv. Avellaneda y Av. Carballo)",
   "lat": -32.9223,
   "lon": -60.6783
  },
  "tipo": "vivienda",
  "categoria": "vivienda unifamiliar",
  "specs": {
   "tipologia": "vivienda unifamiliar 3 pisos, 2 dormitorios",
   "m2_total": 138,
   "m2_cubierto": 115,
   "m2_descubierto": 23,
   "cocheras": 2,
   "orientacion": "Norte"
  },
  "amenities": [
   "cocina americana",
   "2 baños completos",
   "40m² cochera",
   "hormigón pulido",
   "calefacción radiadores",
   "aberturas DVH",
   "balcón/terraza con parrilla"
  ],
  "sitio_oficial": null,
  "queries": [
   "French 781 Arroyito Rosario",
   "casa French Arroyito",
   "vivienda French 781",
   "Arroyito Rosario casa Bv Avellaneda"
  ],
  "fingerprints": [
   "French 781",
   "Arroyito Rosario",
   "vivienda 138 m2 Arroyito"
  ]
 }
];
window.LISTINGS = [
 {
  "id": "lumina-pilay",
  "proyecto_id": "lumina",
  "portal": "pilay",
  "comercializador": "Pilay Inmobiliaria",
  "agente": "Mariano Gonzalez Quaranta (Mat. 2109)",
  "url": "https://www.pilayinmobiliaria.com/property/venta-casa-funes/",
  "titulo": "VENTA – Casa – Funes",
  "direccion_publicada": "Los Girasoles 3200, Funes (Av. Fuerza Aérea y Los Girasoles)",
  "superficie_m2": null,
  "precio": null,
  "moneda": null,
  "descripcion": "Complejo residencial Lumina con 14 casas de 2 plantas. 3 dormitorios (suite con vestidor), 2 baños, 2 garajes. Entrega Junio 2027. Financiación: contado o anticipo + 12 cuotas.",
  "telefono": "0341 156 094708",
  "email": "rosario@pilayinmobiliaria.com.ar",
  "oficina": "Boulevard Oroño 166, Rosario",
  "fecha_publicacion": null,
  "match_confidence": "alto",
  "match_signals": [
   "nombre Lumina",
   "dirección Los Girasoles",
   "14 casas",
   "Funes"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Lumina",
  "proyecto_ubicacion": {
   "ciudad": "Funes",
   "provincia": "Santa Fe",
   "direccion": "Los Girasoles 3231 (entre Av. Fuerza Aérea y Las Margaritas)",
   "lat": -32.9156,
   "lon": -60.8086
  },
  "proyecto_tipo": "condominio",
  "proyecto_categoria": "vivienda"
 },
 {
  "id": "lumina-zonaprop-emp",
  "proyecto_id": "lumina",
  "portal": "zonaprop",
  "comercializador": "Crestale Propiedades",
  "url": "https://www.zonaprop.com.ar/propiedades/emprendimiento/ememvein-lumina.-los-girasoles-3200-56028880.html",
  "titulo": "Lumina - Los Girasoles 3200 (emprendimiento)",
  "direccion_publicada": "Los Girasoles y Las Margaritas, Funes",
  "superficie_m2": 127,
  "precio": 260000,
  "moneda": "USD",
  "descripcion": "Casas de 2 plantas, 3 dormitorios, pileta, parrilla. 14 unidades. Entrega Marzo 2027. Comercializan Crestale + Qala. Desarrolla ZLT.",
  "match_confidence": "alto",
  "match_signals": [
   "nombre Lumina",
   "Los Girasoles 3200",
   "14 casas",
   "ZLT",
   "Crestale"
  ],
  "_nota": "URL no scrapeada directamente (Zonaprop bloquea WebFetch). Data tomada de search snippet.",
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Lumina",
  "proyecto_ubicacion": {
   "ciudad": "Funes",
   "provincia": "Santa Fe",
   "direccion": "Los Girasoles 3231 (entre Av. Fuerza Aérea y Las Margaritas)",
   "lat": -32.9156,
   "lon": -60.8086
  },
  "proyecto_tipo": "condominio",
  "proyecto_categoria": "vivienda"
 },
 {
  "id": "lumina-zonaprop-clasif",
  "proyecto_id": "lumina",
  "portal": "zonaprop",
  "comercializador": "Crestale Propiedades",
  "url": "https://www.zonaprop.com.ar/propiedades/clasificado/veclcain-venta-casa-funes-condominio-3-dorm.-piscina-lumina-56028202.html",
  "titulo": "Venta Casa Funes Condominio 3 Dorm. Piscina Lumina",
  "direccion_publicada": "Funes, Santa Fe",
  "superficie_m2": null,
  "precio": null,
  "moneda": null,
  "descripcion": "Casa en condominio Lumina. 3 dormitorios, piscina.",
  "match_confidence": "alto",
  "match_signals": [
   "Lumina",
   "condominio",
   "Funes"
  ],
  "_nota": "URL no scrapeada (403).",
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Lumina",
  "proyecto_ubicacion": {
   "ciudad": "Funes",
   "provincia": "Santa Fe",
   "direccion": "Los Girasoles 3231 (entre Av. Fuerza Aérea y Las Margaritas)",
   "lat": -32.9156,
   "lon": -60.8086
  },
  "proyecto_tipo": "condominio",
  "proyecto_categoria": "vivienda"
 },
 {
  "id": "lumina-zlt-oficial",
  "proyecto_id": "lumina",
  "portal": "sitio-oficial",
  "comercializador": "ZLT Inversiones (developer)",
  "url": "https://www.somoszlt.com/lumina",
  "titulo": "Lumina | ZLT Inversiones",
  "direccion_publicada": "Av. Fuerza Aérea y Los Girasoles, Funes",
  "superficie_m2": 127,
  "precio": null,
  "moneda": null,
  "descripcion": "14 casas de 2 plantas en lote 4.000m². 2.000m² construidos. Comercializa ZLT Inversiones S.A.",
  "email": "info@somoszlt.com",
  "match_confidence": "alto",
  "match_signals": [
   "sitio oficial ZLT"
  ],
  "comercializador_tipo": "developer",
  "proyecto_nombre": "Lumina",
  "proyecto_ubicacion": {
   "ciudad": "Funes",
   "provincia": "Santa Fe",
   "direccion": "Los Girasoles 3231 (entre Av. Fuerza Aérea y Las Margaritas)",
   "lat": -32.9156,
   "lon": -60.8086
  },
  "proyecto_tipo": "condominio",
  "proyecto_categoria": "vivienda"
 },
 {
  "id": "condo-funes-propia-despublicado",
  "proyecto_id": "condo-funes",
  "portal": "propia",
  "comercializador": "Propia",
  "url": "https://propia.com.ar/propiedad/1376/venta-condo-funes",
  "titulo": "Venta Condo Funes - Catamarca 1140",
  "direccion_publicada": "Catamarca 1140, Funes",
  "superficie_m2": 130,
  "precio": null,
  "moneda": null,
  "descripcion": "Listing despublicado. CID-1376 PID-234592.",
  "match_confidence": "alto",
  "match_signals": [
   "Condo Funes nombre",
   "Catamarca 1140 dirección"
  ],
  "_nota": "Listing actualmente despublicado. Vale como evidencia de que Propia comercializaba/comercializa este proyecto.",
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Condo Funes",
  "proyecto_ubicacion": {
   "ciudad": "Funes",
   "provincia": "Santa Fe",
   "direccion": null,
   "lat": -32.9156,
   "lon": -60.8086
  },
  "proyecto_tipo": "vivienda",
  "proyecto_categoria": "vivienda"
 },
 {
  "id": "pivm-alemprop",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "alem-propiedades",
  "comercializador": "Alem Propiedades",
  "agente": "Roberto Celano",
  "url": "https://www.alemprop.com/d/68989-Parque-Industrial-Vaca-Muerta--A%C3%B1elo-en-A%C3%B1elo",
  "titulo": "Parque Industrial Vaca Muerta - Añelo",
  "direccion_publicada": "Ruta Provincial 17, Añelo, Neuquén (PIVM)",
  "superficie_m2": null,
  "superficie_total_ha": 35,
  "cantidad_lotes": 103,
  "precio": null,
  "moneda": null,
  "descripcion": "Primer parque industrial Oil & Gas en Añelo. 35 ha, 103 lotes escriturables flexibles. Infraestructura completa: agua, fibra, pavimento, electricidad, cloacas, seguridad 24h. Entrega Julio 2026.",
  "telefono": "+54 9 11 2535 1005",
  "telefonos_oficina": "Lomas: 4243-1001 | Canning/CABA: 2052-1221",
  "email": "rcelano@alemprop.com",
  "ref": "PIVM68989",
  "match_confidence": "alto",
  "match_signals": [
   "nombre PIVM",
   "Ruta 17",
   "103 lotes",
   "35 ha"
  ],
  "_nota": "Inmobiliaria con oficinas en Buenos Aires (Lomas/Canning), no en Neuquén. Comercializa el PIVM remotamente.",
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-argenprop-16330560",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "argenprop",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.argenprop.com/terreno-en-venta-en-anelo--16330560",
  "titulo": "Venta 16 hectareas | Parque Industrial Añelo Vaca Muerta",
  "direccion_publicada": "Parque Industrial Añelo Vaca Muerta",
  "superficie_m2": 160000,
  "precio": null,
  "moneda": "USD",
  "descripcion": "16 hectáreas dentro parque industrial Añelo. Excelente ubicación. Cuenta con escritura. Valor a consultar.",
  "match_confidence": "alto",
  "match_signals": [
   "Parque Industrial Añelo",
   "Vaca Muerta"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-argenprop-16330576",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "argenprop",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.argenprop.com/terreno-en-venta-en-anelo--16330576",
  "titulo": "Lote 4 ha Parque Industrial Añelo Vaca Muerta",
  "direccion_publicada": "Parque Industrial Añelo Vaca Muerta",
  "superficie_m2": 40000,
  "precio": 640000,
  "moneda": "USD",
  "descripcion": "4 hectáreas con escritura. A 400 metros de ruta 7. Listo para escriturar.",
  "match_confidence": "alto",
  "match_signals": [
   "Parque Industrial Añelo"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-argenprop-16330634",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "argenprop",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.argenprop.com/terreno-en-venta-en-anelo--16330634",
  "titulo": "Lote Venta 1 HA Parque Industrial Añelo Vaca Muerta",
  "direccion_publicada": "Parque Industrial Añelo Vaca Muerta",
  "superficie_m2": 10000,
  "precio": 175000,
  "moneda": "USD",
  "descripcion": "1 hectárea con escritura. A 400 metros de ruta 7.",
  "match_confidence": "alto",
  "match_signals": [
   "Parque Industrial Añelo"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-argenprop-16701504",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "argenprop",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.argenprop.com/terreno-en-venta-en-anelo--16701504",
  "titulo": "Lote 6 HA Parque Industrial Añelo Vaca Muerta",
  "direccion_publicada": "Parque Industrial Añelo Vaca Muerta",
  "superficie_m2": 60000,
  "precio": null,
  "moneda": "USD",
  "descripcion": "6 hectáreas en parque industrial Añelo. Cuenta con escritura.",
  "match_confidence": "alto",
  "match_signals": [
   "Parque Industrial Añelo"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-argenprop-17603144",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "argenprop",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.argenprop.com/terreno-en-venta-en-anelo--17603144",
  "titulo": "Terreno 6 hectáreas Parque Industrial de Añelo",
  "direccion_publicada": "Parque Industrial Añelo Vaca Muerta",
  "superficie_m2": 60000,
  "precio": 1200000,
  "moneda": "USD",
  "descripcion": "6 hectáreas dentro del Parque Industrial de Añelo. Excelente ubicación. Cuenta con escritura.",
  "match_confidence": "alto",
  "match_signals": [
   "Parque Industrial Añelo"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-icasas-2166",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "icasas",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.icasas.com.ar/inmueble/6706-971d-19da3fc-aa74eac5d971-7c69",
  "titulo": "Lote Parque Industrial Vaca Muerta 2166 m²",
  "direccion_publicada": "Parque Industrial Vaca Muerta, Ruta 17 km 5",
  "superficie_m2": 2166,
  "precio": 270750,
  "moneda": "USD",
  "descripcion": "PIVM Añelo, Ruta 17 km 5. Parque cuenta con 103 lotes escriturables, desde 1.350 m².",
  "precio_m2_usd": 125,
  "match_confidence": "alto",
  "match_signals": [
   "PIVM nombre",
   "Ruta 17 km 5",
   "103 lotes",
   "1.350 m²"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-icasas-1350",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "icasas",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.icasas.com.ar/inmueble/9a7a-b105-19dab85-fd16ec7ceb3f-7c5c",
  "titulo": "Lote 1350 Parque Industrial Vaca Muerta",
  "direccion_publicada": "Parque Industrial Vaca Muerta, Añelo",
  "superficie_m2": 1350,
  "precio": 175500,
  "moneda": "USD",
  "descripcion": "Lote en PIVM Añelo. Financiación: anticipo 30% y 12 cuotas en pesos.",
  "precio_m2_usd": 130,
  "match_confidence": "alto",
  "match_signals": [
   "PIVM nombre"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "pivm-icasas-2166-b",
  "proyecto_id": "pi-vaca-muerta",
  "portal": "icasas",
  "comercializador": "Solar Urbano Inversiones Inmobiliarias",
  "url": "https://www.icasas.com.ar/inmueble/d8d8-8de8-19da8f1-b3aa31c10793-7234",
  "titulo": "Lote 2166 Parque Industrial Vaca Muerta",
  "direccion_publicada": "Parque Industrial Vaca Muerta, Añelo",
  "superficie_m2": 2166,
  "precio": 259920,
  "moneda": "USD",
  "descripcion": "Lote en PIVM Añelo. Financiación.",
  "precio_m2_usd": 120,
  "match_confidence": "alto",
  "match_signals": [
   "PIVM nombre"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Industrial Vaca Muerta",
  "proyecto_ubicacion": {
   "ciudad": "Añelo",
   "provincia": "Neuquén",
   "direccion": "Ruta 17, km 5",
   "lat": -38.35,
   "lon": -68.79
  },
  "proyecto_tipo": "industrial",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "nodo-zonaprop",
  "proyecto_id": "nodo-cordoba",
  "portal": "zonaprop",
  "comercializador": "Zonaprop (sin identificar)",
  "url": "https://www.zonaprop.com.ar/propiedades/clasificado/veclbgin-nodo-parque-logistico-industrial-en-cordoba-55943149.html",
  "titulo": "Nodo, Parque Logístico Industrial en Córdoba",
  "direccion_publicada": "Córdoba",
  "superficie_m2": null,
  "precio": null,
  "moneda": null,
  "descripcion": "Nodo - Parque Logístico Industrial. Ruta 19 km 13.",
  "match_confidence": "alto",
  "match_signals": [
   "Nodo nombre",
   "parque logístico"
  ],
  "_nota": "URL no fetcheada (Zonaprop bloquea). Comercializador específico a confirmar.",
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Parque Logístico Nodo",
  "proyecto_ubicacion": {
   "ciudad": "Córdoba",
   "provincia": "Córdoba",
   "direccion": "Ruta Nacional 19, Km 13",
   "lat": -31.4135,
   "lon": -64.0991
  },
  "proyecto_tipo": "logistico",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "nodo-oficial",
  "proyecto_id": "nodo-cordoba",
  "portal": "sitio-oficial",
  "comercializador": "ZLT Inversiones (developer)",
  "url": "https://nodocordoba.com/",
  "titulo": "Nodo Córdoba | Parque Logístico",
  "direccion_publicada": "Ruta Nacional 19, Km 13, Córdoba",
  "descripcion": "Parque logístico 14 naves. Nodo Flex 14.400m² subdivisible en módulos de 600m².",
  "telefono": "+54 9 341 261-8540",
  "email": "nodo_info@somoszlt.com",
  "match_confidence": "alto",
  "match_signals": [
   "sitio oficial"
  ],
  "comercializador_tipo": "developer",
  "proyecto_nombre": "Parque Logístico Nodo",
  "proyecto_ubicacion": {
   "ciudad": "Córdoba",
   "provincia": "Córdoba",
   "direccion": "Ruta Nacional 19, Km 13",
   "lat": -31.4135,
   "lon": -64.0991
  },
  "proyecto_tipo": "logistico",
  "proyecto_categoria": "industrial"
 },
 {
  "id": "onix-vanzini",
  "proyecto_id": "onix",
  "portal": "vanzini",
  "comercializador": "Vanzini Propiedades",
  "url": "https://www.vanzini.com.ar/propiedades/emprendimientos-en-venta-en-onix-junin-820-rosario--refinerias-52935",
  "titulo": "Onix - Junin 820, Refinerias, Rosario (emprendimiento)",
  "direccion_publicada": "Junín 820, Refinerías, Rosario",
  "superficie_m2_min": 80,
  "superficie_m2_max": 135,
  "precio_min": 135408,
  "precio_max": 287419,
  "precio_promedio": 186957,
  "moneda": "USD",
  "unidades_disponibles": 10,
  "descripcion": "Departamentos 1, 2 y 3 dormitorios. Pileta, quincho, control de acceso, locales comerciales. 84 cuotas. Entrega Diciembre 2026.",
  "telefono": "+54 341 425 5215",
  "match_confidence": "alto",
  "match_signals": [
   "Onix nombre",
   "Junín 820",
   "Rosario"
  ],
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Ónix",
  "proyecto_ubicacion": {
   "ciudad": "Rosario",
   "provincia": "Santa Fe",
   "direccion": "Junín 820",
   "lat": -32.9389,
   "lon": -60.6627
  },
  "proyecto_tipo": "corporativo",
  "proyecto_categoria": "vivienda + corporativo"
 },
 {
  "id": "onix-rouillon",
  "proyecto_id": "onix",
  "portal": "rouillon",
  "comercializador": "Rouillon & Asociados",
  "url": "https://www.rouillonyasociados.com.ar/d/64468-Edificio-Onix---Junin-820--en-Refinerias",
  "titulo": "Edificio Onix - Junin 820 en Refinerias",
  "direccion_publicada": "Junín al 800, Refinerías, Rosario",
  "superficie_m2": null,
  "precio": null,
  "moneda": null,
  "descripcion": "Edificio 10 pisos. Unidades 1, 2 y 3 dormitorios. Construcción termoeficiente. Entrega Junio 2027.",
  "telefono": "+54 9 341 309 6957",
  "email": "comercial@rouillonyasociados.com",
  "oficina": "Sarmiento 756, Rosario",
  "ref": "RBU64468",
  "match_confidence": "alto",
  "match_signals": [
   "Edificio Onix",
   "Junín 820",
   "Refinerías"
  ],
  "_nota": "Rouillon dice entrega Junio 2027, Vanzini dice Diciembre 2026. Posible inconsistencia.",
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Ónix",
  "proyecto_ubicacion": {
   "ciudad": "Rosario",
   "provincia": "Santa Fe",
   "direccion": "Junín 820",
   "lat": -32.9389,
   "lon": -60.6627
  },
  "proyecto_tipo": "corporativo",
  "proyecto_categoria": "vivienda + corporativo"
 },
 {
  "id": "onix-zonaprop",
  "proyecto_id": "onix",
  "portal": "zonaprop",
  "comercializador": "Vanzini Propiedades",
  "url": "https://www.zonaprop.com.ar/propiedades/emprendimiento/ememvein-junin-820-onix-55490200.html",
  "titulo": "Onix - Junin 820 Rosario (emprendimiento Zonaprop)",
  "direccion_publicada": "Junín 820, Rosario",
  "match_confidence": "alto",
  "match_signals": [
   "Onix",
   "Junín 820"
  ],
  "_nota": "URL no fetcheada (Zonaprop 403).",
  "comercializador_tipo": "broker",
  "proyecto_nombre": "Ónix",
  "proyecto_ubicacion": {
   "ciudad": "Rosario",
   "provincia": "Santa Fe",
   "direccion": "Junín 820",
   "lat": -32.9389,
   "lon": -60.6627
  },
  "proyecto_tipo": "corporativo",
  "proyecto_categoria": "vivienda + corporativo"
 },
 {
  "id": "onix-qala-developer",
  "proyecto_id": "onix",
  "portal": "sitio-oficial",
  "comercializador": "Qala Desarrollos",
  "url": "https://qaladesarrollos.com.ar/",
  "titulo": "Qala Desarrollos",
  "direccion_publicada": "Mitre 907 Piso 8, Rosario",
  "telefono": "+54 341 527 1310 / +54 9 341 389 0505",
  "email": "info@qaladesarrollos.com.ar",
  "match_confidence": "alto",
  "match_signals": [
   "developer site"
  ],
  "comercializador_tipo": "developer",
  "proyecto_nombre": "Ónix",
  "proyecto_ubicacion": {
   "ciudad": "Rosario",
   "provincia": "Santa Fe",
   "direccion": "Junín 820",
   "lat": -32.9389,
   "lon": -60.6627
  },
  "proyecto_tipo": "corporativo",
  "proyecto_categoria": "vivienda + corporativo"
 }
];
