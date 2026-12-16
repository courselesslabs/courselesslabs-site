/* Courseless Labs resources: textos en español. Mismas claves que en.js. */
(function (root) {
var L = {
  code: "es", name: "Español", locale: "es-US",
  ui: {
    skip: "Saltar al contenido",
    navResources: "Recursos", navCurb: "Curb Appeal", navInstagram: "Instagram", navLabel: "Principal",
    langLabel: "Idioma",
    crumbResources: "Recursos",
    footerTag: "Sé tu propio gurú.",
    footerLinks: "Enlaces", footerDisclaimer: "Aviso legal", footerTerms: "Términos", footerPrivacy: "Privacidad",
    free: "Gratis", eyebrowHub: "Recursos", comingSoon: "Próximamente", soonTag: "Pronto", open: "Abrir",
    tagCalculator: "Calculadora", tagGuide: "Guía", tagData: "Datos de HUD",
    howToTitle: "Cómo usarla",
    examplesTitle: "Ejemplos de la vida real",
    examplesNote: "Estas personas son ficticias, inspiradas en casos comunes. Sus números son ejemplos realistas, no cotizaciones ni predicciones.",
    loadExample: "Cargar los números de {name}",
    loaded: "Se cargaron los números de {name} en la calculadora.",
    tryMine: "Probar con mis números",
    exampleChip: "Ejemplo: {name}",
    tryMineDone: "Se borró el ejemplo. Escribe tus propios números.",
    calcTitle: "Calculadora",
    resultsTitle: "Resultados",
    areaTitle: "Cómo se ve esto en tu estado",
    areaIntro: "Elige un estado para ver datos públicos de ese lugar. Es contexto educativo, no un consejo ni una recomendación.",
    stateLabel: "Estado", statePick: "Elige un estado",
    stMedValue: "Valor mediano de una vivienda", stMedRent: "Renta bruta mediana", stTaxRate: "Tasa típica de impuesto a la propiedad",
    stTaxRateNote: "Impuestos inmobiliarios medianos pagados divididos entre el valor mediano de la vivienda. Lo que pagarías depende de tu condado, tu ciudad y el valor tasado.",
    stSource: "Fuente: Oficina del Censo de EE. UU., Encuesta sobre la Comunidad Estadounidense (ACS), estimaciones de 1 año de 2025 (tablas B25077, B25064, B25103).",
    useTaxRate: "Calcular mis impuestos con esta tasa",
    needPrice: "Escribe un precio de compra para ver los resultados.",
    needArv: "Escribe el ARV para ver los resultados.",
    usedTaxRate: "Impuestos a la propiedad: {amount} al año ({rate} del precio de compra).",
    guideTitle: "La guía",
    faqTitle: "Preguntas frecuentes",
    glossaryTitle: "Glosario",
    glossaryIntro: "Toca un término subrayado (o pulsa Enter sobre él) en cualquier parte de la página para ver qué significa.",
    close: "Cerrar",
    disclaimerTitle: "Importante",
    disclaimer: "Contenido solo educativo. No es asesoría financiera, legal, fiscal ni de inversión. Los números son estimaciones; las leyes y los datos varían según el estado y cambian con el tiempo. Consulta a un profesional con licencia antes de tomar decisiones.",
    disclaimerSmall: "Estimación solo educativa. No es asesoría financiera, legal, fiscal ni de inversión.",
    perMonth: "/mes", perYear: "/año",
    na: "n/d",
    templateNote: "Plantilla pendiente de revisión legal. Esta página es un borrador en lenguaje sencillo y todavía no la ha revisado un abogado.",
    backToResources: "Todos los recursos"
  },
  fields: {
    price: "Precio de compra", closingPct: "Gastos de cierre (% del precio)", rehab: "Presupuesto de remodelación", arv: "Valor después de reparaciones (ARV)",
    rent: "Renta mensual", taxesYear: "Impuestos a la propiedad al año", insuranceYear: "Seguro al año",
    vacancyPct: "Desocupación (% de la renta)", managementPct: "Administración (% de la renta)", repairsPct: "Reparaciones y mantenimiento (% de la renta)",
    otherMonthly: "Otros gastos mensuales (HOA, servicios, seguro hipotecario)",
    downPct: "Enganche (% del precio)", ratePct: "Tasa de interés (%)", termYears: "Plazo del préstamo (años)",
    holdMonths: "Meses hasta vender (flip)", sellingPct: "Gastos de venta (% del ARV)",
    shortLoanPct: "Préstamo a corto plazo (% del precio, 0 si pagas en efectivo)", shortRatePct: "Tasa del préstamo a corto plazo (%, solo intereses)",
    rehabMonths: "Meses para remodelar y rentar", holdingMonthly: "Gastos mensuales mientras remodelas",
    ltvPct: "Préstamo sobre valor al refinanciar (% del ARV)", refiRatePct: "Tasa del refinanciamiento (%)", refiTermYears: "Plazo del refinanciamiento (años)", refiCostPct: "Gastos del refinanciamiento (% del nuevo préstamo)",
    repairs: "Costo estimado de reparaciones", buyerPct: "Regla del inversionista comprador (% del ARV)", fee: "Tu cuota objetivo", contract: "Tu precio de contrato con el vendedor", earnest: "Depósito de buena fe que pones",
    s8State: "Estado", s8Place: "Condado o pueblo", s8Zip: "O escribe un código postal", s8Beds: "Recámaras", s8Costs: "Tus gastos mensuales de la vivienda (opcional)",
    zipLookup: "Buscar código postal"
  },
  groups: {
    property: "La propiedad", rentCosts: "Renta y gastos mensuales", financing: "Financiamiento", flip: "Si la vendes en vez de rentarla",
    buy: "Compra", rehabG: "Remodelación", refi: "Refinanciamiento", rentG: "Renta", deal: "El trato", contractG: "Tu contrato", area: "Tu zona", unit: "La vivienda"
  },
  results: {
    rental: "Como renta", cashFlow: "Flujo de efectivo", capRate: "Tasa de capitalización", coc: "Rendimiento sobre efectivo", noi: "Ingreso operativo neto",
    payment: "Pago del préstamo (capital e intereses)", opex: "Gastos operativos", cashIn: "Efectivo que pones", mao: "Oferta máxima según la regla del 70%",
    flipT: "Como flip", flipProfit: "Ganancia estimada", flipRoi: "Rendimiento sobre el efectivo", flipCosts: "Gastos de mantener y vender",
    verdict: "Lo que dicen los números",
    cashInB: "Efectivo total antes de refinanciar", newLoan: "Nuevo préstamo al refinanciar", cashOut: "Efectivo que recuperas al refinanciar", cashLeft: "Efectivo que queda en el trato",
    equity: "Capital propio que queda en la propiedad", postCf: "Flujo de efectivo después de refinanciar", postCoc: "Rendimiento sobre el efectivo que queda",
    allBack: "Lo recuperas todo",
    buyerMax: "Precio máximo del inversionista", myMax: "Tu oferta más alta al vendedor", assignFee: "Cuota de cesión a tu precio de contrato",
    spread: "Cuota como % del ARV", earnestRisk: "Depósito en riesgo si no puedes cerrar ni ceder",
    fmr: "Renta Justa de Mercado de HUD", range: "Rango típico del estándar de pago (90% a 110%)", safmr: "FMR por código postal (Small Area FMR)",
    metroFmr: "FMR de toda el área metropolitana", margin: "FMR menos tus gastos", area: "Área de FMR",
    s8Pick: "Elige un estado y un condado, o escribe un código postal, para ver la Renta Justa de Mercado.",
    s8Loading: "Cargando datos de HUD…",
    s8ZipNotFound: "Ese código postal no aparece en el archivo de FMR por código postal de HUD, que solo cubre zonas metropolitanas. Elige tu estado y tu condado.",
    s8ZipBad: "Escribe un código postal de 5 dígitos.",
    s8LoadError: "No se pudo cargar el archivo de datos. Revisa tu conexión e inténtalo de nuevo.",
    s8MultiArea: "Este código postal abarca más de un área de FMR. Se muestra: {area}.",
    s8Source: "Fuente: Departamento de Vivienda y Desarrollo Urbano de EE. UU. (HUD), Rentas Justas de Mercado del año fiscal {fy}, que por lo general empieza el 1 de octubre de {start}. Algunas zonas todavía pueden usar las FMR anteriores; la autoridad de vivienda fija el estándar de pago real.",
    beds: ["Estudio (0 recámaras)", "1 recámara", "2 recámaras", "3 recámaras", "4 recámaras"]
  },
  verdicts: {
    dealCfPos: "Como renta, con estos números te quedan unos <strong>{cf} al mes</strong> después del pago del préstamo y los gastos que escribiste.",
    dealCfNeg: "Como renta, con estos números te faltan unos <strong>{cf} al mes</strong>. La renta no alcanza para el pago del préstamo y los gastos que escribiste.",
    dealCfEven: "Como renta, estos números quedan más o menos en cero, con una diferencia de unos {cf} al mes.",
    dealCoc: "Cada dólar que pones te devolvería cerca de <strong>{coc}</strong> al año en flujo de efectivo, sin contar lo que abonas al préstamo ni cambios en el valor.",
    dealMaoUnder: "El precio está <strong>{gap} por debajo</strong> de la oferta máxima de la regla del 70%, así que en papel hay margen para un flip.",
    dealMaoOver: "El precio está <strong>{gap} por encima</strong> de la oferta máxima de la regla del 70%. Quien usa esa regla para hacer flips normalmente no compraría a este precio.",
    dealFlip: "Si la vendieras después de {months} meses, la ganancia estimada del flip sería de <strong>{profit}</strong> después de los gastos de mantenerla y venderla.",
    dealFlipLoss: "Si la vendieras después de {months} meses, el flip perdería unos <strong>{profit}</strong> después de los gastos de mantenerla y venderla.",
    brrrrBack: "El refinanciamiento te devolvería <strong>todo tu efectivo</strong>, y unos {extra} más. Esa es la meta del BRRRR, pero también significa cargar un préstamo más grande.",
    brrrrLeft: "Después de refinanciar, unos <strong>{left}</strong> de tu efectivo se quedan en el trato ({pct} de lo que pusiste).",
    brrrrCfPos: "Con el nuevo préstamo, la renta te deja unos <strong>{cf} al mes</strong> después de gastos.",
    brrrrCfNeg: "Con el nuevo préstamo, a la renta le faltan unos <strong>{cf} al mes</strong>. Un LTV más bajo, más renta o un precio menor cambiarían eso.",
    wsOk: "Tu precio de contrato está dentro de tu oferta más alta. Si cedes el contrato al precio máximo del inversionista, tu cuota sería de unos <strong>{fee}</strong>.",
    wsOver: "Tu precio de contrato está <strong>{gap} por encima</strong> de tu oferta más alta. Un inversionista con esta regla te dejaría una cuota de unos {fee}, menos de lo que buscas.",
    wsNeg: "Tu precio de contrato es más alto de lo que pagaría un inversionista con esta regla, así que no queda cuota. A este precio los números no salen.",
    s8Margin: "Si la renta aprobada fuera igual a la FMR, quedaría unos <strong>{m} al mes</strong> {dir} de tus gastos. La autoridad de vivienda fija la renta real según su estándar de pago y lo que se cobra por viviendas parecidas.",
    above: "por encima", below: "por debajo"
  },
  glossary: {
    arv: { t: "ARV", d: "Valor después de reparaciones (after-repair value). Lo que debería valer la propiedad ya arreglada, normalmente según ventas recientes de casas parecidas en la zona." },
    ltv: { t: "LTV", d: "Relación préstamo-valor (loan-to-value). El monto del préstamo dividido entre el valor de la propiedad. Un préstamo al 75% sobre una casa de $200,000 es de $150,000." },
    caprate: { t: "tasa de capitalización", d: "El ingreso operativo neto de un año dividido entre el costo o el valor de la propiedad. No toma en cuenta el préstamo, así que sirve para comparar propiedades por igual." },
    coc: { t: "rendimiento sobre efectivo", d: "Tu flujo de efectivo anual dividido entre el efectivo que de verdad pusiste (cash-on-cash). Muestra cuánto rinde tu propio dinero." },
    noi: { t: "ingreso operativo neto", d: "La renta menos los gastos de operación, como impuestos, seguro, desocupación, administración y reparaciones, antes del pago del préstamo (NOI)." },
    cashflow: { t: "flujo de efectivo", d: "Lo que queda de la renta cada mes después de todos los gastos y del pago del préstamo. Puede ser negativo." },
    equity: { t: "capital propio", d: "La parte de la propiedad que es tuya: su valor menos lo que todavía debes (en inglés, equity)." },
    cashout: { t: "refinanciamiento con retiro de efectivo", d: "Cambiar tu préstamo por uno más grande, basado en el valor actual de la propiedad, y quedarte con la diferencia en efectivo (cash-out refinance)." },
    refinance: { t: "refinanciar", d: "Pagar tu préstamo actual con uno nuevo, a menudo con otra tasa, otro plazo u otro monto." },
    seasoning: { t: "periodo de espera", d: "El tiempo que un prestamista quiere que hayas tenido la propiedad antes de prestarte sobre el nuevo valor, más alto (seasoning). Cada prestamista pone sus reglas." },
    hardmoney: { t: "préstamo de dinero privado", d: "Un préstamo a corto plazo y con interés más alto de un prestamista privado, basado sobre todo en la propiedad (hard money). Se usa mucho para comprar y arreglar casas." },
    rehab: { t: "remodelación", d: "Las reparaciones y mejoras que dejan una propiedad lista para rentarse o venderse (rehab)." },
    rule70: { t: "regla del 70%", d: "Una regla práctica para los flips: no pagar más del 70% del ARV menos el costo de las reparaciones. El otro 30% cubre gastos y ganancia." },
    mao: { t: "MAO", d: "Oferta máxima permitida (maximum allowable offer). El precio más alto que todavía deja espacio para reparaciones, gastos y ganancia." },
    closing: { t: "gastos de cierre", d: "Los cargos que se pagan al cerrar una compra o un préstamo, como título, prestamista, registro y abogado." },
    vacancy: { t: "desocupación", d: "El tiempo que una vivienda en renta pasa vacía. Las calculadoras apartan un porcentaje de la renta para eso." },
    househack: { t: "house hacking", d: "Vivir en una parte de la propiedad, como un lado de un dúplex, y rentar el resto para bajar lo que te cuesta la vivienda." },
    wholesaling: { t: "wholesaling", d: "Poner una propiedad bajo contrato y luego vender tu derecho a comprarla a otro comprador, normalmente por una cuota, sin comprar tú la propiedad." },
    assignment: { t: "cesión", d: "Pasar tus derechos de un contrato de compra a otro comprador (assignment). Solo se puede si el contrato lo permite." },
    assignfee: { t: "cuota de cesión", d: "Lo que te paga el nuevo comprador por quedarse con tu contrato de compra (assignment fee)." },
    earnest: { t: "depósito de buena fe", d: "Un depósito que pone el comprador para mostrar que va en serio (earnest money). El contrato dice cuándo se devuelve o se pierde." },
    doubleclose: { t: "doble cierre", d: "Dos ventas seguidas: le compras al vendedor y le vendes a tu comprador, a menudo el mismo día, en lugar de ceder el contrato (double close)." },
    endbuyer: { t: "comprador final", d: "El inversionista que de verdad compra y cierra la propiedad en un trato de wholesaling." },
    voucher: { t: "vale", d: "Un vale de elección de vivienda (Housing Choice Voucher o Sección 8). Paga parte de la renta de un inquilino en una vivienda privada." },
    pha: { t: "autoridad de vivienda", d: "La agencia local de vivienda pública (PHA) que maneja el programa de vales, fija los estándares de pago e inspecciona las viviendas." },
    hap: { t: "contrato HAP", d: "Contrato de pagos de asistencia para la vivienda (Housing Assistance Payments). El acuerdo entre el arrendador y la autoridad de vivienda por la parte de la renta que esta paga." },
    fmr: { t: "Renta Justa de Mercado", d: "La estimación anual de HUD de la renta típica, con servicios, de viviendas modestas en una zona, según el número de recámaras (FMR)." },
    safmr: { t: "FMR por código postal", d: "Rentas Justas de Mercado fijadas por código postal dentro de las zonas metropolitanas, para que los barrios más caros y los más baratos tengan cifras distintas (Small Area FMR)." },
    paystd: { t: "estándar de pago", d: "La cantidad que usa la autoridad de vivienda para calcular su parte de la renta. Normalmente se fija entre el 90% y el 110% de la FMR." },
    rentreason: { t: "renta razonable", d: "La revisión que hace la autoridad de vivienda para confirmar que tu renta va de acuerdo con viviendas parecidas sin asistencia en la zona." },
    inspection: { t: "inspección", d: "La revisión de la autoridad de vivienda para confirmar que la vivienda cumple las normas de salud y seguridad, antes y durante el contrato." },
    tenantshare: { t: "parte del inquilino", d: "La parte de la renta que paga el inquilino, por lo general cerca del 30% de su ingreso ajustado. La autoridad de vivienda paga el resto." },
    mls: { t: "MLS", d: "Servicio de listado múltiple. Una base de datos que usan los agentes para compartir casas en venta en una zona." },
    probate: { t: "sucesión (probate)", d: "El proceso judicial para liquidar la herencia de una persona tras su muerte, incluido quién hereda la propiedad." },
    llc: { t: "LLC", d: "Compañía de responsabilidad limitada. Una entidad comercial creada bajo la ley estatal que puede tener propiedades separada de sus dueños." },
    dueonsale: { t: "cláusula de vencimiento anticipado", d: "Una condición de la hipoteca que permite al prestamista exigir el pago total si la propiedad se vende o transfiere." },
    taxlien: { t: "gravamen fiscal", d: "Un derecho legal sobre una propiedad por impuestos prediales no pagados. En algunos estados se vende a inversionistas como certificado." },
    taxdeed: { t: "escritura fiscal", d: "Una escritura emitida después de vender una propiedad por impuestos no pagados. Puede no dar un título limpio o asegurable." },
    redemption: { t: "periodo de rescate", d: "El tiempo en que el dueño, y a veces otros, puede pagar lo adeudado para conservar o recuperar la propiedad tras una venta fiscal." },
  },
  hub: {
    title: "Calculadoras de bienes raíces: haz tú mismo las cuentas",
    desc: "Calculadoras de rentas, flips, BRRRR, wholesaling y Sección 8 con resultados claros, y tasas hipotecarias en vivo. Sin registro ni llamadas de venta.",
    h1: "Haz tú mismo las cuentas.",
    intro: "Calculadoras y guías, por tema.",
    all: "Todo", filterLabel: "Filtrar por tema",
    niches: { realestate: "Bienes raíces", financing: "Financiamiento", dropshipping: "Dropshipping", sidebusiness: "Negocios extra", basics: "Conceptos básicos de inversión" },
    groupRE: "Bienes raíces",
    cards: {
      deal: { t: "Calculadora de tratos", d: "Revisa una renta o un flip: flujo de efectivo, tasa de capitalización, rendimiento y la regla del 70%." },
      brrrr: { t: "Estrategia BRRRR", d: "Comprar, remodelar, rentar, refinanciar y repetir. Mira cuánto efectivo podría devolverte un refinanciamiento." },
      wholesaling: { t: "Guía de wholesaling", d: "Cómo funciona el wholesaling, con una calculadora de oferta máxima y cuota de cesión." },
      section8: { t: "Guía de Sección 8", d: "Cómo funcionan los vales para arrendadores, con la Renta Justa de Mercado de HUD por condado o código postal." },
      sourcing: { t: "Cómo encontrar tratos", d: "Dónde encuentran propiedades los inversionistas." },
      llc: { t: "Guía de LLC", d: "Lo que una LLC hace y no hace por una propiedad en renta." },
      taxdeeds: { t: "Escrituras y gravámenes fiscales", d: "Cómo funcionan las subastas por impuestos y sus riesgos." },
      mortgage: { t: "Lo básico de las hipotecas" },
      credit: { t: "Puntaje de crédito" },
      ratesbasic: { t: "Cómo leer las tasas de interés" },
      dsbasics: { t: "Lo básico del dropshipping" },
      dsproducts: { t: "Cómo encontrar productos" },
      dsmargins: { t: "Márgenes y comisiones" },
      sideideas: { t: "Ideas de negocios extra" },
      sidecosts: { t: "Costos para empezar" },
      budget: { t: "Presupuesto" },
      compound: { t: "Crecimiento compuesto" },
      risk: { t: "Riesgo y diversificación" }
    },
    request: {
      h: "¿Qué está vendiendo tu gurú?",
      sub: "Cuéntanos qué curso o “secreto” está promocionando. Crearemos la herramienta para que hagas tú mismo las cuentas.",
      claim: "¿Qué vende o qué promete?",
      topic: "Tema", topicAny: "Elige un tema (opcional)",
      topics: { realestate: "Bienes raíces", financing: "Financiamiento", dropshipping: "Dropshipping", other: "Otro" },
      email: "Correo electrónico", emailOpt: "(opcional, si quieres saber cuándo esté listo)",
      send: "Enviar", sending: "Enviando…",
      ok: "¡Gracias! Recibimos tu sugerencia.",
      errClaim: "Primero cuéntanos qué está vendiendo.",
      errEmail: "Ese correo no parece correcto. Corrígelo o déjalo en blanco.",
      errSend: "Algo salió mal. Inténtalo más tarde.",
      off: "Las sugerencias aún no están abiertas. Vuelve pronto.",
      noscript: "Para enviar necesitas tener JavaScript activado."
    }
  },
  pages: {
    deal: {
      title: "Calculadora de tratos: renta y flip en 60 segundos",
      desc: "Ingresa precio y renta para ver flujo de efectivo, tasa de capitalización y retorno, con revisión de flip y veredicto claro. Sin registro.",
      crumb: "Calculadora de tratos",
      h1: "Calculadora de tratos",
      lead: "Revisa si una casa funciona para rentar o para un flip.",
      keyPoints: ["Ingresa precio, remodelación, valor y renta para ver los números.", "Mira flujo de efectivo, tasa de capitalización y rendimiento de una renta.", "Revisa un flip con la regla del 70%.", "Carga un ejemplo y luego prueba tus propios números."],
      intro: "Haz las cuentas de una casa antes de ofertar. Escribe el precio, la renta y los gastos, y mira si funciona para rentar o para un flip. Es para quien esté viendo su primera o su quinta propiedad y quiera entender los números, no solo confiar en la hoja de cálculo de alguien más.",
      howto: [
        "Empieza con uno de los ejemplos de abajo, o pulsa “Probar con mis números”.",
        "Escribe el precio, el presupuesto de {{rehab}}, el {{arv}} y la renta que esperas.",
        "Llena impuestos, seguro y los demás gastos. Elige tu estado más abajo para ver una tasa típica de impuestos a la propiedad ahí.",
        "Ajusta el financiamiento: enganche, tasa y plazo. Pon 100% de enganche si compras en efectivo.",
        "Lee los resultados y el resumen en palabras sencillas, y luego cambia un número a la vez para ver cuál pesa más."
      ],
      examples: [
        { id: "maya", name: "Maya", title: "Maya, enfermera de urgencias en Ohio con $15 mil ahorrados",
          story: "Maya trabaja de noche en un hospital cerca de Dayton y tiene unos $15,000 ahorrados. Está viendo una casita de dos recámaras en $78,000 que necesita pintura y un calentador de agua nuevo. Un banco local le presta con 15% de enganche. Quiere saber si la renta cubriría todo, incluido un colchón para {{vacancy}} y reparaciones.",
          v: null, state: "OH" },
        { id: "luisana", name: "Luis y Ana", title: "Luis y Ana, haciendo house hacking con un dúplex en Texas",
          story: "Luis maneja para una empresa de entregas y Ana es asistente dental en San Antonio. Quieren hacer {{househack}}: comprar un dúplex de $300,000 con un préstamo de enganche bajo, vivir en un lado y rentar el otro en $1,400. Aquí un flujo negativo no es una pérdida en el sentido de siempre. Es más o menos lo que les costaría vivir ahí, así que lo comparan con los $1,650 que pagan de renta hoy.",
          v: null, state: "TX" },
        { id: "derek", name: "Derek", title: "Derek, contratista en Indiana pensando en un flip",
          story: "Derek hace remodelaciones en las afueras de Indianápolis. Encontró una casa anticuada de tres recámaras en $120,000 y cree que con $35,000 de trabajo valdría unos $205,000. Está decidiendo si venderla o quedársela para rentar, así que revisa las dos opciones y la {{rule70}}.",
          v: null, state: "IN" }
      ],
      guide: [
        { tier: "free", h: "Primero, el flujo de efectivo", b: "El {{cashflow}} es la renta que queda después de todos los gastos y del pago del préstamo. Apartar dinero para {{vacancy}}, reparaciones y administración, aunque pienses hacerlo tú, mantiene la estimación honesta." },
        { tier: "free", h: "Tasa de capitalización vs. rendimiento sobre efectivo", b: "La {{caprate}} compara el {{noi}} con lo que cuesta la propiedad, como si pagaras en efectivo. El {{coc}} mira tu efectivo real y tu préstamo. Un trato puede tener buena tasa de capitalización y un rendimiento flojo si el préstamo sale caro." },
        { tier: "free", h: "La regla del 70% para flips", b: "La {{rule70}} es un filtro rápido: {{arv}} × 70% menos reparaciones. Deja cerca de un 30% para {{closing}}, gastos de mantener, gastos de venta y ganancia. Es un punto de partida, no una ley." },
        { tier: "free", h: "Dónde fallan las estimaciones", b: "Lo que más se calcula mal son los presupuestos de remodelación, las rentas demasiado optimistas y los impuestos que suben después de una venta. Revisa rentas y ventas recientes de la zona, y pide cotizaciones antes de confiar en un número." }
      ],
      faq: [
        { q: "¿Qué es un buen rendimiento sobre efectivo?", a: "No hay un número correcto para todos. Depende de tus metas, la zona y el riesgo. La calculadora te da el número para que compares tratos entre sí." },
        { q: "¿Cómo se calcula aquí la tasa de capitalización?", a: "El ingreso operativo neto de un año dividido entre el precio de compra más la remodelación. El pago del préstamo se deja fuera a propósito." },
        { q: "¿Incluye la revalorización o beneficios fiscales?", a: "No. Solo mira el efectivo que entra y sale, para que sea más fácil comparar tratos sin adivinar el futuro." }
      ],
      terms: null
    },
    brrrr: {
      title: "Calculadora BRRRR: cuánto efectivo recuperas al refinanciar",
      desc: "Calcula comprar, remodelar, rentar, refinanciar y repetir: efectivo que queda, lo que recuperas al refinanciar y flujo después, con veredicto claro.",
      crumb: "Estrategia BRRRR",
      h1: "Estrategia BRRRR",
      lead: "Mira cuánto efectivo podría devolverte un refinanciamiento.",
      keyPoints: ["BRRRR: comprar, remodelar, rentar, refinanciar y repetir.", "Mira cuánto efectivo podría devolverte un refinanciamiento.", "Mira el flujo de efectivo después de refinanciar.", "Prueba un valor más bajo para ver qué tan sensible es el plan."],
      intro: "BRRRR viene del inglés buy, rehab, rent, refinance, repeat: comprar, remodelar, rentar, refinanciar y repetir. Compras una casa que necesita trabajo, la arreglas, la rentas y luego la {{refinance|refinancias}} con base en el nuevo valor para sacar parte de tu efectivo y usarlo en la siguiente. Esta página es para quien ya oyó el término y quiere ver cómo se mueven los números de verdad.",
      howto: [
        "Carga un ejemplo o pulsa “Probar con mis números”.",
        "Escribe la compra, el presupuesto de {{rehab}} y cuánto tardará el trabajo. Si usas un {{hardmoney}}, pon qué parte del precio cubre.",
        "Escribe el {{arv}} y las condiciones del refinanciamiento, incluido el {{ltv}} que te podría ofrecer un prestamista.",
        "Agrega la renta y los gastos mensuales, y luego lee cuánto efectivo queda en el trato y el flujo después de refinanciar.",
        "Prueba con un ARV o un LTV más bajos para ver qué tan sensible es el plan."
      ],
      examples: [
        { id: "keisha", name: "Keisha", title: "Keisha, cartera del servicio postal en Tennessee",
          story: "Keisha lleva doce años repartiendo correo en Memphis y ha ahorrado unos $50,000. Encontró una casa de tres recámaras muy gastada en $85,000. Un prestamista a corto plazo le cubre el 90% del precio al 11% de interés mientras ella invierte unos $30,000 en techo, pisos y cocina nuevos. Espera que después valga cerca de $150,000 y se rente en $1,450.",
          v: null, state: "TN" },
        { id: "tompriya", name: "Tom y Priya", title: "Tom y Priya, pagando en efectivo en Pensilvania",
          story: "Tom es maestro de preparatoria y Priya es farmacéutica en las afueras de Pittsburgh. Van a comprar en efectivo una casa de $110,000 y meterle $45,000 en cinco meses. Un prestamista les dijo que podría refinanciar al 70% del nuevo valor. Quieren saber cuánto efectivo recuperarían y cuánto dejaría la renta después.",
          v: null, state: "PA" }
      ],
      guide: [
        { tier: "free", h: "Comprar y remodelar", b: "El BRRRR empieza con una propiedad comprada por debajo de lo que valdrá ya arreglada. Muchos inversionistas usan efectivo o un {{hardmoney}} a corto plazo, porque algunos prestamistas tradicionales no prestan sobre una casa que necesita mucho trabajo." },
        { tier: "free", h: "Rentar", b: "Tener un inquilino importa porque muchos prestamistas revisan el contrato y la renta para decidir cuánto prestar sobre una propiedad en renta." },
        { tier: "free", h: "Refinanciar", b: "Un {{cashout}} cambia el primer préstamo por uno nuevo basado en el {{arv}} tasado. Los prestamistas suelen limitar el préstamo a cierto {{ltv}}, a menudo entre 70% y 75% en propiedades de inversión, y muchos piden primero un {{seasoning}}. La tasación puede salir más baja de lo que esperabas." },
        { tier: "free", h: "Repetir, con cuidado", b: "El efectivo que recuperas puede ir al siguiente trato, pero cada refinanciamiento también significa un préstamo y un pago mensual más grandes. El {{equity}} que dejas en la propiedad es un colchón si bajan los valores o las rentas." }
      ],
      faq: [
        { q: "¿Qué significa “efectivo que queda en el trato”?", a: "Todo lo que gastaste para comprar, arreglar y mantener la propiedad, menos el efectivo que te devuelve el refinanciamiento. Si es cero o menos, recuperaste todo tu efectivo." },
        { q: "¿Qué LTV debo usar?", a: "El que un prestamista te haya cotizado de verdad. Si no tienes cotización, prueba varios valores y mira cuánto cambia el resultado." },
        { q: "¿El BRRRR es arriesgado?", a: "Puede serlo. El plan depende de la tasación, de que la remodelación no se pase del presupuesto y de las tasas cuando refinancies. Haz las cuentas con supuestos prudentes." }
      ],
      terms: null
    },
    wholesaling: {
      title: "Calculadora de wholesaling: tu oferta máxima y comisión",
      desc: "Entiende cómo funciona el wholesaling y calcula tu oferta máxima y tu comisión de cesión en palabras sencillas. Sin registro ni llamadas de venta.",
      crumb: "Guía de wholesaling",
      h1: "Guía de wholesaling",
      lead: "Mira tu oferta máxima y la cuota que deja un trato.",
      keyPoints: ["Un mayorista pone una propiedad bajo contrato y luego cede el contrato por una comisión.", "Encuentra tu oferta máxima y la comisión que deja un trato.", "Sé claro con los vendedores sobre la cesión.", "Las reglas varían según el estado."],
      intro: "El {{wholesaling}} consiste en poner una propiedad bajo contrato con un vendedor y luego pasarle ese contrato a un inversionista a cambio de una cuota, en lugar de comprar tú la casa. Muchas veces lo venden como una forma de empezar sin dinero. Esta guía explica cómo funciona de verdad, dónde sale mal y cómo revisar si un trato deja espacio para todos.",
      notice: "Algunos estados regulan el wholesaling o exigen una licencia de bienes raíces para parte o todo el proceso, y las reglas cambian. Revisa las reglas vigentes de tu estado, por ejemplo con la comisión de bienes raíces de tu estado, antes de anunciar una propiedad que no es tuya.",
      howto: [
        "Carga un ejemplo o pulsa “Probar con mis números”.",
        "Escribe el {{arv}} y un estimado honesto de las reparaciones.",
        "Pon la regla que usan tus inversionistas compradores. Muchos usan la {{rule70}}; algunos pagan más en mercados competidos.",
        "Escribe la cuota que buscas y el precio que acordaste con el vendedor.",
        "Revisa si tu precio de contrato cabe debajo de tu {{mao}} y cuánto {{earnest}} tendrías en riesgo."
      ],
      examples: [
        { id: "jordan", name: "Jordan", title: "Jordan, conductor de rideshare de medio tiempo en Georgia",
          story: "Jordan maneja para una app de viajes en Atlanta y está aprendiendo wholesaling en sus ratos libres. Un dueño jubilado quiere vender una casa que necesita unos $45,000 de trabajo. Casas parecidas ya arregladas se venden en unos $240,000. Jordan tiene la casa bajo contrato en $108,000 con $1,000 de {{earnest}}, y los inversionistas que conoce compran al 70% del ARV menos reparaciones.",
          v: null, state: "GA" },
        { id: "rosa", name: "Rosa", title: "Rosa, revisando un trato en Arizona",
          story: "Rosa trabaja en un centro de llamadas en Phoenix. Acordó $215,000 con un vendedor cuya casa necesita $60,000 de trabajo y podría valer $380,000. En su zona los compradores pagan hasta el 75% del ARV menos reparaciones. Quiere una cuota de $12,000 y descubre si los números dejan espacio para eso.",
          v: null, state: "AZ" }
      ],
      guide: [
        { tier: "free", h: "Cómo funciona un trato de wholesaling", b: "Firmas un contrato de compra con un vendedor. Después, o haces una {{assignment}} del contrato a un {{endbuyer}} a cambio de una {{assignfee}}, o haces un {{doubleclose}}. El comprador final pone el dinero y cierra la compra." },
        { tier: "free", h: "De dónde sale la cuota", b: "Tu cuota es la diferencia entre lo que acordaste pagarle al vendedor y lo que pagará un inversionista. Los inversionistas calculan hacia atrás a partir del {{arv}} y las reparaciones, así que el {{mao}} marca tu techo." },
        { tier: "free", h: "Habla claro con los vendedores", b: "Dile al vendedor sin rodeos que podrías ceder el contrato o venderlo a otro comprador. Asegúrate de que el contrato permita la cesión y pon solo un {{earnest}} que puedas darte el lujo de perder." },
        { tier: "free", h: "Las reglas cambian según el estado", b: "Algunos estados regulan el wholesaling o piden licencia, sobre todo para anunciar una propiedad que todavía no es tuya. Revisa las reglas vigentes de tu estado antes de empezar." }
      ],
      faq: [
        { q: "¿El wholesaling es legal?", a: "Depende del estado y de cómo se haga. Algunos estados lo regulan o piden licencia. Revisa las reglas vigentes de tu estado y habla con un abogado de bienes raíces de tu zona." },
        { q: "¿Qué es el MAO en wholesaling?", a: "La oferta máxima permitida: el precio más alto que puedes acordar con un vendedor y aun así dejar espacio para los gastos y la ganancia del inversionista, más tu cuota." },
        { q: "¿Qué pasa con mi depósito de buena fe?", a: "Depende del contrato. Si no puedes cerrar ni ceder y el contrato no te protege, podrías perderlo." }
      ],
      terms: null
    },
    section8: {
      title: "Calculadora de renta Sección 8: renta HUD por zona",
      desc: "Consulta la Renta Justa de Mercado de HUD por condado o código postal y recámaras, con una guía sencilla de Sección 8 para arrendadores. Sin registro.",
      crumb: "Guía de Sección 8",
      h1: "Guía de Sección 8",
      lead: "Consulta la renta justa de mercado de HUD por condado o código postal.",
      keyPoints: ["Consulta la Renta Justa de Mercado de HUD por condado o código postal.", "El inquilino paga parte de la renta; la autoridad de vivienda paga el resto.", "La unidad debe pasar la inspección y la aprobación de la renta.", "Tú sigues evaluando a los inquilinos."],
      intro: "El programa de vales de elección de vivienda, conocido como Sección 8, ayuda a familias a pagar la renta en viviendas privadas. Una {{pha}} local paga parte de la renta directamente al arrendador. Esta guía es para dueños y futuros arrendadores que quieren entender cómo funciona y cómo se ven las rentas en su zona.",
      howto: [
        "Carga un ejemplo o pulsa “Probar con mis números”.",
        "Elige tu estado y luego tu condado o pueblo. O escribe un código postal.",
        "Elige el número de recámaras.",
        "Lee la {{fmr}} y el rango típico del {{paystd}}. En zonas metropolitanas, el código postal también muestra la {{safmr}}.",
        "Si quieres, escribe tus gastos mensuales para comparar. La renta real la decide la autoridad de vivienda."
      ],
      examples: [
        { id: "denise", name: "Denise", title: "Denise, maestra jubilada en Ohio",
          story: "Denise heredó la casa de tres recámaras de su tía en el condado de Cuyahoga. Entre impuestos, seguro y mantenimiento, tenerla le cuesta unos $1,150 al mes. Un vecino le renta a personas con vales, y Denise quiere ver qué nivel de renta usa HUD para tres recámaras ahí.",
          v: null },
        { id: "andre", name: "Andre", title: "Andre, supervisor de almacén en Texas",
          story: "Andre tiene un condominio de dos recámaras en el condado de Harris y se va a mudar. Entre hipoteca, HOA y seguro paga unos $1,300 al mes. Está pensando si rentarlo y quiere entender primero los números de Sección 8.",
          v: null }
      ],
      guide: [
        { tier: "free", h: "Cómo funciona el dinero", b: "El inquilino normalmente paga cerca del 30% de su ingreso ajustado para la renta. La {{pha}} paga el resto, hasta su {{paystd}}, directamente a ti mediante un {{hap}}. Esa es la {{tenantshare}} y la parte de la autoridad de vivienda." },
        { tier: "free", h: "La Renta Justa de Mercado", b: "Cada año HUD publica la {{fmr}} por zona y número de recámaras. Las autoridades de vivienda suelen fijar el estándar de pago entre el 90% y el 110% de esa cifra. Algunas zonas metropolitanas usan la {{safmr}}." },
        { tier: "free", h: "Inspección y aprobación de la renta", b: "Antes de que empiece el contrato, la vivienda tiene que pasar una {{inspection}} y la renta tiene que pasar la revisión de {{rentreason}}: debe ir de acuerdo con viviendas parecidas de la zona. Las reparaciones que salgan en la inspección se tienen que hacer." },
        { tier: "free", h: "Tú sigues eligiendo al inquilino", b: "Tú eliges a tu inquilino y lo evalúas igual que a cualquier otro. Algunos estados y ciudades no permiten rechazar a alguien por usar un {{voucher}}, así que revisa las reglas de tu zona." }
      ],
      faq: [
        { q: "¿Voy a recibir la Renta Justa de Mercado completa?", a: "No necesariamente. La autoridad de vivienda aprueba una renta según su estándar de pago y lo que se cobra por viviendas parecidas. La FMR es un punto de referencia." },
        { q: "¿Quién paga qué?", a: "El inquilino paga su parte, a menudo cerca del 30% de su ingreso ajustado, y la autoridad de vivienda te paga el resto cada mes según el contrato HAP." },
        { q: "¿De dónde salen estos datos?", a: "De las Rentas Justas de Mercado que publica HUD. El año fiscal aparece debajo del resultado, con un enlace a los datos de HUD." }
      ],
      terms: null
    },
    disclaimer: {
      title: "Aviso legal: solo educativo, no es asesoría financiera",
      desc: "Las calculadoras, guías y simuladores de Courseless Labs son solo educativos y no son asesoría financiera, legal, fiscal ni de inversión.",
      h1: "Aviso legal",
      sections: [
        { h: "Educación, no asesoría", b: "Todo lo que hay en este sitio, incluidos nuestros simuladores, calculadoras, guías y ejemplos, es solo educativo. No es asesoría financiera, legal, fiscal ni de inversión, ni una recomendación para comprar, vender o conservar ninguna propiedad o inversión." },
        { h: "Estimaciones, no garantías", b: "Los resultados de las calculadoras son estimaciones basadas en los números que escribes y en supuestos sencillos. Los resultados reales dependen de muchas cosas que las calculadoras no saben. No prometemos resultados ni rendimientos." },
        { h: "Los datos pueden no estar al día", b: "Mostramos datos públicos, como las Rentas Justas de Mercado de HUD y las estimaciones de la Oficina del Censo, con su fuente y su año. Los datos y las leyes cambian según el estado y con el tiempo, y quizá no actualicemos cada cifra de inmediato." },
        { h: "Los ejemplos son ficticios", b: "Las personas de nuestros ejemplos son ficticias, inspiradas en casos comunes. Cualquier parecido con personas reales es coincidencia." },
        { h: "Habla con un profesional", b: "Antes de tomar una decisión, consulta a un profesional con licencia, como un abogado de bienes raíces, un profesional de impuestos o un asesor financiero con licencia en tu estado." }
      ]
    },
    terms: {
      title: "Términos de uso | Courseless Labs",
      desc: "Los términos, en lenguaje sencillo, para usar el sitio, las calculadoras y las guías de Courseless Labs.",
      h1: "Términos de uso",
      sections: [
        { h: "Uso del sitio", b: "Puedes usar nuestros recursos para tu propio aprendizaje. Por favor, no copies el sitio ni revendas su contenido." },
        { h: "Sin asesoría", b: "El sitio es solo educativo y no es asesoría financiera, legal, fiscal ni de inversión. Lee nuestro <a href=\"/disclaimer/\">aviso legal</a>." },
        { h: "Sin garantía", b: "El sitio y sus calculadoras se ofrecen “tal cual”. Intentamos que sean precisos, pero no garantizamos que estén completos, al día o libres de errores." },
        { h: "Límite de responsabilidad", b: "En la medida en que la ley lo permita, Courseless Labs no se hace responsable de pérdidas ni de decisiones tomadas con base en este sitio." },
        { h: "Enlaces a otros sitios", b: "Enlazamos a otros sitios, como HUD e Instagram. No los controlamos y se rigen por sus propios términos." },
        { h: "Cambios", b: "Podemos actualizar estos términos. La fecha de abajo muestra la versión más reciente." }
      ]
    },
    privacy: {
      title: "Privacidad: tus números se quedan en tu navegador",
      desc: "Cómo maneja Courseless Labs la privacidad: las calculadoras funcionan en tu navegador y nada de lo que escribes en ellas se guarda ni se nos envía.",
      h1: "Privacidad",
      sections: [
        { h: "Las calculadoras funcionan en tu navegador", b: "Todo lo que escribes en nuestras calculadoras se queda en tu navegador. No lo guardamos ni lo enviamos a ninguna parte." },
        { h: "Lo que guardamos en tu dispositivo", b: "Guardamos una sola cosa en el almacenamiento local de tu navegador: el idioma que elegiste, para que el sitio lo recuerde. Puedes borrarlo cuando quieras desde la configuración del navegador." },
        { h: "Archivos de datos", b: "Cuando consultas las Rentas Justas de Mercado, tu navegador descarga de nuestro sitio un archivo de datos públicos para ese estado o rango de códigos postales. Como cualquier visita a una página, el proveedor de hospedaje puede registrarla." },
        { h: "Hospedaje", b: "Este sitio está hospedado en GitHub Pages. GitHub puede recopilar información técnica, como direcciones IP, para operar y proteger el servicio. Consulta la declaración de privacidad de GitHub para más detalles." },
        { h: "Sin rastreadores ni contenido incrustado", b: "No usamos analítica, anuncios, cookies, píxeles de rastreo ni contenido incrustado de terceros. Nuestras fuentes tipográficas se sirven desde nuestro propio sitio. Los enlaces a Instagram y otros sitios solo te llevan ahí si haces clic." },
        { h: "Formulario de sugerencias", b: "Si envías una sugerencia a través del formulario “¿Qué está vendiendo tu gurú?”, el mensaje y el correo opcional se envían mediante un servicio de formularios de terceros (FormSubmit) a nuestra bandeja de entrada, y se usan solo para leer las sugerencias y, si dejaste tu correo, avisarte cuando la herramienta esté disponible." },
        { h: "Avisos de paquetes", b: "Si decides dejar un correo en la página de Paquetes, se envía junto con el nombre del paquete mediante el mismo servicio de formularios de terceros (FormSubmit) a nuestra bandeja de entrada, y se usa solo para avisarte cuando ese paquete esté disponible. El correo es opcional." },
        { h: "Preguntas", b: "Escríbenos por <a href=\"https://www.instagram.com/courselesslabs/\" rel=\"noopener\">Instagram</a>. Agregaremos un correo de contacto después de la revisión legal." }
      ]
    },
    legalUpdated: "Última actualización: 16 de diciembre de 2026"
  },

  ui2: {
    keyPoints: "Puntos clave", readMore: "Leer más", hubCalc: "Calculadora", hubGuide: "Guía",
    navPacks: "Paquetes",
    trackerTitle: "Registro de prospectos",
    trackerIntro: "Lleva una lista sencilla de prospectos. Se guarda solo en este navegador.",
    trAddress: "Dirección o prospecto", trSource: "Fuente", trStatus: "Estado", trNotes: "Notas", trAdd: "Agregar", trRemove: "Quitar", trEmpty: "Aún no hay prospectos.",
    trStatuses: ["Nuevo", "Contactado", "En conversación", "Oferta hecha", "Descartado"],
    trSources: ["Recorrer en auto", "Agente / MLS", "Mayorista", "Correo directo", "Sucesión", "Listado vencido", "Otro"],
    packCardLink: "Ver los paquetes",
    stepsTitle: "Pasos"
  },
  guides: {
    sourcing: {
      title: "Cómo encontrar propiedades para invertir: guía de sourcing",
      desc: "Seis formas de encontrar propiedades, de recorrer barrios a sucesiones, con pros y contras honestos, y un registro sencillo que queda en tu navegador.",
      crumb: "Cómo encontrar tratos", h1: "Cómo encontrar tratos",
      lead: "Dónde encuentran propiedades los inversionistas y cuánto cuesta cada camino.",
      keyPoints: ["Elige una o dos fuentes y trabájalas cada semana.", "Cada fuente cambia el equilibrio entre dinero, tiempo y competencia.", "Anota cada prospecto y da seguimiento con cortesía.", "Haz las cuentas antes de hacer una oferta."],
      intro: "Un “trato” suele ser una propiedad que puedes comprar a un precio que deja margen para reparaciones, costos y ganancia o flujo de efectivo. Los buenos tratos rara vez se publican a ese precio, así que los inversionistas buscan en varios lugares. Cada fuente cambia el equilibrio entre dinero, tiempo y competencia.",
      sections: [
        { h: "Recorrer barrios en auto", b: "Recorres barrios en auto o a pie y anotas casas que parecen vacías o descuidadas: patios crecidos, ventanas tapiadas, correo acumulado. Luego buscas al dueño y lo contactas. <strong>Pros:</strong> es barato y ves la propiedad tú mismo. <strong>Contras:</strong> es lento, muchos dueños no tienen interés, y debes respetar las reglas locales sobre contactar personas y entrar a propiedad ajena." },
        { h: "MLS y agentes", b: "El {{mls}} es donde los agentes publican casas en venta. Un agente con experiencia con inversionistas puede crear alertas y señalar bajas de precio. <strong>Pros:</strong> información clara, fotos y declaraciones, además de financiamiento e inspecciones normales. <strong>Contras:</strong> es donde hay más competencia, así que los grandes descuentos son raros. Fíjate en los días en el mercado y las rebajas." },
        { h: "Mayoristas (wholesalers)", b: "Un mayorista pone una propiedad bajo contrato y vende ese contrato a un inversionista por una comisión. <strong>Pros:</strong> los tratos pueden llegarte, a veces por debajo del precio de mercado. <strong>Contras:</strong> la comisión va incluida en el precio, las fotos pueden ocultar problemas y suele haber poco tiempo para inspeccionar. Haz siempre tus propias cuentas y revisa el contrato. Mira la <a href=\"/resources/wholesaling/\">guía de wholesaling</a>." },
        { h: "Correo directo", b: "Envías cartas o postales a dueños de una lista, como dueños que no viven en la propiedad, dueños desde hace muchos años o propiedades con infracciones. <strong>Pros:</strong> eliges a quién llegar y puedes repetirlo. <strong>Contras:</strong> el costo por carta se acumula, las respuestas suelen ser pocas, y las llamadas y mensajes de marketing están regulados, así que revisa las reglas antes de llamar." },
        { h: "Sucesiones (probate)", b: "Cuando alguien fallece, su propiedad puede pasar por {{probate}}, el proceso judicial para liquidar la herencia. A veces los herederos quieren vender rápido. <strong>Pros:</strong> menos competencia que en el mercado abierto. <strong>Contras:</strong> tiempos lentos en el tribunal, varios herederos que deben estar de acuerdo, y se trata de familias en duelo, así que sé respetuoso y nunca presiones a nadie. Las reglas cambian según el estado." },
        { h: "Listados vencidos", b: "Un listado vencido es una casa que estuvo publicada con un agente pero no se vendió antes de que terminara el contrato. <strong>Pros:</strong> el dueño ya demostró que quiere vender. <strong>Contras:</strong> el dueño puede tener un precio poco realista o estar cansado de ofertas, y el acceso a estos datos suele venir de un agente o un servicio pagado." }
      ],
      steps: [
        "Elige una o dos fuentes que se ajusten a tu tiempo y presupuesto, y trabájalas cada semana.",
        "Anota cada prospecto en el registro de abajo con su fuente y estado.",
        "Da seguimiento con cortesía. La mayoría de los tratos salen del seguimiento, no del primer contacto.",
        "Haz las cuentas con la <a href=\"/resources/deal-calculator/\">calculadora de tratos</a> antes de hacer una oferta.",
        "Observa qué fuente realmente produce tratos y deja las que no."
      ],
      faq: [
        { q: "¿Qué fuente es mejor para principiantes?", a: "No hay una sola mejor fuente. Muchos principiantes empiezan con un agente y el MLS porque la información es clara, y agregan una fuente de bajo costo como recorrer barrios." },
        { q: "¿Es legal contactar a los dueños directamente?", a: "Por lo general sí, pero las reglas sobre llamadas, mensajes, correo y tocar puertas varían según el lugar. Revisa las reglas locales, respeta a quien pida no ser contactado y nunca engañes sobre quién eres." },
        { q: "¿El registro envía mis prospectos a algún lado?", a: "No. El registro se guarda solo en tu navegador. Si borras los datos del navegador, se elimina." }
      ]
    },
    llc: {
      title: "LLC en bienes raíces: cuándo ayuda y cuándo no",
      desc: "Lo básico de las LLC para arrendadores: cuándo ayuda, cuándo no, el vencimiento anticipado, por qué el seguro va primero y qué preguntar a un CPA.",
      crumb: "Lo básico de las LLC", h1: "Lo básico de las LLC",
      lead: "Qué hace y qué no hace una LLC por una propiedad en renta.",
      keyPoints: ["Una LLC puede ayudar a separar una renta de tus finanzas personales.", "No sustituye al seguro.", "Pasar una propiedad hipotecada a una LLC puede activar el vencimiento anticipado.", "Habla primero con un CPA o un abogado."],
      notice: "Información general, no asesoría legal ni fiscal. Las reglas de LLC, impuestos y préstamos varían según el estado y el prestamista. Habla con un CPA o un abogado antes de formar o transferir algo.",
      intro: "Una {{llc}} es una entidad comercial creada bajo la ley estatal. Algunos arrendadores tienen sus rentas en una LLC para separar la propiedad de sus finanzas personales. Puede ayudar en algunas situaciones y servir de poco en otras, y no reemplaza un buen seguro.",
      sections: [
        { h: "Cuándo puede ayudar una LLC", b: "Una LLC puede mantener los contratos, la cuenta bancaria y los registros de la propiedad separados de los tuyos, lo que puede ordenar la contabilidad. Si se crea y se maneja correctamente, puede ayudar a limitar tu responsabilidad personal por algunos reclamos relacionados con la propiedad. También puede facilitar tener socios." },
        { h: "Cuándo una LLC no ayuda mucho", b: "Una LLC no te protege de tu propia negligencia, y no impide que un prestamista pida una garantía personal, algo común en préstamos pequeños. La protección se puede perder si mezclas dinero personal y del negocio o no presentas los informes requeridos. También suma costos: tarifas estatales, informes anuales y, según el estado, impuestos o cargos adicionales." },
        { h: "El seguro va primero", b: "El seguro de responsabilidad, como una póliza para arrendadores y quizá una póliza paraguas, suele ser la primera protección de una renta. Una LLC es, como mucho, una segunda capa. Habla con un agente de seguros sobre la cobertura adecuada según cómo esté la propiedad." },
        { h: "La cláusula de vencimiento anticipado", b: "La mayoría de las hipotecas tienen una cláusula {{dueonsale}} que permite al prestamista exigir el pago total si la propiedad se transfiere. Una ley federal permite aplicarla, con algunas excepciones, como ciertas transferencias a un fideicomiso en vida donde el prestatario sigue siendo beneficiario. Pasar una propiedad hipotecada a una LLC no está claramente cubierto por esas excepciones. Algunos prestamistas no actúan, pero otros sí pueden. Pregunta a tu prestamista por escrito y consulta a un abogado antes de transferir." },
        { h: "Financiamiento e impuestos", b: "Los préstamos a una LLC pueden tener tasas, enganches o requisitos distintos a los préstamos a una persona, y algunos prestamistas no prestan a una LLC nueva. Los impuestos dependen de cómo esté configurada la LLC y de cuántos dueños tenga. Un CPA puede explicarte qué aplica en tu caso." },
        { h: "Habla con un CPA o un abogado", b: "Antes de formar una LLC o pasar una propiedad a una, pregunta: ¿Cuánto cuesta formarla y mantenerla en mi estado? ¿Cómo pagará impuestos? ¿Mi prestamista o mi aseguradora tendrán problema con la transferencia? ¿Qué seguro debo tener de todos modos?" }
      ],
      faq: [
        { q: "¿Necesito una LLC para tener una renta?", a: "No. Muchos arrendadores tienen rentas a su nombre y se apoyan en el seguro. Si una LLC conviene depende de tu situación, tu estado y tu prestamista." },
        { q: "¿Puedo pasar mi renta hipotecada a una LLC?", a: "Puedes intentarlo, pero la cláusula de vencimiento anticipado puede permitir al prestamista exigir el pago del préstamo. Pregunta primero al prestamista y a un abogado." },
        { q: "¿Una LLC reemplaza al seguro?", a: "No. El seguro suele ser la primera protección. Una LLC no lo sustituye." }
      ]
    },
    taxdeeds: {
      title: "Escrituras y gravámenes fiscales: subastas y riesgos",
      desc: "Cómo funcionan las subastas de escrituras y gravámenes fiscales, riesgos como título, rescate y ocupación, y pasos de debida diligencia. Varía por estado.",
      crumb: "Escrituras y gravámenes", h1: "Escrituras y gravámenes fiscales",
      lead: "Cómo funcionan las ventas fiscales, qué puede salir mal y qué revisar primero.",
      keyPoints: ["Las ventas de gravámenes venden la deuda; las de escrituras venden la propiedad.", "Los periodos de rescate pueden retrasar la propiedad o la posesión.", "Los problemas de título y los ocupantes son riesgos comunes.", "Las reglas varían por estado y condado; haz tu debida diligencia."],
      notice: "Información general, no asesoría legal. Las reglas de ventas fiscales, periodos de rescate y plazos varían mucho según el estado y el condado. Revisa las reglas del condado y consulta a un abogado local o a una compañía de títulos antes de ofertar.",
      intro: "Cuando el dueño de una propiedad no paga los impuestos prediales, el gobierno local puede terminar vendiendo la deuda fiscal o la propiedad para recuperarlos. Son subastas públicas, a menudo en línea. Pueden parecer baratas, pero los riesgos son reales.",
      sections: [
        { h: "Gravamen fiscal vs. escritura fiscal", b: "En una venta de {{taxlien}}, compras un certificado por los impuestos no pagados. No eres dueño de la propiedad. Si el dueño paga los impuestos más intereses y costos dentro del plazo permitido, recuperas tu dinero con el interés que marca la ley. Si no, más adelante podrías iniciar un proceso para obtener la escritura, según el estado. En una venta de {{taxdeed}}, se vende la propiedad misma, normalmente después de los avisos y plazos requeridos." },
        { h: "Cómo funcionan las subastas", b: "Los condados publican una lista de propiedades o gravámenes antes de la venta, con fecha, reglas de depósito y plazos de pago. Las ofertas pueden subir el precio o, en ventas de gravámenes, bajar la tasa de interés. Los ganadores suelen tener que pagar rápido, a menudo con cheque de caja o transferencia, y algunas ventas son finales, sin periodo de inspección." },
        { h: "Riesgo: periodos de rescate", b: "Los dueños, y a veces otras personas con interés en la propiedad, pueden tener un periodo de {{redemption}} para pagar lo adeudado y conservar o recuperar la propiedad. En algunos lugares solo se puede rescatar antes de la venta; en otros hay un periodo después. Hasta que termine, quizá no puedas tomar posesión, asegurar ni mejorar la propiedad con seguridad." },
        { h: "Riesgo: problemas de título", b: "Una escritura fiscal no siempre da un título limpio y asegurable. Algunos gravámenes, como ciertos gravámenes del gobierno, pueden sobrevivir, y errores en los avisos pueden hacer que se impugne la venta. Muchos compradores necesitan una acción judicial para sanear el título antes de que una compañía lo asegure o alguien compre la propiedad. Eso toma tiempo y dinero." },
        { h: "Riesgo: estado y ocupación", b: "Muchas veces no puedes entrar antes de ofertar, así que la propiedad puede necesitar reparaciones grandes. También puede estar ocupada por el dueño o por inquilinos. Sacar a los ocupantes normalmente requiere un proceso legal, que toma tiempo y debe seguir la ley local." },
        { h: "Pasos de debida diligencia", b: "Consigue la lista del condado y lee sus reglas de venta. Revisa las reglas de rescate de ese estado. Busca el título o contrata una compañía de títulos para ver otros gravámenes. Busca la propiedad en los mapas del tasador del condado y mírala desde la calle sin entrar. Calcula reparaciones y otros costos, fija una oferta máxima y respétala. Reserva dinero extra para trabajo legal, limpieza y tiempo." }
      ],
      faq: [
        { q: "¿Las propiedades de ventas fiscales siempre son baratas?", a: "No. Las ofertas pueden subir el precio, y las reparaciones, costos legales, gravámenes y el tiempo pueden borrar el descuento." },
        { q: "¿Soy dueño justo después de ganar?", a: "No siempre. Los derechos de rescate, el papeleo y los problemas de título pueden retrasar la propiedad o la posesión. Las reglas varían por estado." },
        { q: "¿Debo buscar ayuda profesional?", a: "Para temas de título y legales, sí. Un abogado inmobiliario local o una compañía de títulos puede revisar una propiedad antes o después de una venta." }
      ]
    }
  },
  packs: {
    title: "Paquetes opcionales: hojas y listas de tratos desde $2.47",
    desc: "Tres niveles opcionales de hojas de cálculo y listas ya preparadas: Inicial $2.47, Kit $5.97, Completo $9.97. Pago único, sin suscripción.",
    h1: "Paquetes",
    lead: "Archivos opcionales ya preparados que te ahorran tiempo.",
    intro: "Cada calculadora y guía de este sitio funciona completa, sin registro. Los paquetes son para quien prefiere empezar con una hoja de cálculo o lista terminada.",
    compare: "Los gurús suelen juntar cosas así en “bóvedas” de $97+ y llamarlo un sistema, a veces con hojas de cálculo mediocres. El nuestro empieza en $2.47, y la hoja de verdad hace las cuentas.",
    priceNote: "Pago único. Sin suscripción.",
    inside: "Qué incluye", notTitle: "Qué no es",
    notify: "Próximamente — avísame",
    emailLabel: "Correo", emailOpt: "(opcional)",
    emailHelp: "Solo si quieres un correo cuando este paquete esté disponible. Déjalo vacío si solo quieres ver los detalles.",
    send: "Avísame",
    ok: "Gracias. Si dejaste un correo, te avisaremos cuando esté disponible.",
    okNoEmail: "Anotado. No se envió nada porque no escribiste un correo.",
    errEmail: "Ese correo no parece válido.",
    errSend: "No se pudo enviar ahora. Inténtalo más tarde.",
    items: [
      { id: "starter", name: "Inicial", price: "$2.47", tag: "Nivel 1",
        d: "La hoja de análisis de tratos, lista para usar.",
        inside: ["Hoja de análisis de tratos con pestañas de renta, flip y BRRRR", "Flujo de efectivo, tasa de capitalización, rendimiento sobre efectivo y la regla del 70%", "Notas en palabras sencillas sobre cada dato"],
        not: ["No es un curso", "Sin coaching ni llamadas", "No es asesoría financiera"] },
      { id: "toolkit", name: "Kit", price: "$5.97", tag: "Nivel 2",
        d: "Todo lo del nivel Inicial, más archivos para encontrar tratos y hacer debida diligencia.",
        inside: ["Todo lo del nivel Inicial", "Guiones y registro para encontrar tratos: borradores corteses de contacto, seguimientos y una hoja de registro de prospectos", "Listas de debida diligencia para escrituras fiscales y tratos de wholesaling"],
        not: ["No es un curso", "Sin coaching ni llamadas", "No incluye listas de prospectos", "No es asesoría legal"] },
      { id: "everything", name: "Completo", price: "$9.97", tag: "Nivel 3",
        d: "Todo lo del Kit, más el kit para arrendadores.",
        inside: ["Todo lo del Kit", "Kit para arrendadores: lista para evaluar inquilinos, lista de inspección de entrada y salida, registro de rentas"],
        not: ["No es un curso", "Sin coaching ni llamadas", "No incluye formularios legales de tu estado"] }
    ],
    whyH: "Por qué cobramos algo",
    why: "Las herramientas siguen siendo gratis. Los paquetes son ahorradores de tiempo opcionales para quien quiere un archivo terminado. Sin “mastermind”, y nada en este sitio cuesta más de $10. Si un paquete no te sirve, no lo necesitas.",
    cards: {
      deal: { t: "¿Lo quieres como hoja de cálculo ya preparada?", p: "Inicial · $2.47", tier: "starter" },
      brrrr: { t: "¿Quieres los números BRRRR en una hoja de cálculo?", p: "Inicial · $2.47", tier: "starter" },
      section8: { t: "¿Quieres los números del trato en una hoja ya preparada?", p: "Inicial · $2.47", tier: "starter" },
      sourcing: { t: "¿Quieres borradores de contacto y una hoja de registro?", p: "Kit · $5.97", tier: "toolkit" },
      wholesaling: { t: "¿Quieres una lista de debida diligencia para wholesaling?", p: "Kit · $5.97", tier: "toolkit" },
      taxdeeds: { t: "¿Quieres una lista de debida diligencia para ventas fiscales?", p: "Kit · $5.97", tier: "toolkit" },
      llc: { t: "¿Quieres plantillas para arrendadores listas para usar?", p: "Completo · $9.97", tier: "everything" }
    },
    cardNote: "Opcional. Todo lo de esta página sigue siendo gratis.",
    cardLink: "Ver paquetes"
  }

};
if (typeof module === "object" && module.exports) module.exports = L;
else { root.CL_I18N = root.CL_I18N || {}; root.CL_I18N.es = L; }
})(typeof window !== "undefined" ? window : this);
