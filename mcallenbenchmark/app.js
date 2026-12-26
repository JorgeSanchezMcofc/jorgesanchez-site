"use strict";
const T = {
  en: {
    brand: "McAllen Chamber of Commerce", h1: "Know your market before you make your next move",
    lede: "Pick your type of business and where you are. We show you your competition, your customers and how the local economy is doing, using public Census, BLS and Texas Comptroller data.",
    s1: "What kind of business?", s2: "Where?", orzip: "or pick a ZIP code", skip: "Show the whole county", change: "Change", srcs: "Where the numbers come from", county: "All of Hidalgo County",
    wheresub: n => `Type your address, or click the map. The bright dots are ${n} businesses like yours.`, hint0: n => `Each dot is one of ${n} businesses in Hidalgo County.`, hint1: (n, i) => `<b>${n}</b> ${i}`,
    q_performance: "How am I doing?", q_market: "Is there room to grow?", q_customers: "Who are my customers?", q_competition: "Who am I up against?",
    v: { up: (n, p) => `${n} businesses like yours, ${p} more than in 2018.`, flat: n => `${n} businesses like yours, about the same as in 2018.`, down: (n, p) => `${n} businesses like yours, ${p} fewer than in 2018.`, none: n => `${n} businesses like yours in the county.` },
    a: { perf: (r, g, e) => `The average one sells ${r} a year (${g}) and has ${e} employees here.`, perf0: e => `The average one has ${e} employees. Sales are not published.`, cus: (p, i) => `${p} people, with a median household income of ${i}.`, cusx: (p, v, c) => `${p} people. Each spends about ${v} a year on ${c}.`, best: (z, c) => `The ZIP code with the most demand per competitor is ${z} ${c}.`, comp: (n, y) => `${n} locations in the county, ${y} opened in the last 2 years.` },
    c_net: "Job growth in a year", c_net_n: y => `Jobs created minus jobs lost, as a share of jobs, ${y}. The US figure is for the whole sector.`, c_pc: "Industry sales per resident", c_pc_n: "Average sales per business times number of businesses, divided by population. Approximate.", c_ce: "Sales per dollar of pay", c_ce_n: "Sales per employee divided by average pay.", what: "What this means", see: "See details", by_person: "Per person", by_house: "Per household", yourcat: "your category", allcats: "Show every category", less: "Show fewer", hide: "Close",
    loading: "Loading data…", l_ind: "Type of business", l_addr: "Your address (optional)", go: "Find", l_zip: "ZIP code",
    ind_ph: "Restaurant, auto repair, dentist…", addr_ph: "1200 N 10th St", popular: "Popular:",
    sum_t: "What this means for you", copy: "Copy summary", copied: "Summary copied", copyfail: "Couldn't copy. Select the text and copy it.",
    tab1: "How I'm doing", tab2: "My market", tab3: "My customers", tab4: "My competition",
    p_cmp: "Compare your business", p_cmp_h: "Optional. Enter your numbers to see how you stack up. Nothing you type leaves this page.",
    l_rev: "Annual sales ($)", l_emp: "Employees", l_pay: "Annual payroll ($)", l_year: "Year you opened", clear: "Clear",
    typ_t: "The typical business in your industry in Hidalgo County",
    typ: { rev: "Sales per business", emp: "Employees per business", wage: "Average pay per employee", n: "Businesses with employees", year: "Typical first year of sales" },
    p_rank: "Where you rank", p_rank_h: "Share of businesses in your industry that are smaller than yours.",
    p_avg: "You vs. the average business", p_avg_h: "Averages per business in your industry.",
    hidalgo: "Hidalgo Co.", texas: "Texas", us: "US", you: "You",
    t_rev: "Sales", t_emp: "Employees", t_rpe: "Sales per employee", t_wage: "Pay per employee", t_year: "Years open", older: "Open longer than", yr_src: "of local businesses with an active sales tax permit",
    vs_hidalgo: "of the county average", vs_texas: "of the Texas average", vs_us: "of the US average",
    bigger: "Bigger than", of_biz: "of local businesses", est: "estimated", real: "actual",
    above: "Above average", near: "Near average", below: "Below average", nodata: "Not published",
    rankRows: { emp: "Employees", rev: "Sales" },
    fallbackUS: "The Census does not publish local or Texas sales for this industry, so sales comparisons use the US average.",
    typ_h: "Each card shows the most local figure published. The other levels are below it.",
    p_cost: "Costs, turnover and margins", p_cost_h: "What it takes to run a business like yours. We show the local figure when it exists, then Texas, then the US.",
    c_turn: "Employee turnover per quarter", c_turn_n: (y, tx) => `Share of stable jobs that change hands each quarter, average of ${y}. The US figure is for the whole sector${tx ? ", and so is Texas" : ""}.`,
    c_ins: "Health insurance per employee, per year", c_ins_n: c => `Average premium for employee-only coverage in your industry group, 2025. In Texas the employee pays ${c} of it.`,
    c_off: "Businesses that offer health insurance", c_off_n: "Share of private businesses in your industry group, 2025.",
    c_wc: "Workers' comp, per $100 of payroll", c_wc_n: c => `Expected cost of claims for class code ${c}, July 2026. Your insurer multiplies it to add its own expenses, so the real rate is higher. Office staff: $0.02.`, c_wc_one: "Published for Texas only",
    c_corp: "Net margin, corporations", c_sole: "Net margin, sole proprietors", c_nat: "Published for the US only", c_corp_n: n => `Profit as a share of receipts, all sizes, 2023. IRS group: ${n}.`, c_sole_n: n => `Profit as a share of receipts, before paying the owner, 2023. IRS group: ${n}.`,
    g_cmp: "Change in number of businesses, 2018-2023",
    b_show: n => `Show businesses (${n})`, b_near: "Closest to you first", b_zipf: z => `ZIP ${z} first`, b_more: n => `and ${n} more`, b_note: "Businesses in industries that usually buy or sell this. They are leads, not confirmed customers or suppliers.",
    fallbackTX: "The Census withholds Hidalgo County sales for this industry, so sales comparisons use the Texas average.",
    norev: "The Census does not publish sales for this industry. Sales comparisons are not available.",
    sub: (c, n) => `${n} businesses with employees in Hidalgo County · NAICS ${c}`,
    p_grow: "Is your market growing?", grow_h: "Businesses (Census, 2018-2023) and jobs (BLS, 2019-2025) in your industry in Hidalgo County.",
    g_est: "Businesses", g_jobs: "Jobs", g_county: "All industries in the county", growing: "Growing", stable: "Stable", shrinking: "Shrinking",
    p_adv: "Where the opportunity is",
    adv_h_cat: c => `ZIP codes with the most household spending on ${c} for each competitor. 100 = county average.`,
    adv_h_b2b: "ZIP codes with the most businesses that buy from your industry, for each competitor. 100 = county average.",
    adv_cols_cat: ["ZIP", "Household spending", "Competitors", "Index"], adv_cols_b2b: ["ZIP", "Potential customers", "Competitors", "Index"],
    p_map: "Map of Hidalgo County", p_map_h: "Switch between ZIP codes and neighborhoods, pick what to color by, and click an area to see its details. Scroll or use + and − to zoom; drag to move.",
    lay_zip: "ZIP codes", lay_tract: "Neighborhoods", tract: "Tract", rural: "Rural area",
    m: { comp: "Competitors", dens: "Competitors per 10k residents", pop: "Population", inc: "Median household income", spend: "Household spending", opp: "Opportunity index" },
    tm: { pop: "Population", inc: "Median household income", age: "Median age", hisp: "Hispanic or Latino", spa: "Speak Spanish at home", bach: "Bachelor's or higher", home: "Median home value", pov: "Below poverty line", hh: "Households", unemp: "Unemployment rate", spend: "Spending in your category", spendhh: "Spending per household, your category" },
    pobox: "PO box ZIP, no map area",
    p_pulse: "McAllen economic pulse", p_pulse_h: "Latest month reported and change vs. the same month last year. Picked for your industry.", yoy: "vs. last year",
    p_demo: "Who lives near you", demo_h: a => `Residents of ${a} compared with other levels. Pick a neighborhood on the map under "Is there room to grow?", or enter your address, to see it here.`,
    d: { population: "Population", households: "Households", median_hh_income: "Median household income", median_age: "Median age", hispanic_pct: "Hispanic or Latino", spanish_pct: "Speak Spanish at home", bach_pct: "Bachelor's degree or higher", median_home_value: "Median home value", owner_pct: "Homeowners", poverty_pct: "Below poverty line" },
    p_spend: "How households here spend their money",
    spend_h: y => `What people here spend in a year. Our estimate, from the BLS Consumer Expenditure Survey ${y} and the household incomes of each area.`,
    s_cols: ["Category", "", "Total / year", "Per household", "Index"], s_total: "Total spending",
    sg: { food: "Food and drink", house: "Housing", apparel: "Apparel", trans: "Transportation", health: "Healthcare", fun: "Entertainment", care: "Personal care", other: "Other" },
    p_cmap: "Where your competitors are", p_list: "All competitors",
    cmap_h: (n, m) => `${n} locations of this type in Hidalgo County, from the Texas Comptroller's sales tax permit list plus service businesses from Overture Maps; ${m} are on the map. Click a dot or a name for details.`,
    v_heat: "Heat map", v_dots: "Dots", v_both: "Both", w_count: "Weight: number of businesses", w_sales: "Weight: alcohol sales", heat_lo: "Fewer", heat_hi: "More competitors", heat_hi_s: "More alcohol sales",
    pin: "Mark my location on the map", pin_on: "Now click the map where your business is", pin_set: "Your location",
    near_t: "Closest to you", near_none: "Enter your address at the top, or mark your location on the map, to see your closest competitors.",
    within1: "within 1 mile", within3: "within 3 miles", newer: "opened in the last 2 years", medmix: "median alcohol sales", locs: "locations",
    leg_biz: "Competitor", leg_new: "Opened in the last 2 years", leg_near: "Your 10 closest", leg_you: "You", leg_size: "Bigger dot = more alcohol sales", mi: "mi",
    list_h: (n, cbp) => `${n} locations: businesses with a sales tax permit plus service businesses from Overture Maps (marked Directory). The Census counts ${cbp} with employees. Owner-only businesses are included, so the list can be longer than the Census count.`,
    contact: "Contact", web: "Website", social: "Social", dir: "Directory", dir_t: "From Overture Maps. No sales tax permit on file.",
    l_search: "Search by name or street", l_scope_all: "All of Hidalgo County", l_scope_zip: "Only my ZIP",
    sort: { near: "Closest first", sales: "Most alcohol sales", name: "A to Z", new: "Newest first" },
    l_cols: ["Business", "Address", "ZIP", "Selling since", "Distance"], l_mix: "Alcohol sales, 12 mo.", more: n => `Show ${n} more`, new2: "New",
    p_b2b: "Who buys from you, who you buy from",
    b2b_h: (hh, gov, exp) => `Nationally, ${hh} of what your industry sells goes to households, ${gov} to government and ${exp} to exports. The rest goes to other businesses.`,
    b_cus: "Businesses that buy from you", b_sup: "Your suppliers", b_local: "in Hidalgo Co.", b_share: s => `${s} of sales`, b_sshare: s => `${s} of purchases`,
    b2b_none: "Supplier and customer data is not available for this industry.",
    addr_look: "Looking up your address…", addr_ok: (z, a) => `Found: ZIP ${z}${a ? " · " + a : ""}`, addr_fail: "We couldn't find that address. Try number and street, like 1200 N 10th St, or mark it on the map.",
    addr_out: "That spot is outside Hidalgo County.", detail: "See details",
    s: {
      market: (n, nm, g, y0) => `There are ${n} businesses with employees in this industry in Hidalgo County, ${g == null ? "." : g >= 0.05 ? `up ${pp(g)} since ${y0}. The market is growing.` : g > -0.05 ? `about the same as in ${y0}.` : `down ${pp(-g)} since ${y0}. The market is shrinking.`}`,
      zipcomp: (z, n, d, cd) => `Your ZIP (${z}) has ${n} competitors with employees: ${d.toFixed(1)} per 10,000 residents vs. ${cd.toFixed(1)} countywide, ${d < cd * 0.8 ? "so there is less competition than average." : d > cd * 1.2 ? "so it is more crowded than average." : "about average."}`,
      near: (n1, d) => `Your closest competitor is ${d} miles away, and ${n1} ${n1 === 1 ? "is" : "are"} within 1 mile of you.`,
      spend: (z, v, c, i) => `Households in ZIP ${z} spend about ${v} a year on ${c}, ${i >= 110 ? "more" : i <= 90 ? "less" : "about the same"} per household than the county average (index ${i}).`,
      b2b: (p, n) => `${p} of what your industry sells goes to other businesses. There are about ${n} businesses in your customer industries in Hidalgo County.`,
      best: (z, c, i) => `The ZIP code with the most opportunity for this type of business is ${z} ${c} (index ${i}; 100 is average).`,
      perf: (r, p) => `Your sales are ${r >= 1 ? pp(r - 1) + " above" : pp(1 - r) + " below"} the average business, and by employees you are bigger than ${pct(p)} of local businesses.`,
      nonums: "Add your sales and employees in \"How am I doing?\" to see how you compare.",
      mix: m => `Places here that sell alcohol sold a median of ${m} of it in the last 12 months (Texas Comptroller, actual sales).`
    },
    help: {
      rank: "We place you within the Census size groups for your industry (1-4 employees, 5-9, 10-19 and so on). Sales rank is estimated by converting your sales to employees with the industry's sales per employee.",
      growth: "Businesses come from Census County Business Patterns and count places with at least one employee. Jobs come from the BLS Quarterly Census of Employment and Wages.",
      opp: "For each ZIP code we divide demand (household spending in your category, or businesses that buy from your industry) by the competitors already there. 100 is the county average; 150 means 50% more demand per competitor.",
      tract: "Neighborhoods are Census tracts, areas of about 4,000 people. Data comes from the American Community Survey 2020-2024; small areas have larger margins of error.",
      spend: "Estimated with the BLS Consumer Expenditure Survey: average spending by income level, applied to the real income mix of each area and adjusted for Southern and Hispanic spending patterns. Similar in method to commercial providers.",
      permits: "Businesses come from the Texas Comptroller's active sales tax permit list, placed on the map from their address with Census street files (about 9 in 10 could be placed). Service businesses that don't collect sales tax, like doctors, lawyers, insurance agents and salons, come from Overture Maps (December 2026 release). Websites and phone numbers also come from Overture Maps.",
      b2b: "From the BEA national input-output tables (2017): which industries buy what your industry sells, and what your industry buys. Local counts come from the Comptroller list."
    },
    src: "Sources: Census County and ZIP Business Patterns 2023, Economic Census 2022, ACS 5-year 2024, TIGER/Line 2024; BLS QCEW 2025 and Consumer Expenditure Survey 2025; Census QWI 2024-2025; AHRQ MEPS-IC 2025; IRS Statistics of Income 2023; NCCI loss costs filed with the Texas Department of Insurance 2026; BEA input-output 2017; Texas Comptroller sales tax permits and mixed beverage receipts; Overture Maps Foundation Places 2026-12-16 (CDLA Permissive 2.0); McAllen Chamber Economic Pulse. Built by the McAllen Chamber of Commerce. Prototype."
  },
  es: {
    brand: "Cámara de Comercio de McAllen", h1: "Conoce tu mercado antes de dar tu siguiente paso",
    lede: "Elige tu tipo de negocio y dónde estás. Te mostramos tu competencia, tus clientes y cómo va la economía local, con datos públicos del Census, el BLS y el Contralor de Texas.",
    s1: "¿Qué negocio tienes?", s2: "¿Dónde está?", orzip: "o elige un código postal", skip: "Ver todo el condado", change: "Cambiar", srcs: "De dónde salen los números", county: "Todo el Condado de Hidalgo",
    wheresub: n => `Escribe tu dirección o haz clic en el mapa. Los puntos brillantes son ${n} negocios como el tuyo.`, hint0: n => `Cada punto es uno de ${n} negocios en el Condado de Hidalgo.`, hint1: (n, i) => `<b>${n}</b> ${i}`,
    q_performance: "¿Cómo voy?", q_market: "¿Hay espacio para crecer?", q_customers: "¿Quiénes son mis clientes?", q_competition: "¿Contra quién compito?",
    v: { up: (n, p) => `Hay ${n} negocios como el tuyo, ${p} más que en 2018.`, flat: n => `Hay ${n} negocios como el tuyo, casi igual que en 2018.`, down: (n, p) => `Hay ${n} negocios como el tuyo, ${p} menos que en 2018.`, none: n => `Hay ${n} negocios como el tuyo en el condado.` },
    a: { perf: (r, g, e) => `El promedio vende ${r} al año (${g}) y aquí tiene ${e} empleados.`, perf0: e => `El promedio tiene ${e} empleados. No se publican sus ventas.`, cus: (p, i) => `${p} personas, con un ingreso mediano por hogar de ${i}.`, cusx: (p, v, c) => `${p} personas. Cada una gasta unos ${v} al año en ${c}.`, best: (z, c) => `El código postal con más demanda por competidor es ${z} ${c}.`, comp: (n, y) => `${n} locales en el condado; ${y} abrieron en los últimos 2 años.` },
    c_net: "Crecimiento del empleo en un año", c_net_n: y => `Empleos creados menos perdidos, como parte del total, ${y}. El dato de EE.UU. es de todo el sector.`, c_pc: "Ventas de la industria por habitante", c_pc_n: "Venta promedio por negocio por número de negocios, entre la población. Aproximado.", c_ce: "Ventas por cada dólar de sueldo", c_ce_n: "Ventas por empleado entre el sueldo promedio.", what: "Qué significa", see: "Ver detalles", by_person: "Por persona", by_house: "Por hogar", yourcat: "tu categoría", allcats: "Ver todas las categorías", less: "Ver menos", hide: "Cerrar",
    loading: "Cargando datos…", l_ind: "Tipo de negocio", l_addr: "Tu dirección (opcional)", go: "Buscar", l_zip: "Código postal",
    ind_ph: "Restaurante, taller, dentista…", addr_ph: "1200 N 10th St", popular: "Populares:",
    sum_t: "Lo que esto significa para ti", copy: "Copiar resumen", copied: "Resumen copiado", copyfail: "No se pudo copiar. Selecciona el texto y cópialo.",
    tab1: "Cómo voy", tab2: "Mi mercado", tab3: "Mis clientes", tab4: "Mi competencia",
    p_cmp: "Compara tu negocio", p_cmp_h: "Opcional. Escribe tus números para ver cómo te comparas. Lo que escribas no sale de esta página.",
    l_rev: "Ventas anuales ($)", l_emp: "Empleados", l_pay: "Nómina anual ($)", l_year: "Año en que abriste", clear: "Borrar",
    typ_t: "El negocio típico de tu industria en el Condado de Hidalgo",
    typ: { rev: "Ventas por negocio", emp: "Empleados por negocio", wage: "Sueldo promedio por empleado", n: "Negocios con empleados", year: "Año típico de primera venta" },
    p_rank: "Dónde te ubicas", p_rank_h: "Porcentaje de negocios de tu industria que son más chicos que el tuyo.",
    p_avg: "Tú vs. el negocio promedio", p_avg_h: "Promedios por negocio en tu industria.",
    hidalgo: "Cdo. Hidalgo", texas: "Texas", us: "EE.UU.", you: "Tú",
    t_rev: "Ventas", t_emp: "Empleados", t_rpe: "Ventas por empleado", t_wage: "Sueldo por empleado", t_year: "Años abierto", older: "Más tiempo abierto que el", yr_src: "de los negocios locales con permiso de ventas activo",
    vs_hidalgo: "del promedio del condado", vs_texas: "del promedio de Texas", vs_us: "del promedio de EE.UU.",
    bigger: "Más grande que el", of_biz: "de los negocios locales", est: "estimado", real: "real",
    above: "Arriba del promedio", near: "Cerca del promedio", below: "Abajo del promedio", nodata: "No publicado",
    rankRows: { emp: "Empleados", rev: "Ventas" },
    fallbackUS: "El Census no publica ventas locales ni de Texas para esta industria, así que las comparaciones de ventas usan el promedio de EE.UU.",
    typ_h: "Cada tarjeta muestra el dato más local que se publica. Abajo están los otros niveles.",
    p_cost: "Costos, rotación y márgenes", p_cost_h: "Lo que cuesta operar un negocio como el tuyo. Mostramos el dato local si existe; si no, el de Texas y luego el de EE.UU.",
    c_turn: "Rotación de empleados por trimestre", c_turn_n: (y, tx) => `Parte de los empleos estables que cambian de persona cada trimestre, promedio de ${y}. El dato de EE.UU. es de todo el sector${tx ? ", y el de Texas también" : ""}.`,
    c_ins: "Seguro médico por empleado, al año", c_ins_n: c => `Prima promedio de cobertura solo para el empleado en tu grupo de industria, 2025. En Texas el empleado paga ${c}.`,
    c_off: "Negocios que ofrecen seguro médico", c_off_n: "Porcentaje de negocios privados en tu grupo de industria, 2025.",
    c_wc: "Compensación laboral, por cada $100 de nómina", c_wc_n: c => `Costo esperado de reclamos del código ${c}, julio 2026. Tu aseguradora lo multiplica para sumar sus gastos, así que la tarifa real es mayor. Personal de oficina: $0.02.`, c_wc_one: "Solo se publica para Texas",
    c_corp: "Margen neto, corporaciones", c_sole: "Margen neto, dueño único", c_nat: "Solo se publica para EE.UU.", c_corp_n: n => `Utilidad como parte de los ingresos, todos los tamaños, 2023. Grupo del IRS: ${n}.`, c_sole_n: n => `Utilidad como parte de los ingresos, antes de pagarle al dueño, 2023. Grupo del IRS: ${n}.`,
    g_cmp: "Cambio en el número de negocios, 2018-2023",
    b_show: n => `Ver negocios (${n})`, b_near: "Primero los más cercanos a ti", b_zipf: z => `Primero el ZIP ${z}`, b_more: n => `y ${n} más`, b_note: "Negocios de industrias que suelen comprar o vender esto. Son prospectos, no clientes ni proveedores confirmados.",
    fallbackTX: "El Census no publica las ventas de esta industria en el Condado de Hidalgo, así que las comparaciones de ventas usan el promedio de Texas.",
    norev: "El Census no publica ventas de esta industria. No hay comparación de ventas.",
    sub: (c, n) => `${n} negocios con empleados en el Condado de Hidalgo · NAICS ${c}`,
    p_grow: "¿Tu mercado está creciendo?", grow_h: "Negocios (Census, 2018-2023) y empleos (BLS, 2019-2025) de tu industria en el Condado de Hidalgo.",
    g_est: "Negocios", g_jobs: "Empleos", g_county: "Todas las industrias del condado", growing: "Creciendo", stable: "Estable", shrinking: "Bajando",
    p_adv: "Dónde está la oportunidad",
    adv_h_cat: c => `Códigos postales con más gasto de los hogares en ${c} por cada competidor. 100 = promedio del condado.`,
    adv_h_b2b: "Códigos postales con más negocios que le compran a tu industria, por cada competidor. 100 = promedio del condado.",
    adv_cols_cat: ["ZIP", "Gasto de hogares", "Competidores", "Índice"], adv_cols_b2b: ["ZIP", "Clientes potenciales", "Competidores", "Índice"],
    p_map: "Mapa del Condado de Hidalgo", p_map_h: "Cambia entre códigos postales y vecindarios, elige con qué colorear y haz clic en un área para ver sus detalles. Usa la rueda del mouse o + y − para acercar; arrastra para moverte.",
    lay_zip: "Códigos postales", lay_tract: "Vecindarios", tract: "Sección", rural: "Zona rural",
    m: { comp: "Competidores", dens: "Competidores por 10 mil habitantes", pop: "Población", inc: "Ingreso mediano por hogar", spend: "Gasto de los hogares", opp: "Índice de oportunidad" },
    tm: { pop: "Población", inc: "Ingreso mediano por hogar", age: "Edad mediana", hisp: "Hispanos o latinos", spa: "Hablan español en casa", bach: "Licenciatura o más", home: "Valor mediano de vivienda", pov: "Bajo la línea de pobreza", hh: "Hogares", unemp: "Tasa de desempleo", spend: "Gasto en tu categoría", spendhh: "Gasto por hogar en tu categoría" },
    pobox: "ZIP de apartado postal, sin área en el mapa",
    p_pulse: "Pulso económico de McAllen", p_pulse_h: "Último mes reportado y cambio contra el mismo mes del año pasado. Elegidos para tu industria.", yoy: "vs. año pasado",
    p_demo: "Quién vive cerca de ti", demo_h: a => `Residentes de ${a} comparados con otros niveles. Elige un vecindario en el mapa de "¿Hay espacio para crecer?", o escribe tu dirección, para verlo aquí.`,
    d: { population: "Población", households: "Hogares", median_hh_income: "Ingreso mediano por hogar", median_age: "Edad mediana", hispanic_pct: "Hispanos o latinos", spanish_pct: "Hablan español en casa", bach_pct: "Licenciatura o más", median_home_value: "Valor mediano de vivienda", owner_pct: "Dueños de vivienda", poverty_pct: "Bajo la línea de pobreza" },
    p_spend: "En qué gastan los hogares de esta zona",
    spend_h: y => `Lo que gasta la gente en un año. Estimado nuestro con la Encuesta de Gasto del Consumidor del BLS ${y} y los ingresos de los hogares de cada zona.`,
    s_cols: ["Categoría", "", "Total al año", "Por hogar", "Índice"], s_total: "Gasto total",
    sg: { food: "Comida y bebida", house: "Vivienda", apparel: "Ropa", trans: "Transporte", health: "Salud", fun: "Entretenimiento", care: "Cuidado personal", other: "Otros" },
    p_cmap: "Dónde están tus competidores", p_list: "Todos los competidores",
    cmap_h: (n, m) => `${n} locales de este tipo en el Condado de Hidalgo, de la lista de permisos de impuesto de ventas del Contralor de Texas más negocios de servicios de Overture Maps; ${m} aparecen en el mapa. Haz clic en un punto o un nombre para ver detalles.`,
    v_heat: "Mapa de calor", v_dots: "Puntos", v_both: "Ambos", w_count: "Peso: número de negocios", w_sales: "Peso: ventas de alcohol", heat_lo: "Menos", heat_hi: "Más competidores", heat_hi_s: "Más ventas de alcohol",
    pin: "Marcar mi ubicación en el mapa", pin_on: "Ahora haz clic en el mapa donde está tu negocio", pin_set: "Tu ubicación",
    near_t: "Los más cercanos a ti", near_none: "Escribe tu dirección al inicio, o marca tu ubicación en el mapa, para ver tus competidores más cercanos.",
    within1: "a menos de 1 milla", within3: "a menos de 3 millas", newer: "abrieron en los últimos 2 años", medmix: "venta mediana de alcohol", locs: "locales",
    leg_biz: "Competidor", leg_new: "Abrió en los últimos 2 años", leg_near: "Tus 10 más cercanos", leg_you: "Tú", leg_size: "Punto más grande = más venta de alcohol", mi: "mi",
    list_h: (n, cbp) => `${n} locales: negocios con permiso de impuesto de ventas más negocios de servicios de Overture Maps (marcados como Directorio). El Census cuenta ${cbp} con empleados. Incluye negocios sin empleados, así que la lista puede ser más larga que el conteo del Census.`,
    contact: "Contacto", web: "Sitio web", social: "Redes", dir: "Directorio", dir_t: "De Overture Maps. No tiene permiso de ventas registrado.",
    l_search: "Buscar por nombre o calle", l_scope_all: "Todo el Condado de Hidalgo", l_scope_zip: "Solo mi ZIP",
    sort: { near: "Más cercanos primero", sales: "Más venta de alcohol", name: "A a la Z", new: "Más nuevos primero" },
    l_cols: ["Negocio", "Dirección", "ZIP", "Vende desde", "Distancia"], l_mix: "Venta de alcohol, 12 meses", more: n => `Ver ${n} más`, new2: "Nuevo",
    p_b2b: "Quién te compra y a quién le compras",
    b2b_h: (hh, gov, exp) => `A nivel nacional, ${hh} de lo que vende tu industria va a hogares, ${gov} a gobierno y ${exp} a exportación. El resto va a otros negocios.`,
    b_cus: "Negocios que te compran", b_sup: "Tus proveedores", b_local: "en el Cdo. Hidalgo", b_share: s => `${s} de las ventas`, b_sshare: s => `${s} de las compras`,
    b2b_none: "No hay datos de proveedores y clientes para esta industria.",
    addr_look: "Buscando tu dirección…", addr_ok: (z, a) => `Encontrada: ZIP ${z}${a ? " · " + a : ""}`, addr_fail: "No encontramos esa dirección. Prueba con número y calle, como 1200 N 10th St, o márcala en el mapa.",
    addr_out: "Ese punto está fuera del Condado de Hidalgo.", detail: "Ver detalles",
    s: {
      market: (n, nm, g, y0) => `Hay ${n} negocios con empleados de esta industria en el Condado de Hidalgo, ${g == null ? "." : g >= 0.05 ? `${pp(g)} más que en ${y0}. El mercado está creciendo.` : g > -0.05 ? `casi igual que en ${y0}.` : `${pp(-g)} menos que en ${y0}. El mercado se está achicando.`}`,
      zipcomp: (z, n, d, cd) => `Tu ZIP (${z}) tiene ${n} competidores con empleados: ${d.toFixed(1)} por cada 10 mil habitantes contra ${cd.toFixed(1)} en todo el condado, ${d < cd * 0.8 ? "así que hay menos competencia que el promedio." : d > cd * 1.2 ? "así que está más saturado que el promedio." : "más o menos el promedio."}`,
      near: (n1, d) => `Tu competidor más cercano está a ${d} millas, y ${n1 === 1 ? "hay 1" : "hay " + n1} a menos de 1 milla de ti.`,
      spend: (z, v, c, i) => `Los hogares del ZIP ${z} gastan unos ${v} al año en ${c}, ${i >= 110 ? "más" : i <= 90 ? "menos" : "casi lo mismo"} por hogar que el promedio del condado (índice ${i}).`,
      b2b: (p, n) => `${p} de lo que vende tu industria va a otros negocios. Hay unos ${n} negocios de las industrias que te compran en el Condado de Hidalgo.`,
      best: (z, c, i) => `El código postal con más oportunidad para este tipo de negocio es ${z} ${c} (índice ${i}; 100 es el promedio).`,
      perf: (r, p) => `Tus ventas están ${r >= 1 ? pp(r - 1) + " arriba" : pp(1 - r) + " abajo"} del negocio promedio, y por empleados eres más grande que el ${pct(p)} de los negocios locales.`,
      nonums: "Agrega tus ventas y empleados en \"¿Cómo voy?\" para ver cómo te comparas.",
      mix: m => `Los lugares que venden alcohol aquí vendieron una mediana de ${m} en los últimos 12 meses (Contralor de Texas, ventas reales).`
    },
    help: {
      rank: "Te ubicamos dentro de los grupos de tamaño del Census para tu industria (1-4 empleados, 5-9, 10-19, etc.). La posición por ventas se estima convirtiendo tus ventas a empleados con las ventas por empleado de la industria.",
      growth: "Los negocios vienen del County Business Patterns del Census y cuentan lugares con al menos un empleado. Los empleos vienen del QCEW del BLS.",
      opp: "Para cada código postal dividimos la demanda (gasto de los hogares en tu categoría, o negocios que le compran a tu industria) entre los competidores que ya hay. 100 es el promedio del condado; 150 significa 50% más demanda por competidor.",
      tract: "Los vecindarios son secciones del Census (tracts) de unas 4,000 personas. Los datos vienen de la Encuesta de la Comunidad Americana 2020-2024; las áreas chicas tienen más margen de error.",
      spend: "Estimado con la Encuesta de Gasto del Consumidor del BLS: gasto promedio por nivel de ingreso, aplicado a los ingresos reales de cada zona y ajustado a patrones de gasto del Sur y de hogares hispanos. Es un método parecido al de los proveedores comerciales.",
      permits: "Los negocios vienen de la lista de permisos activos de impuesto de ventas del Contralor de Texas y se ubican en el mapa por su dirección con los archivos de calles del Census (se pudieron ubicar 9 de cada 10). Los negocios de servicios que no cobran impuesto de ventas, como médicos, abogados, agentes de seguros y salones, vienen de Overture Maps (versión de diciembre de 2026). Los sitios web y teléfonos también vienen de Overture Maps.",
      b2b: "De las tablas insumo-producto nacionales del BEA (2017): qué industrias compran lo que vende tu industria y qué compra tu industria. Los conteos locales vienen de la lista del Contralor."
    },
    src: "Fuentes: Census County y ZIP Business Patterns 2023, Censo Económico 2022, ACS 5 años 2024, TIGER/Line 2024; BLS QCEW 2025 y Encuesta de Gasto del Consumidor 2025; Census QWI 2024-2025; AHRQ MEPS-IC 2025; IRS Statistics of Income 2023; loss costs de NCCI registrados ante el Texas Department of Insurance 2026; BEA insumo-producto 2017; permisos de impuesto de ventas y ventas de bebidas mixtas del Contralor de Texas; Overture Maps Foundation Places 2026-12-16 (CDLA Permissive 2.0); Pulso Económico de la Cámara de Comercio de McAllen. Hecho por la Cámara de Comercio de McAllen. Prototipo."
  }
};
const CHIPS = [["722511", "Restaurant", "Restaurante"], ["722513", "Fast food", "Comida rápida"], ["812112", "Beauty salon", "Salón de belleza"], ["811111", "Auto repair", "Taller mecánico"], ["448140", "Clothing store", "Tienda de ropa"], ["238220", "Plumbing / AC", "Plomería / A/C"], ["236118", "Remodeling", "Remodelación"], ["621210", "Dentist", "Dentista"], ["624410", "Daycare", "Guardería"], ["722410", "Bar", "Bar"], ["722330", "Food truck", "Food truck"], ["713940", "Gym", "Gimnasio"]];
const SYN = { restaurante: "restaurant", comida: "food", taller: "automotive repair", mecanico: "automotive", dentista: "dentist", salon: "beauty", belleza: "beauty", estetica: "beauty", abogado: "lawyer", contador: "accounting", contabilidad: "accounting", construccion: "construction", plomeria: "plumbing", electricista: "electrical", tienda: "store", ropa: "clothing", panaderia: "bakeries", medico: "physician", doctor: "physician", farmacia: "pharmac", inmobiliaria: "real estate", transporte: "trucking", camiones: "trucking", gimnasio: "fitness", gym: "fitness", hojalateria: "automotive body", taqueria: "restaurant", florería: "florist", floreria: "florist", hotel: "hotels", mueble: "furniture", joyeria: "jewelry", imprenta: "printing",  guarderia: "child day care", seguros: "insurance", limpieza: "janitorial", abarrotes: "grocery", carniceria: "meat", cafe: "snack", jardineria: "landscaping", veterinario: "veterinary", lavanderia: "laundr", barberia: "barber", tortilleria: "tortilla" };
const PULSE_BY_SECTOR = { "72": ["sales_tax_receipts", "mixed_beverage_tax", "lodging_tax", "bridge_nb_vehicles"], "44": ["retail_sales", "sales_tax_receipts", "bridge_nb_vehicles", "peso_rate"], "45": ["retail_sales", "sales_tax_receipts", "bridge_nb_vehicles", "peso_rate"], "23": ["construction_value", "new_home_permits", "home_sales", "avg_home_price"], "53": ["avg_home_price", "home_sales", "home_dollar_volume", "new_home_permits"], "48": ["bridge_nb_trucks", "peso_rate", "mfe_enplanements", "nonfarm_payroll"], "49": ["bridge_nb_trucks", "peso_rate", "retail_sales", "nonfarm_payroll"], "42": ["bridge_nb_trucks", "peso_rate", "retail_sales", "nonfarm_payroll"], "31": ["bridge_nb_trucks", "peso_rate", "nonfarm_payroll", "unemployment_rate"], "32": ["bridge_nb_trucks", "peso_rate", "nonfarm_payroll", "unemployment_rate"], "33": ["bridge_nb_trucks", "peso_rate", "nonfarm_payroll", "unemployment_rate"], "44_auto": ["auto_purchases", "retail_sales", "peso_rate", "sales_tax_receipts"], "71": ["lodging_tax", "mfe_enplanements", "sales_tax_receipts", "bridge_nb_vehicle_pax"], "default": ["sales_tax_receipts", "retail_sales", "nonfarm_payroll", "unemployment_rate"] };
const SIZE_EDGES = [[1, 4], [5, 9], [10, 19], [20, 49], [50, 99], [100, 249], [250, 499], [500, 999], [1000, 2500]];
const MONTHS = { en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"] };
const CAT_ES = { FOODAWAY: "comer fuera", FOODHOME: "comida para el hogar", ALCBEVG: "bebidas alcohólicas", APPAREL: "ropa y servicios", VEHPURCH: "compra de vehículos", GASOIL: "gasolina", HEALTH: "salud", ENTRTAIN: "entretenimiento", PERSCARE: "cuidado personal", EDUCATN: "educación", HHFURNSH: "muebles y equipo del hogar", HKPGSUPP: "artículos de limpieza", PETS: "mascotas", TRANS: "transporte", TOTALEXP: "gasto total", HOUSING: "vivienda", SHELTER: "renta e hipoteca", UTILS: "luz, agua, gas y teléfono", HHOPER: "servicios del hogar", TOBACCO: "tabaco", READING: "lectura", CASHCONT: "donativos", INSPENSN: "seguros y pensiones", MISC: "otros", PUBTRANS: "transporte público y vuelos", DRUGS: "medicinas", HLTHINSR: "seguro médico", MEDSERVS: "servicios médicos", FEESADM: "boletos y cuotas de entretenimiento", FURNITUR: "muebles", MAJAPPL: "electrodomésticos", PERSPROD: "productos de cuidado personal", PERSSERV: "servicios de cuidado personal", VEHFINCH: "intereses de crédito automotriz" };
const CAT_EN = { SHELTER: "Rent and mortgage", UTILS: "Utilities and phone", HHOPER: "Household services", PUBTRANS: "Public transit and airfare", FEESADM: "Tickets and fees", VEHFINCH: "Auto loan interest", PERSPROD: "Personal care products", PERSSERV: "Personal care services", INSPENSN: "Insurance and pensions", CASHCONT: "Donations", VEHPURCH: "Vehicle purchases", GASOIL: "Gasoline", HLTHINSR: "Health insurance", MEDSERVS: "Medical services", DRUGS: "Medicines", HKPGSUPP: "Housekeeping supplies", HHFURNSH: "Furnishings and equipment", FOODHOME: "Groceries", FOODAWAY: "Eating out", ALCBEVG: "Alcoholic beverages" };
const SPEND_TREE = [["food", ["FOODHOME", "FOODAWAY", "ALCBEVG"]], ["house", ["SHELTER", "UTILS", "HHOPER", "HKPGSUPP", "HHFURNSH"]], ["apparel", ["APPAREL"]], ["trans", ["VEHPURCH", "GASOIL", "VEHFINCH", "PUBTRANS"]], ["health", ["HLTHINSR", "MEDSERVS", "DRUGS"]], ["fun", ["FEESADM", "PETS"]], ["care", ["PERSPROD", "PERSSERV"]], ["other", ["EDUCATN", "INSPENSN", "CASHCONT", "TOBACCO", "READING", "MISC"]]];
const RAMP = ["#eaf3fb", "#cde4f5", "#9fd3ee", "#71c5ea", "#3f8cc6", "#185097", "#08072b"];
const TABS = ["performance", "market", "customers", "competition"];

let D = null, MAP = null, BIZ = null, BIZN = {}, NAMES_ES = {}, STREETS = null, POLYS = null;
let lang = "en", cur = null, tab = "performance", me = null;
let compMode = "both", compWeight = "count";
let mapLayer = "zip", mapMetric = "dens", selTract = null, hlBiz = null, pinMode = false, listShown = 25;
const views = { mapbox: null, cmapbox: null };
const $ = id => document.getElementById(id);
const t = k => T[lang][k];
const parseNum = s => { const v = parseFloat(String(s).replace(/[^0-9.]/g, "")); return isFinite(v) && v > 0 ? v : null; };
const loc = () => lang === "es" ? "es-MX" : "en-US";
const fmtInt = v => v == null || !isFinite(v) ? "–" : Math.round(v).toLocaleString(loc());
function money(v, compact = true) {
  if (v == null || !isFinite(v)) return "–";
  if (compact && Math.abs(v) >= 1e9) return "$" + (v / 1e9).toLocaleString(loc(), { maximumFractionDigits: 1 }) + "B";
  if (compact && Math.abs(v) >= 1e6) return "$" + (v / 1e6).toLocaleString(loc(), { maximumFractionDigits: v >= 1e7 ? 1 : 2 }) + "M";
  if (compact && Math.abs(v) >= 1e4) return "$" + Math.round(v / 1e3).toLocaleString(loc()) + "K";
  return "$" + Math.round(v).toLocaleString(loc());
}
const pct = v => v == null || !isFinite(v) ? "–" : Math.round(v * 100) + "%";
const pp = v => Math.round(v * 100) + "%";
const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fold = s => (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const indName = i => (lang === "es" && NAMES_ES[i.code]) || i.title;
const catName = c => lang === "es" ? CAT_ES[c] : (CAT_EN[c] || (D.spend_cats || {})[c] || c).toLowerCase();
const catLabel = c => lang === "es" ? (CAT_ES[c] || c).replace(/^./, x => x.toUpperCase()) : (CAT_EN[c] || D.spend_cats[c] || c);
const miles = d => d / MAP.proj[3] * 69.0;
const td = (label, html, cls = "") => `<td class="${cls}" data-label="${esc(label)}">${html}</td>`;

function sizePercentile(sizes, emp) {
  const total = (sizes || []).reduce((a, b) => a + b, 0);
  if (!total || emp == null) return null;
  let below = 0;
  for (let i = 0; i < SIZE_EDGES.length; i++) {
    const [lo, hi] = SIZE_EDGES[i], n = sizes[i];
    if (emp > hi) { below += n; continue; }
    if (emp >= lo) below += n * (emp - lo + 0.5) / (hi - lo + 1);
    break;
  }
  return Math.max(0.01, Math.min(0.99, below / total));
}
const tier = r => r == null ? "" : r >= 1.1 ? "good" : r >= 0.9 ? "mid" : "low";
const tierP = p => p == null ? "" : p >= 0.6 ? "good" : p >= 0.4 ? "mid" : "low";
const tierWord = c => c === "good" ? t("above") : c === "mid" ? t("near") : c === "low" ? t("below") : "";
function parseYear(v) { const y = +String(v).trim(), now = new Date().getFullYear(); return Number.isInteger(y) && y >= 1850 && y <= now ? y : null; }
function permitYears(ind) { const now = new Date().getFullYear(); return (BIZN[ind.code] || []).map(r => r[5]).filter(y => y && y <= now).sort((a, b) => a - b); }
function olderThan(yrs, y) { return yrs.length < 5 ? null : (yrs.filter(v => v > y).length + yrs.filter(v => v === y).length / 2) / yrs.length; }
function revBase(ind) {
  const h = ind.g.hidalgo || {}, x = ind.g.texas || {}, u = ind.g.us || {};
  if (h.rev_est) return { src: "hidalgo", rev_est: h.rev_est, rev_emp: h.rev_emp || x.rev_emp || u.rev_emp };
  if (x.rev_est) return { src: "texas", rev_est: x.rev_est, rev_emp: x.rev_emp || u.rev_emp };
  if (u.rev_est) return { src: "us", rev_est: u.rev_est, rev_emp: u.rev_emp };
  return null;
}
const chg = (a, b) => a && b ? (b - a) / a : null;
const signPct = v => v == null ? "–" : (v >= 0 ? "+" : "") + (v * 100).toFixed(0) + "%";
const zipComp = (ind, z) => ((D.zips[z] || {}).n || {})[ind.code] || 0;
function zipMetric(ind, z, m) {
  const a = D.acs[z] || {}, n = zipComp(ind, z);
  if (m === "comp") return n;
  if (m === "dens") return a.population ? n / a.population * 1e4 : null;
  if (m === "pop") return a.population;
  if (m === "inc") return a.median_hh_income;
  if (m === "spend") return ind.cex ? (D.spend[z] || {})[ind.cex] : null;
  if (m === "opp") return opportunity(ind).idx[z];
  return null;
}
function tractMetric(ind, g, m) {
  const a = (D.tracts || {})[g] || {}, sp = (D.spend || {})[g] || {}, hh = (D.households || {})[g];
  switch (m) {
    case "pop": return a.population; case "inc": return a.median_hh_income; case "age": return a.median_age;
    case "hisp": return a.population ? a.hispanic / a.population : null;
    case "spa": return a.pop_5plus ? a.speaks_spanish / a.pop_5plus : null;
    case "bach": return a.pop_25plus ? a.bachelors / a.pop_25plus : null;
    case "home": return a.median_home_value; case "pov": return a.poverty_universe ? a.below_poverty / a.poverty_universe : null;
    case "hh": return hh; case "unemp": return a.civ_labor_force ? a.unemployed / a.civ_labor_force : null;
    case "spend": return ind.cex ? sp[ind.cex] : null; case "spendhh": return ind.cex && hh ? sp[ind.cex] / hh : null;
  }
  return null;
}
function fmtM(m, v) {
  if (v == null || !isFinite(v)) return "–";
  if (["hisp", "spa", "bach", "pov", "unemp"].includes(m)) return pct(v);
  if (["inc", "home", "spendhh"].includes(m)) return money(v, false);
  if (m === "spend") return money(v);
  if (m === "dens" || m === "age") return v.toFixed(1);
  return fmtInt(v);
}
function areaName(g) { const a = MAP.tracts[g]; if (!a) return g; return `${a.city || t("rural")} · ${t("tract")} ${a.n}${a.zip ? " · " + a.zip : ""}`; }
function bizMatch(prefixes, zip) {
  let n = 0;
  for (const k in BIZN) if (prefixes.some(p => k.startsWith(p))) n += zip ? BIZN[k].filter(r => r[3] === zip).length : BIZN[k].length;
  return n;
}
const oppCache = {};
function opportunity(ind) {
  const key = ind.code + (BIZ ? "b" : "") + (D.b2b ? "x" : "");
  if (oppCache[key]) return oppCache[key];
  const zs = Object.keys(D.zips).filter(z => (D.acs[z] || {}).population > 500);
  const b = (D.b2b || {})[ind.code];
  const demand = z => ind.cex ? (D.spend[z] || {})[ind.cex] : (b && BIZ ? b.cus.reduce((a, c) => a + (c[2] || 0) * bizMatch(c[3], z), 0) : null);
  const raw = z => ind.cex ? null : (b && BIZ ? b.cus.reduce((a, c) => a + bizMatch(c[3], z), 0) : null);
  const rows = {};
  zs.forEach(z => { const d = demand(z); if (d != null) { const sup = zipComp(ind, z); rows[z] = { d, n: raw(z), sup, r: d / (sup + 3) }; } });
  const rs = Object.values(rows).map(x => x.r).sort((a, b) => a - b), med = rs[Math.floor(rs.length / 2)] || 1;
  const idx = {}; Object.entries(rows).forEach(([z, x]) => { idx[z] = Math.round(x.r / med * 100); });
  return (oppCache[key] = { rows, idx });
}

// ---- address geocoding from Census TIGER address ranges (mirrors scripts/geocode.py) ----
const ABBR = { NORTH: "N", SOUTH: "S", EAST: "E", WEST: "W", STREET: "ST", AVENUE: "AVE", AV: "AVE", ROAD: "RD", DRIVE: "DR", BOULEVARD: "BLVD", LANE: "LN", COURT: "CT", CIRCLE: "CIR", PARKWAY: "PKWY", HIGHWAY: "HWY", EXPRESSWAY: "EXPY", EXPWY: "EXPY", EXP: "EXPY", FREEWAY: "FWY", PLACE: "PL", TRAIL: "TRL", TERRACE: "TER", SQUARE: "SQ", BUSINESS: "BUS", FARM: "FM", MI: "MILE", PLAZA: "PLZ", POINT: "PT", CROSSING: "XING", COVE: "CV", HOLLOW: "HOLW", RANCH: "RNCH" };
const UNIT = new Set(["STE", "SUITE", "UNIT", "APT", "BLDG", "RM", "SPC", "LOT", "BOX", "FL", "FLOOR", "#", "NO", "OFC", "SP"]);
function normStreet(s) {
  const toks = s.toUpperCase().replace(/[^A-Z0-9# ]/g, " ").replace(/#/g, " # ").split(/\s+/).filter(Boolean), out = [];
  for (let tk of toks) { if (UNIT.has(tk)) break; tk = ABBR[tk] || tk; if (/^\d+(ST|ND|RD|TH)$/.test(tk)) tk = tk.replace(/(ST|ND|RD|TH)$/, ""); out.push(tk); }
  return out.join(" ").replace("FM TO MARKET", "FM").replace("FM RD", "FM").trim();
}
function streetKeys(name) {
  const k = [name], tk = name.split(" ");
  if (["N", "S", "E", "W"].includes(tk[0])) k.push(tk.slice(1).join(" "));
  const out = [];
  k.forEach(x => {
    out.push(x);
    let m = x.match(/^(?:US )?(?:BUS|BUS HWY|US HWY BUS) (\d+)$/); if (m) out.push(`BUS HWY ${m[1]}`, `US HWY ${m[1]} BUS`);
    m = x.match(/^(?:US HWY|HWY|EXPY|US) (\d+)$/); if (m) out.push(`US HWY ${m[1]}`, `EXPY ${m[1]}`, `HWY ${m[1]}`);
    m = x.match(/^(?:STATE HWY|SH|ST HWY|TX) (\d+)$/); if (m) out.push(`STATE HWY ${m[1]}`);
  });
  return [...new Set(out)];
}
function geocode(addr) {
  const first = addr.split(",")[0].trim(), m = first.match(/^(\d+)[A-Za-z]?\s+(.+)$/);
  if (!m) return null;
  const num = +m[1], name = normStreet(m[2]);
  let best = null, near = null;
  for (const k of streetKeys(name)) {
    for (const [lf, lt, rf, rt, x1, y1, x2, y2] of (STREETS[k] || [])) {
      for (const [f, to] of [[lf, lt], [rf, rt]]) {
        if (f == null || to == null) continue;
        const lo = Math.min(f, to), hi = Math.max(f, to);
        if (num >= lo && num <= hi && num % 2 === f % 2) { const fr = hi === lo ? 0.5 : (num - f) / (to - f); best = [x1 + (x2 - x1) * fr, y1 + (y2 - y1) * fr]; }
      }
      for (const [hn, x, y] of [[lf, x1, y1], [rf, x1, y1], [lt, x2, y2], [rt, x2, y2]]) { if (hn == null) continue; const d = Math.abs(hn - num); if (d <= 600 && (!near || d < near[0])) near = [d, x, y]; }
    }
    if (best) break;
  }
  return best || (near ? [near[1], near[2]] : null);
}
const parsePolys = d => [...d.matchAll(/M([^Z]+)Z/g)].map(m => m[1].split("L").map(p => p.split(" ").map(Number)));
function inPoly(x, y, rings) {
  let c = false;
  for (const r of rings) for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; }
  return c;
}
function locatePoint(x, y) {
  if (!POLYS) { POLYS = { z: {}, t: {} }; for (const z in MAP.zips) POLYS.z[z] = parsePolys(MAP.zips[z].d); for (const g in MAP.tracts) POLYS.t[g] = parsePolys(MAP.tracts[g].d); }
  return { zip: Object.keys(POLYS.z).find(z => inPoly(x, y, POLYS.z[z])) || null, tract: Object.keys(POLYS.t).find(g => inPoly(x, y, POLYS.t[g])) || null };
}
function setMe(x, y, label) {
  const { zip, tract } = locatePoint(x, y);
  if (!zip && !tract) { $("addrmsg").textContent = t("addr_out"); $("addrmsg").className = "addrmsg err"; return false; }
  me = { x, y, zip, tract, label };
  views.cmapbox = null;
  if (zip && D.zips[zip]) $("zip").value = zip;
  selTract = tract;
  $("addrmsg").textContent = t("addr_ok")(zip || "–", tract && MAP.tracts[tract] ? MAP.tracts[tract].city || "" : "");
  $("addrmsg").className = "addrmsg";
  saveMe();
  render(); return true;
}
function saveMe() { try { localStorage.setItem("mcb_me", JSON.stringify(me)); } catch (e) { /* storage unavailable */ } }
async function findAddress() {
  const a = $("addr").value.trim(); if (!a) return;
  $("addrmsg").textContent = t("addr_look"); $("addrmsg").className = "addrmsg";
  try { if (!STREETS) STREETS = await (await fetch("streets.json")).json(); } catch (e) { STREETS = {}; }
  const p = geocode(a);
  if (!p) { $("addrmsg").textContent = t("addr_fail"); $("addrmsg").className = "addrmsg err"; return; }
  if (setMe(p[0], p[1], a)) setStage("result");
}

// ---- summary ----
function competitorsNear(ind) {
  if (!me || !BIZ) return [];
  return (BIZN[ind.code] || []).filter(r => r[7] != null).map(r => ({ r, d: miles(Math.hypot(r[7] - me.x, r[8] - me.y)) })).sort((a, b) => a.d - b.d);
}
function summaryItems(ind, zip) {
  const S = t("s"), out = [], h = ind.hist || [], ge = h.length > 1 ? chg(h[0][1], h[h.length - 1][1]) : null;
  out.push({ cls: ge == null ? "" : ge >= 0.05 ? "good" : ge > -0.05 ? "mid" : "low", text: S.market(fmtInt((ind.g.hidalgo || {}).est), indName(ind), ge, h.length ? h[0][0] : ""), tab: "market" });
  if (me && BIZ) {
    const ds = competitorsNear(ind), n1 = ds.filter(r => r.d <= 1).length;
    if (ds.length) out.push({ cls: n1 <= 2 ? "good" : n1 <= 6 ? "mid" : "low", text: S.near(n1, ds[0].d.toFixed(1)), tab: "competition" });
  }
  const a = D.acs[zip] || {}, n = zipComp(ind, zip), cpop = (D.acs.hidalgo || {}).population;
  if (zip !== "hidalgo" && a.population > 500) { const d = n / a.population * 1e4, cd = ((ind.g.hidalgo || {}).est || 0) / cpop * 1e4; out.push({ cls: d < cd * 0.8 ? "good" : d > cd * 1.2 ? "low" : "mid", text: S.zipcomp(zip, n, d, cd), tab: "competition" }); }
  if (zip !== "hidalgo" && ind.cex && D.spend[zip] && D.households[zip]) {
    const v = D.spend[zip][ind.cex], i = Math.round(v / D.households[zip] / (D.spend.hidalgo[ind.cex] / D.households.hidalgo) * 100);
    out.push({ cls: i >= 110 ? "good" : i <= 90 ? "low" : "mid", text: S.spend(zip, money(v), catName(ind.cex), i), tab: "customers" });
  } else if (D.b2b && D.b2b[ind.code] && BIZ) {
    const b = D.b2b[ind.code], share = 1 - (b.hh || 0) - (b.gov || 0) - (b.exp || 0);
    out.push({ cls: "", text: S.b2b(pct(share), fmtInt(b.cus.reduce((s, c) => s + bizMatch(c[3]), 0))), tab: "competition" });
  }
  const op = opportunity(ind), best = Object.entries(op.idx).sort((x, y) => y[1] - x[1])[0];
  if (best) out.push({ cls: "good", text: S.best(best[0], (D.zips[best[0]] || {}).city || "", best[1]), tab: "market" });
  if (BIZ) { const m = (BIZN[ind.code] || []).map(r => r[6]).filter(Boolean).sort((x, y) => x - y); if (m.length > 5) out.push({ cls: "", text: S.mix(money(m[Math.floor(m.length / 2)])), tab: "competition" }); }
  const rev = parseNum($("rev").value), emp = parseNum($("emp").value), rb = revBase(ind);
  if (rev && rb && emp) out.push({ cls: tier(rev / rb.rev_est), text: S.perf(rev / rb.rev_est, sizePercentile((ind.g.hidalgo || {}).sizes, emp)), tab: "performance" });
  else out.push({ cls: "", text: S.nonums, tab: "performance" });
  return out;
}
let lastSummary = "", stage = "ask";
const placeName = z => z === "hidalgo" ? t("county") : `${z} ${(D.zips[z] || {}).city || ""}`;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
function setStage(n) {
  stage = n; document.body.dataset.stage = n; document.body.classList.toggle("pickable", n !== "ask");
  $("s-ask").hidden = n !== "ask"; $("s-where").hidden = n !== "where"; $("s-result").hidden = n !== "result"; $("app").hidden = $("foot").hidden = n !== "result";
  if (n === "ask") { $("ind").value = ""; hint(); }
  if (n !== "result") window.scrollTo(0, 0);
  render(); County.resize(); light();
  if (n === "ask") $("ind").focus({ preventScroll: true }); if (n === "where") $("addr").focus({ preventScroll: true });
}
// Lights the matching businesses on the county map.
function light(ind) {
  if (!BIZ) return;
  const i = ind || (stage === "ask" ? null : cur);
  County.light(i ? BIZN[i.code] || [] : [], stage === "ask" ? null : me, stage === "result" && !me && MAP.zips[$("zip").value] ? MAP.zips[$("zip").value].c : null);
}
function hint(i) { $("hintline").innerHTML = !BIZ ? "" : i ? t("hint1")(fmtInt((BIZN[i.code] || []).length), esc(indName(i).toLowerCase())) : t("hint0")(fmtInt(BIZ.rows.length)); }
function renderAnswers(ind, zip) {
  const h = ind.g.hidalgo || {}, H = ind.hist || [], ge = H.length > 1 ? chg(H[0][1], H[H.length - 1][1]) : null, V = t("v"), A = t("a"), n = fmtInt(h.est);
  $("verdict").textContent = ge == null ? V.none(n) : ge >= 0.05 ? V.up(n, pp(ge)) : ge > -0.05 ? V.flat(n) : V.down(n, pp(-ge));
  const rb = revBase(ind), e = h.est && h.emp ? (h.emp / h.est).toFixed(0) : "–";
  $("a_performance").textContent = rb ? A.perf(money(rb.rev_est), t(rb.src), e) : A.perf0(e);
  const op = opportunity(ind), best = Object.entries(op.idx).sort((x, y) => y[1] - x[1])[0];
  $("a_market").textContent = best ? A.best(best[0], (D.zips[best[0]] || {}).city || "") : "";
  const ar = selArea(zip).data || {};
  const sg = selArea(zip).g, sv = ind.cex && (D.spend[sg] || {})[ind.cex];
  $("a_customers").textContent = sv && ar.population ? A.cusx(fmtInt(ar.population), money(sv / ar.population, false), catName(ind.cex)) : A.cus(fmtInt(ar.population), money(ar.median_hh_income, false));
  const rows = BIZN[ind.code] || [], yr = new Date().getFullYear(), near = competitorsNear(ind);
  $("a_competition").textContent = near.length ? t("s").near(near.filter(x => x.d <= 1).length, near[0].d.toFixed(1)) : BIZ ? A.comp(fmtInt(rows.length), fmtInt(rows.filter(r => r[5] && r[5] >= yr - 2).length)) : "";
}
function renderSummary(ind, zip) {
  const items = summaryItems(ind, zip);
  lastSummary = `${indName(ind)}, ${placeName(zip)}\n` + items.map(x => "• " + x.text).join("\n") + `\n\n${t("brand")}`;
}
function toast(msg) { const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }

// ---- render ----
function render() {
  if (!D || !cur) return;
  const ind = cur, zip = $("zip").value;
  $("ind-title").textContent = indName(ind);
  $("ind-sub").textContent = me ? selArea(zip).label : placeName(zip); $("wheresub").textContent = t("wheresub")(fmtInt((BIZN[ind.code] || []).length));
  if (stage !== "result") return;
  document.querySelectorAll("#chips button[data-c]").forEach(b => b.setAttribute("aria-pressed", b.dataset.c === ind.code));
  renderSummary(ind, zip); renderAnswers(ind, zip);
  if (tab === "performance") renderPerformance(ind);
  if (tab === "market") { renderGrowth(ind); renderAdv(ind, zip); renderMap(ind, zip); renderPulse(ind); }
  if (tab === "customers") { renderDemo(zip); renderSpend(ind, zip); }
  if (tab === "competition") { renderCompMap(ind, zip); renderList(ind, zip); renderB2B(ind); }
}
const LEVELS = ["hidalgo", "texas", "us"];
// Shows the most local level that has data; the remaining levels go underneath.
function levelCard(title, vals, f, note, only) {
  const have = LEVELS.filter(g => vals[g] != null && isFinite(vals[g]));
  if (!have.length) return "";
  return `<div class="lv"><span>${title}</span>${have.map((g, i) => `<span class="val${i ? "" : " main"}"><b class="num">${f(vals[g])}</b><i>${t(g)}</i></span>`).join("")}${note || only ? `<details><summary>${t("what")}</summary>${note || ""} ${only ? only + "." : ""}</details>` : ""}</div>`;
}
function renderCosts(ind) {
  const x = ind.x || {}, p1 = v => (v * 100).toFixed(1) + "%", ins = x.ins || {}, g = k => ({ texas: (ins.texas || [])[k], us: (ins.us || [])[k] });
  $("costs").innerHTML = [
    x.turn ? levelCard(t("c_turn"), x.turn, p1, t("c_turn_n")(D.x_meta.turn, x.turnTxSec)) : "",
    x.net ? levelCard(t("c_net"), x.net, v => (v > 0 ? "+" : "") + p1(v), t("c_net_n")(D.x_meta.turn)) : "",
    levelCard(t("c_ins"), g(0), v => money(v, false), ins.texas ? t("c_ins_n")(money(ins.texas[1], false)) : ""),
    levelCard(t("c_off"), g(2), pct, t("c_off_n")),
    x.wc ? levelCard(t("c_wc"), { texas: x.wc[1] }, v => "$" + v.toFixed(2), t("c_wc_n")(x.wc[0]), t("c_wc_one")) : "",
    x.corp ? levelCard(t("c_corp"), { us: x.corp[0] }, p1, t("c_corp_n")(esc(x.corp[1])), t("c_nat")) : "",
    x.sole ? levelCard(t("c_sole"), { us: x.sole[0] }, p1, t("c_sole_n")(esc(x.sole[1])), t("c_nat")) : ""
  ].join("");
}
function renderPerformance(ind) {
  const rev = parseNum($("rev").value), emp = parseNum($("emp").value), pay = parseNum($("pay").value), h = ind.g.hidalgo || {}, rb = revBase(ind);
  const note = $("note");
  if (!rb) { note.textContent = t("norev"); note.hidden = false; } else if (rb.src !== "hidalgo") { note.textContent = t(rb.src === "us" ? "fallbackUS" : "fallbackTX"); note.hidden = false; } else note.hidden = true;
  const locWage = h.pay && h.emp ? h.pay / h.emp : (h.wage || null), ty = t("typ"), yrs = permitYears(ind), year = parseYear($("year").value);
  const G = g => ind.g[g] || {}, lv = f => ({ hidalgo: f(G("hidalgo")), texas: f(G("texas")), us: f(G("us")) });
  $("typical").innerHTML = [
    levelCard(ty.rev, lv(g => g.rev_est), money),
    levelCard(ty.emp, lv(g => g.est && g.emp ? g.emp / g.est : null), v => v.toFixed(1)),
    levelCard(ty.wage, lv(g => g.pay && g.emp ? g.pay / g.emp : g.wage), money),
    levelCard(ty.n, lv(g => g.est), fmtInt),
    levelCard(t("c_ce"), lv(g => g.rev_emp && g.pay && g.emp ? g.rev_emp / (g.pay / g.emp) : null), v => "$" + v.toFixed(2), t("c_ce_n")),
    levelCard(t("c_pc"), Object.fromEntries(LEVELS.map(g => [g, G(g).rev_est && G(g).est ? G(g).rev_est * G(g).est / D.acs[g].population : null])), v => money(v, false), t("c_pc_n")),
    levelCard(ty.year, { hidalgo: yrs.length >= 5 ? yrs[Math.floor(yrs.length / 2)] : null }, String)
  ].join("");
  renderCosts(ind);
  const has = rev || emp || year;
  $("strip").hidden = !has; $("cmpgrid").hidden = !(rev || emp);
  if (!has) return;
  const vs = rb ? t("vs_" + rb.src) : "", revR = rb && rev ? rev / rb.rev_est : null, empP = sizePercentile(h.sizes, emp);
  const rpe = rev && emp ? rev / emp : null, rpeR = rpe && rb && rb.rev_emp ? rpe / rb.rev_emp : null;
  const wage = pay && emp ? pay / emp : null, wR = wage && locWage ? wage / locWage : null;
  const tiles = [
    { k: t("t_rev"), big: money(rev), cls: tier(revR), says: revR ? `${Math.round(revR * 100)}% ${vs}` : t("nodata") },
    { k: t("t_emp"), big: fmtInt(emp), cls: tierP(empP), says: empP != null ? `${t("bigger")} ${pct(empP)} ${t("of_biz")}` : t("nodata") },
    { k: t("t_rpe"), big: money(rpe), cls: tier(rpeR), says: rpeR ? `${Math.round(rpeR * 100)}% ${vs}` : t("nodata") },
    { k: t("t_wage"), big: money(wage), cls: tier(wR), says: wR ? `${Math.round(wR * 100)}% ${t("vs_hidalgo")}` : `${t("hidalgo")}: ${money(locWage)}` }
  ];
  if (year) { const o = olderThan(yrs, year); tiles.push({ k: t("t_year"), big: fmtInt(new Date().getFullYear() - year), cls: "", says: o == null ? t("nodata") : `${t("older")} ${pct(o)} ${t("yr_src")}` }); }
  $("strip").innerHTML = tiles.map(x => `<div class="tile ${x.cls}"><div class="k">${x.k}</div><div class="big num">${x.big}</div><div>${x.cls ? `<span class="pill ${x.cls}">${tierWord(x.cls)}</span>` : ""}</div><div class="says">${x.says}</div></div>`).join("");
  const rows = ["hidalgo", "texas", "us"].filter(g => ind.g[g]).map(g => { const gd = ind.g[g], rpeG = gd.rev_emp || (rb && rb.rev_emp); return { g, pe: sizePercentile(gd.sizes, emp), pr: rev && rpeG ? sizePercentile(gd.sizes, rev / rpeG) : null }; });
  const gRow = (label, p) => `<div class="grow"><span>${label}</span><div class="track" role="img" aria-label="${label} ${pct(p)}"><div class="dot" style="left:${(p ?? 0) * 100}%"></div></div><span class="pct num">${pct(p)}</span></div>`;
  $("gauge").innerHTML = (emp ? `<div><strong>${t("rankRows").emp}</strong> <span class="pill real">${t("real")}</span></div>` + rows.map(r => gRow(t(r.g), r.pe)).join("") : "") +
    (rb && rev ? `<div><strong>${t("rankRows").rev}</strong> <span class="pill est">${t("est")}</span></div>` + rows.map(r => gRow(t(r.g), r.pr)).join("") : "");
  const A = g => { const gd = ind.g[g] || {}; return { rev: gd.rev_est, emp: gd.est && gd.emp ? gd.emp / gd.est : null, rpe: gd.rev_emp, wage: gd.pay && gd.emp ? gd.pay / gd.emp : gd.wage }; };
  const cols = ["hidalgo", "texas", "us"], H = [t("you"), ...cols.map(g => t(g))];
  const line = (lab, you, f) => `<tr>${td("", lab)}${td(H[0], you)}${cols.map((g, i) => td(H[i + 1], f(A(g)))).join("")}</tr>`;
  $("avgt").innerHTML = `<thead><tr><th></th>${H.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>` + line(t("t_rev"), money(rev), a => money(a.rev)) + line(t("t_emp"), fmtInt(emp), a => a.emp ? a.emp.toFixed(1) : "–") + line(t("t_rpe"), money(rpe), a => money(a.rpe)) + line(t("t_wage"), money(wage), a => money(a.wage)) + "</tbody>";
}
function renderGrowth(ind) {
  const h = ind.hist || [], qh = ind.qhist || [], ah = D.all_hist || [];
  const ge = h.length > 1 ? chg(h[0][1], h[h.length - 1][1]) : null, gj = qh.length > 1 ? chg(qh[0][2], qh[qh.length - 1][2]) : null, ga = ah.length > 1 ? chg(ah[0][1], ah[ah.length - 1][1]) : null;
  const verdict = v => v == null ? null : v >= 0.05 ? ["good", t("growing")] : v > -0.05 ? ["mid", t("stable")] : ["low", t("shrinking")];
  const st = (k, v, a, b, yrs) => { const vd = verdict(v); return `<div class="gstat"><div class="k">${k} ${yrs}</div><div class="v num">${signPct(v)}</div><div class="says">${fmtInt(a)} → ${fmtInt(b)} ${vd ? `<span class="pill ${vd[0]}">${vd[1]}</span>` : ""}</div></div>`; };
  $("gstats").innerHTML = (h.length > 1 ? st(t("g_est"), ge, h[0][1], h[h.length - 1][1], `${h[0][0]}-${h[h.length - 1][0]}`) : "") + (qh.length > 1 ? st(t("g_jobs"), gj, qh[0][2], qh[qh.length - 1][2], `${qh[0][0]}-${qh[qh.length - 1][0]}`) : "");
  const xg = (ind.x || {}).grow || {}, gr = { hidalgo: ge, texas: xg.texas ? chg(...xg.texas) : null, us: xg.us ? chg(...xg.us) : null }, top = Math.max(0.05, ...LEVELS.map(g => Math.abs(gr[g] || 0)));
  $("gcmp").innerHTML = `<div class="k">${t("g_cmp")}</div>` + LEVELS.filter(g => gr[g] != null).map(g => `<div class="gline"><span>${t(g)}</span><div><i style="width:${Math.abs(gr[g]) / top * 100}%;background:var(${gr[g] >= 0 ? "--good" : "--low"})"></i></div><b class="num">${signPct(gr[g])}</b></div>`).join("");
  const W = 460, H = 150, pad = { l: 8, r: 8, t: 16, b: 22 }, years = [...new Set([...h.map(r => r[0]), ...qh.map(r => r[0])])].sort();
  if (years.length < 2) { $("gchart").innerHTML = ""; return; }
  const x = y => pad.l + (years.indexOf(y) + 0.5) * (W - pad.l - pad.r) / years.length, bw = (W - pad.l - pad.r) / years.length * 0.55;
  const jmax = Math.max(1, ...qh.map(r => r[2])), emax = Math.max(1, ...h.map(r => r[1])), emin = Math.min(...h.map(r => r[1])) * 0.9;
  const yj = v => H - pad.b - v / jmax * (H - pad.t - pad.b), ye = v => H - pad.b - (v - emin) / (emax - emin || 1) * (H - pad.t - pad.b) * 0.9;
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t("g_jobs")} / ${t("g_est")}"><line x1="${pad.l}" x2="${W - pad.r}" y1="${H - pad.b}" y2="${H - pad.b}" stroke="var(--line)"/>`;
  qh.forEach(r => { svg += `<rect x="${x(r[0]) - bw / 2}" y="${yj(r[2])}" width="${bw}" height="${H - pad.b - yj(r[2])}" fill="var(--sky)" opacity=".35" rx="2"/>`; });
  if (h.length > 1) { svg += `<path d="${h.map((r, i) => (i ? "L" : "M") + x(r[0]).toFixed(1) + " " + ye(r[1]).toFixed(1)).join(" ")}" fill="none" stroke="var(--navy-2)" stroke-width="2.5"/>`; h.forEach(r => { svg += `<circle cx="${x(r[0])}" cy="${ye(r[1])}" r="3" fill="var(--navy-2)"/>`; }); const l = h[h.length - 1]; svg += `<text x="${x(l[0])}" y="${ye(l[1]) - 8}" text-anchor="middle">${fmtInt(l[1])}</text>`; }
  if (qh.length) { const l = qh[qh.length - 1]; svg += `<text x="${x(l[0])}" y="${yj(l[2]) - 5}" text-anchor="middle">${fmtInt(l[2])}</text>`; }
  years.forEach(y => { svg += `<text x="${x(y)}" y="${H - 6}" text-anchor="middle">${String(y).slice(2)}</text>`; });
  $("gchart").innerHTML = svg + `</svg><div class="legend"><i style="background:var(--sky);opacity:.35"></i>${t("g_jobs")} <i style="background:var(--navy-2);height:3px"></i>${t("g_est")} · ${t("g_county")}: ${signPct(ga)}</div>`;
}
function renderAdv(ind, zip) {
  const op = opportunity(ind), cat = !!ind.cex;
  $("adv-h").textContent = cat ? t("adv_h_cat")(catName(ind.cex)) : t("adv_h_b2b");
  const cols = cat ? t("adv_cols_cat") : t("adv_cols_b2b");
  const rows = Object.entries(op.rows).sort((a, b) => op.idx[b[0]] - op.idx[a[0]]).slice(0, 8);
  if (!rows.find(r => r[0] === zip) && op.rows[zip]) rows.push([zip, op.rows[zip]]);
  if (!rows.length) { $("advt").innerHTML = `<tbody><tr><td>${!cat && !BIZ ? `<span class="loading">${t("loading")}</span>` : t("nodata")}</td></tr></tbody>`; return; }
  $("advt").innerHTML = `<thead><tr>${cols.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>` + rows.map(([z, x]) => {
    const v = op.idx[z], cls = v >= 120 ? "good" : v >= 80 ? "mid" : "low";
    return `<tr class="${z === zip ? "you" : ""}">${td(cols[0], `${z} ${(D.zips[z] || {}).city || ""}`)}${td(cols[1], cat ? money(x.d) : fmtInt(x.n))}${td(cols[2], x.sup)}${td(cols[3], `<span class="pill ${cls}">${v}</span>`)}</tr>`;
  }).join("") + "</tbody>";
}

// ---- maps ----
function defaultView(id) {
  if (id === "cmapbox") {
    if (me) { const w = MAP.proj[3] / 69 * 9, h = w * MAP.h / MAP.w; return { x: me.x - w / 2, y: me.y - h / 2, w, h }; }
    const pts = BIZ && cur ? (BIZN[cur.code] || []).filter(r => r[7] != null) : [];
    if (pts.length > 3) {
      const xs = pts.map(r => r[7]).sort((a, b) => a - b), ys = pts.map(r => r[8]).sort((a, b) => a - b), q = a => [a[Math.floor(a.length * 0.03)], a[Math.ceil(a.length * 0.97) - 1]];
      const [x0, x1] = q(xs), [y0, y1] = q(ys); let w = Math.max(x1 - x0, (y1 - y0) * MAP.w / MAP.h) * 1.15; w = Math.min(MAP.w, Math.max(MAP.w / 8, w));
      const h = w * MAP.h / MAP.w; return { x: (x0 + x1) / 2 - w / 2, y: (y0 + y1) / 2 - h / 2, w, h };
    }
  }
  return { x: 0, y: 0, w: MAP.w, h: MAP.h };
}
const frame = id => views[id] || (views[id] = defaultView(id));
function placeLayer(k) {
  let s = "";
  Object.values(MAP.places).filter(p => p.city).forEach(p => { s += `<path class="place" d="${p.d}"/>`; });
  Object.entries(MAP.places).filter(([n, p]) => p.city && (p.a > 900 / (k * k) || k > 2.5)).forEach(([n, p]) => { const fs = Math.min(22, Math.max(12, Math.sqrt(p.a) / 3)) / Math.sqrt(k); s += `<text class="city" x="${p.c[0]}" y="${p.c[1]}" text-anchor="middle" font-size="${fs.toFixed(1)}" stroke-width="${(4 / k).toFixed(2)}">${esc(n)}</text>`; });
  return s;
}
const ROADNAME = { "I- 2": "I-2 / Expy 83", "I- 69C": "I-69C / US 281", "US Hwy 281": "US 281", "US Hwy 83": "US 83", "State Hwy 107": "SH 107", "State Hwy 495": "SH 495", "State Hwy 336": "10th St", "State Hwy 115 Spr": "SH 115", "State Hwy 186": "SH 186", "Military Hwy": "Military Hwy", "US Hwy 83 Bus": "Bus 83" };
function roadLayer(k) {
  if (!MAP.roads) return "";
  let s = "";
  const vis = MAP.roads.filter(r => r.c === "hw" || k >= 1.6);
  vis.filter(r => r.c === "art").forEach(r => { s += `<path class="road art" d="${r.d}"/>`; });
  vis.filter(r => r.c === "hw").forEach(r => { s += `<path class="road hw case" d="${r.d}"/>`; });
  vis.filter(r => r.c === "hw").forEach(r => { s += `<path class="road hw" d="${r.d}"/>`; });
  return s;
}
function roadLabels(k, v) {
  if (!MAP.roads) return "";
  let s = "", seen = new Set(), n = 0, max = k < 1.6 ? 6 : 16;
  for (const r of MAP.roads) {
    if (n >= max) break;
    if (r.c === "art" && k < 2.2) continue;
    const name = ROADNAME[r.n] || r.n.replace(/^(N|S|E|W) /, "");
    if (seen.has(name) || r.len * k < 220) continue;
    if (r.m[0] < v.x || r.m[0] > v.x + v.w || r.m[1] < v.y || r.m[1] > v.y + v.h) continue;
    seen.add(name); n++;
    s += `<text class="rl" transform="translate(${r.m[0]} ${r.m[1]}) rotate(${r.a}) scale(${(1 / k).toFixed(3)})" text-anchor="middle" dy="-4" stroke-width="3">${esc(name)}</text>`;
  }
  return s;
}
// Kernel-density heat map of competitor locations, drawn to a canvas for the current view and embedded as an image.
let heatPal = null;
const darkMode = matchMedia("(prefers-color-scheme: dark)");
darkMode.addEventListener("change", () => { heatPal = null; render(); });
function heatImage(rows, v, weightFn) {
  const CW = 640, CH = Math.round(CW * v.h / v.w), sc = CW / v.w;
  const kz = MAP.w / v.w, rad = Math.max(8, Math.min(70, MAP.proj[3] / 69 * Math.max(0.5, 1.6 / Math.sqrt(kz)) * sc));
  const c = document.createElement("canvas"); c.width = CW; c.height = CH;
  const g = c.getContext("2d");
  rows.forEach(r => {
    const x = (r[7] - v.x) * sc, y = (r[8] - v.y) * sc;
    if (x < -rad || y < -rad || x > CW + rad || y > CH + rad) return;
    const w = weightFn(r); if (!w) return;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, `rgba(0,0,0,${Math.min(1, w * 0.12 * 10 / rad)})`); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  });
  if (!heatPal) {
    const p = document.createElement("canvas"); p.width = 256; p.height = 1; const pg = p.getContext("2d"), lg = pg.createLinearGradient(0, 0, 256, 0);
    (darkMode.matches ? ["rgba(24,80,151,0)", "rgba(24,80,151,0.7)", "#3f8cc6", "#71c5ea", "#f2f6fb"] : ["rgba(113,197,234,0)", "rgba(113,197,234,0.5)", "#71c5ea", "#185097", "#08072b"]).forEach((c, k) => lg.addColorStop([0, 0.15, 0.4, 0.7, 1][k], c));
    pg.fillStyle = lg; pg.fillRect(0, 0, 256, 1); heatPal = pg.getImageData(0, 0, 256, 1).data;
  }
  const img = g.getImageData(0, 0, CW, CH), d = img.data;
  let mx = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > mx) mx = d[i];
  if (!mx) return null;
  for (let i = 0; i < d.length; i += 4) {
    const a = d[i + 3]; if (!a) continue;
    const j = Math.min(255, Math.round(a / mx * 255)) * 4;
    d[i] = heatPal[j]; d[i + 1] = heatPal[j + 1]; d[i + 2] = heatPal[j + 2]; d[i + 3] = Math.round(heatPal[j + 3] * 0.9);
  }
  g.putImageData(img, 0, 0);
  return `<image class="heat" href="${c.toDataURL()}" x="${v.x}" y="${v.y}" width="${v.w}" height="${v.h}" preserveAspectRatio="none"/>`;
}
const mePin = k => me ? `<g transform="translate(${me.x} ${me.y}) scale(${(1 / k).toFixed(3)})"><path d="M0 0 C -9 -12 -12 -18 -12 -24 A 12 12 0 1 1 12 -24 C 12 -18 9 -12 0 0 Z" fill="var(--pin)" stroke="#fff" stroke-width="2"/><circle cy="-24" r="4.5" fill="#fff"/></g>` : "";
function renderMap(ind, zip) {
  const isZ = mapLayer === "zip";
  const ms = isZ ? Object.keys(T.en.m).filter(m => m !== "spend" || ind.cex) : Object.keys(T.en.tm).filter(m => !m.startsWith("spend") || ind.cex);
  if (!ms.includes(mapMetric)) mapMetric = isZ ? "dens" : "inc";
  const labels = isZ ? t("m") : t("tm");
  $("metric").innerHTML = `<span class="layer"><button type="button" data-l="zip" aria-pressed="${isZ}">${t("lay_zip")}</button><button type="button" data-l="tract" aria-pressed="${!isZ}">${t("lay_tract")}</button></span>` + ms.map(m => `<button type="button" data-m="${m}" aria-pressed="${m === mapMetric}">${labels[m]}</button>`).join("");
  const src = isZ ? MAP.zips : MAP.tracts, ids = Object.keys(src), val = g => isZ ? zipMetric(ind, g, mapMetric) : tractMetric(ind, g, mapMetric);
  const vals = ids.map(val).filter(v => v != null && isFinite(v)).sort((a, b) => a - b);
  const qs = [1, 2, 3, 4, 5, 6].map(i => vals[Math.min(vals.length - 1, Math.floor(i / 7 * vals.length))]);
  const color = v => v == null || !isFinite(v) ? "var(--line)" : RAMP[qs.filter(q => v > q).length];
  const v = frame("mapbox"), k = MAP.w / v.w;
  let svg = `<svg data-map="mapbox" viewBox="${v.x} ${v.y} ${v.w} ${v.h}" role="img" aria-label="${t("p_map")}">`;
  ids.forEach(g => { svg += `<path class="area${(isZ ? g === zip : g === selTract) ? " sel" : ""}" d="${src[g].d}" data-g="${g}" fill="${color(val(g))}"/>`; });
  svg += roadLayer(k) + placeLayer(k) + roadLabels(k, v);
  if (isZ && k >= 1) ids.forEach(g => { const c = src[g].c; svg += `<text class="zl" x="${c[0]}" y="${(c[1] + 14 / k).toFixed(1)}" text-anchor="middle" font-size="${(11 / k).toFixed(1)}" stroke-width="${(3 / k).toFixed(2)}">${g}</text>`; });
  $("mapbox").innerHTML = svg + mePin(k) + `</svg>`;
  $("legend").innerHTML = RAMP.map((c, i) => `<div><i style="background:${c}"></i><span>${i === 0 ? "≤ " + fmtM(mapMetric, qs[0]) : i === 6 ? "> " + fmtM(mapMetric, qs[5]) : fmtM(mapMetric, qs[i])}</span></div>`).join("");
  if ((isZ || !selTract) && zip === "hidalgo") $("areacard").innerHTML = `<p class="hint">${t("p_map_h")}</p>`;
  else if (isZ || !selTract) $("areacard").innerHTML = `<h4>${zip} ${esc((D.zips[zip] || {}).city || "")}</h4>${MAP.zips[zip] ? "" : `<p class="hint">${t("pobox")}</p>`}<dl>${Object.keys(T.en.m).filter(m => m !== "spend" || ind.cex).map(m => `<dt>${t("m")[m]}</dt><dd class="num">${fmtM(m, zipMetric(ind, zip, m))}</dd>`).join("")}</dl>`;
  else $("areacard").innerHTML = `<h4>${esc(areaName(selTract))}</h4><dl>${Object.keys(T.en.tm).filter(m => !m.startsWith("spend") || ind.cex).map(m => `<dt>${t("tm")[m]}</dt><dd class="num">${fmtM(m, tractMetric(ind, selTract, m))}</dd>`).join("")}</dl>`;
}
function renderCompMap(ind, zip) {
  $("cmode").innerHTML = ["heat", "both", "dots"].map(m => `<button type="button" data-m="${m}" aria-pressed="${compMode === m}">${t("v_" + m)}</button>`).join("");
  $("pinbtn").textContent = pinMode ? t("pin_on") : t("pin"); $("pinbtn").setAttribute("aria-pressed", pinMode);
  $("cmapbox").classList.toggle("pin", pinMode);
  const rows = BIZ ? (BIZN[ind.code] || []) : null;
  if (!rows) { $("cmap-h").textContent = ""; $("cmapbox").innerHTML = `<div style="padding:40px"><span class="loading">${t("loading")}</span></div>`; $("cmini").innerHTML = ""; $("nearcard").innerHTML = ""; return; }
  const placed = rows.filter(r => r[7] != null);
  $("cmap-h").textContent = t("cmap_h")(fmtInt(rows.length), fmtInt(placed.length));
  const yr = new Date().getFullYear(), near = competitorsNear(ind), nearSet = new Set(near.slice(0, 10).map(x => x.r));
  const v = frame("cmapbox"), k = MAP.w / v.w, rr = Math.max(1.4, 4.2 / Math.sqrt(k));
  let svg = `<svg data-map="cmapbox" viewBox="${v.x} ${v.y} ${v.w} ${v.h}" role="img" aria-label="${t("p_cmap")}">`;
  Object.keys(MAP.zips).forEach(z => { svg += `<path class="base${z === zip ? " sel" : ""}" d="${MAP.zips[z].d}"/>`; });
  svg += roadLayer(k);
  const hasMix = rows.some(r => r[6]), mx = hasMix ? Math.max(...rows.map(r => r[6] || 0)) : 1;
  if (!hasMix && compWeight === "sales") compWeight = "count";
  if (compMode !== "dots") { const hi = heatImage(placed, v, compWeight === "sales" ? (r => r[6] ? Math.sqrt(r[6] / mx) * 3 : 0) : (() => 1)); if (hi) svg += hi; }
  svg += placeLayer(k) + roadLabels(k, v);
  if (me) { const r1 = MAP.proj[3] / 69; svg += `<circle class="ring" cx="${me.x}" cy="${me.y}" r="${r1.toFixed(1)}"/><circle class="ring" cx="${me.x}" cy="${me.y}" r="${(r1 * 3).toFixed(1)}" stroke-opacity=".5"/>`; }
  if (compMode !== "heat" || hlBiz) {
    const ordered = rows.map((r, i) => [r, i]).filter(([r]) => r[7] != null && (compMode !== "heat" || r === hlBiz)).sort((a, b) => (nearSet.has(a[0]) || a[0] === hlBiz) - (nearSet.has(b[0]) || b[0] === hlBiz));
    const dr = compMode === "both" ? rr * 0.8 : rr;
    ordered.forEach(([r, i]) => { const size = hasMix && r[6] && compMode === "dots" ? dr * (0.8 + 1.6 * Math.sqrt(r[6] / mx)) : dr; const cls = r === hlBiz ? "hl" : nearSet.has(r) ? "near" : (r[5] && r[5] >= yr - 2 ? "new" : ""); svg += `<circle class="biz ${cls}" cx="${r[7]}" cy="${r[8]}" r="${(r === hlBiz ? size * 1.8 : size).toFixed(2)}" data-i="${i}"/>`; });
  }
  $("cmapbox").innerHTML = svg + mePin(k) + `</svg>`;
  const sel = $("cweight"); sel.innerHTML = `<option value="count">${t("w_count")}</option>` + (hasMix ? `<option value="sales">${t("w_sales")}</option>` : ""); sel.value = compWeight; sel.hidden = compMode === "dots";
  const dot = c => `<i style="background:${c};width:12px;height:12px;border-radius:50%"></i>`;
  $("clegend").innerHTML = (compMode !== "dots" ? `<span>${t("heat_lo")} <span class="heatbar"></span> ${t(compWeight === "sales" ? "heat_hi_s" : "heat_hi")}</span><span style="flex-basis:100%"></span>` : "") + (compMode !== "heat" ? `${dot("var(--sky)")}${t("leg_biz")} ${dot("var(--good)")}${t("leg_new")}` : "") + (me ? ` ${dot("var(--navy-2)")}${t("leg_near")} ${dot("var(--pin)")}${t("leg_you")}` : "") + (hasMix && compMode === "dots" ? `<span style="flex-basis:100%">${t("leg_size")}</span>` : "");
  const nNew = rows.filter(r => r[5] && r[5] >= yr - 2).length, m = rows.map(r => r[6]).filter(Boolean).sort((a, b) => a - b);
  $("cmini").innerHTML = `<div><b class="num">${fmtInt(rows.length)}</b>${t("locs")}</div>` + (me ? `<div><b class="num">${near.filter(x => x.d <= 1).length}</b>${t("within1")}</div><div><b class="num">${near.filter(x => x.d <= 3).length}</b>${t("within3")}</div>` : "") + `<div><b class="num">${fmtInt(nNew)}</b>${t("newer")}</div>` + (m.length > 5 ? `<div><b class="num">${money(m[Math.floor(m.length / 2)])}</b>${t("medmix")}</div>` : "");
  $("nearcard").innerHTML = `<h4>${t("near_t")}</h4>` + (me ? `<div class="tbl"><table class="rt"><tbody>${near.slice(0, 10).map(x => `<tr class="click${x.r === hlBiz ? " hl" : ""}" data-b="${rows.indexOf(x.r)}" tabindex="0">${td("", esc(x.r[0]))}${td(t("l_cols")[4], `${x.d.toFixed(1)} ${t("mi")}`, "num")}</tr>`).join("")}</tbody></table></div>` : `<p class="hint">${t("near_none")}</p>`);
  $("pinnote").textContent = me ? `${t("pin_set")}: ${me.label}` : "";
}
function contactHtml(r) {
  const out = [], w = r[9], p = r[10], so = r[11];
  if (w && /^https?:\/\//i.test(w)) out.push(`<a href="${esc(w)}" target="_blank" rel="noopener">${t("web")}</a>`);
  if (p) { const n = String(p).replace(/^\+1/, "").replace(/\D/g, ""); out.push(n.length === 10 ? `${n.slice(0, 3)}-${n.slice(3, 6)}-${n.slice(6)}` : esc(p)); }
  if (!w && so && /^https?:\/\//i.test(so)) out.push(`<a href="${esc(so)}" target="_blank" rel="noopener">${t("social")}</a>`);
  return out.length ? `<span class="ct">${out.join(" · ")}</span>` : "";
}
const dirTag = r => r[12] === 1 ? `<span class="tag dir" title="${esc(t("dir_t"))}">${t("dir")}</span>` : "";
function renderList(ind, zip) {
  const sc = $("lscope"), so = $("lsort");
  sc.options[0].text = t("l_scope_all"); sc.options[1].text = `${t("l_scope_zip")} (${zip})`; sc.options[1].disabled = zip === "hidalgo"; if (zip === "hidalgo") sc.value = "all"; $("lq").placeholder = t("l_search");
  Object.keys(T.en.sort).forEach((kk, i) => { so.options[i].text = t("sort")[kk]; });
  if (!BIZ) { $("list-h").innerHTML = `<span class="loading">${t("loading")}</span>`; $("listt").innerHTML = ""; $("lmore").hidden = true; return; }
  let rows = (BIZN[ind.code] || []).slice();
  const all = BIZN[ind.code] || [], yr = new Date().getFullYear(), hasMix = rows.some(r => r[6]);
  $("list-h").textContent = t("list_h")(fmtInt(rows.length), fmtInt((ind.g.hidalgo || {}).est));
  so.options[0].disabled = !me; so.options[1].disabled = !hasMix;
  if (so.value === "near" && !me) so.value = hasMix ? "sales" : "name";
  if (so.value === "sales" && !hasMix) so.value = me ? "near" : "name";
  if (sc.value === "zip") rows = rows.filter(r => r[3] === zip);
  const q = fold($("lq").value.trim()); if (q) rows = rows.filter(r => fold(r[0] + " " + r[1]).includes(q));
  const dist = r => me && r[7] != null ? miles(Math.hypot(r[7] - me.x, r[8] - me.y)) : null;
  const sorts = { near: (a, b) => (dist(a) ?? 1e9) - (dist(b) ?? 1e9), sales: (a, b) => (b[6] || 0) - (a[6] || 0), name: (a, b) => a[0].localeCompare(b[0]), new: (a, b) => (b[5] || 0) - (a[5] || 0) };
  rows.sort(sorts[so.value]);
  const C = t("l_cols"), cols = [C[0], C[1], C[2], C[3]].concat(me ? [C[4]] : []).concat(hasMix ? [t("l_mix")] : []).concat([t("contact")]);
  $("listt").innerHTML = `<thead><tr>${cols.map((c, i) => `<th class="${i < 2 ? "l" : ""}">${c}</th>`).join("")}</tr></thead><tbody>` + rows.slice(0, listShown).map(r => {
    const d = dist(r);
    return `<tr class="click${r[3] === zip ? " you" : ""}${r === hlBiz ? " hl" : ""}" data-b="${all.indexOf(r)}" tabindex="0">${td("", esc(r[0]) + (r[5] && r[5] >= yr - 2 ? `<span class="tag">${t("new2")}</span>` : "") + dirTag(r))}${td(C[1], esc(`${r[1]}, ${r[2]}`), "l")}${td(C[2], r[3], "num")}${td(C[3], r[5] || "–", "num")}${me ? td(C[4], d != null ? d.toFixed(1) + " " + t("mi") : "–", "num") : ""}${hasMix ? td(t("l_mix"), r[6] ? money(r[6]) : "–", "num") : ""}${td(t("contact"), contactHtml(r) || "–", "l")}</tr>`;
  }).join("") + "</tbody>";
  const rest = rows.length - listShown; $("lmore").hidden = rest <= 0; $("lmore").textContent = t("more")(Math.min(rest, 50));
}
function renderB2B(ind) {
  if (!D.b2b) { $("b2b-h").innerHTML = `<span class="loading">${t("loading")}</span>`; return; }
  const b = D.b2b[ind.code];
  if (!b) { $("b2b-h").textContent = t("b2b_none"); $("cus").innerHTML = ""; $("sup").innerHTML = ""; return; }
  $("b2b-h").textContent = t("b2b_h")(pct(b.hh), pct(b.gov), pct(b.exp));
  const mx = a => Math.max(...a.map(x => x[2] || 0), 0.001);
  const card = (x, m, f) => { const local = BIZ ? bizMatch(x[3]) : null; return `<div class="link"><div><div class="n">${esc(x[1])}</div><div class="s">${f(pct(x[2]))}</div></div><div class="c num">${local != null ? fmtInt(local) : ""}<div class="s">${local != null ? t("b_local") : ""}</div></div><div class="w" style="width:${(x[2] || 0) / m * 100}%"></div>${local ? `<details class="leads" data-p="${esc(x[3].join(","))}"><summary>${t("b_show")(fmtInt(local))}</summary><div class="ll"></div></details>` : ""}</div>`; };
  $("cus").innerHTML = b.cus.map(x => card(x, mx(b.cus), t("b_share"))).join("");
  $("sup").innerHTML = b.sup.map(x => card(x, mx(b.sup), t("b_sshare"))).join("");
  document.querySelectorAll("#pane-competition details.leads").forEach(d => d.addEventListener("toggle", () => { if (d.open) d.querySelector(".ll").innerHTML = leadList(d.dataset.p.split(",")); }));
}
function leadList(prefixes) {
  const zip = $("zip").value, dist = r => me && r[7] != null ? miles(Math.hypot(r[7] - me.x, r[8] - me.y)) : null;
  const rows = Object.keys(BIZN).filter(k => prefixes.some(p => k.startsWith(p))).flatMap(k => BIZN[k]);
  rows.sort((a, b) => me ? (dist(a) ?? 1e9) - (dist(b) ?? 1e9) : (b[3] === zip) - (a[3] === zip) || a[0].localeCompare(b[0]));
  const top = rows.slice(0, 25);
  return `<p class="s">${me ? t("b_near") + ". " : zip === "hidalgo" ? "" : t("b_zipf")(zip) + ". "}${t("b_note")}</p><ul>${top.map(r => { const d = dist(r); return `<li><b>${esc(r[0])}</b><span>${esc(`${r[1]}, ${r[2]} ${r[3]}`)}${d != null ? ` · ${d.toFixed(1)} ${t("mi")}` : ""}${contactHtml(r) ? ` · ${contactHtml(r)}` : ""}</span></li>`; }).join("")}</ul>${rows.length > 25 ? `<p class="s">${t("b_more")(fmtInt(rows.length - 25))}</p>` : ""}`;
}
function dem(a) {
  if (!a) return {};
  return { population: a.population, households: a.households, median_hh_income: a.median_hh_income, median_age: a.median_age, hispanic_pct: a.hispanic / a.population, spanish_pct: a.speaks_spanish / a.pop_5plus, bach_pct: a.bachelors / a.pop_25plus, median_home_value: a.median_home_value, owner_pct: a.owner_occupied / (a.owner_occupied + a.renter_occupied), poverty_pct: a.below_poverty / a.poverty_universe };
}
function selArea(zip) { return selTract && D.tracts && D.tracts[selTract] ? { g: selTract, label: areaName(selTract), data: D.tracts[selTract] } : { g: zip, label: zip === "hidalgo" ? t("hidalgo") : `ZIP ${placeName(zip)}`, data: D.acs[zip] }; }
function renderDemo(zip) {
  const s = selArea(zip), dz = dem(s.data), dh = dem(D.acs.hidalgo), dt = dem(D.acs.texas), du = dem(D.acs.us);
  $("demo-h").textContent = t("demo_h")(s.label);
  const f = (k, v) => v == null || !isFinite(v) ? "–" : k.endsWith("_pct") ? pct(v) : k.includes("income") || k.includes("value") ? money(v, false) : k === "median_age" ? v.toFixed(1) : fmtInt(v);
  const H = [s.label, t("hidalgo"), t("texas"), t("us")], one = s.g === "hidalgo";
  $("demot").innerHTML = `<thead><tr><th></th>${H.slice(one ? 1 : 0).map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>` + Object.keys(T.en.d).map(k => `<tr>${td("", t("d")[k])}${one ? "" : td(H[0], `<strong>${f(k, dz[k])}</strong>`)}${td(H[1], f(k, dh[k]))}${td(H[2], f(k, dt[k]))}${td(H[3], f(k, du[k]))}</tr>`).join("") + "</tbody>";
}
let spendBy = "person", spendAll = false;
// Official BLS totals for each group; the lines under a group are only part of it.
const GROUP_TOTAL = { house: "HOUSING", trans: "TRANS", health: "HEALTH", fun: "ENTRTAIN", care: "PERSCARE" };
function renderSpend(ind, zip) {
  const s = selArea(zip), one = s.g === "hidalgo", cols = one ? ["mcallen_city", "hidalgo", "texas", "us"] : [s.g, "hidalgo", "texas", "us"];
  const div = g => spendBy === "person" ? ((D.acs[g] || (D.tracts || {})[g] || {}).population) : D.households[g];
  const val = (g, c) => D.spend[g] && div(g) && D.spend[g][c] != null ? D.spend[g][c] / div(g) : null;
  $("spend-h").textContent = t("spend_h")(D.spend_year);
  const H = cols.map(g => g === "mcallen_city" ? "McAllen" : g === s.g ? s.label : t(g));
  const row = (name, f, cls) => `<tr class="${cls}">${td("", name)}${cols.map((g, k) => td(H[k], money(f(g), false), "num")).join("")}</tr>`;
  let h = `<div class="seg" role="group"><button type="button" data-by="person" aria-pressed="${spendBy === "person"}">${t("by_person")}</button><button type="button" data-by="house" aria-pressed="${spendBy !== "person"}">${t("by_house")}</button></div><div class="tbl"><table class="rt spend"><thead><tr><th></th>${H.map(x => `<th>${esc(x)}</th>`).join("")}</tr></thead><tbody>`;
  if (ind.cex) h += row(`${catLabel(ind.cex)} <small>${t("yourcat")}</small>`, g => val(g, ind.cex), "you");
  h += row(t("s_total"), g => val(g, "TOTALEXP"), "grp");
  SPEND_TREE.forEach(([gk, cats]) => {
    if (cats.length > 1) h += row(t("sg")[gk], g => GROUP_TOTAL[gk] ? val(g, GROUP_TOTAL[gk]) : D.spend[g] && div(g) ? cats.reduce((x, c) => x + (D.spend[g][c] || 0), 0) / div(g) : null, "grp");
    cats.forEach(c => { if (spendAll || cats.length === 1) h += row(catLabel(c), g => val(g, c), cats.length > 1 ? "sub" : "grp"); });
  });
  $("spendt").innerHTML = h + `</tbody></table></div><button type="button" class="btn" data-all="1" style="margin-top:16px">${t(spendAll ? "less" : "allcats")}</button>`;
}
function spark(points) {
  const vals = points.map(p => p[1]), min = Math.min(...vals), max = Math.max(...vals), w = 200, h = 40, n = vals.length;
  const xy = vals.map((v, i) => [i / (n - 1) * w, h - 4 - (max === min ? 0.5 : (v - min) / (max - min)) * (h - 8)]);
  const line = xy.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" "), last = xy[xy.length - 1];
  return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${line} L${w} ${h} L0 ${h} Z" fill="var(--sky)" opacity=".14"/><path d="${line}" fill="none" stroke="var(--sky)" stroke-width="2" vector-effect="non-scaling-stroke"/><circle cx="${last[0]}" cy="${last[1]}" r="3" fill="var(--sky)"/></svg>`;
}
function renderPulse(ind) {
  let ids = ind.code.startsWith("441") ? PULSE_BY_SECTOR["44_auto"] : (PULSE_BY_SECTOR[ind.code.slice(0, 2)] || PULSE_BY_SECTOR.default);
  ids = ids.concat(["sales_tax_receipts", "retail_sales", "nonfarm_payroll", "unemployment_rate", "bridge_nb_vehicles", "peso_rate", "lodging_tax", "construction_value"].filter(x => !ids.includes(x))).slice(0, 8);
  const meta = Object.fromEntries(D.pulse_series.map(s => [s.id, s]));
  $("cards").innerHTML = ids.map(id => {
    const s = D.pulse[id]; if (!s || !s.length) return "";
    const [p, v] = s[s.length - 1], [yy, mm] = p.split("-"), prev = (s.find(x => x[0] === `${+yy - 1}-${mm}`) || [])[1];
    const isRate = id === "unemployment_rate", isPeso = id === "peso_rate", c = prev ? (isRate ? v - prev : (v - prev) / prev) : null;
    const good = c == null ? "" : (isRate ? c <= 0 : c >= 0) ? "up" : "down";
    const val = isRate ? v.toFixed(1) + "%" : isPeso ? v.toFixed(2) : (id !== "home_sales" && /tax|sales|value|volume|purchases|price/.test(id) ? money(v) : fmtInt(v));
    const ct = c == null ? "" : isRate ? `${c >= 0 ? "+" : ""}${c.toFixed(1)} pts` : `${c >= 0 ? "+" : ""}${(c * 100).toFixed(1)}%`;
    return `<div class="pc"><div class="t">${meta[id][lang]}</div><div class="v num">${val}</div><div class="d"><span class="${isPeso ? "" : good}">${ct}</span> ${ct ? t("yoy") : ""} · ${MONTHS[lang][+mm - 1]} ${yy}</div>${spark(s.slice(-24))}</div>`;
  }).join("");
}

// ---- live Economic Pulse ----
// data.json brings a saved copy of these series. When the page opens we also read the published "Clean Data" tab of the
// Economic Pulse sheet and use it instead, so the cards stay current on their own. Each column is found by its heading and
// has to agree with the saved months. If the sheet does not answer, or a column does not match, the saved copy stays.
const PULSE_CSV = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRFMN3gVvW6fhS8iT1GU2R_Liazh6pfAlqnOi7U2gekY4L87iF9ErPLypBzw7QFJxYSlaedPkCdFt7J/pub?gid=756815300&single=true&output=csv";
const PULSE_COLS = {
  sales_tax_receipts: /^SALES TAX/, mixed_beverage_tax: /^MIXED BEV/, lodging_tax: /^LODGING/, new_home_permits: /NEW HOME PERMIT/,
  mfe_enplanements: /^MFE ENPLANE/, hrl_enplanements: /^HRL/, bro_enplanements: /^BRO/, rex_enplanements: /^REX/,
  bridge_sb_vehicles: /SOUTHBOUND/, bridge_nb_vehicles: /NORTHBOUND PERSONAL VEHICLE CROSS/, bridge_nb_vehicle_pax: /NORTHBOUND PERSONAL VEHICLE PAX/,
  bridge_nb_buses: /NORTHBOUND BUS CROSS/, bridge_nb_bus_pax: /NORTHBOUND BUS PAX/, bridge_nb_trucks: /NORTHBOUND TRUCK/,
  metro_ridership: /METRO/, retail_sales: /^RETAIL SALES/, construction_value: /VALUE.*PERMIT/, home_sales: /^HOME SALES/,
  avg_home_price: /AVERAGE HOME/, home_dollar_volume: /DOLLAR VOLUME/, nonfarm_payroll: /PAYROLL/, unemployment_rate: /UNEMPLOYMENT/,
  auto_purchases: /AUTO PURCHASE/, peso_rate: /PESO/
};
function csvRows(text) {
  const rows = [[]]; let cell = "", quoted = false;
  const endCell = () => { rows[rows.length - 1].push(cell); cell = ""; };
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c !== '"') cell += c; else if (text[i + 1] === '"') { cell += c; i++; } else quoted = false; }
    else if (c === '"') quoted = true;
    else if (c === ",") endCell();
    else if (c === "\n") { endCell(); rows.push([]); }
    else if (c !== "\r") cell += c;
  }
  endCell();
  return rows;
}
function livePulse(text) {
  const rows = csvRows(text), head = rows.findIndex(r => r[0].trim() === "Month" && (r[1] || "").trim() === "Year"), out = {};
  if (head < 0) return out;
  const titles = rows[head].map(s => s.trim().replace(/\s+/g, " ").toUpperCase());
  const months = rows.slice(head + 1).map(r => {
    const m = MONTHS.en.indexOf(r[0].trim().slice(0, 3)), y = (r[1] || "").trim();
    return m >= 0 && /^20\d\d$/.test(y) ? [`${y}-${String(m + 1).padStart(2, "0")}`, r] : null;
  }).filter(Boolean).sort((a, b) => a[0].localeCompare(b[0]));
  for (const [id, saved] of Object.entries(D.pulse)) {
    const col = PULSE_COLS[id] ? titles.findIndex(x => PULSE_COLS[id].test(x)) : -1;
    if (col < 0 || !saved.length) continue;
    const live = months.map(([p, r]) => [p, Number((r[col] || "").replace(/[$,%\s]/g, ""))]).filter(([p, v]) => p >= saved[0][0] && v > 0 && isFinite(v));
    const value = Object.fromEntries(live), both = saved.filter(([p]) => value[p]);
    const agree = both.filter(([p, v]) => Math.abs(value[p] - v) <= 0.05 * v).length;
    if (both.length >= 12 && agree >= 0.9 * both.length && live[live.length - 1][0] >= saved[saved.length - 1][0]) out[id] = live;
  }
  return out;
}

// ---- language, tabs, search ----
function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i]").forEach(el => { const v = T[lang][el.dataset.i]; if (typeof v === "string") el.textContent = v; });
  $("ind").placeholder = t("ind_ph"); $("addr").placeholder = t("addr_ph");
  $("btn-en").setAttribute("aria-pressed", lang === "en"); $("btn-es").setAttribute("aria-pressed", lang === "es");
  $("chips").innerHTML = CHIPS.filter(c => ["722511", "812112", "811111", "448140"].includes(c[0])).map(([c, en, es]) => `<button type="button" data-c="${c}" aria-pressed="false">${lang === "es" ? es : en}</button>`).join("");
  $("src").textContent = t("src");
  document.querySelectorAll(".qa .pm").forEach(el => { el.dataset.open = t("see"); el.dataset.close = t("hide"); });
  document.querySelectorAll("[data-al]").forEach(el => el.setAttribute("aria-label", t(el.dataset.al))); if ($("zip").options.length) $("zip").options[0].text = t("county"); hint();
  try { localStorage.setItem("mcb_lang", lang); } catch (e) { /* storage unavailable */ }
  render();
}
function setTab(name, push = true) {
  tab = name;
  document.querySelectorAll(".qa button[data-tab]").forEach(b => b.setAttribute("aria-expanded", b.dataset.tab === name));
  document.querySelectorAll(".tabpane").forEach(p => { p.hidden = p.id !== "pane-" + name; });
  if (push) { try { history.replaceState(null, "", "#" + (name || "")); } catch (e) { /* hash not available */ } }
  render();
}
let suggIdx = -1, suggList = [];
function search(qs) {
  let q = fold(qs.trim()); if (!q) return [];
  const raw = q.replace(/(es|s)$/, "");
  for (const [es, en] of Object.entries(SYN)) if (q.includes(es)) q = q.replace(es, en);
  const words = q.split(/\s+/).filter(Boolean);
  return D.industries.map(i => {
    const tt = fold(i.title + " " + (NAMES_ES[i.code] || "")); let s = 0;
    if (i.code.startsWith(q)) s = 5;
    if (fold(NAMES_ES[i.code] || "").startsWith(raw) || fold(i.title).startsWith(raw)) s += 4;
    for (const w of words) { const stem = w.length > 4 ? w.replace(/(ies|es|s)$/, "") : w; if (tt.includes(stem)) s += tt.startsWith(stem) ? 3 : 2; else s -= 1; }
    return { i, s: s + Math.log10((i.g.hidalgo || {}).est || 1) * 0.3 };
  }).filter(x => x.s > 0.5).sort((a, b) => b.s - a.s).slice(0, 7).map(x => x.i);
}
function showSugg() {
  const box = $("sugg"); suggList = search($("ind").value); suggIdx = -1; hint(suggList[0]); light(suggList[0]);
  if (!suggList.length) { box.style.display = "none"; return; }
  box.innerHTML = suggList.map((i, k) => `<button type="button" role="option" data-k="${k}"><span>${esc(indName(i))}</span><span class="code">${fmtInt((i.g.hidalgo || {}).est)}</span></button>`).join("");
  box.style.display = "block";
}
function pick(i) { views.cmapbox = null; cur = i; $("ind").value = indName(i); $("sugg").style.display = "none"; listShown = 25; hlBiz = null; try { localStorage.setItem("mcb_ind", i.code); } catch (e) { /* storage unavailable */ } setStage(me ? "result" : "where"); }
function clamp(v) { v.x = Math.max(-v.w * 0.2, Math.min(MAP.w - v.w * 0.8, v.x)); v.y = Math.max(-v.h * 0.2, Math.min(MAP.h - v.h * 0.8, v.y)); }
function zoom(id, f, cx, cy) {
  const v = frame(id), nw = Math.min(MAP.w, Math.max(MAP.w / 25, v.w / f)), nh = nw * MAP.h / MAP.w;
  if (cx == null) { cx = v.x + v.w / 2; cy = v.y + v.h / 2; }
  views[id] = { x: cx - (cx - v.x) * nw / v.w, y: cy - (cy - v.y) * nh / v.h, w: nw, h: nh }; clamp(views[id]); render();
}
function focusBiz(idx) {
  const r = (BIZN[cur.code] || [])[idx]; if (!r) return;
  hlBiz = r;
  if (r[7] != null) { const nw = MAP.w / 6, nh = nw * MAP.h / MAP.w; views.cmapbox = { x: r[7] - nw / 2, y: r[8] - nh / 2, w: nw, h: nh }; }
  render(); $("cmapbox").scrollIntoView({ behavior: "smooth", block: "center" });
}
function initEvents() {
  $("ind").addEventListener("input", showSugg);
  $("ind").addEventListener("focus", e => e.target.select());
  $("ind").addEventListener("keydown", e => {
    const btns = $("sugg").querySelectorAll("button");
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!btns.length) return; suggIdx = (suggIdx + (e.key === "ArrowDown" ? 1 : -1) + btns.length) % btns.length; btns.forEach((b, k) => b.classList.toggle("act", k === suggIdx)); hint(suggList[suggIdx]); light(suggList[suggIdx]); }
    else if (e.key === "Enter") { e.preventDefault(); if (suggList.length) pick(suggList[Math.max(0, suggIdx)]); }
    else if (e.key === "Escape") $("sugg").style.display = "none";
  });
  $("sugg").addEventListener("mouseover", e => { const b = e.target.closest("button"); if (b) { hint(suggList[+b.dataset.k]); light(suggList[+b.dataset.k]); } });
  $("sugg").addEventListener("mousedown", e => { const b = e.target.closest("button"); if (b) { e.preventDefault(); pick(suggList[+b.dataset.k]); } });
  $("ind").addEventListener("blur", () => setTimeout(() => { $("sugg").style.display = "none"; }, 150));
  $("chips").addEventListener("click", e => { const b = e.target.closest("button[data-c]"); if (b) { const i = D.industries.find(x => x.code === b.dataset.c); if (i) pick(i); } });
  $("addrgo").addEventListener("click", findAddress);
  $("addr").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); findAddress(); } });
  $("zip").addEventListener("change", () => { me = null; saveMe(); selTract = null; listShown = 25; setStage("result"); });
  $("q").addEventListener("submit", e => e.preventDefault());
  ["rev", "emp", "pay", "year"].forEach(id => $(id).addEventListener("input", render));
  ["rev", "pay"].forEach(id => $(id).addEventListener("blur", e => { const v = parseNum(e.target.value); if (v != null) e.target.value = Math.round(v).toLocaleString("en-US"); }));
  $("clearnums").addEventListener("click", () => { ["rev", "emp", "pay", "year"].forEach(id => { $(id).value = ""; }); render(); });
  $("btn-en").addEventListener("click", () => { lang = "en"; applyLang(); });
  $("btn-es").addEventListener("click", () => { lang = "es"; applyLang(); });
  $("copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText(lastSummary); toast(t("copied")); } catch (e) { toast(t("copyfail")); } });
  document.querySelector("#app").addEventListener("click", e => { const b = e.target.closest("button[data-tab]"); if (!b) return; setTab(tab === b.dataset.tab ? null : b.dataset.tab); if (tab) b.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" }); });
  $("chg-ind").addEventListener("click", () => setStage("ask")); $("chg-place").addEventListener("click", () => setStage("where"));
  $("skip").addEventListener("click", () => { me = null; selTract = null; $("addr").value = ""; $("addrmsg").textContent = ""; $("zip").value = "hidalgo"; saveMe(); setStage("result"); });
  County.onPick = (x, y) => { if (stage === "ask") return; const { zip } = locatePoint(x, y); if (!zip) { $("addrmsg").textContent = t("addr_out"); return; } $("addr").value = ""; if (setMe(x, y, t("pin_set"))) setStage("result"); };
  window.addEventListener("resize", () => County.resize());
  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (TABS.includes(h) && h !== tab) setTab(h, false); });
  let helpEl = null;
  document.addEventListener("click", e => {
    const b = e.target.closest("button.q");
    if (helpEl) { helpEl.remove(); helpEl = null; }
    if (!b) return;
    helpEl = document.createElement("div"); helpEl.className = "help"; helpEl.setAttribute("role", "tooltip"); helpEl.textContent = t("help")[b.dataset.h] || ""; document.body.appendChild(helpEl);
    const r = b.getBoundingClientRect(); helpEl.style.left = Math.max(8, Math.min(window.innerWidth - 316, r.left - 10)) + "px"; helpEl.style.top = (r.bottom + 8) + "px";
  });
  window.addEventListener("scroll", () => { if (helpEl) { helpEl.remove(); helpEl = null; } }, { passive: true });
  $("metric").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.l) mapLayer = b.dataset.l; else mapMetric = b.dataset.m; render(); });
  $("lq").addEventListener("input", () => { listShown = 25; render(); });
  $("lscope").addEventListener("change", () => { listShown = 25; render(); });
  $("lsort").addEventListener("change", () => { listShown = 25; render(); });
  $("lmore").addEventListener("click", () => { listShown += 50; render(); });
  ["listt", "nearcard"].forEach(id => {
    $(id).addEventListener("click", e => { const tr = e.target.closest("tr[data-b]"); if (tr) focusBiz(+tr.dataset.b); });
    $(id).addEventListener("keydown", e => { const tr = e.target.closest("tr[data-b]"); if (tr && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); focusBiz(+tr.dataset.b); } });
  });
  $("spendt").addEventListener("click", e => { const b = e.target.closest("button[data-by]"); if (b) { spendBy = b.dataset.by; render(); } else if (e.target.closest("[data-all]")) { spendAll = !spendAll; render(); } });
  $("cmode").addEventListener("click", e => { const b = e.target.closest("button[data-m]"); if (b) { compMode = b.dataset.m; render(); } });
  $("cweight").addEventListener("change", e => { compWeight = e.target.value; render(); });
  $("pinbtn").addEventListener("click", () => { pinMode = !pinMode; render(); });
  let drag = null;
  document.addEventListener("pointerdown", e => { const svg = e.target.closest && e.target.closest("svg[data-map]"); if (!svg || e.button > 0) return; const id = svg.dataset.map; drag = { id, svg, x: e.clientX, y: e.clientY, vx: frame(id).x, vy: frame(id).y, moved: false }; });
  window.addEventListener("pointermove", e => {
    if (drag) {
      const v = views[drag.id], r = drag.svg.getBoundingClientRect();
      if (Math.abs(e.clientX - drag.x) + Math.abs(e.clientY - drag.y) > 4) { drag.moved = true; drag.svg.classList.add("drag"); v.x = drag.vx - (e.clientX - drag.x) / r.width * v.w; v.y = drag.vy - (e.clientY - drag.y) / r.height * v.h; clamp(v); drag.svg.setAttribute("viewBox", `${v.x} ${v.y} ${v.w} ${v.h}`); }
      return;
    }
    const wrap = e.target.closest && e.target.closest(".mapwrap");
    document.querySelectorAll(".tip").forEach(tp => { if (!wrap || !wrap.contains(tp)) tp.style.display = "none"; });
    if (!wrap) return;
    const tip = wrap.querySelector(".tip"), p = e.target.closest("path.area"), c = e.target.closest("circle.biz"), wr = wrap.getBoundingClientRect();
    let html = null;
    if (p) { const g = p.dataset.g, isZ = mapLayer === "zip"; html = `<b>${esc(isZ ? g + " " + ((D.zips[g] || {}).city || "") : areaName(g))}</b>${(isZ ? t("m") : t("tm"))[mapMetric]}: ${fmtM(mapMetric, isZ ? zipMetric(cur, g, mapMetric) : tractMetric(cur, g, mapMetric))}`; }
    else if (c) { const r = BIZN[cur.code][+c.dataset.i], d = me && r[7] != null ? miles(Math.hypot(r[7] - me.x, r[8] - me.y)) : null; html = `<b>${esc(r[0])}</b>${esc(r[1])}, ${esc(r[2])}${r[5] ? `<br>${t("l_cols")[3]}: ${r[5]}` : ""}${r[6] ? `<br>${t("l_mix")}: ${money(r[6])}` : ""}${d != null ? `<br>${d.toFixed(1)} ${t("mi")}` : ""}${contactHtml(r) ? `<br>${contactHtml(r)}` : ""}${r[12] === 1 ? `<br><i>${t("dir_t")}</i>` : ""}`; }
    if (html) { tip.innerHTML = html; tip.style.display = "block"; tip.style.left = Math.max(4, Math.min(wr.width - 260, e.clientX - wr.left + 14)) + "px"; tip.style.top = (e.clientY - wr.top + 14) + "px"; } else tip.style.display = "none";
  });
  window.addEventListener("pointerup", e => {
    if (!drag) return;
    const d = drag; drag = null; d.svg.classList.remove("drag");
    if (d.moved) { render(); return; }
    if (d.id === "cmapbox" && pinMode) { const r = d.svg.getBoundingClientRect(), v = views.cmapbox; pinMode = false; setMe(v.x + (e.clientX - r.left) / r.width * v.w, v.y + (e.clientY - r.top) / r.height * v.h, t("pin_set")); return; }
    const p = e.target.closest && e.target.closest("path.area"), c = e.target.closest && e.target.closest("circle.biz");
    if (c) { hlBiz = BIZN[cur.code][+c.dataset.i]; render(); return; }
    if (p) { if (mapLayer === "zip") { $("zip").value = p.dataset.g; selTract = null; } else { selTract = p.dataset.g; const z = MAP.tracts[selTract].zip; if (z && D.zips[z]) $("zip").value = z; } render(); }
  });
  document.addEventListener("wheel", e => { const svg = e.target.closest && e.target.closest("svg[data-map]"); if (!svg) return; e.preventDefault(); const id = svg.dataset.map, v = frame(id), r = svg.getBoundingClientRect(); zoom(id, e.deltaY < 0 ? 1.25 : 0.8, v.x + (e.clientX - r.left) / r.width * v.w, v.y + (e.clientY - r.top) / r.height * v.h); }, { passive: false });
  document.addEventListener("click", e => {
    const b = e.target.closest(".zoom button"); if (!b) return;
    const id = b.closest(".mapwrap").querySelector(".mapbox").id;
    if (b.classList.contains("zreset")) { views[id] = null; render(); } else zoom(id, b.classList.contains("zin") ? 1.5 : 1 / 1.5);
  });
}
async function init() {
  const nav = (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en";
  try { const l = localStorage.getItem("mcb_lang"); lang = l === "es" || l === "en" ? l : nav; } catch (e) { lang = nav; }
  document.querySelectorAll("[data-i]").forEach(el => { const v = T[lang][el.dataset.i]; if (typeof v === "string") el.textContent = v; });
  const [d, m, n] = await Promise.all([fetch("data.json").then(r => r.json()), fetch("map.json").then(r => r.json()), fetch("names_es.json").then(r => r.json()).catch(() => ({}))]);
  D = d; MAP = m; NAMES_ES = n;
  $("zip").innerHTML = `<option value="hidalgo"></option>` + Object.entries(D.zips).sort((a, b) => a[0].localeCompare(b[0])).map(([z, o]) => `<option value="${z}">${z} ${esc(o.city)}</option>`).join("");
  tab = null; $("boot").hidden = true;
  County.init(MAP);
  initEvents(); applyLang(); setStage("ask");
  fetch(PULSE_CSV).then(r => r.ok ? r.text() : "").then(x => { Object.assign(D.pulse, livePulse(x)); if (cur && stage === "result" && tab === "market") renderPulse(cur); }).catch(() => {});
  fetch("b2b.json").then(r => r.json()).then(j => { D.b2b = j; render(); }).catch(() => { D.b2b = {}; render(); });
  fetch("biz.json").then(r => r.json()).then(j => { BIZ = j; BIZ.rows.forEach(r => { (BIZN[r[4]] = BIZN[r[4]] || []).push(r); }); views.cmapbox = null; County.setDots(BIZ.rows); render(); hint(); light(); }).catch(() => {});
}
init().catch(err => { $("boot").textContent = "Could not load data: " + err.message; });
