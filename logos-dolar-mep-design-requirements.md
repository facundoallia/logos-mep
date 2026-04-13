# Requerimientos de Diseño — Página Dólar MEP
## Logos Servicios Financieros

---

## Contexto del proyecto

**URL destino:** `/productos/dolar-mep` (o `/aprende/dolar-mep` según arquitectura del sitio)
**Plataforma:** Joomla 3.9 (la página puede vivir como artículo Joomla con HTML completo, igual que los otros productos)
**Naturaleza de la página:** híbrida — informativa/educativa + conversión. Es la página más "top of funnel" del sitio: el visitante llega buscando información, no necesariamente buscando un asesor. El diseño debe capturar al visitante educativo y convertirlo en lead.
**Diferencia respecto a futuros/opciones:** esta página tiene mayor volumen de búsqueda potencial. El tono puede ser levemente más accesible sin perder profesionalismo.

---

## Identidad de marca — Reglas absolutas (idénticas al resto del sitio)

### Paleta de colores
- **Primario:** Navy blue oscuro `#0A1628`
- **Secundario:** Azul medio `#1B3A6B`
- **Acento:** Dorado/amber `#C9A84C`
- **Fondo principal:** Blanco `#FFFFFF` o gris muy claro `#F8F9FA`
- **Texto principal:** `#1A1A2E`
- **Texto secundario:** `#4A5568`
- **Bordes:** `#E2E8F0`
- **Verde (datos positivos):** `#2D6A4F`
- **Rojo suave (alertas/riesgo):** `#9B2335`
- **Azul info:** `#1D4ED8`

**MODO:** Light mode obligatorio. Sin excepciones.

### Tipografía
- Igual que el resto del sitio: Inter o equivalente sans-serif geométrica
- H1: 700-800 weight, grande (48-56px desktop)
- H2: 700 weight
- H3: 600 weight
- Cuerpo: 400 weight, 16px, line-height 1.7
- Datos numéricos: tabular nums

### Voz y tono
- Más accesible que la página de futuros/opciones, pero igualmente profesional
- Habla directa, segunda persona (vos/te)
- Sin em-dashes en texto visible
- Términos técnicos explicados en el mismo párrafo donde aparecen, no asumidos

---

## Elemento diferenciador vs. competencia: Widget de cotización en tiempo real

### Por qué incluirlo en esta página y no en futuros/opciones
La búsqueda "dólar MEP hoy" tiene altísimo volumen. Las webs que rankean para esa keyword (Ámbito, Dolarito, Cronista) son sitios de cotizaciones, no de asesoría. Si la página de Logos muestra la cotización del MEP en tiempo real, tiene una razón adicional para aparecer en esa búsqueda Y para que el visitante se quede más tiempo en la página.

**A diferencia de la página de futuros/opciones, aquí SÍ vale la pena incluir un mini-widget de cotización.** La implementación es simple (una llamada a una API pública de cotizaciones argentinas) y el impacto en SEO y retención es alto.

### Especificación del widget de cotización
- **Posición:** en el hero o inmediatamente debajo, como banda horizontal antes del contenido principal
- **Datos a mostrar (en tiempo real o actualización cada 5 minutos):**
  - Dólar MEP — Compra / Venta
  - Dólar CCL — Compra / Venta
  - Dólar Blue — Referencia
  - Dólar Oficial — Referencia
  - Brecha MEP/Oficial (en %)
- **Fuente de datos sugerida:** API de dolarito.ar, bluelytics.com.ar o argentinadatos.com (todas públicas y gratuitas)
- **Diseño del widget:**
  - Fondo navy `#0A1628`
  - Texto blanco
  - Acento dorado para el MEP (destacado como el tipo de cambio relevante de la página)
  - Actualización automática con timestamp "Última actualización: HH:MM"
  - En mobile: cards apiladas verticalmente
  - En desktop: fila horizontal de 4-5 cards

---

## Estructura de la página — Secciones y componentes

### 1. HERO SECTION

**Altura:** 70-80vh desktop, auto mobile
**Fondo:** Navy `#0A1628` con patrón geométrico sutil (igual que el resto del sitio)
**Layout desktop:** 2 columnas (55% texto | 45% widget + visual)

**Columna izquierda:**
- Badge: `DÓLAR FINANCIERO — LEGAL Y SIN LÍMITES` (uppercase, dorado, borde dorado)
- H1 grande: "Dólar MEP: la forma más eficiente de dolarizarte en Argentina"
- Párrafo lead: subtítulo (18px, gris claro)
- 3 chips de ventajas clave en una fila:
  - "Sin Impuesto PAIS"
  - "Sin límite de monto"
  - "Sin parking (desde abr. 2025)"
  - Estilo: fondo semitransparente, borde blanco/dorado, texto blanco, font pequeño
- CTA principal: "Quiero dolarizarme" (botón filled dorado, texto navy)
- CTA secundario: "Ver cómo funciona" (ghost blanco, scroll a sección paso a paso)

**Columna derecha:**
- **Mini-widget de cotización** (ver especificación arriba)
- Posición: card navy ligeramente más claro `#1B3A6B`, bordes dorados, sombra
- Abajo del widget: texto pequeño "Cotización orientativa. Operá con tu asesor para el mejor precio."

---

### 2. BANDA DE ESTADO REGULATORIO (novedad diferenciadora)

**Fondo:** Azul info suave `#EFF6FF`, borde izquierdo `#1D4ED8` 4px
**Posición:** Inmediatamente debajo del hero, antes del contenido
**Concepto:** "estado actual" — informa al visitante de un vistazo si el MEP tiene restricciones en este momento

**Contenido:**
- Ícono de información (outline azul)
- Texto: "Estado regulatorio actual (abril 2026): MEP sin parking para personas físicas. Restricción cruzada Comm A 8336 vigente: si compraste dólar oficial, esperá 90 días antes de operar MEP."
- Link pequeño: "¿Qué significa esto? →" (lleva a sección de restricciones)

**Por qué este componente:**
Ningún competidor tiene este elemento. La normativa cambiaria argentina cambia con frecuencia y los visitantes llegan con información desactualizada. Este banner los orienta de inmediato y genera confianza en la fuente.

**Nota de mantenimiento:** este componente debe ser fácil de actualizar desde Joomla cuando cambien las normas. No hardcodear el texto en el HTML del deploy; manejarlo desde el CMS.

---

### 3. SECCIÓN: QUÉ ES EL DÓLAR MEP

**Fondo:** Blanco
**Título H2:** "¿Qué es el dólar MEP?"

**Layout:** 2 columnas desktop (60% texto | 40% visual/diagrama)

**Columna de texto:** párrafo explicativo fluido (ver contenido del .md sección 1)

**Columna visual — Diagrama del mecanismo MEP:**
Ilustración SVG simple que muestre el flujo de la operación:

```
[Pesos en cuenta] → [Comprás AL30 en pesos] → [Vendés AL30D en dólares] → [Dólares en cuenta]
```

Estilo del diagrama:
- Iconos simples (billete $, bono/papel, billete USD)
- Flechas navy con flecha dorada
- Etiquetas pequeñas debajo de cada paso
- Fondo blanco, sin bordes de card
- En mobile: diagrama se apila verticalmente (de arriba a abajo)

**Sub-sección: Ventajas en chips/cards**
6 cards pequeñas en grid 3x2 (desktop) / 2x3 (tablet) / 1x6 (mobile):
- Cada card: ícono outline navy, título bold, 1 línea de texto
- Borde top: 3px dorado
- Fondo blanco, borde `#E2E8F0`, sombra suave, border-radius 8px
- Contenido: Legal, Sin límite, Sin Impuesto PAIS, Con comprobantes, Precio competitivo, Rápido (sin parking)

---

### 4. SECCIÓN: PASO A PASO

**Fondo:** `#F8F9FA`
**Título H2:** "Cómo comprar dólar MEP paso a paso"

**Layout:** timeline vertical (pasos numerados)

**Estilo del timeline:**
- Línea vertical izquierda: `#C9A84C` (dorado), 2px
- Círculos de número: fondo navy `#0A1628`, número blanco, dorado si es el paso activo
- Cada paso como card horizontal: número a la izquierda, contenido a la derecha
- Fondo card blanco, borde `#E2E8F0`, border-radius 8px
- Paso 1: "Abrí tu cuenta comitente" — incluir botón secundario pequeño "Es gratis y 100% online"
- 5 pasos en total (ver contenido .md sección 2)

**Requisitos previos:** antes del timeline, una lista horizontal de 3 requisitos en chips verdes con ícono de check. Fondo `#D1FAE5`, texto `#065F46`.

**Tiempo estimado:** badge al final del timeline — "Operación completa en menos de 1 hora hábil" — fondo dorado, texto navy, bold.

---

### 5. SECCIÓN: BONOS PARA MEP

**Fondo:** Blanco
**Título H2:** "¿Qué bono usar para operar MEP?"

**Layout:** 2 cards principales (AL30 y GD30) + texto de contexto

**Card AL30 (featured/recomendada):**
- Badge "RECOMENDADO" — dorado, bold, top right
- Borde: 2px dorado
- Título: "AL30 / AL30D"
- Subtítulo: "Ley argentina — Vencimiento 2030"
- 3 bullets: Mayor liquidez / Mejor spread / 90%+ del volumen diario
- Fondo blanco con leve sombra gold

**Card GD30:**
- Sin badge
- Borde: 1px gris
- Título: "GD30 / GD30D"
- Subtítulo: "Ley extranjera — Vencimiento 2030"
- 2 bullets: Buena liquidez alternativa / Misma operatoria que AL30
- Fondo blanco, sombra estándar

**Texto bajo las cards:** nota breve sobre otros bonos disponibles (ver .md sección 3, párrafo final) — texto pequeño, gris secundario.

---

### 6. SECCIÓN: COMPARATIVA MEP vs CCL vs BLUE

**Fondo:** `#F8F9FA`
**Título H2:** "¿Qué diferencia hay entre MEP, CCL y Blue?"

**Tabla comparativa** (mismo estilo que tabla de opciones financieras):
- 5 filas de características + header
- 3 columnas + nombre de fila
- Header: fondo navy, texto blanco
- Columna MEP: primer dato, acento dorado en header de esa columna (es la referencia de la página)
- Tags de legalidad: "Legal" en verde `#D1FAE5`, "Informal" en rojo `#FEE2E2`
- Filas alternadas blanco / gris muy claro
- En mobile: tabla con scroll horizontal

**Debajo de la tabla:** 2 cards de "Cuándo conviene cada uno":
- Card MEP: borde top dorado, texto directo, caso de uso claro
- Card CCL: borde top azul, caso de uso exterior
- Fondo blanco, disposición horizontal en desktop, vertical en mobile

---

### 7. SECCIÓN: RESTRICCIONES VIGENTES

**Fondo:** Blanco
**Título H2:** "Restricciones vigentes — lo que necesitás saber"

**Concepto visual:** línea de tiempo de cambios regulatorios

**Timeline horizontal (desktop) / vertical (mobile):**
3 hitos en la línea:

1. **Antes de abril 2025** — cepo, parking, restricciones múltiples (gris, pasado)
2. **Abril 2025** — eliminación del cepo personas físicas, CNV RG 1062/2025 (verde, positivo)
3. **Septiembre 2025 (Comm A 8336)** — reinstauración restricción cruzada 90 días (amber, neutro/advertencia)

**Estilo del timeline:**
- Línea horizontal: `#E2E8F0`
- Punto pasado: círculo gris
- Punto positivo: círculo verde con check
- Punto amber: círculo dorado con ícono de info
- Card de cada hito debajo del punto: título, fecha, descripción 2 líneas

**Box explicativo de la Comm A 8336:**
Después del timeline, una caja destacada:
- Fondo `#FEF3C7` (amber muy claro)
- Borde izquierdo `#C9A84C` 4px
- Ícono de advertencia (amber)
- Título bold: "Restricción cruzada vigente"
- Texto explicativo claro (ver contenido .md sección 5)
- Lista de bullets:
  - "Compraste oficial → esperá 90 días para MEP"
  - "Operaste MEP → esperá 90 días para oficial"
  - "¿No usás el mercado oficial? → no te afecta"

---

### 8. SECCIÓN: CUÁNDO CONVIENE COMPRAR

**Fondo:** Navy `#0A1628`
**Título H2:** "¿Cuándo conviene comprar MEP?" — texto blanco
**Concepto:** 3 cards dark con criterios de decisión

**3 cards:**
- Fondo `#1B3A6B`, borde dorado 1px, text blanco
- Card 1: "Brecha con el oficial" — cuándo la brecha es baja, conviene
- Card 2: "Volatilidad del bono" — timing intradía
- Card 3: "Tu situación personal" — pesos sin rendimiento, vencimiento de plazo fijo, gastos futuros en USD

**Debajo de las cards:** destacado en dorado — "Un asesor puede orientarte sobre el momento exacto de entrada."

---

### 9. SECCIÓN: POR QUÉ CON LOGOS

**Fondo:** Blanco
**Título H2:** "Dolarizate con asesoramiento — lo que hace la diferencia"

**Layout:** 4 cards en grid 2x2 (desktop) / 1x4 (mobile)

**Cards:**
- Borde top dorado 3px
- Ícono outline navy
- Título H3
- Descripción 2-3 líneas

Contenidos:
1. "Timing en tiempo real" — monitoreamos la cotización durante la rueda
2. "Selección de bono" — AL30 vs GD30 según la profundidad del mercado en ese momento
3. "Coordinación con tu cartera" — el MEP como parte de una estrategia, no una operación aislada
4. "Regulación actualizada" — siempre al día con las normas vigentes

**Credencial inline:** después de las cards, texto pequeño centrado — "Facundo Jallia — Agente Productor Bursátil N°1271 — CNV | Ex operador institucional Matba-Rofex"

---

### 10. SECCIÓN: FAQ

**Fondo:** `#F8F9FA`
**Título H2:** "Preguntas frecuentes sobre el dólar MEP"
**Estructura:** accordions (mismo estilo que página de futuros/opciones)
- 12 preguntas del .md sección 8
- Schema markup FAQPage para SEO

---

### 11. SECCIÓN: GLOSARIO

**Fondo:** Blanco
**Título H2:** "Glosario — términos del mercado cambiario"
**Layout:** 2-3 columnas, idéntico al glosario de futuros/opciones
**Nota:** principalmente para SEO long-tail. Completo en el DOM pero no es el elemento más prominente.

---

### 12. SECCIÓN: MEP EN TU ESTRATEGIA (contenido adicional de valor)

**Fondo:** `#F8F9FA`
**Título H2:** "El MEP dentro de tu estrategia patrimonial"
**Concepto:** texto fluido de 3-4 párrafos que conecta el MEP con una visión de cartera más amplia (cobertura, liquidez en USD, trampolín a otros activos dolarizados)

**Elemento visual opcional:** infographic o diagrama simple mostrando el MEP como "primer paso" en una estrategia de dolarización, con flechas hacia otros instrumentos (bonos hard dollar, CEDEARs, ONs, FCI).

---

### 13. CTA FINAL

**Mismo estilo que página de futuros/opciones:**
- Gradiente navy
- H2 bold blanco
- 2 botones: WhatsApp (verde) + consulta (ghost blanco)
- Disclaimer legal pequeño al pie

---

## Componentes transversales

### CTA flotante mobile
Botón fijo bottom en mobile: "Comprar MEP con asesoramiento" — verde WhatsApp, ícono + texto.

### Widget de cotización (implementación técnica)

```javascript
// Fuente sugerida: dolarito.ar API (sin auth, pública)
// GET https://dolarito.ar/api/informacion/getDolares
// o argentinadatos.com/finanzas/dolares

// Actualización: cada 5 minutos con setInterval
// Mostrar: MEP compra/venta, CCL compra/venta, Blue referencia, Oficial referencia
// Calcular y mostrar: brecha MEP/Oficial (%)
// Timestamp de última actualización
// Manejo de error: si la API falla, mostrar "Cotización no disponible momentáneamente"
```

**Notas de implementación del widget:**
- No bloquear el render de la página (async)
- Skeleton loader mientras carga
- Fondo navy siempre visible aunque el fetch falle
- En mobile: scroll horizontal si no entran todos los tipos de cambio en una fila

### Breadcrumb
`Inicio > Productos > Dólar MEP`

### Scroll progress
Barra de progreso top — navy, 3px (misma que en futuros/opciones)

---

## SEO técnico

### Schema markup recomendado
- **FAQPage** para la sección FAQ (alto impacto en featured snippets de Google)
- **BreadcrumbList**
- **Article** con author (Facundo Jallia) y datePublished / dateModified

### Open Graph
- Title: "Dólar MEP en Argentina | Logos Servicios Financieros"
- Description: meta description del .md de contenido
- Image: 1200x630px, fondo navy con texto "DÓLAR MEP" en blanco/dorado y logo Logos

### Palabras clave en estructura HTML
- H1 único con keyword principal
- H2 para secciones principales
- H3 para subsecciones
- Alt text en todos los elementos visuales (diagrama MEP, tabla comparativa)
- URL limpia: `/productos/dolar-mep` (sin parámetros, sin guiones bajos)

---

## Diferencias respecto a la página de Futuros y Opciones

| Aspecto | Futuros y Opciones | Dólar MEP |
|---|---|---|
| Funnel position | Mid/bottom (intención de operación) | Top/mid (intención informativa + conversión) |
| Tono | Más técnico / institucional | Más accesible / educativo |
| Widget de datos en tiempo real | No (complejidad vs beneficio) | Sí (cotización MEP — alto impacto SEO) |
| Tabs de perfil de cliente | Sí (inversor vs productor) | No (el perfil es más homogéneo) |
| Timeline regulatorio | No necesario | Sí (normas cambian frecuentemente) |
| Diagrama de flujo operativo | No | Sí (mecanismo del MEP es el core educativo) |

---

## Notas de implementación técnica

- **Consistencia con el sitio:** mismos componentes de cards, botones, colores y tipografía que la página de bonos, CEDEARs y futuros/opciones
- **Responsive:** mismos breakpoints (1200+ / 768-1199 / <768px)
- **Accesibilidad:** contraste mínimo 4.5:1, focus visible, aria-expanded en accordions
- **No incluir:** iframes de terceros, formularios complejos, imágenes de stock de billetes/dinero genéricas
- **Mantenimiento del banner regulatorio:** debe ser actualizable desde Joomla sin tocar el código del deploy. Implementar como módulo HTML Joomla o campo CMS configurable.

---

## Archivos de referencia
- Contenido completo: `logos-dolar-mep-content.md`
- Referencia de estilo: páginas existentes del sitio + `logos-futuros-opciones-design-requirements.md`
