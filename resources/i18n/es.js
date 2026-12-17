/* Courseless Labs resources: textos en español. Mismas claves que en.js. */
(function (root) {
var L = {
 "code": "es",
 "name": "Español",
 "locale": "es-US",
 "ui": {
  "skip": "Saltar al contenido",
  "navResources": "Recursos",
  "navCurb": "Curb Appeal",
  "navInstagram": "Instagram",
  "navLabel": "Principal",
  "langLabel": "Idioma",
  "crumbResources": "Recursos",
  "footerTag": "Sé tu propio gurú.",
  "footerLinks": "Enlaces",
  "footerDisclaimer": "Aviso legal",
  "footerTerms": "Términos",
  "footerPrivacy": "Privacidad",
  "free": "Gratis",
  "eyebrowHub": "Recursos",
  "comingSoon": "Próximamente",
  "soonTag": "Pronto",
  "open": "Abrir",
  "tagCalculator": "Calculadora",
  "tagGuide": "Guía",
  "tagData": "Datos de HUD",
  "howToTitle": "Cómo usarla",
  "examplesTitle": "Ejemplos de la vida real",
  "examplesNote": "Estas personas son ficticias, inspiradas en casos comunes. Sus números son ejemplos realistas, no cotizaciones ni predicciones.",
  "loadExample": "Cargar los números de {name}",
  "loaded": "Se cargaron los números de {name} en la calculadora.",
  "tryMine": "Probar con mis números",
  "exampleChip": "Ejemplo: {name}",
  "tryMineDone": "Se borró el ejemplo. Escribe tus propios números.",
  "calcTitle": "Calculadora",
  "resultsTitle": "Resultados",
  "areaTitle": "Cómo se ve esto en tu estado",
  "areaIntro": "Elige un estado para ver datos públicos de ese lugar. Es contexto educativo, no un consejo ni una recomendación.",
  "stateLabel": "Estado",
  "statePick": "Elige un estado",
  "stMedValue": "Valor mediano de una vivienda",
  "stMedRent": "Renta bruta mediana",
  "stTaxRate": "Tasa típica de impuesto a la propiedad",
  "stTaxRateNote": "Impuestos inmobiliarios medianos pagados divididos entre el valor mediano de la vivienda. Lo que pagarías depende de tu condado, tu ciudad y el valor tasado.",
  "stSource": "Fuente: Oficina del Censo de EE. UU., Encuesta sobre la Comunidad Estadounidense (ACS), estimaciones de 1 año de 2025 (tablas B25077, B25064, B25103).",
  "useTaxRate": "Calcular mis impuestos con esta tasa",
  "needPrice": "Escribe un precio de compra para ver los resultados.",
  "needArv": "Escribe el ARV para ver los resultados.",
  "usedTaxRate": "Impuestos a la propiedad: {amount} al año ({rate} del precio de compra).",
  "guideTitle": "La guía",
  "faqTitle": "Preguntas frecuentes",
  "glossaryTitle": "Glosario",
  "glossaryIntro": "Toca un término subrayado (o pulsa Enter sobre él) en cualquier parte de la página para ver qué significa.",
  "close": "Cerrar",
  "disclaimerTitle": "Importante",
  "disclaimer": "Contenido solo educativo. No es asesoría financiera, legal, fiscal ni de inversión. Los números son estimaciones; las leyes y los datos varían según el estado y cambian con el tiempo. Consulta a un profesional con licencia antes de tomar decisiones.",
  "disclaimerSmall": "Estimación solo educativa. No es asesoría financiera, legal, fiscal ni de inversión.",
  "perMonth": "/mes",
  "perYear": "/año",
  "na": "n/d",
  "templateNote": "Plantilla pendiente de revisión legal. Esta página es un borrador en lenguaje sencillo y todavía no la ha revisado un abogado.",
  "backToResources": "Todos los recursos"
 },
 "fields": {
  "price": "Precio de compra",
  "closingPct": "Gastos de cierre (% del precio)",
  "rehab": "Presupuesto de remodelación",
  "arv": "Valor después de reparaciones (ARV)",
  "rent": "Renta mensual",
  "taxesYear": "Impuestos a la propiedad al año",
  "insuranceYear": "Seguro al año",
  "vacancyPct": "Desocupación (% de la renta)",
  "managementPct": "Administración (% de la renta)",
  "repairsPct": "Reparaciones y mantenimiento (% de la renta)",
  "otherMonthly": "Otros gastos mensuales (HOA, servicios, seguro hipotecario)",
  "downPct": "Enganche (% del precio)",
  "ratePct": "Tasa de interés (%)",
  "termYears": "Plazo del préstamo (años)",
  "holdMonths": "Meses hasta vender (flip)",
  "sellingPct": "Gastos de venta (% del ARV)",
  "shortLoanPct": "Préstamo a corto plazo (% del precio, 0 si pagas en efectivo)",
  "shortRatePct": "Tasa del préstamo a corto plazo (%, solo intereses)",
  "rehabMonths": "Meses para remodelar y rentar",
  "holdingMonthly": "Gastos mensuales mientras remodelas",
  "ltvPct": "Préstamo sobre valor al refinanciar (% del ARV)",
  "refiRatePct": "Tasa del refinanciamiento (%)",
  "refiTermYears": "Plazo del refinanciamiento (años)",
  "refiCostPct": "Gastos del refinanciamiento (% del nuevo préstamo)",
  "repairs": "Costo estimado de reparaciones",
  "buyerPct": "Regla del inversionista comprador (% del ARV)",
  "fee": "Tu cuota objetivo",
  "contract": "Tu precio de contrato con el vendedor",
  "earnest": "Depósito de buena fe que pones",
  "s8State": "Estado",
  "s8Place": "Condado o pueblo",
  "s8Zip": "O escribe un código postal",
  "s8Beds": "Recámaras",
  "s8Costs": "Tus gastos mensuales de la vivienda (opcional)",
  "zipLookup": "Buscar código postal"
 },
 "groups": {
  "property": "La propiedad",
  "rentCosts": "Renta y gastos mensuales",
  "financing": "Financiamiento",
  "flip": "Si la vendes en vez de rentarla",
  "buy": "Compra",
  "rehabG": "Remodelación",
  "refi": "Refinanciamiento",
  "rentG": "Renta",
  "deal": "El trato",
  "contractG": "Tu contrato",
  "area": "Tu zona",
  "unit": "La vivienda"
 },
 "results": {
  "rental": "Como renta",
  "cashFlow": "Flujo de efectivo",
  "capRate": "Tasa de capitalización",
  "coc": "Rendimiento sobre efectivo",
  "noi": "Ingreso operativo neto",
  "payment": "Pago del préstamo (capital e intereses)",
  "opex": "Gastos operativos",
  "cashIn": "Efectivo que pones",
  "mao": "Oferta máxima según la regla del 70%",
  "flipT": "Como flip",
  "flipProfit": "Ganancia estimada",
  "flipRoi": "Rendimiento sobre el efectivo",
  "flipCosts": "Gastos de mantener y vender",
  "verdict": "Lo que dicen los números",
  "cashInB": "Efectivo total antes de refinanciar",
  "newLoan": "Nuevo préstamo al refinanciar",
  "cashOut": "Efectivo que recuperas al refinanciar",
  "cashLeft": "Efectivo que queda en el trato",
  "equity": "Capital propio que queda en la propiedad",
  "postCf": "Flujo de efectivo después de refinanciar",
  "postCoc": "Rendimiento sobre el efectivo que queda",
  "allBack": "Lo recuperas todo",
  "buyerMax": "Precio máximo del inversionista",
  "myMax": "Tu oferta más alta al vendedor",
  "assignFee": "Cuota de cesión a tu precio de contrato",
  "spread": "Cuota como % del ARV",
  "earnestRisk": "Depósito en riesgo si no puedes cerrar ni ceder",
  "fmr": "Renta Justa de Mercado de HUD",
  "range": "Rango típico del estándar de pago (90% a 110%)",
  "safmr": "FMR por código postal (Small Area FMR)",
  "metroFmr": "FMR de toda el área metropolitana",
  "margin": "FMR menos tus gastos",
  "area": "Área de FMR",
  "s8Pick": "Elige un estado y un condado, o escribe un código postal, para ver la Renta Justa de Mercado.",
  "s8Loading": "Cargando datos de HUD…",
  "s8ZipNotFound": "Ese código postal no aparece en el archivo de FMR por código postal de HUD, que solo cubre zonas metropolitanas. Elige tu estado y tu condado.",
  "s8ZipBad": "Escribe un código postal de 5 dígitos.",
  "s8LoadError": "No se pudo cargar el archivo de datos. Revisa tu conexión e inténtalo de nuevo.",
  "s8MultiArea": "Este código postal abarca más de un área de FMR. Se muestra: {area}.",
  "s8Source": "Fuente: Departamento de Vivienda y Desarrollo Urbano de EE. UU. (HUD), Rentas Justas de Mercado del año fiscal {fy}, que por lo general empieza el 1 de octubre de {start}. Algunas zonas todavía pueden usar las FMR anteriores; la autoridad de vivienda fija el estándar de pago real.",
  "beds": [
   "Estudio (0 recámaras)",
   "1 recámara",
   "2 recámaras",
   "3 recámaras",
   "4 recámaras"
  ]
 },
 "verdicts": {
  "dealCfPos": "Como renta, con estos números te quedan unos <strong>{cf} al mes</strong> después del pago del préstamo y los gastos que escribiste.",
  "dealCfNeg": "Como renta, con estos números te faltan unos <strong>{cf} al mes</strong>. La renta no alcanza para el pago del préstamo y los gastos que escribiste.",
  "dealCfEven": "Como renta, estos números quedan más o menos en cero, con una diferencia de unos {cf} al mes.",
  "dealCoc": "Cada dólar que pones te devolvería cerca de <strong>{coc}</strong> al año en flujo de efectivo, sin contar lo que abonas al préstamo ni cambios en el valor.",
  "dealMaoUnder": "El precio está <strong>{gap} por debajo</strong> de la oferta máxima de la regla del 70%, así que en papel hay margen para un flip.",
  "dealMaoOver": "El precio está <strong>{gap} por encima</strong> de la oferta máxima de la regla del 70%. Quien usa esa regla para hacer flips normalmente no compraría a este precio.",
  "dealFlip": "Si la vendieras después de {months} meses, la ganancia estimada del flip sería de <strong>{profit}</strong> después de los gastos de mantenerla y venderla.",
  "dealFlipLoss": "Si la vendieras después de {months} meses, el flip perdería unos <strong>{profit}</strong> después de los gastos de mantenerla y venderla.",
  "brrrrBack": "El refinanciamiento te devolvería <strong>todo tu efectivo</strong>, y unos {extra} más. Esa es la meta del BRRRR, pero también significa cargar un préstamo más grande.",
  "brrrrLeft": "Después de refinanciar, unos <strong>{left}</strong> de tu efectivo se quedan en el trato ({pct} de lo que pusiste).",
  "brrrrCfPos": "Con el nuevo préstamo, la renta te deja unos <strong>{cf} al mes</strong> después de gastos.",
  "brrrrCfNeg": "Con el nuevo préstamo, a la renta le faltan unos <strong>{cf} al mes</strong>. Un LTV más bajo, más renta o un precio menor cambiarían eso.",
  "wsOk": "Tu precio de contrato está dentro de tu oferta más alta. Si cedes el contrato al precio máximo del inversionista, tu cuota sería de unos <strong>{fee}</strong>.",
  "wsOver": "Tu precio de contrato está <strong>{gap} por encima</strong> de tu oferta más alta. Un inversionista con esta regla te dejaría una cuota de unos {fee}, menos de lo que buscas.",
  "wsNeg": "Tu precio de contrato es más alto de lo que pagaría un inversionista con esta regla, así que no queda cuota. A este precio los números no salen.",
  "s8Margin": "Si la renta aprobada fuera igual a la FMR, quedaría unos <strong>{m} al mes</strong> {dir} de tus gastos. La autoridad de vivienda fija la renta real según su estándar de pago y lo que se cobra por viviendas parecidas.",
  "above": "por encima",
  "below": "por debajo"
 },
 "glossary": {
  "arv": {
   "t": "ARV",
   "d": "Valor después de reparaciones (after-repair value). Lo que debería valer la propiedad ya arreglada, normalmente según ventas recientes de casas parecidas en la zona."
  },
  "ltv": {
   "t": "LTV",
   "d": "Relación préstamo-valor (loan-to-value). El monto del préstamo dividido entre el valor de la propiedad. Un préstamo al 75% sobre una casa de $200,000 es de $150,000."
  },
  "caprate": {
   "t": "tasa de capitalización",
   "d": "El ingreso operativo neto de un año dividido entre el costo o el valor de la propiedad. No toma en cuenta el préstamo, así que sirve para comparar propiedades por igual."
  },
  "coc": {
   "t": "rendimiento sobre efectivo",
   "d": "Tu flujo de efectivo anual dividido entre el efectivo que de verdad pusiste (cash-on-cash). Muestra cuánto rinde tu propio dinero."
  },
  "noi": {
   "t": "ingreso operativo neto",
   "d": "La renta menos los gastos de operación, como impuestos, seguro, desocupación, administración y reparaciones, antes del pago del préstamo (NOI)."
  },
  "cashflow": {
   "t": "flujo de efectivo",
   "d": "Lo que queda de la renta cada mes después de todos los gastos y del pago del préstamo. Puede ser negativo."
  },
  "equity": {
   "t": "capital propio",
   "d": "La parte de la propiedad que es tuya: su valor menos lo que todavía debes (en inglés, equity)."
  },
  "cashout": {
   "t": "refinanciamiento con retiro de efectivo",
   "d": "Cambiar tu préstamo por uno más grande, basado en el valor actual de la propiedad, y quedarte con la diferencia en efectivo (cash-out refinance)."
  },
  "refinance": {
   "t": "refinanciar",
   "d": "Pagar tu préstamo actual con uno nuevo, a menudo con otra tasa, otro plazo u otro monto."
  },
  "seasoning": {
   "t": "periodo de espera",
   "d": "El tiempo que un prestamista quiere que hayas tenido la propiedad antes de prestarte sobre el nuevo valor, más alto (seasoning). Cada prestamista pone sus reglas."
  },
  "hardmoney": {
   "t": "préstamo de dinero privado",
   "d": "Un préstamo a corto plazo y con interés más alto de un prestamista privado, basado sobre todo en la propiedad (hard money). Se usa mucho para comprar y arreglar casas."
  },
  "rehab": {
   "t": "remodelación",
   "d": "Las reparaciones y mejoras que dejan una propiedad lista para rentarse o venderse (rehab)."
  },
  "rule70": {
   "t": "regla del 70%",
   "d": "Una regla práctica para los flips: no pagar más del 70% del ARV menos el costo de las reparaciones. El otro 30% cubre gastos y ganancia."
  },
  "mao": {
   "t": "MAO",
   "d": "Oferta máxima permitida (maximum allowable offer). El precio más alto que todavía deja espacio para reparaciones, gastos y ganancia."
  },
  "closing": {
   "t": "gastos de cierre",
   "d": "Los cargos que se pagan al cerrar una compra o un préstamo, como título, prestamista, registro y abogado."
  },
  "vacancy": {
   "t": "desocupación",
   "d": "El tiempo que una vivienda en renta pasa vacía. Las calculadoras apartan un porcentaje de la renta para eso."
  },
  "househack": {
   "t": "house hacking",
   "d": "Vivir en una parte de la propiedad, como un lado de un dúplex, y rentar el resto para bajar lo que te cuesta la vivienda."
  },
  "wholesaling": {
   "t": "wholesaling",
   "d": "Poner una propiedad bajo contrato y luego vender tu derecho a comprarla a otro comprador, normalmente por una cuota, sin comprar tú la propiedad."
  },
  "assignment": {
   "t": "cesión",
   "d": "Pasar tus derechos de un contrato de compra a otro comprador (assignment). Solo se puede si el contrato lo permite."
  },
  "assignfee": {
   "t": "cuota de cesión",
   "d": "Lo que te paga el nuevo comprador por quedarse con tu contrato de compra (assignment fee)."
  },
  "earnest": {
   "t": "depósito de buena fe",
   "d": "Un depósito que pone el comprador para mostrar que va en serio (earnest money). El contrato dice cuándo se devuelve o se pierde."
  },
  "doubleclose": {
   "t": "doble cierre",
   "d": "Dos ventas seguidas: le compras al vendedor y le vendes a tu comprador, a menudo el mismo día, en lugar de ceder el contrato (double close)."
  },
  "endbuyer": {
   "t": "comprador final",
   "d": "El inversionista que de verdad compra y cierra la propiedad en un trato de wholesaling."
  },
  "voucher": {
   "t": "vale",
   "d": "Un vale de elección de vivienda (Housing Choice Voucher o Sección 8). Paga parte de la renta de un inquilino en una vivienda privada."
  },
  "pha": {
   "t": "autoridad de vivienda",
   "d": "La agencia local de vivienda pública (PHA) que maneja el programa de vales, fija los estándares de pago e inspecciona las viviendas."
  },
  "hap": {
   "t": "contrato HAP",
   "d": "Contrato de pagos de asistencia para la vivienda (Housing Assistance Payments). El acuerdo entre el arrendador y la autoridad de vivienda por la parte de la renta que esta paga."
  },
  "fmr": {
   "t": "Renta Justa de Mercado",
   "d": "La estimación anual de HUD de la renta típica, con servicios, de viviendas modestas en una zona, según el número de recámaras (FMR)."
  },
  "safmr": {
   "t": "FMR por código postal",
   "d": "Rentas Justas de Mercado fijadas por código postal dentro de las zonas metropolitanas, para que los barrios más caros y los más baratos tengan cifras distintas (Small Area FMR)."
  },
  "paystd": {
   "t": "estándar de pago",
   "d": "La cantidad que usa la autoridad de vivienda para calcular su parte de la renta. Normalmente se fija entre el 90% y el 110% de la FMR."
  },
  "rentreason": {
   "t": "renta razonable",
   "d": "La revisión que hace la autoridad de vivienda para confirmar que tu renta va de acuerdo con viviendas parecidas sin asistencia en la zona."
  },
  "inspection": {
   "t": "inspección",
   "d": "La revisión de la autoridad de vivienda para confirmar que la vivienda cumple las normas de salud y seguridad, antes y durante el contrato."
  },
  "tenantshare": {
   "t": "parte del inquilino",
   "d": "La parte de la renta que paga el inquilino, por lo general cerca del 30% de su ingreso ajustado. La autoridad de vivienda paga el resto."
  },
  "mls": {
   "t": "MLS",
   "d": "Servicio de listado múltiple. Una base de datos que usan los agentes para compartir casas en venta en una zona."
  },
  "probate": {
   "t": "sucesión (probate)",
   "d": "El proceso judicial para liquidar la herencia de una persona tras su muerte, incluido quién hereda la propiedad."
  },
  "llc": {
   "t": "LLC",
   "d": "Compañía de responsabilidad limitada. Una entidad comercial creada bajo la ley estatal que puede tener propiedades separada de sus dueños."
  },
  "dueonsale": {
   "t": "cláusula de vencimiento anticipado",
   "d": "Una condición de la hipoteca que permite al prestamista exigir el pago total si la propiedad se vende o transfiere."
  },
  "taxlien": {
   "t": "gravamen fiscal",
   "d": "Un derecho legal sobre una propiedad por impuestos prediales no pagados. En algunos estados se vende a inversionistas como certificado."
  },
  "taxdeed": {
   "t": "escritura fiscal",
   "d": "Una escritura emitida después de vender una propiedad por impuestos no pagados. Puede no dar un título limpio o asegurable."
  },
  "redemption": {
   "t": "periodo de rescate",
   "d": "El tiempo en que el dueño, y a veces otros, puede pagar lo adeudado para conservar o recuperar la propiedad tras una venta fiscal."
  }
 },
 "hub": {
  "title": "Calculadoras de bienes raíces: haz tú mismo las cuentas",
  "desc": "Calculadoras de rentas, flips, BRRRR, wholesaling y Sección 8 con resultados claros, y tasas hipotecarias en vivo. Sin registro ni llamadas de venta.",
  "h1": "Haz tú mismo las cuentas.",
  "intro": "Calculadoras y guías, por tema.",
  "all": "Todo",
  "filterLabel": "Filtrar por tema",
  "niches": {
   "realestate": "Bienes raíces",
   "financing": "Financiamiento",
   "dropshipping": "Dropshipping",
   "sidebusiness": "Negocios extra",
   "basics": "Conceptos básicos de inversión"
  },
  "groupRE": "Bienes raíces",
  "cards": {
   "deal": {
    "t": "Calculadora de tratos",
    "d": "Revisa una renta o un flip: flujo de efectivo, tasa de capitalización, rendimiento y la regla del 70%."
   },
   "brrrr": {
    "t": "Estrategia BRRRR",
    "d": "Comprar, remodelar, rentar, refinanciar y repetir. Mira cuánto efectivo podría devolverte un refinanciamiento."
   },
   "wholesaling": {
    "t": "Guía de wholesaling",
    "d": "Cómo funciona el wholesaling, con una calculadora de oferta máxima y cuota de cesión."
   },
   "section8": {
    "t": "Guía de Sección 8",
    "d": "Cómo funcionan los vales para arrendadores, con la Renta Justa de Mercado de HUD por condado o código postal."
   },
   "sourcing": {
    "t": "Cómo encontrar tratos",
    "d": "Dónde encuentran propiedades los inversionistas."
   },
   "llc": {
    "t": "Guía de LLC",
    "d": "Lo que una LLC hace y no hace por una propiedad en renta."
   },
   "taxdeeds": {
    "t": "Escrituras y gravámenes fiscales",
    "d": "Cómo funcionan las subastas por impuestos y sus riesgos."
   },
   "mortgage": {
    "t": "Lo básico de las hipotecas"
   },
   "credit": {
    "t": "Puntaje de crédito"
   },
   "ratesbasic": {
    "t": "Cómo leer las tasas de interés"
   },
   "dsbasics": {
    "t": "Lo básico del dropshipping",
    "d": "Cómo funciona y quién se queda con una parte."
   },
   "dsproducts": {
    "t": "Cómo encontrar productos",
    "d": "Evalúa un producto con una tarjeta simple."
   },
   "dsmargins": {
    "t": "Márgenes y comisiones",
    "d": "Los costos entre la venta y tu ganancia."
   },
   "sideideas": {
    "t": "Ideas de negocios extra"
   },
   "sidecosts": {
    "t": "Costos para empezar"
   },
   "budget": {
    "t": "Presupuesto"
   },
   "compound": {
    "t": "Crecimiento compuesto"
   },
   "risk": {
    "t": "Riesgo y diversificación"
   },
   "dscalc": {
    "t": "Calculadora de ganancias de dropshipping",
    "d": "Ganancia real por pedido tras costos, comisiones, anuncios y reembolsos."
   },
   "dsflags": {
    "t": "Señales de alerta de gurús",
    "d": "Detecta una venta de curso antes de pagar."
   },
   "fincalc": {
    "t": "Calculadora de comparación de préstamos",
    "d": "Compara préstamos convencionales, FHA, DSCR y de dinero duro para una operación."
   },
   "finbasics": {
    "t": "Conceptos básicos de financiamiento",
    "d": "Cómo funcionan los préstamos para propiedades de inversión y de dónde sale el dinero."
   },
   "fintypes": {
    "t": "Tipos de préstamo",
    "d": "Convencional, FHA, DSCR, dinero duro, privado y financiamiento del vendedor."
   },
   "finopm": {
    "t": "El mito del “dinero de otros”",
    "d": "Lo que “sin dinero inicial” deja fuera y cómo el apalancamiento corta en ambos sentidos."
   },
   "finflags": {
    "t": "Señales de alerta de financiamiento",
    "d": "Socios de fondeo, acumulación de crédito y programas de fondeo pagados."
   },
  },
  "request": {
   "h": "¿Qué está vendiendo tu gurú?",
   "sub": "Cuéntanos qué curso o “secreto” está promocionando. Crearemos la herramienta para que hagas tú mismo las cuentas.",
   "claim": "¿Qué vende o qué promete?",
   "topic": "Tema",
   "topicAny": "Elige un tema (opcional)",
   "topics": {
    "realestate": "Bienes raíces",
    "financing": "Financiamiento",
    "dropshipping": "Dropshipping",
    "other": "Otro"
   },
   "email": "Correo electrónico",
   "emailOpt": "(opcional, si quieres saber cuándo esté listo)",
   "send": "Enviar",
   "sending": "Enviando…",
   "ok": "¡Gracias! Recibimos tu sugerencia.",
   "errClaim": "Primero cuéntanos qué está vendiendo.",
   "errEmail": "Ese correo no parece correcto. Corrígelo o déjalo en blanco.",
   "errSend": "Algo salió mal. Inténtalo más tarde.",
   "off": "Las sugerencias aún no están abiertas. Vuelve pronto.",
   "noscript": "Para enviar necesitas tener JavaScript activado."
  }
 },
 "pages": {
  "deal": {
   "title": "Calculadora de tratos: renta y flip en 60 segundos",
   "desc": "Ingresa precio y renta para ver flujo de efectivo, tasa de capitalización y retorno, con revisión de flip y veredicto claro. Sin registro.",
   "crumb": "Calculadora de tratos",
   "h1": "Calculadora de tratos",
   "lead": "Revisa si una casa funciona para rentar o para un flip.",
   "keyPoints": [
    "Ingresa precio, remodelación, valor y renta para ver los números.",
    "Mira flujo de efectivo, tasa de capitalización y rendimiento de una renta.",
    "Revisa un flip con la regla del 70%.",
    "Carga un ejemplo y luego prueba tus propios números."
   ],
   "intro": "Escribe precio, renta y costos para ver si una casa funciona como renta o como flip.",
   "howto": [
    "Carga un ejemplo o pulsa “Probar con mis números”.",
    "Escribe precio, {{rehab}}, {{arv}} y la renta esperada.",
    "Agrega impuestos, seguro y otros costos. Elige tu estado para ver una tasa típica.",
    "Define enganche, tasa y plazo. Usa 100% de enganche si pagas todo en efectivo.",
    "Lee los resultados y cambia un número a la vez."
   ],
   "examples": [
    {
     "id": "maya",
     "name": "Maya",
     "title": "Maya, enfermera de urgencias en Ohio con $15 mil ahorrados",
     "story": "Maya tiene unos $15,000 ahorrados y mira una casa de dos recámaras de $78,000 que necesita pintura y un calentador. Un banco ofrece 15% de enganche. ¿La renta cubrirá todo, incluida la {{vacancy}} y las reparaciones?",
     "v": null,
     "state": "OH"
    },
    {
     "id": "luisana",
     "name": "Luis y Ana",
     "title": "Luis y Ana, haciendo house hacking con un dúplex en Texas",
     "story": "Luis y Ana quieren hacer {{househack|house hacking}}: comprar un dúplex de $300,000, vivir en un lado y rentar el otro por $1,400. Comparan cualquier faltante con los $1,650 de renta que pagan hoy.",
     "v": null,
     "state": "TX"
    },
    {
     "id": "derek",
     "name": "Derek",
     "title": "Derek, contratista en Indiana pensando en un flip",
     "story": "Derek encontró una casa de tres recámaras anticuada por $120,000. Unos $35,000 de trabajo podrían hacerla valer $205,000. ¿Flip o renta? Revisa ambos y la {{rule70}}.",
     "v": null,
     "state": "IN"
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "Primero, el flujo de efectivo",
     "b": "El {{cashflow|flujo de efectivo}} es la renta que queda tras cada gasto y el pago del préstamo. Deja margen para {{vacancy}}, reparaciones y administración."
    },
    {
     "tier": "free",
     "h": "Tasa de capitalización vs. rendimiento sobre efectivo",
     "b": "La {{caprate}} compara el {{noi}} con el costo, como si pagaras en efectivo. El {{coc}} mira tu efectivo y tu préstamo. Un buen cap rate puede ocultar un cash-on-cash débil."
    },
    {
     "tier": "free",
     "h": "La regla del 70% para flips",
     "b": "La {{rule70}}: {{arv|ARV}} × 70% menos reparaciones. Deja cerca de 30% para {{closing}}, costos de mantener y vender, y ganancia."
    },
    {
     "tier": "free",
     "h": "Dónde fallan las estimaciones",
     "b": "Errores comunes: presupuestos de remodelación, rentas optimistas e impuestos que suben tras la venta. Revisa comparables y pide cotizaciones."
    }
   ],
   "faq": [
    {
     "q": "¿Qué es un buen rendimiento sobre efectivo?",
     "a": "No hay un número correcto único. Úsalo para comparar tratos."
    },
    {
     "q": "¿Cómo se calcula aquí la tasa de capitalización?",
     "a": "El ingreso operativo neto anual dividido entre el precio más la remodelación, sin contar el préstamo."
    },
    {
     "q": "¿Incluye la revalorización o beneficios fiscales?",
     "a": "No. Solo sigue el efectivo que entra y sale."
    }
   ],
   "terms": null
  },
  "brrrr": {
   "title": "Calculadora BRRRR: cuánto efectivo recuperas al refinanciar",
   "desc": "Calcula comprar, remodelar, rentar, refinanciar y repetir: efectivo que queda, lo que recuperas al refinanciar y flujo después, con veredicto claro.",
   "crumb": "Estrategia BRRRR",
   "h1": "Estrategia BRRRR",
   "lead": "Mira cuánto efectivo podría devolverte un refinanciamiento.",
   "keyPoints": [
    "BRRRR: comprar, remodelar, rentar, refinanciar y repetir.",
    "Mira cuánto efectivo podría devolverte un refinanciamiento.",
    "Mira el flujo de efectivo después de refinanciar.",
    "Prueba un valor más bajo para ver qué tan sensible es el plan."
   ],
   "intro": "BRRRR: comprar, remodelar, rentar, refinanciar, repetir. Arregla una casa, réntala y luego {{refinance}} sobre el valor mayor para sacar efectivo.",
   "howto": [
    "Carga un ejemplo o pulsa “Probar con mis números”.",
    "Escribe el precio, el presupuesto de {{rehab}} y el plazo.",
    "Escribe el {{arv}} y las condiciones del refinanciamiento, incluido el {{ltv}}.",
    "Agrega renta y gastos mensuales. Lee el efectivo que queda y el flujo.",
    "Prueba un ARV o LTV menor para poner a prueba el plan."
   ],
   "examples": [
    {
     "id": "keisha",
     "name": "Keisha",
     "title": "Keisha, cartera del servicio postal en Tennessee",
     "story": "Keisha ahorró unos $50,000 y encontró una casa de tres recámaras descuidada por $85,000. Un prestamista a corto plazo cubre el 90% mientras gasta $30,000 en reparaciones. Espera unos $150,000 después y $1,450 de renta.",
     "v": null,
     "state": "TN"
    },
    {
     "id": "tompriya",
     "name": "Tom y Priya",
     "title": "Tom y Priya, pagando en efectivo en Pensilvania",
     "story": "Tom y Priya compran una casa de $110,000 en efectivo y le invierten $45,000. Un prestamista podría refinanciar al 70% del nuevo valor. ¿Cuánto efectivo regresa?",
     "v": null,
     "state": "PA"
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "Comprar y remodelar",
     "b": "Empieza con una propiedad comprada por debajo de su valor después de reparar. Muchos usan efectivo o {{hardmoney}}."
    },
    {
     "tier": "free",
     "h": "Rentar",
     "b": "Tener un inquilino importa: muchos prestamistas revisan el contrato y la renta."
    },
    {
     "tier": "free",
     "h": "Refinanciar",
     "b": "Un refinanciamiento {{cashout}} se basa en el {{arv}} tasado. Los prestamistas suelen limitar el {{ltv}} a cerca de 70% a 75% y pueden pedir {{seasoning}}. La tasación puede salir baja."
    },
    {
     "tier": "free",
     "h": "Repetir, con cuidado",
     "b": "El efectivo recuperado puede financiar el siguiente trato, pero el nuevo préstamo y pago son mayores. El {{equity}} que dejas es tu colchón."
    }
   ],
   "faq": [
    {
     "q": "¿Qué significa “efectivo que queda en el trato”?",
     "a": "Todo lo gastado en comprar, arreglar y mantenerla, menos el efectivo que devuelve el refinanciamiento."
    },
    {
     "q": "¿Qué LTV debo usar?",
     "a": "Usa la cotización de un prestamista. Si no tienes una, prueba varios valores."
    },
    {
     "q": "¿El BRRRR es arriesgado?",
     "a": "Puede serlo. Depende de la tasación, el presupuesto de remodelación y las tasas."
    }
   ],
   "terms": null
  },
  "wholesaling": {
   "title": "Calculadora de wholesaling: tu oferta máxima y comisión",
   "desc": "Entiende cómo funciona el wholesaling y calcula tu oferta máxima y tu comisión de cesión en palabras sencillas. Sin registro ni llamadas de venta.",
   "crumb": "Guía de wholesaling",
   "h1": "Guía de wholesaling",
   "lead": "Mira tu oferta máxima y la cuota que deja un trato.",
   "keyPoints": [
    "Un mayorista pone una propiedad bajo contrato y luego cede el contrato por una comisión.",
    "Encuentra tu oferta máxima y la comisión que deja un trato.",
    "Sé claro con los vendedores sobre la cesión.",
    "Las reglas varían según el estado."
   ],
   "intro": "{{wholesaling|Wholesaling}}: pones una propiedad bajo contrato y luego pasas el contrato a un inversionista por una comisión.",
   "notice": "Algunos estados regulan el wholesaling o piden licencia, y las reglas cambian. Revisa las reglas vigentes de tu estado antes de anunciar una propiedad que no es tuya.",
   "howto": [
    "Carga un ejemplo o pulsa “Probar con mis números”.",
    "Escribe el {{arv}} y un cálculo honesto de reparaciones.",
    "Define la regla de tus compradores. Muchos usan la {{rule70}}.",
    "Escribe tu comisión objetivo y el precio del contrato.",
    "Revisa si tu precio cabe bajo tu {{mao}} y qué {{earnest}} arriesgas."
   ],
   "examples": [
    {
     "id": "jordan",
     "name": "Jordan",
     "title": "Jordan, conductor de rideshare de medio tiempo en Georgia",
     "story": "Jordan tiene bajo contrato por $108,000 una casa que necesita unos $45,000 de trabajo, con $1,000 de {{earnest}}. Las casas arregladas se venden cerca de $240,000. Los inversionistas compran al 70% del ARV menos reparaciones.",
     "v": null,
     "state": "GA"
    },
    {
     "id": "rosa",
     "name": "Rosa",
     "title": "Rosa, revisando un trato en Arizona",
     "story": "Rosa acordó $215,000 por una casa que necesita $60,000 de trabajo y podría valer $380,000. Los compradores pagan hasta 75% del ARV menos reparaciones. ¿Cabe su comisión de $12,000?",
     "v": null,
     "state": "AZ"
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "Cómo funciona un trato de wholesaling",
     "b": "Firmas un contrato con el vendedor y luego lo {{assignment|cedes}} a un {{endbuyer}} por una {{assignfee}}, o haces un {{doubleclose}}."
    },
    {
     "tier": "free",
     "h": "De dónde sale la cuota",
     "b": "Tu comisión es la diferencia entre tu precio de contrato y lo que paga un inversionista. El {{mao}} marca tu techo."
    },
    {
     "tier": "free",
     "h": "Habla claro con los vendedores",
     "b": "Dile al vendedor que podrías ceder el contrato. Asegúrate de que lo permita. Pon solo un {{earnest}} que puedas perder."
    },
    {
     "tier": "free",
     "h": "Las reglas cambian según el estado",
     "b": "Algunos estados regulan el wholesaling o piden licencia. Revisa primero las reglas de tu estado."
    }
   ],
   "faq": [
    {
     "q": "¿El wholesaling es legal?",
     "a": "Depende del estado. Algunos lo regulan o piden licencia. Revisa las reglas vigentes."
    },
    {
     "q": "¿Qué es el MAO en wholesaling?",
     "a": "La oferta máxima permitida: lo más que puedes pagar al vendedor dejando espacio para el comprador y tu comisión."
    },
    {
     "q": "¿Qué pasa con mi depósito de buena fe?",
     "a": "Depende del contrato. Podrías perderlo si no puedes cerrar ni ceder."
    }
   ],
   "terms": null
  },
  "section8": {
   "title": "Calculadora de renta Sección 8: renta HUD por zona",
   "desc": "Consulta la Renta Justa de Mercado de HUD por condado o código postal y recámaras, con una guía sencilla de Sección 8 para arrendadores. Sin registro.",
   "crumb": "Guía de Sección 8",
   "h1": "Guía de Sección 8",
   "lead": "Consulta la renta justa de mercado de HUD por condado o código postal.",
   "keyPoints": [
    "Consulta la Renta Justa de Mercado de HUD por condado o código postal.",
    "El inquilino paga parte de la renta; la autoridad de vivienda paga el resto.",
    "La unidad debe pasar la inspección y la aprobación de la renta.",
    "Tú sigues evaluando a los inquilinos."
   ],
   "intro": "La Sección 8 ayuda a familias a pagar la renta en viviendas privadas. Una {{pha}} local paga parte de la renta directamente al arrendador.",
   "howto": [
    "Carga un ejemplo o pulsa “Probar con mis números”.",
    "Elige tu estado y luego tu condado o pueblo, o escribe un código postal.",
    "Elige las recámaras.",
    "Lee la {{fmr}} y el rango del {{paystd}}.",
    "Si quieres, agrega gastos mensuales para comparar."
   ],
   "examples": [
    {
     "id": "denise",
     "name": "Denise",
     "title": "Denise, maestra jubilada en Ohio",
     "story": "Denise heredó una casa de tres recámaras en el condado de Cuyahoga. Tenerla cuesta unos $1,150 al mes. ¿Qué nivel de renta usa HUD ahí?",
     "v": null
    },
    {
     "id": "andre",
     "name": "Andre",
     "title": "Andre, supervisor de almacén en Texas",
     "story": "Andre se muda de su condominio de dos recámaras en el condado de Harris, que cuesta unos $1,300 al mes. ¿Debería rentarlo?",
     "v": null
    }
   ],
   "guide": [
    {
     "tier": "free",
     "h": "Cómo funciona el dinero",
     "b": "El inquilino normalmente paga cerca del 30% de su ingreso ajustado. La {{pha}} paga el resto, hasta su {{paystd}}, directamente a ti."
    },
    {
     "tier": "free",
     "h": "La Renta Justa de Mercado",
     "b": "HUD publica la {{fmr}} cada año por zona y recámaras. El estándar de pago suele ser del 90% al 110%."
    },
    {
     "tier": "free",
     "h": "Inspección y aprobación de la renta",
     "b": "La vivienda debe pasar una {{inspection}} y la renta la revisión de {{rentreason}}. Hay que hacer las reparaciones señaladas."
    },
    {
     "tier": "free",
     "h": "Tú sigues eligiendo al inquilino",
     "b": "Tú eliges y evalúas inquilinos como siempre. Algunos lugares prohíben rechazar a quien usa {{voucher}}; revisa las reglas locales."
    }
   ],
   "faq": [
    {
     "q": "¿Voy a recibir la Renta Justa de Mercado completa?",
     "a": "No necesariamente. La autoridad aprueba la renta según su estándar de pago y viviendas parecidas."
    },
    {
     "q": "¿Quién paga qué?",
     "a": "El inquilino paga una parte, a menudo cerca del 30% de su ingreso ajustado. La autoridad te paga el resto."
    },
    {
     "q": "¿De dónde salen estos datos?",
     "a": "De las Rentas Justas de Mercado de HUD, enlazadas bajo el resultado."
    }
   ],
   "terms": null
  },
  "disclaimer": {
   "title": "Aviso legal: solo educativo, no es asesoría financiera",
   "desc": "Las calculadoras, guías y simuladores de Courseless Labs son solo educativos y no son asesoría financiera, legal, fiscal ni de inversión.",
   "h1": "Aviso legal",
   "sections": [
    {
     "h": "Educación, no asesoría",
     "b": "Todo lo que hay en este sitio, incluidos nuestros simuladores, calculadoras, guías y ejemplos, es solo educativo. No es asesoría financiera, legal, fiscal ni de inversión, ni una recomendación para comprar, vender o conservar ninguna propiedad o inversión."
    },
    {
     "h": "Estimaciones, no garantías",
     "b": "Los resultados de las calculadoras son estimaciones basadas en los números que escribes y en supuestos sencillos. Los resultados reales dependen de muchas cosas que las calculadoras no saben. No prometemos resultados ni rendimientos."
    },
    {
     "h": "Los datos pueden no estar al día",
     "b": "Mostramos datos públicos, como las Rentas Justas de Mercado de HUD y las estimaciones de la Oficina del Censo, con su fuente y su año. Los datos y las leyes cambian según el estado y con el tiempo, y quizá no actualicemos cada cifra de inmediato."
    },
    {
     "h": "Los ejemplos son ficticios",
     "b": "Las personas de nuestros ejemplos son ficticias, inspiradas en casos comunes. Cualquier parecido con personas reales es coincidencia."
    },
    {
     "h": "Habla con un profesional",
     "b": "Antes de tomar una decisión, consulta a un profesional con licencia, como un abogado de bienes raíces, un profesional de impuestos o un asesor financiero con licencia en tu estado."
    }
   ]
  },
  "terms": {
   "title": "Términos de uso | Courseless Labs",
   "desc": "Los términos, en lenguaje sencillo, para usar el sitio, las calculadoras y las guías de Courseless Labs.",
   "h1": "Términos de uso",
   "sections": [
    {
     "h": "Uso del sitio",
     "b": "Puedes usar nuestros recursos para tu propio aprendizaje. Por favor, no copies el sitio ni revendas su contenido."
    },
    {
     "h": "Sin asesoría",
     "b": "El sitio es solo educativo y no es asesoría financiera, legal, fiscal ni de inversión. Lee nuestro <a href=\"/disclaimer/\">aviso legal</a>."
    },
    {
     "h": "Sin garantía",
     "b": "El sitio y sus calculadoras se ofrecen “tal cual”. Intentamos que sean precisos, pero no garantizamos que estén completos, al día o libres de errores."
    },
    {
     "h": "Límite de responsabilidad",
     "b": "En la medida en que la ley lo permita, Courseless Labs no se hace responsable de pérdidas ni de decisiones tomadas con base en este sitio."
    },
    {
     "h": "Enlaces a otros sitios",
     "b": "Enlazamos a otros sitios, como HUD e Instagram. No los controlamos y se rigen por sus propios términos."
    },
    {
     "h": "Cambios",
     "b": "Podemos actualizar estos términos. La fecha de abajo muestra la versión más reciente."
    }
   ]
  },
  "privacy": {
   "title": "Privacidad: tus números se quedan en tu navegador",
   "desc": "Cómo maneja Courseless Labs la privacidad: las calculadoras funcionan en tu navegador y nada de lo que escribes en ellas se guarda ni se nos envía.",
   "h1": "Privacidad",
   "sections": [
    {
     "h": "Las calculadoras funcionan en tu navegador",
     "b": "Todo lo que escribes en nuestras calculadoras se queda en tu navegador. No lo guardamos ni lo enviamos a ninguna parte."
    },
    {
     "h": "Lo que guardamos en tu dispositivo",
     "b": "Guardamos una sola cosa en el almacenamiento local de tu navegador: el idioma que elegiste, para que el sitio lo recuerde. Puedes borrarlo cuando quieras desde la configuración del navegador."
    },
    {
     "h": "Archivos de datos",
     "b": "Cuando consultas las Rentas Justas de Mercado, tu navegador descarga de nuestro sitio un archivo de datos públicos para ese estado o rango de códigos postales. Como cualquier visita a una página, el proveedor de hospedaje puede registrarla."
    },
    {
     "h": "Hospedaje",
     "b": "Este sitio está hospedado en GitHub Pages. GitHub puede recopilar información técnica, como direcciones IP, para operar y proteger el servicio. Consulta la declaración de privacidad de GitHub para más detalles."
    },
    {
     "h": "Sin rastreadores ni contenido incrustado",
     "b": "No usamos analítica, anuncios, cookies, píxeles de rastreo ni contenido incrustado de terceros. Nuestras fuentes tipográficas se sirven desde nuestro propio sitio. Los enlaces a Instagram y otros sitios solo te llevan ahí si haces clic."
    },
    {
     "h": "Formulario de sugerencias",
     "b": "Si envías una sugerencia a través del formulario “¿Qué está vendiendo tu gurú?”, el mensaje y el correo opcional se envían mediante un servicio de formularios de terceros (FormSubmit) a nuestra bandeja de entrada, y se usan solo para leer las sugerencias y, si dejaste tu correo, avisarte cuando la herramienta esté disponible."
    },
    {
     "h": "Compras de paquetes",
     "b": "Las compras de paquetes se hacen en el pago de Whop. No hay formulario de aviso en la página de Paquetes. Whop maneja tus datos de pago según su propia política de privacidad."
    },
    {
     "h": "Preguntas",
     "b": "Escríbenos por <a href=\"https://www.instagram.com/courselesslabs/\" rel=\"noopener\">Instagram</a>. Agregaremos un correo de contacto después de la revisión legal."
    }
   ]
  },
  "legalUpdated": "Última actualización: 16 de diciembre de 2026"
 },
 "ui2": {
  "keyPoints": "Puntos clave",
  "readMore": "Leer más",
  "hubCalc": "Calculadora",
  "hubGuide": "Guía",
  "navPacks": "Paquetes",
  "trackerTitle": "Registro de prospectos",
  "trackerIntro": "Lleva una lista sencilla de prospectos. Se guarda solo en este navegador.",
  "trAddress": "Dirección o prospecto",
  "trSource": "Fuente",
  "trStatus": "Estado",
  "trNotes": "Notas",
  "trAdd": "Agregar",
  "trRemove": "Quitar",
  "trEmpty": "Aún no hay prospectos.",
  "trStatuses": [
   "Nuevo",
   "Contactado",
   "En conversación",
   "Oferta hecha",
   "Descartado"
  ],
  "trSources": [
   "Recorrer en auto",
   "Agente / MLS",
   "Mayorista",
   "Correo directo",
   "Sucesión",
   "Listado vencido",
   "Otro"
  ],
  "packCardLink": "Ver los paquetes",
  "stepsTitle": "Pasos"
 },
 "guides": {
  "sourcing": {
   "title": "Cómo encontrar propiedades para invertir: guía de sourcing",
   "desc": "Seis formas de encontrar propiedades, de recorrer barrios a sucesiones, con pros y contras honestos, y un registro sencillo que queda en tu navegador.",
   "crumb": "Cómo encontrar tratos",
   "h1": "Cómo encontrar tratos",
   "lead": "Dónde encuentran propiedades los inversionistas y cuánto cuesta cada camino.",
   "keyPoints": [
    "Elige una o dos fuentes y trabájalas cada semana.",
    "Cada fuente cambia el equilibrio entre dinero, tiempo y competencia.",
    "Anota cada prospecto y da seguimiento con cortesía.",
    "Haz las cuentas antes de hacer una oferta."
   ],
   "intro": "Un “trato” tiene un precio lo bastante bajo para dejar margen para reparaciones, costos y ganancia.",
   "sections": [
    {
     "h": "Recorrer barrios en auto",
     "b": "Recorres barrios en auto o a pie y anotas casas que parecen vacías o descuidadas. <strong>Pros:</strong> es barato y ves la propiedad tú mismo. <strong>Contras:</strong> es lento, y debes respetar las reglas locales sobre contactar personas y entrar a propiedad ajena."
    },
    {
     "h": "MLS y agentes",
     "b": "El {{mls}} es donde los agentes publican casas. <strong>Pros:</strong> información clara, fotos, financiamiento e inspecciones normales. <strong>Contras:</strong> es donde hay más competencia, así que los grandes descuentos son raros."
    },
    {
     "h": "Mayoristas (wholesalers)",
     "b": "Un mayorista te vende un contrato por una comisión. <strong>Pros:</strong> los tratos pueden llegarte. <strong>Contras:</strong> la comisión va en el precio y suele haber poco tiempo para inspeccionar. Mira la <a href=\"/resources/wholesaling/\">guía de wholesaling</a>."
    },
    {
     "h": "Correo directo",
     "b": "Envías cartas a dueños de una lista, como dueños que no viven allí. <strong>Pros:</strong> eliges a quién llegar. <strong>Contras:</strong> el costo se acumula y las respuestas suelen ser pocas. Las llamadas y mensajes están regulados."
    },
    {
     "h": "Sucesiones (probate)",
     "b": "Tras un fallecimiento, a veces los herederos venden mediante {{probate}}. <strong>Pros:</strong> menos competencia. <strong>Contras:</strong> tribunales lentos y varios herederos. Sé respetuoso; nunca presiones a nadie."
    },
    {
     "h": "Listados vencidos",
     "b": "Un listado que terminó sin venderse. <strong>Pros:</strong> el dueño ya quería vender. <strong>Contras:</strong> el precio esperado puede ser poco realista, y el acceso suele requerir un agente o un servicio pagado."
    }
   ],
   "steps": [
    "Elige una o dos fuentes que se ajusten a tu tiempo y presupuesto. Trabájalas cada semana.",
    "Anota cada prospecto en el registro de abajo.",
    "Da seguimiento con cortesía. La mayoría de los tratos salen del seguimiento.",
    "Haz las cuentas con la <a href=\"/resources/deal-calculator/\">calculadora de tratos</a> antes de ofertar.",
    "Quédate con las fuentes que dan tratos. Deja las demás."
   ],
   "faq": [
    {
     "q": "¿Qué fuente es mejor para principiantes?",
     "a": "No hay una sola mejor fuente. Muchos empiezan con el MLS y suman una fuente barata como recorrer barrios."
    },
    {
     "q": "¿Es legal contactar a los dueños directamente?",
     "a": "Por lo general sí, pero las reglas sobre llamadas, mensajes, correo y tocar puertas varían. Revisa las reglas locales y respeta las solicitudes de no llamar."
    },
    {
     "q": "¿El registro envía mis prospectos a algún lado?",
     "a": "No. Solo se guarda en tu navegador."
    }
   ]
  },
  "llc": {
   "title": "LLC en bienes raíces: cuándo ayuda y cuándo no",
   "desc": "Lo básico de las LLC para arrendadores: cuándo ayuda, cuándo no, el vencimiento anticipado, por qué el seguro va primero y qué preguntar a un CPA.",
   "crumb": "Lo básico de las LLC",
   "h1": "Lo básico de las LLC",
   "lead": "Qué hace y qué no hace una LLC por una propiedad en renta.",
   "keyPoints": [
    "Una LLC puede ayudar a separar una renta de tus finanzas personales.",
    "No sustituye al seguro.",
    "Pasar una propiedad hipotecada a una LLC puede activar el vencimiento anticipado.",
    "Habla primero con un CPA o un abogado."
   ],
   "notice": "Información general, no asesoría legal ni fiscal. Las reglas varían según el estado y el prestamista. Habla primero con un CPA o un abogado.",
   "intro": "Una {{llc}} es una entidad estatal que algunos arrendadores usan para separar una renta de sus finanzas personales. Nunca reemplaza al seguro.",
   "sections": [
    {
     "h": "Cuándo puede ayudar una LLC",
     "b": "Mantiene separados los contratos, la cuenta bancaria y los registros de la propiedad. Si se crea y maneja bien, puede limitar la responsabilidad personal por algunos reclamos. Puede facilitar tener socios."
    },
    {
     "h": "Cuándo una LLC no ayuda mucho",
     "b": "No te protege de tu propia negligencia. Los prestamistas pueden pedir una garantía personal. Mezclar dinero o no presentar informes puede hacerte perder la protección. Suma tarifas e informes anuales."
    },
    {
     "h": "El seguro va primero",
     "b": "El seguro de responsabilidad, como una póliza para arrendadores y quizá una paraguas, suele ser la primera protección. Una LLC es, como mucho, una segunda capa."
    },
    {
     "h": "La cláusula de vencimiento anticipado",
     "b": "La mayoría de las hipotecas tienen una cláusula {{dueonsale}}: el prestamista puede exigir el pago total tras una transferencia. Pasar una propiedad hipotecada a una LLC no está claramente exento. Pregunta antes a tu prestamista por escrito."
    },
    {
     "h": "Financiamiento e impuestos",
     "b": "Los préstamos a una LLC pueden tener tasas o enganches distintos, y algunos prestamistas no prestan a una LLC nueva. Los impuestos dependen de cómo esté configurada y de cuántos dueños tenga."
    },
    {
     "h": "Habla con un CPA o un abogado",
     "b": "Pregunta: ¿Cuánto cuesta en mi estado? ¿Cómo paga impuestos? ¿Mi prestamista o aseguradora se opondrán? ¿Qué seguro debo tener de todos modos?"
    }
   ],
   "faq": [
    {
     "q": "¿Necesito una LLC para tener una renta?",
     "a": "No. Muchos tienen rentas a su nombre y dependen del seguro."
    },
    {
     "q": "¿Puedo pasar mi renta hipotecada a una LLC?",
     "a": "Tal vez. La cláusula de vencimiento anticipado puede permitir al prestamista exigir el pago. Pregunta antes al prestamista y a un abogado."
    },
    {
     "q": "¿Una LLC reemplaza al seguro?",
     "a": "No. El seguro va primero."
    }
   ]
  },
  "taxdeeds": {
   "title": "Escrituras y gravámenes fiscales: subastas y riesgos",
   "desc": "Cómo funcionan las subastas de escrituras y gravámenes fiscales, riesgos como título, rescate y ocupación, y pasos de debida diligencia. Varía por estado.",
   "crumb": "Escrituras y gravámenes",
   "h1": "Escrituras y gravámenes fiscales",
   "lead": "Cómo funcionan las ventas fiscales, qué puede salir mal y qué revisar primero.",
   "keyPoints": [
    "Las de gravamen venden la deuda; las de escritura, la propiedad.",
    "Los periodos de rescate pueden retrasar la propiedad o la posesión.",
    "Los problemas de título y los ocupantes son riesgos comunes.",
    "Las reglas varían por estado y condado."
   ],
   "notice": "Información general, no asesoría legal. Las reglas varían por estado y condado. Revisa las reglas del condado y habla con un abogado o una compañía de títulos antes de ofertar.",
   "intro": "Cuando un dueño no paga los impuestos prediales, el gobierno puede subastar la deuda fiscal o la propiedad. Los riesgos son reales.",
   "sections": [
    {
     "h": "Gravamen fiscal vs. escritura fiscal",
     "b": "En una venta de {{taxlien}} compras la deuda de impuestos, no la propiedad. Si el dueño paga, recuperas tu dinero más el interés que marca la ley. En una venta de {{taxdeed}} se vende la propiedad misma."
    },
    {
     "h": "Cómo funcionan las subastas",
     "b": "Los condados publican una lista, una fecha, reglas de depósito y plazos de pago. Las ofertas pueden subir el precio o, en ventas de gravámenes, bajar el interés. Los ganadores suelen pagar rápido y las ventas a menudo son finales."
    },
    {
     "h": "Riesgo: periodos de rescate",
     "b": "Los dueños pueden tener un periodo de {{redemption}} para pagar y conservar la propiedad, antes o después de la venta. Hasta que termine, la posesión puede ser incierta."
    },
    {
     "h": "Riesgo: problemas de título",
     "b": "Una escritura fiscal no siempre da un título limpio y asegurable. Algunos gravámenes sobreviven y errores en los avisos pueden causar impugnaciones. Puede hacer falta una acción judicial para sanear el título."
    },
    {
     "h": "Riesgo: estado y ocupación",
     "b": "Muchas veces no puedes entrar antes de ofertar, así que las reparaciones pueden ser grandes. Para sacar a los ocupantes normalmente hace falta un proceso legal, que toma tiempo."
    },
    {
     "h": "Pasos de debida diligencia",
     "b": "Sigue los pasos de abajo."
    }
   ],
   "faq": [
    {
     "q": "¿Las propiedades de ventas fiscales siempre son baratas?",
     "a": "No. Las ofertas, reparaciones, costos legales y gravámenes pueden borrar el descuento."
    },
    {
     "q": "¿Soy dueño justo después de ganar?",
     "a": "No siempre. El rescate, el papeleo y el título pueden retrasarlo."
    },
    {
     "q": "¿Debo buscar ayuda profesional?",
     "a": "Para temas de título y legales, sí. Consulta a un abogado local o una compañía de títulos."
    }
   ]
  },
  "dscalc": {
   "title": "Calculadora de ganancias de dropshipping: ganancia real por pedido",
   "desc": "Mira la ganancia real por pedido de dropshipping tras costo del producto, envío, comisiones, anuncios y reembolsos. Margen, costo de anuncios de equilibrio y pedidos para una meta mensual.",
   "crumb": "Calculadora de dropshipping",
   "h1": "Calculadora de ganancias de dropshipping",
   "lead": "Mira lo que realmente te deja un pedido.",
   "keyPoints": [
    "Ganancia por pedido tras producto, envío, comisiones, anuncios y reembolsos.",
    "El margen % muestra cuánto conservas de cada venta.",
    "El costo de anuncios de equilibrio es lo máximo que puedes gastar por venta.",
    "Los pedidos necesarios muestran el volumen detrás de una meta mensual."
   ],
   "notice": "Solo un estimado educativo. Las comisiones, anuncios y reembolsos varían. Escribe tus propios números.",
   "intro": "Escribe tus costos. Los resultados se actualizan mientras escribes.",
   "sections": [],
   "steps": [
    "Escribe el costo del producto y el envío de tu proveedor.",
    "Escribe tu precio de venta.",
    "Escribe las comisiones de plataforma y de pago como porcentaje de la venta. Los valores iniciales son ejemplos.",
    "Escribe el costo de anuncios por venta y tu tasa de reembolso.",
    "Lee la ganancia, el margen y el costo de anuncios de equilibrio."
   ],
   "faq": [
    {
     "q": "¿Las comisiones iniciales son reales?",
     "a": "No. Son valores de ejemplo. Revisa los precios actuales de tu plataforma y tu procesador y escríbelos."
    },
    {
     "q": "¿Cómo se calcula el costo de anuncios de equilibrio?",
     "a": "Precio de venta menos costo del producto, envío, comisiones y reembolsos esperados. Si gastas más que eso en anuncios por venta, pierdes dinero."
    },
    {
     "q": "¿Incluye costos mensuales de apps o planes?",
     "a": "No. Es por pedido. Resta los costos fijos mensuales de tu ganancia mensual."
    }
   ]
  },
  "dsbasics": {
   "title": "Lo básico del dropshipping: cómo funciona y a dónde va el dinero",
   "desc": "Cómo funciona el dropshipping paso a paso, cómo fluye el dinero entre cliente, tienda, proveedor, plataforma y anuncios, y los riesgos que debes conocer.",
   "crumb": "Lo básico del dropshipping",
   "h1": "Lo básico del dropshipping",
   "lead": "Cómo funciona y quién se queda con una parte.",
   "keyPoints": [
    "Vendes en línea; un proveedor envía a tu cliente.",
    "No guardas inventario, pero la atención al cliente es tuya.",
    "La plataforma, los pagos y los anuncios se llevan parte de cada venta.",
    "Los márgenes suelen ser pequeños. Haz las cuentas primero."
   ],
   "notice": "Información general, no asesoría de negocios, legal ni fiscal. No se promete ningún ingreso.",
   "intro": "El dropshipping es vender productos que no guardas. Cuando un cliente pide, compras a un proveedor que envía directo al cliente.",
   "sections": [
    {
     "h": "El flujo básico",
     "b": "Publicas un producto. Un cliente te paga. Tú pagas al proveedor. El proveedor envía al cliente.",
     "tab": "overview"
    },
    {
     "h": "Quién se queda con una parte",
     "b": "Tu plataforma o apps, el procesamiento de pagos, los anuncios y los reembolsos reducen lo que conservas.",
     "tab": "overview"
    },
    {
     "h": "Cursos sobre dropshipping",
     "b": "Algunas personas ganan más vendiendo cursos sobre dropshipping que vendiendo productos. Juzga un curso por lo que enseña, no por promesas de ingresos.",
     "tab": "risks"
    },
    {
     "h": "Riesgos comunes",
     "b": "Márgenes pequeños, envíos lentos, errores del proveedor, reembolsos y contracargos, y anuncios cada vez más caros.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Elige un nicho e investiga productos.",
    "Encuentra y evalúa un proveedor.",
    "Crea una tienda y publica productos.",
    "Pon precios con todos los costos incluidos.",
    "Prueba con un presupuesto pequeño de anuncios.",
    "Atiende pedidos, preguntas de envío y reembolsos."
   ],
   "faq": [
    {
     "q": "¿Necesito inventario?",
     "a": "Por lo general no. El proveedor guarda y envía el producto."
    },
    {
     "q": "¿El dropshipping es pasivo?",
     "a": "No. Tú manejas publicaciones, marketing, preguntas de clientes y problemas."
    },
    {
     "q": "¿Puedo perder dinero?",
     "a": "Sí. Los anuncios, reembolsos y comisiones pueden costar más de lo que ganas."
    }
   ]
  },
  "dsproducts": {
   "title": "Cómo encontrar productos de dropshipping: una tarjeta de evaluación",
   "desc": "Evalúa un producto de dropshipping por margen, tiempo de envío, competencia, riesgo de devolución o daño y confiabilidad del proveedor. Sin exageraciones.",
   "crumb": "Encontrar productos",
   "h1": "Encontrar productos",
   "lead": "Evalúa un producto antes de venderlo.",
   "keyPoints": [
    "Revisa el margen después de todos los costos.",
    "El tiempo de envío afecta reembolsos y reseñas.",
    "En productos saturados es más difícil destacar.",
    "Prueba a los proveedores antes de depender de ellos."
   ],
   "notice": "Información general, no asesoría de negocios. Una puntuación es una lista, no una predicción.",
   "intro": "No hay “productos ganadores” garantizados. Usa la tarjeta de evaluación en la pestaña Herramienta para revisar lo básico.",
   "sections": [
    {
     "h": "Empieza por el margen",
     "b": "Usa la calculadora con costos realistas. Si queda poco, descártalo.",
     "tab": "overview"
    },
    {
     "h": "Revisa la entrega",
     "b": "Los envíos largos pueden causar quejas y reembolsos.",
     "tab": "overview"
    },
    {
     "h": "Cuida los riesgos",
     "b": "Los artículos frágiles se rompen. Los problemas de talla causan devoluciones. Los proveedores poco confiables causan retrasos.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Haz una lista de ideas.",
    "Calcula costos y margen.",
    "Revisa tiempos de envío.",
    "Pide una muestra.",
    "Evalúalo en la tarjeta.",
    "Prueba en pequeño antes de gastar más."
   ],
   "faq": [
    {
     "q": "¿Debo pedir una muestra?",
     "a": "Sí, si puedes. Muestra la calidad, el empaque y el tiempo real de envío."
    },
    {
     "q": "¿Una puntuación alta garantiza ventas?",
     "a": "No. Solo significa menos problemas obvios."
    }
   ]
  },
  "dsmargins": {
   "title": "Márgenes y comisiones del dropshipping: qué revisar",
   "desc": "Los costos que reducen los márgenes del dropshipping: producto, envío, planes, apps, procesamiento de pagos, anuncios y reembolsos, con enlaces a páginas oficiales de precios.",
   "crumb": "Márgenes y comisiones",
   "h1": "Márgenes y comisiones",
   "lead": "Cada parte entre la venta y tu ganancia.",
   "keyPoints": [
    "Margen = lo que conservas ÷ precio de venta.",
    "Las comisiones suelen ser un porcentaje más un monto fijo.",
    "Los planes y apps mensuales son costos fijos.",
    "Revisa los precios actuales antes de planear."
   ],
   "notice": "Los precios cambian. Revisa la página de precios actual de cada proveedor. Los ejemplos de la calculadora no son cotizaciones.",
   "intro": "Las comisiones pequeñas se acumulan en productos baratos. Anota cada costo antes de poner un precio.",
   "sections": [
    {
     "h": "Tipos de costo",
     "b": "Por pedido: producto, envío, comisiones de pago, comisiones de la plataforma, anuncios, reembolsos. Mensuales: planes y apps.",
     "tab": "overview"
    },
    {
     "h": "Dónde se reduce el margen",
     "b": "Descuentos, reembolsos, contracargos, conversión de moneda y anuncios más caros.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Anota tu precio de venta.",
    "Suma el costo del producto y del envío.",
    "Suma las comisiones de pago y plataforma según los precios actuales.",
    "Suma el costo de anuncios por venta y los reembolsos esperados.",
    "Resta del precio de venta para obtener la ganancia."
   ],
   "faq": [
    {
     "q": "¿Por qué no muestran comisiones exactas?",
     "a": "Las comisiones varían por plan, país y método de pago, y cambian. Revisa los precios actuales."
    },
    {
     "q": "¿Qué es un buen margen?",
     "a": "No hay un número único. Debe cubrir los costos fijos y tu tiempo."
    }
   ]
  },
  "dsflags": {
   "title": "Señales de alerta de gurús del dropshipping: detecta la venta",
   "desc": "Señales comunes en las ventas de gurús del dropshipping: capturas de ingresos, promesas de dinero rápido, listas de productos pagadas, ventas de coaching y urgencia falsa.",
   "crumb": "Señales de alerta",
   "h1": "Señales de alerta de gurús",
   "lead": "Detecta una venta antes de pagar.",
   "keyPoints": [
    "Las capturas de ingresos no prueban nada.",
    "“X al mes en 30 días” es un discurso de venta.",
    "Las listas de productos pagadas suelen ser recicladas.",
    "La urgencia es una táctica de presión."
   ],
   "notice": "Información general, no asesoría. Revisa cualquier oferta con cuidado antes de pagar.",
   "intro": "Algunos vendedores ganan dinero enseñando dropshipping, no haciéndolo. Estas señales sugieren una venta.",
   "sections": [
    {
     "h": "Capturas de ingresos",
     "b": "Fáciles de falsificar o elegir. Los ingresos no son ganancia.",
     "tab": "risks"
    },
    {
     "h": "“X al mes en 30 días”",
     "b": "Promete un plazo e ingresos que nadie puede garantizar.",
     "tab": "risks"
    },
    {
     "h": "Listas de productos pagadas",
     "b": "Si un producto diera dinero de forma confiable, ¿por qué vender la lista?",
     "tab": "risks"
    },
    {
     "h": "Ventas de coaching",
     "b": "Un curso barato lleva a coaching o mentorías caras.",
     "tab": "risks"
    },
    {
     "h": "Urgencia falsa",
     "b": "Los conteos regresivos y “solo quedan 3 lugares” empujan decisiones rápidas.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Pregunta qué recibes exactamente.",
    "Busca las condiciones de reembolso.",
    "Ignora las capturas de ingresos.",
    "Revisa si hay una venta adicional.",
    "Tómate tu tiempo. Las ofertas reales esperan."
   ],
   "faq": [
    {
     "q": "¿Todos los cursos son malos?",
     "a": "No. Júzgalos por contenido claro, condiciones justas y ninguna promesa de ingresos."
    },
    {
     "q": "¿Y si ya pagué?",
     "a": "Revisa la política de reembolso y las opciones de disputa de tu proveedor de pago."
    }
   ]
  },
  "fincalc": {
   "title": "Calculadora de comparación de préstamos: convencional, FHA, DSCR, dinero duro",
   "desc": "Compara préstamos convencionales, FHA, DSCR y de dinero duro para una propiedad de renta: efectivo al cierre, pago mensual, flujo de caja, retorno sobre efectivo, DSCR e interés total.",
   "crumb": "Calculadora de comparación de préstamos",
   "h1": "Calculadora de comparación de préstamos",
   "lead": "Mira cuánto te cuesta realmente cada préstamo.",
   "keyPoints": [
    "Compara cuatro tipos de préstamo para la misma operación.",
    "Efectivo al cierre = pago inicial + puntos + comisiones.",
    "Flujo de caja = renta − pago − impuestos − seguro.",
    "Las tasas predeterminadas son ejemplos. Pide tasas actuales a un prestamista."
   ],
   "notice": "Solo una estimación educativa. Las tasas, puntos y comisiones son ejemplos. Las condiciones de tu prestamista serán distintas.",
   "intro": "Ingresa la operación una vez y luego ajusta el pago inicial, la tasa, los puntos y las comisiones de cada préstamo.",
   "sections": [
    {
     "h": "Cómo se calculan los números",
     "b": "El préstamo es el precio menos el pago inicial. Los puntos son un porcentaje del préstamo. El efectivo al cierre es el pago inicial más puntos más comisiones. Los préstamos convencionales, FHA y DSCR se amortizan durante el plazo. El dinero duro es solo intereses por defecto, así que su pago es solo interés y el capital se debe al final.",
     "tab": "overview"
    },
    {
     "h": "Lo que queda fuera",
     "b": "El flujo de caja aquí no resta vacancia, reparaciones, administración ni las primas de seguro hipotecario de la FHA. Tómalo como el mejor caso. Los préstamos de dinero duro son a corto plazo; revisa la fecha del pago global frente a tu periodo de tenencia.",
     "tab": "risks"
    },
    {
     "h": "La FHA es para viviendas donde vives",
     "b": "Los préstamos FHA exigen que al menos un prestatario ocupe la propiedad, y las propiedades de inversión por lo general no son elegibles. Se incluye para comparar los números, por ejemplo si vives en una unidad y rentas las demás.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Ingresa el precio, la renta, los impuestos y el seguro.",
    "Define el plazo del préstamo y tu periodo de tenencia.",
    "Para cada préstamo, ingresa el pago inicial, la tasa, los puntos y las comisiones de un prestamista.",
    "Compara efectivo al cierre, pago, flujo de caja, retorno sobre efectivo, DSCR e intereses.",
    "Revisa lo que queda fuera antes de decidir."
   ],
   "faq": [
    {
     "q": "¿Las tasas predeterminadas son actuales?",
     "a": "No. Son valores de ejemplo para que la calculadora muestre algo. Pide tasas y condiciones actuales a un prestamista."
    },
    {
     "q": "¿Cómo se calcula el DSCR?",
     "a": "Renta mensual dividida entre el pago mensual más impuestos y seguro. Más de 1 significa que la renta cubre esos costos."
    },
    {
     "q": "¿El retorno sobre efectivo incluye reparaciones o vacancia?",
     "a": "No. Usa el flujo de caja anual después del pago, impuestos y seguro, dividido entre el efectivo necesario al cierre."
    },
    {
     "q": "¿Puedo usar un préstamo FHA para una propiedad de renta?",
     "a": "Por lo general no. Los préstamos FHA son para viviendas ocupadas por el dueño. Podrías vivir en una unidad de una propiedad de 2 a 4 unidades y rentar las demás."
    }
   ]
  },
  "finbasics": {
   "title": "Conceptos básicos de financiamiento: cómo funcionan los préstamos de inversión",
   "desc": "Cómo funciona el financiamiento de propiedades de inversión: pago inicial, préstamo, puntos, costos de cierre, pagos y plusvalía, con un diagrama simple de dónde sale el dinero.",
   "crumb": "Conceptos básicos de financiamiento",
   "h1": "Conceptos básicos de financiamiento",
   "lead": "De dónde sale el dinero y cuánto cuesta.",
   "keyPoints": [
    "Tú aportas el pago inicial; el prestamista aporta el resto.",
    "Los puntos y costos de cierre se pagan al cierre.",
    "El pago cubre intereses y normalmente capital.",
    "Los préstamos de inversión suelen costar más que los de una vivienda donde vives."
   ],
   "notice": "Información general, no asesoría financiera, legal ni fiscal.",
   "intro": "La mayoría de las compras de inversión combinan tu propio efectivo con un préstamo garantizado por la propiedad.",
   "sections": [
    {
     "h": "Pago inicial y préstamo",
     "b": "El pago inicial es tu parte del precio. El préstamo cubre el resto. Un pago inicial mayor significa un préstamo y un pago menores, pero más efectivo tuyo inmovilizado.",
     "tab": "overview"
    },
    {
     "h": "Puntos y costos de cierre",
     "b": "Los puntos son comisiones iniciales; cada punto suele ser el 1% del préstamo. Los costos de cierre incluyen comisiones del prestamista, del título y otras. La Declaración de cierre los detalla.",
     "tab": "overview"
    },
    {
     "h": "Pagos y plusvalía",
     "b": "Cada pago normalmente cubre intereses más algo de capital. La parte que paga capital aumenta tu plusvalía, junto con cualquier cambio de valor.",
     "tab": "overview"
    },
    {
     "h": "La ocupación importa",
     "b": "Los prestamistas fijan precios y evalúan de forma distinta una vivienda principal, una segunda vivienda y una propiedad de inversión.",
     "tab": "overview"
    },
    {
     "h": "Riesgos",
     "b": "Los pagos continúan cuando la propiedad está vacía o necesita reparaciones. Si no puedes pagar, el prestamista puede ejecutar la hipoteca. Las tasas y condiciones cambian con el tiempo.",
     "tab": "risks"
    }
   ],
   "steps": [
    "Estima el precio y tu pago inicial.",
    "Pide a los prestamistas Estimaciones de préstamo por escrito.",
    "Compara tasa, puntos, comisiones y plazo, no solo la tasa.",
    "Suma impuestos, seguro y reservas.",
    "Haz los números en la calculadora de comparación de préstamos."
   ],
   "faq": [
    {
     "q": "¿Qué es un punto?",
     "a": "Una comisión igual a un porcentaje del préstamo, normalmente 1% por punto, pagada al cierre."
    },
    {
     "q": "¿Por qué cuestan más los préstamos de inversión?",
     "a": "Los prestamistas ven más riesgo cuando el prestatario no vive en la propiedad, así que las tasas, pagos iniciales o comisiones suelen ser mayores."
    },
    {
     "q": "¿Qué es la plusvalía (equity)?",
     "a": "El valor de la propiedad menos lo que debes por ella."
    }
   ]
  },
  "fintypes": {
   "title": "Tipos de préstamo para propiedades de inversión comparados",
   "desc": "Compara préstamos convencionales, FHA, DSCR, dinero duro, dinero privado y financiamiento del vendedor: pago inicial típico, a quién le sirve cada uno y las trampas.",
   "crumb": "Tipos de préstamo",
   "h1": "Tipos de préstamo",
   "lead": "Seis formas de financiar y las trampas de cada una.",
   "keyPoints": [
    "Los préstamos FHA son para viviendas ocupadas por el dueño.",
    "Los préstamos DSCR califican por la renta de la propiedad.",
    "El dinero duro es a corto plazo y caro.",
    "El dinero privado y el financiamiento del vendedor se negocian caso por caso."
   ],
   "notice": "Información general, no asesoría financiera ni legal. Las condiciones varían por prestamista.",
   "intro": "Cada tipo de préstamo equilibra costo, rapidez y requisitos de forma distinta.",
   "sections": [
    {
     "h": "Convencional y FHA",
     "b": "Los préstamos convencionales siguen las pautas del prestamista y de los inversionistas. Los préstamos FHA están asegurados por el gobierno y permiten pagos iniciales desde 3.5%, pero exigen que el dueño ocupe la vivienda.",
     "tab": "overview"
    },
    {
     "h": "Préstamos DSCR",
     "b": "Un préstamo DSCR se evalúa principalmente según si la renta de la propiedad cubre sus pagos de deuda, más que por tus ingresos personales. Las reglas y costos varían por prestamista.",
     "tab": "overview"
    },
    {
     "h": "Dinero duro, privado y del vendedor",
     "b": "Los prestamistas de dinero duro se enfocan en la propiedad y prestan a corto plazo. Los prestamistas privados son personas. En el financiamiento del vendedor, el vendedor te presta el precio.",
     "tab": "overview"
    },
    {
     "h": "Trampas a revisar",
     "b": "Pagos globales, penalizaciones por pago anticipado, garantías personales, cláusulas de vencimiento anticipado y tasas ajustables pueden cambiar el costo real.",
     "tab": "risks"
    }
   ],
   "faq": [
    {
     "q": "¿Qué significa DSCR?",
     "a": "Ratio de cobertura del servicio de la deuda: los ingresos de la propiedad divididos entre sus pagos de deuda."
    },
    {
     "q": "¿El 3.5% de pago inicial de la FHA sirve para rentas?",
     "a": "Los préstamos FHA exigen que el prestatario viva en la propiedad. Las propiedades de inversión por lo general no son elegibles."
    },
    {
     "q": "¿Qué es un pago global?",
     "a": "Un pago grande del saldo restante que se debe al final de un plazo corto."
    }
   ]
  },
  "finopm": {
   "title": "El mito del “dinero de otros”: comprar sin dinero inicial explicado",
   "desc": "La frase de gurú sobre usar el dinero de otros o comprar sin dinero inicial, frente a la realidad: el apalancamiento corta en ambos sentidos, costos de mantenimiento y garantías personales.",
   "crumb": "El mito del “dinero de otros”",
   "h1": "El mito del “dinero de otros”",
   "lead": "El dinero prestado igual se debe.",
   "keyPoints": [
    "“Sin dinero inicial” rara vez significa sin costos.",
    "El apalancamiento amplifica ganancias y pérdidas.",
    "Los costos de mantenimiento siguen aunque la renta pare.",
    "Las garantías personales ponen en riesgo tus propios bienes."
   ],
   "notice": "Información general, no asesoría financiera ni legal.",
   "intro": "“Usa el dinero de otros” suena como si el prestamista asumiera el riesgo. La deuda sigue siendo tuya.",
   "sections": [
    {
     "h": "La promesa frente a la realidad",
     "b": "<strong>Pros:</strong> Un préstamo puede permitirte comprar con menos efectivo propio. <strong>Contras:</strong> Devuelves el préstamo con intereses, pagas puntos y comisiones, y asumes los costos si la operación rinde menos.",
     "tab": "overview"
    },
    {
     "h": "El apalancamiento corta en ambos sentidos",
     "b": "Una subida del 10% en el valor puede ser una ganancia del 40% sobre un pago inicial del 25%. Una caída del 10% es una pérdida del 40% sobre ese efectivo. El cambio en dólares es el mismo; solo parece mayor frente a menos efectivo.",
     "tab": "overview"
    },
    {
     "h": "Costos de mantenimiento",
     "b": "Los pagos del préstamo, impuestos, seguro y mantenimiento continúan durante la vacancia, las reparaciones o una venta lenta.",
     "tab": "risks"
    },
    {
     "h": "Garantías personales",
     "b": "Los préstamos a una LLC a menudo exigen que el dueño garantice personalmente el pago. Si la propiedad no cubre la deuda, el prestamista puede ir contra el garante.",
     "tab": "risks"
    },
    {
     "h": "“Sin dinero inicial”",
     "b": "Aun sin pago inicial, suele haber costos de cierre, reservas, reparaciones o tasas más altas. Pregunta cuánto pagas en total.",
     "tab": "risks"
    }
   ],
   "faq": [
    {
     "q": "¿Es malo usar el dinero de otros?",
     "a": "No por sí mismo. Es una herramienta con costos y riesgos. Haz los números incluyendo un escenario negativo."
    },
    {
     "q": "¿Una LLC me protege de una garantía personal?",
     "a": "Por lo general no. Una garantía personal es tu propia promesa de pagar."
    },
    {
     "q": "¿Puedo perder más que mi pago inicial?",
     "a": "Sí. Los costos de mantenimiento, reparaciones, costos de venta y una garantía personal pueden sumar pérdidas más allá del pago inicial."
    }
   ]
  },
  "finflags": {
   "title": "Señales de alerta de financiamiento: ofertas de fondeo a cuestionar",
   "desc": "Señales de alerta de financiamiento en ofertas de gurús: “financia tus operaciones con nuestros socios”, acumulación de crédito, programas de fondeo pagados y promesas sin dinero inicial.",
   "crumb": "Señales de alerta de financiamiento",
   "h1": "Señales de alerta de financiamiento",
   "lead": "Cuestiona la oferta de fondeo antes de pagar.",
   "keyPoints": [
    "“Nuestros socios de fondeo” puede ser un embudo de referidos.",
    "Acumular crédito suma deuda que debes pagar.",
    "Los programas de “fondeo” pagados venden acceso, no aprobación.",
    "Ningún prestamista puede prometer aprobación."
   ],
   "notice": "Información general, no asesoría. Revisa cualquier oferta con cuidado antes de pagar.",
   "intro": "Algunas ofertas venden fondeo en lugar de enseñar cómo funcionan los préstamos. Estas señales sugieren una venta.",
   "sections": [
    {
     "h": "“Financia tus operaciones con nuestros socios”",
     "b": "Puede llevar a prestamistas que pagan una comisión por referido a quien vende, o a más programas pagados.",
     "tab": "risks"
    },
    {
     "h": "Ofertas de acumulación de crédito",
     "b": "Abrir muchas tarjetas o préstamos para fondear operaciones suma deuda, comisiones y riesgo crediticio, haga lo que haga la propiedad.",
     "tab": "risks"
    },
    {
     "h": "Programas de “fondeo” pagados",
     "b": "Una comisión por adelantado por acceso a prestamistas o “aprobación” es una señal de alerta. Puedes contactar prestamistas directamente.",
     "tab": "risks"
    },
    {
     "h": "Promesas de “sin dinero inicial”",
     "b": "Las promesas de que no necesitarás tu propio dinero omiten costos de cierre, reservas y riesgo.",
     "tab": "risks"
    },
    {
     "h": "Aprobación garantizada",
     "b": "Ningún prestamista legítimo garantiza la aprobación antes de evaluarte a ti y a la propiedad.",
     "tab": "risks"
    },
    {
     "h": "Presión para actuar rápido",
     "b": "Los conteos regresivos y “lugares limitados” te empujan a pagar antes de revisar condiciones.",
     "tab": "risks"
    }
   ],
   "faq": [
    {
     "q": "¿Es ilegal acumular crédito?",
     "a": "No necesariamente, pero crea deuda que debes personalmente. Lee cada contrato de tarjeta y préstamo."
    },
    {
     "q": "¿Debo pagar por acceso a prestamistas?",
     "a": "Ten cuidado. Compara cualquier programa pagado con contactar prestamistas directamente."
    },
    {
     "q": "¿Cómo verifico a un prestamista?",
     "a": "Pide una Estimación de préstamo o hoja de condiciones por escrito y verifica su licencia con el regulador de tu estado."
    }
   ]
  }
 },
 "packs": {
  "title": "Paquetes opcionales: hojas y listas de tratos desde $2.47",
  "desc": "Tres niveles opcionales de hojas de cálculo y listas ya preparadas: Inicial $2.47, Kit $5.97, Completo $9.97. Pago único, sin suscripción.",
  "h1": "Paquetes",
  "lead": "Archivos opcionales ya preparados que te ahorran tiempo.",
  "intro": "Cada calculadora y guía de este sitio funciona completa, sin registro. Los paquetes son para quien prefiere empezar con una hoja de cálculo o lista terminada.",
  "compare": "Los gurús suelen juntar cosas así en “bóvedas” de $97+ y llamarlo un sistema, a veces con hojas de cálculo mediocres. El nuestro empieza en $2.47, y la hoja de verdad hace las cuentas.",
  "priceNote": "Pago único. Sin suscripción.",
  "inside": "Qué incluye",
  "notTitle": "Qué no es",
  "notify": "Próximamente — avísame",
  "buy": "Comprar",
  "buyNote": "Pago único. Pago seguro con Whop.",
  "emailLabel": "Correo",
  "emailOpt": "(opcional)",
  "emailHelp": "Solo si quieres un correo cuando este paquete esté disponible. Déjalo vacío si solo quieres ver los detalles.",
  "send": "Avísame",
  "ok": "Gracias. Si dejaste un correo, te avisaremos cuando esté disponible.",
  "okNoEmail": "Anotado. No se envió nada porque no escribiste un correo.",
  "errEmail": "Ese correo no parece válido.",
  "errSend": "No se pudo enviar ahora. Inténtalo más tarde.",
  "items": [
   {
    "id": "starter",
    "name": "Inicial",
    "price": "$2.47",
    "tag": "Nivel 1",
    "d": "La hoja de análisis de tratos, lista para usar.",
    "inside": [
     "Hoja de análisis de tratos con pestañas de renta, flip y BRRRR",
     "Flujo de efectivo, tasa de capitalización, rendimiento sobre efectivo y la regla del 70%",
     "Notas en palabras sencillas sobre cada dato"
    ],
    "not": [
     "No es un curso",
     "Sin coaching ni llamadas",
     "No es asesoría financiera"
    ]
   },
   {
    "id": "toolkit",
    "name": "Kit",
    "price": "$5.97",
    "tag": "Nivel 2",
    "d": "Todo lo del nivel Inicial, más archivos para encontrar tratos y hacer debida diligencia.",
    "inside": [
     "Todo lo del nivel Inicial",
     "Guiones y registro para encontrar tratos: borradores corteses de contacto, seguimientos y una hoja de registro de prospectos",
     "Listas de debida diligencia para escrituras fiscales y tratos de wholesaling"
    ],
    "not": [
     "No es un curso",
     "Sin coaching ni llamadas",
     "No incluye listas de prospectos",
     "No es asesoría legal"
    ]
   },
   {
    "id": "everything",
    "name": "Completo",
    "price": "$9.97",
    "tag": "Nivel 3",
    "d": "Todo lo del Kit, más el kit para arrendadores y el kit de investigación de dropshipping.",
    "inside": [
     "Todo lo del Kit",
     "Kit para arrendadores: lista para evaluar inquilinos, lista de inspección de entrada y salida, registro de rentas",
     "Kit de investigación de dropshipping: hoja de cálculo para investigar productos y lista para evaluar proveedores"
    ],
    "not": [
     "No es un curso",
     "Sin coaching ni llamadas",
     "No incluye formularios legales de tu estado"
    ]
   }
  ],
  "whyH": "Por qué cobramos algo",
  "why": "Las herramientas siguen siendo gratis. Los paquetes son ahorradores de tiempo opcionales para quien quiere un archivo terminado. Sin “mastermind”, y nada en este sitio cuesta más de $10. Si un paquete no te sirve, no lo necesitas.",
  "cards": {
   "deal": {
    "t": "¿Lo quieres como hoja de cálculo ya preparada?",
    "p": "Inicial · $2.47",
    "tier": "starter"
   },
   "brrrr": {
    "t": "¿Quieres los números BRRRR en una hoja de cálculo?",
    "p": "Inicial · $2.47",
    "tier": "starter"
   },
   "section8": {
    "t": "¿Quieres los números del trato en una hoja ya preparada?",
    "p": "Inicial · $2.47",
    "tier": "starter"
   },
   "sourcing": {
    "t": "¿Quieres borradores de contacto y una hoja de registro?",
    "p": "Kit · $5.97",
    "tier": "toolkit"
   },
   "wholesaling": {
    "t": "¿Quieres una lista de debida diligencia para wholesaling?",
    "p": "Kit · $5.97",
    "tier": "toolkit"
   },
   "taxdeeds": {
    "t": "¿Quieres una lista de debida diligencia para ventas fiscales?",
    "p": "Kit · $5.97",
    "tier": "toolkit"
   },
   "llc": {
    "t": "¿Quieres plantillas para arrendadores listas para usar?",
    "p": "Completo · $9.97",
    "tier": "everything"
   },
   "dscalc": {
    "t": "¿Quieres un kit de investigación de dropshipping?",
    "p": "Completo · $9.97",
    "tier": "everything"
   },
   "dsbasics": {
    "t": "¿Quieres un kit de investigación de dropshipping?",
    "p": "Completo · $9.97",
    "tier": "everything"
   },
   "dsproducts": {
    "t": "¿Quieres un kit de investigación de dropshipping?",
    "p": "Completo · $9.97",
    "tier": "everything"
   },
   "dsmargins": {
    "t": "¿Quieres un kit de investigación de dropshipping?",
    "p": "Completo · $9.97",
    "tier": "everything"
   },
   "dsflags": {
    "t": "¿Quieres un kit de investigación de dropshipping?",
    "p": "Completo · $9.97",
    "tier": "everything"
   },
   "fincalc": {
    "t": "¿Quieres los números de la operación en una hoja de cálculo lista?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "finbasics": {
    "t": "¿Quieres los números de la operación en una hoja de cálculo lista?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "fintypes": {
    "t": "¿Quieres los números de la operación en una hoja de cálculo lista?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "finopm": {
    "t": "¿Quieres los números de la operación en una hoja de cálculo lista?",
    "p": "Starter · $2.47",
    "tier": "starter"
   },
   "finflags": {
    "t": "¿Quieres los números de la operación en una hoja de cálculo lista?",
    "p": "Starter · $2.47",
    "tier": "starter"
   }
  },
  "cardNote": "Opcional. Todo lo de esta página sigue siendo gratis.",
  "cardLink": "Ver paquetes"
 }
};

Object.assign(L.hub.cards, {
 "sbcalc": {
  "t": "Calculadora de pago real de un trabajo extra",
  "d": "Pago real por hora tras comisiones, costos, impuestos apartados y tiempo administrativo no pagado."
 },
 "sbbasics": {
  "t": "Elegir un negocio extra",
  "d": "Relaciona ideas con tu tiempo, habilidades y costo inicial."
 },
 "sbtaxes": {
  "t": "Impuestos y registros",
  "d": "Formularios 1099, impuestos estimados, deducciones y qué guardar."
 },
 "sbvalidate": {
  "t": "Valida antes de gastar",
  "d": "Lista barata y puntuación antes de comprar nada."
 },
 "sbflags": {
  "t": "Señales de alerta de gurús",
  "d": "Promesas de ingreso pasivo, mentorías pagadas y reclutamiento."
 },
 "ivcalc": {
  "t": "Calculadora de crecimiento compuesto y comisiones",
  "d": "Mira cómo aportes, un rendimiento supuesto y comisiones cambian un saldo."
 },
 "ivbasics": {
  "t": "Fundamentos de inversión",
  "d": "Acciones, bonos y fondos, riesgo vs rendimiento, diversificación."
 },
 "ivtrade": {
  "t": "Trading vs invertir",
  "d": "Lo que dicen los reguladores sobre day trading, costos e impuestos."
 },
 "ivfees": {
  "t": "Comisiones y costos",
  "d": "Gastos anuales, costos de operación, honorarios y su efecto."
 },
 "ivflags": {
  "t": "Señales de alerta de gurús de trading",
  "d": "Grupos de señales, rendimientos garantizados, inflado de precios y ganancias falsas."
 }
});
Object.assign(L.guides, {
 "sbcalc": {
  "title": "Calculadora de pago real de un trabajo extra",
  "desc": "Calcula cuánto paga de verdad un trabajo extra por hora tras comisiones, materiales, millaje, impuesto de trabajo por cuenta propia y horas administrativas.",
  "crumb": "Pago real",
  "h1": "Calculadora de pago real",
  "lead": "Lo que te queda por hora, no lo que muestra la app.",
  "keyPoints": [
   "Cuenta comisiones, materiales, millaje y otros costos.",
   "Aparta un impuesto de trabajo por cuenta propia de ejemplo.",
   "Incluye horas administrativas no pagadas.",
   "Compara tu pago real por hora con un salario base que eliges."
  ],
  "notice": "Solo estimación educativa. La tasa de impuesto es un ejemplo. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Ingresa un mes (o una semana) de números. Los resultados se actualizan al escribir y se guardan solo en este navegador.",
  "sections": [
   {
    "h": "Por qué el número de la app no es tu pago",
    "b": "Los ingresos brutos ignoran la parte de la plataforma, la gasolina, los insumos y las horas de mensajes, facturas y traslados. Esas horas son trabajo real."
   },
   {
    "h": "Sobre el impuesto de trabajo por cuenta propia",
    "b": "Quienes trabajan por cuenta propia generalmente pagan este impuesto (Seguro Social y Medicare) sobre sus ganancias netas. El IRS indica una tasa de 15.3% sobre el 92.35% de las ganancias netas. Aquí se usa como estimación de ejemplo. El impuesto sobre la renta es aparte."
   },
   {
    "h": "Límites",
    "b": "No incluye vacaciones, seguro médico, desgaste de equipo ni ahorro para el retiro, salvo que los agregues como otros costos.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Ingresa lo que te pagaron antes de comisiones.",
   "Agrega comisiones, materiales, millaje y otros costos.",
   "Mantén o cambia el impuesto de ejemplo.",
   "Ingresa horas pagadas y horas administrativas.",
   "Compara tu pago real por hora con tu salario base."
  ],
  "faq": [
   {
    "q": "¿La tasa de 15.3% es exacta para mí?",
    "a": "Es una estimación de ejemplo según la página del IRS. Tu impuesto real depende de tu situación."
   },
   {
    "q": "¿Qué cuenta como horas administrativas?",
    "a": "Tiempo no pagado que exige el trabajo: mensajes, facturas, compras de insumos, traslados y contabilidad."
   }
  ]
 },
 "sbbasics": {
  "title": "Elegir un negocio extra: tiempo, habilidad y costo inicial",
  "desc": "Una forma simple de comparar ideas de negocio extra según el tiempo, las habilidades y el costo inicial.",
  "crumb": "Elegir un negocio extra",
  "h1": "Elegir un negocio extra",
  "lead": "Empieza por tu tiempo, habilidades y presupuesto, no por una moda.",
  "keyPoints": [
   "Horas por semana que de verdad tienes.",
   "Habilidades que ya tienes.",
   "Dinero que puedes permitirte perder.",
   "Qué tan rápido puedes probarlo."
  ],
  "notice": "Información general. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Casi todo negocio extra cae en dos escalas: cuánto tiempo toma y cuánto dinero necesita al inicio. Empieza donde ambos son bajos.",
  "sections": [
   {
    "h": "Tiempo",
    "b": "Sé honesto con las horas después del trabajo, la familia y el descanso. Un plan de 25 horas semanales no cabe en 6."
   },
   {
    "h": "Habilidad",
    "b": "Vender una habilidad que ya tienes (redacción, diseño, reparaciones, clases) suele ser más rápido de probar que aprender una nueva."
   },
   {
    "h": "Costo inicial",
    "b": "Inventario, equipo, anuncios y software suman. <strong>Pros:</strong> Las ideas baratas permiten probar con poco. <strong>Contras:</strong> Suelen tener más competencia."
   },
   {
    "h": "Trampas comunes",
    "b": "Comprar un curso o kit antes de tener un cliente que pague. Firmar contratos largos de software. Guardar inventario que nadie pidió.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Anota habilidades que ya te piden.",
   "Escribe cuántas horas por semana tienes.",
   "Fija un presupuesto que podrías perder.",
   "Elige ideas de poco tiempo y bajo costo.",
   "Prueba una antes de comprar nada."
  ],
  "faq": [
   {
    "q": "¿Qué negocio extra paga mejor?",
    "a": "No hay una sola respuesta. Depende de tus habilidades, mercado y costos. Usa la calculadora con tus números."
   },
   {
    "q": "¿Necesito registrar un negocio?",
    "a": "Depende de dónde vives y qué haces. Revisa las reglas estatales y locales y las guías de la SBA."
   }
  ]
 },
 "sbtaxes": {
  "title": "Impuestos y registros de un negocio extra, en simple",
  "desc": "Lo que suelen registrar quienes tienen un negocio extra: formularios 1099, impuestos estimados, deducciones y registros, con enlaces al IRS.",
  "crumb": "Impuestos y registros",
  "h1": "Impuestos y registros",
  "lead": "Qué registrar, explicado en simple. No es asesoría.",
  "keyPoints": [
   "El ingreso extra generalmente tributa, con o sin 1099.",
   "Pueden aplicar pagos de impuestos estimados.",
   "Guarda recibos y registros de millaje.",
   "Importa si es negocio o pasatiempo."
  ],
  "notice": "Información general de páginas del IRS, explicada en simple. No es asesoría financiera, legal, fiscal ni de inversión. Consulta al IRS o a un profesional para tu caso.",
  "intro": "Los impuestos son donde el ingreso extra se encoge en silencio. Saber qué registrar evita sorpresas.",
  "sections": [
   {
    "h": "Formularios 1099",
    "b": "Plataformas y clientes pueden enviar formularios como 1099-NEC o 1099-K. El IRS dice que debes declarar el ingreso aunque no recibas un formulario."
   },
   {
    "h": "Impuestos estimados",
    "b": "Si no te retienen impuestos del ingreso extra, el IRS dice que quizá debas hacer pagos estimados durante el año. Suelen ser trimestrales; revisa las fechas actuales en el IRS."
   },
   {
    "h": "Deducciones",
    "b": "Los gastos ordinarios y necesarios del negocio pueden ser deducibles. El millaje puede usar costos reales o la tarifa estándar del IRS, que cambia; revisa la tarifa actual."
   },
   {
    "h": "Registros",
    "b": "El IRS recomienda guardar registros que respalden ingresos y gastos: recibos, facturas, estados de cuenta y registros de millaje."
   },
   {
    "h": "¿Pasatiempo o negocio?",
    "b": "El IRS considera factores como si lo manejas como negocio y dependes del ingreso. La respuesta cambia cómo se tratan ingresos y gastos.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Abre una cuenta separada para el ingreso extra.",
   "Guarda cada recibo el mismo día.",
   "Registra las millas al manejar.",
   "Aparta una parte de cada pago para impuestos.",
   "Revisa la página de impuestos estimados del IRS cada trimestre."
  ],
  "faq": [
   {
    "q": "Gané poco. ¿Igual lo declaro?",
    "a": "El IRS dice que el ingreso por trabajo extra generalmente se declara aunque no recibas un formulario. Revisa la página de economía de plataformas del IRS."
   },
   {
    "q": "¿Cuánto debo apartar?",
    "a": "Depende de tu situación. La calculadora usa un ejemplo; un profesional puede darte un número real."
   }
  ]
 },
 "sbvalidate": {
  "title": "Valida un negocio extra antes de gastar",
  "desc": "Lista barata de validación y puntuación interactiva para probar una idea antes de comprar cursos, inventario o anuncios.",
  "crumb": "Valida antes de gastar",
  "h1": "Valida antes de gastar",
  "lead": "Primero consigue un sí real de un cliente real.",
  "keyPoints": [
   "Habla con posibles clientes.",
   "Consigue un pedido o depósito pagado.",
   "Prueba con un presupuesto mínimo.",
   "Fija una fecha límite."
  ],
  "notice": "Información general. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Validar significa tener pruebas de que la gente pagará, no que tus amigos digan que es buena idea.",
  "sections": [
   {
    "h": "Pruebas baratas",
    "b": "Una descripción de una página, un mensaje a diez posibles clientes o un anuncio local pequeño. Gasta horas, no cientos."
   },
   {
    "h": "Qué cuenta como prueba",
    "b": "Dinero o un compromiso firme: un depósito, un piloto pagado, un trabajo agendado. Los likes no cuentan."
   },
   {
    "h": "Haz las cuentas primero",
    "b": "Usa la calculadora de pago real con costos y horas honestos antes de comprometerte."
   },
   {
    "h": "Señales de alerta",
    "b": "Solo tus amigos dicen que sí. Nadie paga antes de que esté listo. Necesitas comprar un curso para empezar.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Escribe la oferta en dos frases.",
   "Pregunta a diez posibles compradores.",
   "Pide un depósito o piloto pagado.",
   "Haz las cuentas.",
   "Decide en tu fecha límite."
  ],
  "faq": [
   {
    "q": "¿A cuántas personas debo preguntar?",
    "a": "Las suficientes para ver un patrón. Diez conversaciones reales valen más que cien likes."
   },
   {
    "q": "¿Debo hacer una web primero?",
    "a": "Normalmente no. Una página o mensaje simple basta para medir interés."
   }
  ]
 },
 "sbflags": {
  "title": "Señales de alerta de gurús de trabajos extra",
  "desc": "Señales de alerta en ofertas de trabajos extra: ingreso pasivo, seis cifras desde tu celular, mentorías pagadas y reclutamiento tipo MLM.",
  "crumb": "Señales de alerta",
  "h1": "Señales de alerta de gurús",
  "lead": "Detecta la venta antes de que te cueste.",
  "keyPoints": [
   "“Pasivo” suele significar que alguien te está vendiendo.",
   "Las capturas de ingresos no prueban nada.",
   "Pagar por reclutar es una alerta.",
   "La presión por comprar ya es una señal."
  ],
  "notice": "Información general, no asesoría. Revisa cualquier oferta con cuidado antes de pagar.",
  "intro": "Algunos ganan más vendiendo sueños de trabajos extra que haciéndolos. Estas señales indican una venta.",
  "sections": [
   {
    "h": "“Ingreso pasivo”",
    "b": "Un negocio real exige trabajo: clientes, soporte, impuestos. Las promesas de dinero mientras duermes se saltan lo difícil.",
    "tab": "risks"
   },
   {
    "h": "“Seis cifras desde tu celular”",
    "b": "Grandes promesas de ingreso sin resultados típicos ni costos. Ingresos no son ganancias, y el resultado de uno no es el tuyo.",
    "tab": "risks"
   },
   {
    "h": "Mentorías pagadas",
    "b": "Un curso barato lleva a un “círculo interno” o coaching caro. Pide por escrito qué recibes y las condiciones de reembolso.",
    "tab": "risks"
   },
   {
    "h": "Reclutamiento tipo MLM",
    "b": "Si el pago depende más de reclutar o comprar inventario que de vender a clientes reales, la FTC aconseja cuidado.",
    "tab": "risks"
   },
   {
    "h": "Urgencia y secreto",
    "b": "“Solo quedan 3 lugares”, “no se lo digas a nadie”. Una oportunidad real resiste una noche de sueño y una segunda opinión.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Pregunta qué recibes exactamente.",
   "Pide resultados típicos, no los mejores casos.",
   "Lee las condiciones de reembolso.",
   "Busca el nombre de la oferta con “queja”.",
   "Espera 48 horas antes de pagar."
  ],
  "faq": [
   {
    "q": "¿Todos los cursos son malos?",
    "a": "No. Júzgalos por contenido claro, reembolsos justos y sin promesas de ingresos."
   },
   {
    "q": "¿El MLM es ilegal?",
    "a": "No siempre, pero las pirámides sí. La FTC explica cómo distinguirlos."
   }
  ]
 },
 "ivcalc": {
  "title": "Calculadora de crecimiento compuesto y comisiones",
  "desc": "Mira cómo un monto inicial, aportes mensuales, un rendimiento supuesto y comisiones anuales cambian un saldo con el tiempo. Solo educación.",
  "crumb": "Crecimiento y comisiones",
  "h1": "Calculadora de crecimiento compuesto y comisiones",
  "lead": "Comisiones pequeñas, plazos largos, gran diferencia.",
  "keyPoints": [
   "Crecimiento con y sin comisiones, lado a lado.",
   "El rendimiento es un supuesto que eliges, no una predicción.",
   "Muestra cuánto cuestan las comisiones.",
   "Se guarda solo en este navegador."
  ],
  "notice": "Solo educación. No es asesoría financiera, legal, fiscal ni de inversión. El rendimiento supuesto no es una predicción; los rendimientos reales varían y pueden ser negativos.",
  "intro": "Cambia los números y mira las dos líneas. La diferencia es lo que cuestan las comisiones.",
  "sections": [
   {
    "h": "Crecimiento compuesto",
    "b": "El crecimiento genera crecimiento sobre sí mismo con el tiempo. Investor.gov de la SEC explica el interés compuesto y tiene su propia calculadora."
   },
   {
    "h": "Por qué importan las comisiones",
    "b": "Una comisión anual sale de todo el saldo cada año, así que su costo también se compone. Investor.gov explica el índice de gastos."
   },
   {
    "h": "Límites",
    "b": "Los rendimientos reales no son constantes. No se modelan impuestos, inflación ni momento. Es una herramienta de hipótesis, no un pronóstico.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Ingresa un monto inicial.",
   "Agrega un aporte mensual.",
   "Elige un rendimiento anual supuesto.",
   "Ingresa la comisión anual en %.",
   "Compara las dos líneas y el costo de comisiones."
  ],
  "faq": [
   {
    "q": "¿Qué rendimiento debo usar?",
    "a": "No recomendamos ninguno. Prueba varios, incluidos bajos y cero. Es un supuesto, no una predicción."
   },
   {
    "q": "¿Cómo se modelan las comisiones?",
    "a": "La comisión anual se descuenta del saldo cada mes (una doceava parte), después del crecimiento y los aportes."
   }
  ]
 },
 "ivbasics": {
  "title": "Fundamentos de inversión: acciones, bonos, fondos y diversificación",
  "desc": "Explicaciones simples de acciones, bonos y fondos, la relación riesgo-rendimiento y la diversificación, con fuentes de la SEC y FINRA. Solo educación.",
  "crumb": "Fundamentos de inversión",
  "h1": "Fundamentos de inversión",
  "lead": "Las piezas básicas, sin exageraciones.",
  "keyPoints": [
   "Acciones son propiedad; bonos son préstamos.",
   "Los fondos reúnen muchas inversiones.",
   "Más rendimiento potencial implica más riesgo.",
   "Diversificar reparte el riesgo; no lo elimina."
  ],
  "notice": "Solo educación. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Antes de que alguien te venda un sistema, conoce las piezas básicas.",
  "sections": [
   {
    "h": "Acciones",
    "b": "Una parte de una empresa. Su valor puede subir o bajar, a veces mucho. Investor.gov y FINRA explican cómo funcionan."
   },
   {
    "h": "Bonos",
    "b": "Un préstamo a un gobierno o empresa que paga interés. Tienen sus propios riesgos, como el de tasa de interés y el de crédito."
   },
   {
    "h": "Fondos",
    "b": "Los fondos mutuos y cotizados reúnen dinero para tener muchas inversiones. Cobran comisiones, indicadas como índice de gastos."
   },
   {
    "h": "Riesgo vs rendimiento",
    "b": "Las inversiones con más rendimiento potencial generalmente tienen más riesgo de pérdida. Ninguna inversión está libre de riesgo."
   },
   {
    "h": "Diversificación",
    "b": "Repartir el dinero entre inversiones distintas puede reducir el impacto de una pérdida. No garantiza ganancias ni protege de todas las pérdidas.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "¿Cuál debo comprar?",
    "a": "No hacemos recomendaciones. Esta página solo explica conceptos. Considera a un profesional con licencia."
   },
   {
    "q": "¿Diversificar es una garantía?",
    "a": "No. Investor.gov señala que ayuda a manejar el riesgo pero no asegura ganancias ni evita pérdidas."
   }
  ]
 },
 "ivtrade": {
  "title": "Trading vs invertir: lo que dicen los reguladores",
  "desc": "Por qué el day trading es riesgoso y por qué importan costos e impuestos, solo con declaraciones de la SEC, FINRA y el IRS. Solo educación.",
  "crumb": "Trading vs invertir",
  "h1": "Trading vs invertir",
  "lead": "Lo que de verdad dicen los reguladores.",
  "keyPoints": [
   "La SEC califica el day trading como muy riesgoso.",
   "Los costos suman en cada operación.",
   "Las ganancias de corto plazo tributan distinto.",
   "El margen puede ampliar pérdidas."
  ],
  "notice": "Solo educación. Cada afirmación enlaza a una fuente oficial. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Invertir suele significar mantener por años. Hacer trading es comprar y vender con frecuencia. Sus costos y riesgos son muy distintos.",
  "sections": [
   {
    "h": "La SEC sobre el day trading",
    "b": "La SEC escribe que la mayoría de los inversionistas individuales no tienen la riqueza, el tiempo ni el temperamento para ganar dinero y soportar las pérdidas devastadoras que el day trading puede traer."
   },
   {
    "h": "Costos",
    "b": "La SEC señala que los day traders tienen gastos altos, como comisiones, capacitación y computadoras, y deben saber cuánto necesitan ganar solo para no perder."
   },
   {
    "h": "Margen",
    "b": "FINRA advierte que el trading intradía frecuente tiene riesgos, sobre todo con margen, incluida la pérdida de parte o toda tu inversión."
   },
   {
    "h": "Impuestos",
    "b": "El IRS dice que los activos mantenidos un año o menos generan ganancias o pérdidas de corto plazo, que generalmente tributan distinto de las de largo plazo.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "¿Todos pierden con el day trading?",
    "a": "Solo repetimos lo que dicen los reguladores: la SEC lo califica como muy riesgoso."
   },
   {
    "q": "¿El trading es ilegal?",
    "a": "No. La SEC dice que no es ilegal ni poco ético, pero puede ser muy riesgoso."
   }
  ]
 },
 "ivfees": {
  "title": "Comisiones y costos de inversión: índice de gastos y su efecto",
  "desc": "Cómo el índice de gastos, los costos de operación y los honorarios reducen un saldo con el tiempo, con un gráfico interactivo. Solo educación.",
  "crumb": "Comisiones y costos",
  "h1": "Comisiones y costos",
  "lead": "El número que sí puedes controlar.",
  "keyPoints": [
   "El índice de gastos se cobra cada año.",
   "Los costos de operación crecen con la frecuencia.",
   "Los honorarios suelen ser un % del saldo.",
   "Las comisiones se componen como el crecimiento, al revés."
  ],
  "notice": "Solo educación. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Los rendimientos son inciertos. Las comisiones son seguras. Mueve la comisión y mira crecer la diferencia.",
  "sections": [
   {
    "h": "Índice de gastos",
    "b": "El costo operativo anual de un fondo como porcentaje de tu inversión. Investor.gov explica cómo reduce el rendimiento."
   },
   {
    "h": "Costos de operación",
    "b": "Comisiones, diferenciales y otros costos cada vez que compras o vendes. Más operaciones, más costos."
   },
   {
    "h": "Honorarios de asesoría",
    "b": "Los asesores suelen cobrar un porcentaje del saldo cada año, una tarifa fija o por hora. Pide todas las comisiones por escrito."
   },
   {
    "h": "A plena vista",
    "b": "Una comisión que suena pequeña se cobra sobre todo el saldo, cada año, mientras inviertas.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "¿Qué comisión es buena?",
    "a": "No recomendamos productos. Compara los costos totales por escrito y usa el gráfico para ver su efecto."
   },
   {
    "q": "¿Dónde veo las comisiones de un fondo?",
    "a": "En su prospecto y tabla de comisiones. Investor.gov explica qué buscar."
   }
  ]
 },
 "ivflags": {
  "title": "Señales de alerta de gurús de trading",
  "desc": "Señales de alerta en cursos de trading y grupos de señales: rendimientos garantizados, grupos de inflado, desafíos de fondeo y capturas falsas.",
  "crumb": "Señales de alerta",
  "h1": "Señales de alerta de gurús de trading",
  "lead": "Si suena garantizado, no lo es.",
  "keyPoints": [
   "Los rendimientos garantizados son una señal clásica de fraude.",
   "Las compras en grupo pueden ser inflado y venta.",
   "Las capturas de ganancias son fáciles de falsificar.",
   "Los desafíos pagados ganan con las tarifas."
  ],
  "notice": "Información general, no asesoría. Revisa cualquier oferta con cuidado y usa fuentes oficiales.",
  "intro": "Los reguladores advierten sobre muchas de estas ofertas. Esto es lo que debes vigilar.",
  "sections": [
   {
    "h": "“Rendimientos garantizados”",
    "b": "Toda inversión tiene riesgo. Prometer rendimientos altos garantizados es una señal clásica de alerta. Investor.gov explica cómo evitar el fraude.",
    "tab": "risks"
   },
   {
    "h": "Grupos de señales e inflado",
    "b": "Los grupos que dicen a todos qué comprar al mismo tiempo pueden ser esquemas de inflar y vender (pump and dump). Investor.gov explica cómo funcionan.",
    "tab": "risks"
   },
   {
    "h": "Capturas falsas de ganancias",
    "b": "Las capturas de grandes ganancias se editan, se eligen a conveniencia o vienen de cuentas demo. La SEC advierte sobre fraudes en redes sociales.",
    "tab": "risks"
   },
   {
    "h": "Desafíos de cuentas fondeadas",
    "b": "Pagas por intentar obtener una “cuenta fondeada” y los reinicios cuestan más. Lee las reglas y reembolsos; pregunta cuántos usuarios cobran de verdad.",
    "tab": "risks"
   },
   {
    "h": "Presión y secreto",
    "b": "“Última oportunidad”, “solo VIP”, “no se lo digas a nadie”. La presión es una herramienta de venta, no una estrategia.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "¿Todos los cursos de trading son estafas?",
    "a": "No. Pero ningún curso puede garantizar rendimientos, y las promesas de ganancias son una alerta."
   },
   {
    "q": "¿Dónde verifico a una persona o firma?",
    "a": "Investor.gov y FINRA tienen herramientas para verificar registros. La CFTC tiene recursos para futuros y otros mercados."
   }
  ]
 }
});

Object.assign(L.hub.cards, {
 "trwhat": {
  "t": "Qué es el trading",
  "d": "Day trading, margen, opciones y venta en corto, en palabras simples."
 },
 "trcalc": {
  "t": "Calculadora de costos de trading",
  "d": "Costos anuales del trading frecuente y la ganancia para no perder."
 },
 "trstudies": {
  "t": "Lo que encontraron los estudios",
  "d": "Lo que informan reguladores e investigaciones sobre los day traders."
 },
 "trmargin": {
  "t": "Margen y reglas de day trading",
  "d": "Dinero prestado y cómo cambió en 2026 la regla del pattern day trader."
 }
});
Object.assign(L.guides, {
 "trwhat": {
  "title": "Qué es el trading: day trading, margen, opciones y venta en corto",
  "desc": "Explicaciones simples de day trading, margen, opciones y venta en corto, con fuentes de la SEC y FINRA. Solo educación.",
  "crumb": "Qué es el trading",
  "h1": "Qué es el trading",
  "lead": "Las palabras que usan los traders, en simple.",
  "keyPoints": [
   "Trading es comprar y vender seguido, a veces en un mismo día.",
   "Margen es pedir dinero prestado al bróker.",
   "Las opciones son contratos, no acciones.",
   "La venta en corto apuesta a que el precio baje."
  ],
  "notice": "Solo educación. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Antes de que alguien te venda un sistema de trading, conoce qué significan las palabras básicas.",
  "sections": [
   {
    "h": "Trading vs invertir",
    "b": "Invertir suele significar mantener por años. Hacer trading es comprar y vender seguido para aprovechar movimientos cortos. Mira <a href=\"/resources/investing-basics/trading-vs-investing/\">Trading vs invertir</a>."
   },
   {
    "h": "Day trading",
    "b": "Comprar y vender la misma inversión el mismo día. Investor.gov tiene una definición simple."
   },
   {
    "h": "Margen",
    "b": "Pedir dinero prestado al bróker para comprar más de lo que permite tu efectivo. Puede ampliar ganancias y también pérdidas, incluso más allá de lo que pusiste."
   },
   {
    "h": "Opciones",
    "b": "Un contrato que da el derecho, pero no la obligación, de comprar o vender algo a un precio fijo antes de una fecha. Las opciones pueden vencer sin valor."
   },
   {
    "h": "Venta en corto",
    "b": "Pedir acciones prestadas, venderlas y esperar recomprarlas más baratas. Si el precio sube, las pérdidas pueden seguir creciendo.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "¿Debería empezar a hacer trading?",
    "a": "No hacemos recomendaciones. Esta página solo explica términos. Considera a un profesional con licencia."
   },
   {
    "q": "¿Dónde están las señales de alerta?",
    "a": "Mira Señales de alerta de gurús de trading: grupos de señales, rendimientos garantizados y capturas falsas."
   }
  ]
 },
 "trcalc": {
  "title": "Calculadora de costos de trading: costos anuales y punto de equilibrio",
  "desc": "Estima el costo anual del trading frecuente según operaciones por mes, comisiones, diferencial y otros costos, y la ganancia necesaria para no perder. Solo educación.",
  "crumb": "Costos de trading",
  "h1": "Calculadora de costos de trading",
  "lead": "Cada operación tiene un costo. Mira cuánto suma un año.",
  "keyPoints": [
   "Cuenta comisiones, el diferencial y otros costos.",
   "Muestra los costos anuales en dólares.",
   "Muestra la ganancia anual necesaria solo para no perder.",
   "Se guarda solo en este navegador."
  ],
  "notice": "Solo educación. No es asesoría financiera, legal, fiscal ni de inversión. Todos los valores son ejemplos que puedes cambiar.",
  "intro": "El diferencial es la diferencia entre el precio de compra y el de venta. Es un costo en cada ida y vuelta (una compra más una venta).",
  "sections": [
   {
    "h": "Qué cuenta como costo",
    "b": "Comisiones por operación, el diferencial y otros costos como suscripciones de datos o software. Los impuestos pueden sumar más; mira la página del IRS sobre ganancias de capital."
   },
   {
    "h": "Ganancia de equilibrio",
    "b": "Lo que tus operaciones deben ganar en un año solo para cubrir costos, antes de cualquier ganancia. Aquí también se muestra como porcentaje del tamaño de la cuenta."
   },
   {
    "h": "Límites",
    "b": "Los costos reales varían según bróker, inversión y tamaño de la orden. El deslizamiento (recibir un precio peor al esperado) no se incluye salvo que lo sumes al diferencial.",
    "tab": "risks"
   }
  ],
  "steps": [
   "Ingresa operaciones por mes.",
   "Ingresa el monto promedio por operación.",
   "Agrega la comisión por operación y el diferencial.",
   "Agrega otros costos mensuales.",
   "Compara los costos anuales con el tamaño de tu cuenta."
  ],
  "faq": [
   {
    "q": "¿Los costos por defecto son reales?",
    "a": "No. Son valores de ejemplo. Revisa la tabla de comisiones de tu bróker."
   },
   {
    "q": "¿Llegar al equilibrio es ganar?",
    "a": "No. El equilibrio significa solo cubrir costos."
   }
  ]
 },
 "trstudies": {
  "title": "Lo que encontraron los estudios sobre el day trading",
  "desc": "Lo que informan la SEC, FINRA e investigaciones publicadas sobre los resultados de los day traders, citado con fuentes. Solo educación.",
  "crumb": "Lo que encontraron los estudios",
  "h1": "Lo que encontraron los estudios",
  "lead": "Lo que informan reguladores e investigadores, con enlaces.",
  "keyPoints": [
   "La SEC califica el day trading como muy riesgoso.",
   "Un estudio en Brasil encontró que la mayoría de los day traders persistentes perdieron dinero.",
   "Un estudio en Taiwán analizó la habilidad de los day traders.",
   "Resultados de un mercado o periodo pueden no aplicar en otro."
  ],
  "notice": "Solo educación. Los hallazgos se citan como los presenta cada fuente. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "Quienes venden cursos suelen mostrar ganadores. La investigación mira a todos.",
  "sections": [
   {
    "h": "La SEC",
    "b": "La SEC escribe que la mayoría de los inversionistas individuales no tienen la riqueza, el tiempo ni el temperamento para ganar dinero y soportar las pérdidas devastadoras que el day trading puede traer."
   },
   {
    "h": "Estudio en Brasil (2019)",
    "b": "En “Day Trading for a Living?”, los investigadores siguieron a personas que empezaron a hacer day trading de futuros de acciones en Brasil entre 2013 y 2015. El estudio encontró que el 97% de quienes siguieron más de 300 días perdieron dinero. Es el hallazgo de este estudio para ese mercado y periodo."
   },
   {
    "h": "Estudio en Taiwán (2014)",
    "b": "“The Cross-Section of Speculator Skill: Evidence from Day Trading” estudió a day traders en Taiwán y si algunos mostraban habilidad duradera. Léelo para ver sus métodos y resultados."
   },
   {
    "h": "Límites de los estudios",
    "b": "Cada estudio cubre un mercado y periodo. Los resultados pasados no predicen los resultados futuros de nadie.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "¿Estos estudios dicen que todos pierden?",
    "a": "No. Informan resultados de los grupos estudiados. Los citamos como los presentan sus autores."
   },
   {
    "q": "¿Por qué no citar resultados de cursos?",
    "a": "Los resultados que reporta un vendedor son difíciles de verificar. Usamos reguladores e investigación publicada."
   }
  ]
 },
 "trmargin": {
  "title": "Margen y la regla del pattern day trader: qué cambió en 2026",
  "desc": "Cómo funciona el margen (préstamo del bróker) y cómo FINRA reemplazó las reglas del pattern day trader con nuevos requisitos de margen intradía en 2026. Solo educación.",
  "crumb": "Margen y reglas",
  "h1": "Margen y reglas de day trading",
  "lead": "Dinero prestado y una regla que cambió.",
  "keyPoints": [
   "El margen es dinero prestado y puede ampliar pérdidas.",
   "FINRA adoptó nuevos requisitos de margen intradía.",
   "Entraron en vigor el 4 de junio de 2026.",
   "Los brókers pueden hacer la transición hasta el 20 de octubre de 2027; pregúntale al tuyo."
  ],
  "notice": "Solo educación. Las reglas cambian; revisa FINRA y tu bróker. No es asesoría financiera, legal, fiscal ni de inversión.",
  "intro": "El margen permite operar con dinero prestado. Las reglas sobre trading frecuente cambiaron en 2026.",
  "sections": [
   {
    "h": "Cómo funciona el margen",
    "b": "Pides prestado al bróker usando tu cuenta como respaldo. Si las pérdidas crecen, el bróker puede pedir más dinero o vender tus posiciones."
   },
   {
    "h": "La regla anterior",
    "b": "Con las reglas anteriores de FINRA, un cliente que hacía cuatro o más day trades en cinco días hábiles podía ser marcado como “pattern day trader” y necesitaba al menos $25,000 en la cuenta de margen."
   },
   {
    "h": "Qué cambió",
    "b": "FINRA dice que adoptó nuevos requisitos de margen intradía que reemplazan los requisitos anteriores de margen para day trading, incluidos los del pattern day trader. Entraron en vigor el 4 de junio de 2026, con un periodo de transición hasta el 20 de octubre de 2027. Tu bróker podría seguir usando las reglas anteriores durante la transición."
   },
   {
    "h": "Margen intradía",
    "b": "FINRA explica que el margen intradía se basa en las posiciones durante el día de negociación, no solo al cierre. Si la cuenta queda corta, la firma espera que se cubra pronto.",
    "tab": "risks"
   }
  ],
  "faq": [
   {
    "q": "¿La regla de $25,000 todavía me aplica?",
    "a": "Depende de tu bróker durante el periodo de transición, que según FINRA llega hasta el 20 de octubre de 2027. Pregunta a tu bróker qué reglas usa."
   },
   {
    "q": "¿El margen es seguro?",
    "a": "FINRA advierte que el trading intradía frecuente tiene riesgos, sobre todo con margen, incluida la pérdida de parte o toda tu inversión."
   }
  ]
 }
});


/* upsells: pack card mapping + thumbnails, side business kit in Everything */
(function(){var C={"section8": {"t": "¿Quieres libros de renta y plantillas para propietarios listos para usar?", "p": "Completo · $9.97", "tier": "everything", "img": "rent"}, "deal": {"img": "deal"}, "brrrr": {"img": "deal"}, "fincalc": {"img": "deal"}, "finbasics": {"img": "deal"}, "fintypes": {"img": "deal"}, "finopm": {"img": "deal"}, "finflags": {"img": "deal"}, "sourcing": {"img": "lead"}, "wholesaling": {"img": "lead"}, "taxdeeds": {"img": "lead"}, "llc": {"img": "rent"}, "dscalc": {"img": "prod"}, "dsbasics": {"img": "prod"}, "dsproducts": {"img": "prod"}, "dsmargins": {"img": "prod"}, "dsflags": {"img": "prod"}, "sbcalc": {"t": "¿Quieres una hoja de negocio extra para tu pago por hora y tus registros?", "p": "Completo · $9.97", "tier": "everything", "img": "side"}, "sbbasics": {"t": "¿Quieres una hoja de negocio extra para tu pago por hora y tus registros?", "p": "Completo · $9.97", "tier": "everything", "img": "side"}, "sbtaxes": {"t": "¿Quieres un registro de ingresos y gastos para tu negocio extra?", "p": "Completo · $9.97", "tier": "everything", "img": "side"}, "sbvalidate": {"t": "¿Quieres una hoja de negocio extra para tu pago por hora y tus registros?", "p": "Completo · $9.97", "tier": "everything", "img": "side"}, "sbflags": {"t": "¿Quieres una hoja de negocio extra para tu pago por hora y tus registros?", "p": "Completo · $9.97", "tier": "everything", "img": "side"}};Object.keys(C).forEach(function(k){L.packs.cards[k]=Object.assign({},L.packs.cards[k]||{},C[k]);});
var E=L.packs.items.filter(function(i){return i.id==='everything';})[0]; if(E){E.d="Todo lo del Kit, más el kit para arrendadores, el kit de investigación de dropshipping y el kit de negocio extra."; if(E.inside.indexOf("Kit de negocio extra: calculadora de pago real por hora, registro de ingresos y gastos, y una guía para empezar")<0) E.inside.push("Kit de negocio extra: calculadora de pago real por hora, registro de ingresos y gastos, y una guía para empezar");}})();

if (typeof module === "object" && module.exports) module.exports = L;
else { root.CL_I18N = root.CL_I18N || {}; root.CL_I18N.es = L; }
})(typeof window !== "undefined" ? window : this);
