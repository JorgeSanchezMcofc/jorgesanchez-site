/* Stainless Steel Specialists: rental catalog.

   This is the only file to edit when a price changes.
     d = day rate     w = week rate (7 days)     m = 4-week rate (28 days)
     h = hourly rate, for trucks that come with an operator
     unit: "ft" means the quantity is feet (hose), otherwise it is units
   An item with no price shows "Quoted per job".

   Starting rates are a market reference gathered in December 2026 from
   published US rental rate sheets and marketplace averages. Review them
   against your own costs before the site goes live. */

window.SSS_CATALOG = [
  {
    id: "tanks",
    name: { en: "Tanks and fluids", es: "Tanques y fluidos" },
    blurb: {
      en: "Steel and stainless tanks for frac water, flowback, produced fluid and diesel, with the pumps, hose and containment that go with them.",
      es: "Tanques de acero y de acero inoxidable para agua de frac, flowback, fluidos producidos y diésel, con las bombas, manguera y contención que los acompañan."
    },
    alt: {
      en: "A steel frac tank inside a spill berm, with suction hoses running to a trailer pump",
      es: "Un frac tank de acero dentro de una berma, con mangueras de succión hacia una bomba en remolque"
    },
    items: [
      { id: "frac-500", name: { en: "Frac tank, 500 BBL", es: "Frac tank de 500 BBL" },
        spec: { en: "21,000 gal steel, closed top, front manifold", es: "21,000 gal, acero, techo cerrado, manifold frontal" }, d: 55, m: 1250 },
      { id: "frac-ss", name: { en: "Stainless frac tank, 500 BBL", es: "Frac tank de acero inoxidable, 500 BBL" },
        spec: { en: "For acid and chemical service", es: "Para ácidos y químicos" } },
      { id: "open-top", name: { en: "Open-top gas buster tank, 500 BBL", es: "Tanque open-top con gas buster, 500 BBL" },
        spec: { en: "Flowback and drill-out returns", es: "Retornos de flowback y drill-out" }, d: 200 },
      { id: "mud-tank", name: { en: "Mud tank, 150 to 200 BBL", es: "Tanque de lodo de 150 a 200 BBL" },
        spec: { en: "Skid mounted", es: "Montado en patín" }, d: 150 },
      { id: "fuel-500", name: { en: "Diesel fuel tank, 500 gal", es: "Tanque de diésel de 500 gal" },
        spec: { en: "Double wall steel, with pump", es: "Acero de doble pared, con bomba" }, m: 350 },
      { id: "fuel-1000", name: { en: "Diesel fuel tank, 1,000 gal", es: "Tanque de diésel de 1,000 gal" },
        spec: { en: "Double wall steel, with pump", es: "Acero de doble pared, con bomba" }, m: 575 },
      { id: "poly-tank", name: { en: "Poly tank, 3,000 to 6,500 gal", es: "Tanque de polietileno de 3,000 a 6,500 gal" },
        spec: { en: "Fresh water and chemicals", es: "Agua dulce y químicos" }, d: 25 },
      { id: "berm", name: { en: "Secondary containment berm", es: "Berma de contención secundaria" },
        spec: { en: "Spill berm with liner", es: "Berma antiderrames con liner" }, d: 40 },
      { id: "pump-6", name: { en: "Transfer pump, 6 in. vacuum assist", es: "Bomba de transferencia de 6 in con vacío asistido" },
        spec: { en: "Diesel, trailer mounted", es: "Diésel, montada en remolque" }, d: 175, w: 550, m: 1550 },
      { id: "pump-3", name: { en: "Diaphragm pump, 3 in.", es: "Bomba de diafragma de 3 in" },
        spec: { en: "For mud, sludge and solids", es: "Para lodo y sólidos" }, d: 65 },
      { id: "hose", name: { en: "Suction and discharge hose, 3 to 4 in.", es: "Manguera de succión y descarga de 3 a 4 in" },
        spec: { en: "Priced per foot", es: "Precio por pie" } },
      { id: "ast", name: { en: "Above-ground storage tank, 10,000 to 40,000 BBL", es: "Tanque modular sobre suelo (AST) de 10,000 a 40,000 BBL" },
        spec: { en: "Modular steel walls with liner", es: "Paredes modulares de acero con liner" } },
      { id: "layflat", name: { en: "Lay-flat hose for water transfer, 8 to 12 in.", es: "Manguera lay-flat para transferencia de agua, 8 a 12 in" },
        spec: { en: "With pumps and road crossings", es: "Con bombas y cruces de camino" } }
    ]
  },
  {
    id: "power",
    name: { en: "Power and light", es: "Energía e iluminación" },
    blurb: {
      en: "Light and power for locations that run around the clock.",
      es: "Luz y energía para locaciones que trabajan las 24 horas."
    },
    alt: {
      en: "A light tower with its mast raised next to a trailer generator at dusk",
      es: "Una torre de iluminación con el mástil levantado junto a un generador en remolque al anochecer"
    },
    items: [
      { id: "light-tower", name: { en: "Light tower, 4 LED lamps", es: "Torre de iluminación de 4 lámparas LED" },
        spec: { en: "Towable diesel, 25 to 30 ft mast", es: "Remolcable, diésel, mástil de 25 a 30 ft" }, d: 110, w: 350, m: 800 },
      { id: "gen-25", name: { en: "Generator, 20 to 25 kW", es: "Generador de 20 a 25 kW" },
        spec: { en: "Towable diesel", es: "Remolcable, diésel" }, d: 195, w: 550, m: 1450 },
      { id: "gen-56", name: { en: "Generator, 45 to 56 kW", es: "Generador de 45 a 56 kW" },
        spec: { en: "Towable diesel", es: "Remolcable, diésel" }, d: 300, w: 850, m: 2300 },
      { id: "gen-125", name: { en: "Generator, 100 to 125 kW", es: "Generador de 100 a 125 kW" },
        spec: { en: "Towable diesel", es: "Remolcable, diésel" }, d: 475, w: 1300, m: 3400 },
      { id: "gen-500", name: { en: "Generator, 200 to 500 kW", es: "Generador de 200 a 500 kW" },
        spec: { en: "Diesel or natural gas", es: "Diésel o gas natural" } },
      { id: "air-185", name: { en: "Air compressor, 185 CFM", es: "Compresor de aire de 185 CFM" },
        spec: { en: "Towable diesel, 100 psi", es: "Remolcable, diésel, 100 psi" }, d: 165, w: 450, m: 1150 }
    ]
  },
  {
    id: "site",
    name: { en: "Site and camp", es: "Sitio y campamento" },
    blurb: {
      en: "Ground protection, offices and crew facilities for the life of the job.",
      es: "Protección de suelo, oficinas y servicios para la cuadrilla durante todo el trabajo."
    },
    alt: {
      en: "Steel-framed rig mats leading to a mobile office trailer",
      es: "Rig mats con marco de acero frente a una oficina móvil"
    },
    items: [
      { id: "rig-mat", name: { en: "Rig mat, 8 x 40 ft", es: "Rig mat de 8 x 40 ft" },
        spec: { en: "Steel frame with timber, priced per mat", es: "Marco de acero con madera, precio por pieza" }, m: 175 },
      { id: "office-20", name: { en: "Office trailer, 8 x 20 ft", es: "Oficina móvil de 8 x 20 ft" },
        spec: { en: "Air conditioned, one room", es: "Con aire acondicionado, un cuarto" }, m: 300 },
      { id: "office-60", name: { en: "Office trailer, 12 x 60 ft", es: "Oficina móvil de 12 x 60 ft" },
        spec: { en: "Two or three offices and a restroom", es: "Dos o tres oficinas y un baño" }, m: 700 },
      { id: "shower-trailer", name: { en: "Shower and restroom trailer, 3 stalls", es: "Tráiler de regaderas y baños de 3 cabinas" },
        spec: { en: "For crews living on location", es: "Para cuadrillas que viven en la locación" }, m: 2495 },
      { id: "toilet", name: { en: "Portable toilet", es: "Baño portátil" },
        spec: { en: "With weekly service", es: "Con servicio semanal" }, m: 200 },
      { id: "bunkhouse", name: { en: "Crew bunkhouse trailer, 12 bunks", es: "Tráiler dormitorio de 12 literas" },
        spec: { en: "Heated and air conditioned", es: "Con calefacción y aire acondicionado" } },
      { id: "water-sewer", name: { en: "Potable water and sewer package", es: "Paquete de agua potable y drenaje" },
        spec: { en: "Tanks, pump and hauling", es: "Tanques, bomba y acarreo" } },
      { id: "comms", name: { en: "Satellite internet package", es: "Paquete de internet satelital" },
        spec: { en: "Dish, router and site Wi-Fi", es: "Antena, router y Wi-Fi en sitio" } }
    ]
  },
  {
    id: "safety",
    name: { en: "Safety and environmental", es: "Seguridad y ambiental" },
    blurb: {
      en: "Gas detection for H2S locations and containers for cuttings and waste.",
      es: "Detección de gases para locaciones con H2S y contenedores para recortes y residuos."
    },
    alt: {
      en: "A windsock and a gas monitor on a tripod in front of a row of roll-off boxes",
      es: "Una manga de viento y un monitor de gases en tripié frente a una fila de cajas roll-off"
    },
    items: [
      { id: "gas-4", name: { en: "4-gas monitor", es: "Monitor de 4 gases" },
        spec: { en: "H2S, CO, O2 and LEL, calibrated", es: "H2S, CO, O2 y LEL, calibrado" }, d: 35, w: 120, m: 325 },
      { id: "h2s-personal", name: { en: "Personal H2S monitor", es: "Monitor personal de H2S" },
        spec: { en: "Single gas, clip on", es: "Un gas, de clip" }, d: 25, w: 88, m: 200 },
      { id: "area-monitor", name: { en: "Area gas monitor with beacon", es: "Monitor de área con baliza" },
        spec: { en: "Wireless, tripod mounted", es: "Inalámbrico, en tripié" }, d: 50 },
      { id: "roll-off", name: { en: "Roll-off box, 20 yd", es: "Caja roll-off de 20 yd" },
        spec: { en: "Open top, steel", es: "Abierta, de acero" }, d: 22 },
      { id: "vac-box", name: { en: "Vacuum box, 25 yd", es: "Vacuum box de 25 yd" },
        spec: { en: "Sealed, for sludge and liquids", es: "Sellada, para lodos y líquidos" }, d: 55 },
      { id: "cuttings-tank", name: { en: "Cuttings tank, 200 BBL", es: "Tanque de recortes de 200 BBL" },
        spec: { en: "Open top with lift points", es: "Abierto, con puntos de izaje" }, d: 45 },
      { id: "air-trailer", name: { en: "Breathing air trailer", es: "Tráiler de aire respirable" },
        spec: { en: "Cascade system with SCBA and work lines", es: "Sistema cascada con SCBA y líneas de trabajo" } },
      { id: "safety-shower", name: { en: "Emergency shower and eyewash trailer", es: "Tráiler de regadera y lavaojos de emergencia" },
        spec: { en: "Self contained", es: "Autónomo" } }
    ]
  },
  {
    id: "transport",
    name: { en: "Trucks and hauling", es: "Camiones y acarreo" },
    blurb: {
      en: "Water, vacuum and hauling trucks. Trucks that come with an operator bill by the hour.",
      es: "Pipas, vacuum trucks y acarreo. Los camiones con operador se cobran por hora."
    },
    alt: {
      en: "A winch truck hauling a frac tank down a caliche lease road",
      es: "Un winch truck llevando un frac tank por un camino de caliche"
    },
    items: [
      { id: "water-2000", name: { en: "Water truck, 2,000 gal", es: "Pipa de agua de 2,000 gal" },
        spec: { en: "Without operator", es: "Sin operador" }, d: 550, w: 1650, m: 4800 },
      { id: "water-4000", name: { en: "Water truck, 4,000 gal", es: "Pipa de agua de 4,000 gal" },
        spec: { en: "Without operator", es: "Sin operador" }, d: 950, w: 2850, m: 8300 },
      { id: "vac-truck", name: { en: "Vacuum truck, 130 BBL", es: "Vacuum truck de 130 BBL" },
        spec: { en: "With operator", es: "Con operador" }, h: 130 },
      { id: "winch-truck", name: { en: "Winch truck", es: "Winch truck" },
        spec: { en: "Tank delivery and pickup, with operator", es: "Entrega y recolección de tanques, con operador" }, h: 145 },
      { id: "lowboy", name: { en: "Lowboy tractor-trailer", es: "Tractocamión con lowboy" },
        spec: { en: "Heavy haul, with operator", es: "Carga pesada, con operador" }, h: 130 },
      { id: "pipe-trailer", name: { en: "Pipe trailer", es: "Remolque para tubería" },
        spec: { en: "Bumper pull or gooseneck", es: "De tirón o cuello de ganso" }, d: 100 },
      { id: "pickup", name: { en: "Pickup, 3/4 ton 4x4", es: "Pickup de 3/4 ton 4x4" },
        spec: { en: "Crew cab, monthly terms", es: "Doble cabina, renta mensual" } }
    ]
  },
  {
    id: "drilling",
    name: { en: "Drilling and workover", es: "Perforación y workover" },
    blurb: {
      en: "Well control and circulating equipment for workover and completion rigs.",
      es: "Control de pozo y equipo de circulación para equipos de workover y terminación."
    },
    alt: {
      en: "Drill pipe on racks with thread protectors, and a blowout preventer on a skid",
      es: "Tubería de perforación en racks con protectores de rosca y un BOP sobre patín"
    },
    items: [
      { id: "bop-annular", name: { en: "Annular BOP", es: "BOP anular" },
        spec: { en: "Workover class, tested", es: "Clase workover, probado" }, d: 255 },
      { id: "bop-double", name: { en: "Double-ram hydraulic BOP", es: "BOP hidráulico de doble ariete" },
        spec: { en: "Workover class, tested", es: "Clase workover, probado" }, d: 195 },
      { id: "accumulator", name: { en: "Accumulator", es: "Acumulador" },
        spec: { en: "BOP closing unit", es: "Unidad de cierre para BOP" }, d: 250 },
      { id: "power-swivel", name: { en: "Power swivel", es: "Power swivel" },
        spec: { en: "With power unit", es: "Con unidad de potencia" }, d: 800 },
      { id: "mud-pump", name: { en: "Triplex mud pump", es: "Bomba de lodo triplex" },
        spec: { en: "Skid or trailer mounted", es: "En patín o remolque" }, d: 500 },
      { id: "pipe-racks", name: { en: "Pipe racks, 34 ft pair", es: "Racks para tubería, par de 34 ft" },
        spec: { en: "Steel, with pins", es: "De acero, con pernos" }, d: 100 },
      { id: "drill-pipe", name: { en: "Drill pipe and work strings", es: "Tubería de perforación y sartas de trabajo" },
        spec: { en: "Inspected, priced per joint", es: "Inspeccionada, precio por tramo" } },
      { id: "downhole", name: { en: "Mud motors, jars and stabilizers", es: "Motores de fondo, jars y estabilizadores" },
        spec: { en: "Sized to the hole section", es: "Según la sección del pozo" } },
      { id: "solids", name: { en: "Shakers and centrifuges", es: "Shakers y centrífugas" },
        spec: { en: "Solids control", es: "Control de sólidos" } },
      { id: "fishing", name: { en: "Fishing tools", es: "Herramientas de pesca" },
        spec: { en: "Overshots, spears and magnets", es: "Overshots, arpones e imanes" } }
    ]
  },
  {
    id: "pressure",
    name: { en: "Pressure control and flowback", es: "Control de presión y flowback" },
    blurb: {
      en: "Frac stacks, chokes and separators. Priced per job, because pressure rating and run time set the cost.",
      es: "Frac stacks, chokes y separadores. Se cotizan por trabajo, porque la presión y el tiempo de operación definen el costo."
    },
    alt: {
      en: "A red frac stack on a wellhead with flow iron running to a choke manifold",
      es: "Un frac stack rojo sobre el cabezal con tubería de alta presión hacia un choke manifold"
    },
    items: [
      { id: "frac-stack", name: { en: "Frac stack, 10K or 15K", es: "Frac stack de 10K o 15K" },
        spec: { en: "Full-bore valves, greased and tested", es: "Válvulas de paso completo, engrasadas y probadas" } },
      { id: "choke", name: { en: "Choke manifold", es: "Choke manifold" },
        spec: { en: "Manual or hydraulic chokes", es: "Chokes manuales o hidráulicos" } },
      { id: "test-separator", name: { en: "Test separator, 3 phase", es: "Separador de prueba trifásico" },
        spec: { en: "With metering", es: "Con medición" } },
      { id: "sand-separator", name: { en: "Sand separator, 5K or 10K", es: "Separador de arena de 5K o 10K" },
        spec: { en: "Cyclonic or gravity", es: "Ciclónico o por gravedad" } },
      { id: "flare", name: { en: "Flare stack", es: "Flare stack" },
        spec: { en: "Trailer mounted, auto ignition", es: "En remolque, encendido automático" } },
      { id: "flow-iron", name: { en: "Flow iron, 2 in. 1502", es: "Tubería de alta presión de 2 in 1502" },
        spec: { en: "Joints, swivels and plug valves", es: "Tramos, swivels y válvulas de tapón" } }
    ]
  },
  {
    id: "production",
    name: { en: "Production", es: "Producción" },
    blurb: {
      en: "Compression and surface equipment for producing wells, on monthly terms.",
      es: "Compresión y equipo de superficie para pozos en producción, con contratos mensuales."
    },
    alt: {
      en: "A gas compressor skid next to a separator, a heater treater and storage tanks",
      es: "Un patín de compresión de gas junto a un separador, un heater treater y tanques de almacenamiento"
    },
    items: [
      { id: "compressor", name: { en: "Gas compressor package", es: "Paquete de compresión de gas" },
        spec: { en: "Sized by horsepower", es: "Según caballaje" } },
      { id: "separator", name: { en: "Production separator", es: "Separador de producción" },
        spec: { en: "2 or 3 phase", es: "Bifásico o trifásico" } },
      { id: "heater-treater", name: { en: "Heater treater", es: "Heater treater" },
        spec: { en: "Vertical or horizontal", es: "Vertical u horizontal" } },
      { id: "vru", name: { en: "Vapor recovery unit", es: "Unidad de recuperación de vapor (VRU)" },
        spec: { en: "For tank batteries", es: "Para baterías de tanques" } },
      { id: "lact", name: { en: "LACT unit", es: "Unidad LACT" },
        spec: { en: "Custody transfer metering", es: "Medición para transferencia de custodia" } },
      { id: "chem-pump", name: { en: "Chemical injection pump", es: "Bomba de inyección de químicos" },
        spec: { en: "Solar or pneumatic", es: "Solar o neumática" } }
    ]
  }
];
