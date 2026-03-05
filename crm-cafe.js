
(() => {
  "use strict";

  const DB_KEY = "coffee_crm_v2";
  const SESSION_KEY = "coffee_crm_session_v1";
  const BACKUP_KEY = "coffee_crm_backups_v1";
  const WA_UI_KEY = "coffee_crm_wa_ui_v1";
  const WA_FOCUS_KEY = "coffee_crm_wa_focus_v1";
  const WA_PANE_KEY = "coffee_crm_wa_pane_v1";
  const PROSPECT_PANE_KEY = "coffee_crm_prospect_pane_v1";
  const SAT_PANE_KEY = "coffee_crm_sat_pane_v1";
  const MODULE_PANE_KEY_PREFIX = "coffee_crm_module_pane_v1_";
  const UI_PREF_KEY = "coffee_crm_ui_pref_v1";
  const API_SESSION_KEY = "coffee_crm_api_session_v1";
  const API_BASE_OVERRIDE_KEY = "coffee_crm_api_base_override_v1";
  const OPERATIONAL_RESET_MARKER_KEY = "coffee_crm_operational_reset_v1";
  const OPERATIONAL_RESET_MARKER_VERSION = "20260304_clean_start";
  const API_DEFAULT_REMOTE_BASE = "https://hulky-myrta-oversystematically.ngrok-free.dev/api";
  const API_LOCAL_BASES = ["http://127.0.0.1:4000/api", "http://localhost:4000/api"];
  const API_COMMON_HEADERS = { "ngrok-skip-browser-warning": "true" };
  const API_SYNC_DEBOUNCE_MS = 1800;
  const API_SNAPSHOT_POLL_MS = 10000;
  const WA_API_POLL_MS = 12000;
  const AUTO_BACKUP_MS = 120000;
  const WHATSAPP_BUSINESS_PHONE = "573142836314";
  const DEFAULT_WA_TEST_PHONE = "";
  const WA_AUDIENCE_LABEL = {
    risk: "Clientes en riesgo",
    inactive: "Clientes inactivos",
    class_a: "Clientes clase A",
    active: "Clientes activos"
  };
  const WA_AUDIENCE_TEMPLATE_TYPES = {
    risk: ["reactivacion", "cobranza", "general"],
    inactive: ["reactivacion", "general"],
    class_a: ["upsell", "postventa", "general"],
    active: ["postventa", "upsell", "general"]
  };
  const WA_SEQUENCE_STEP_LABEL = {
    1: "Contacto inicial",
    2: "Seguimiento 48h",
    3: "Cierre 5 dias"
  };
  const WA_PANES = ["resumen", "setup", "plantillas", "asistente", "campanas", "autopilot", "analitica"];
  const WA_ADVANCED_PANES = ["autopilot", "analitica"];
  const PROSPECT_PANES = ["resumen", "tareas", "leads"];
  const SAT_PANES = ["resumen", "encuestas"];
  const CLIENT_SEGMENTS = ["Mayorista", "Minorista", "Exportacion", "HORECA"];
  const LEAD_STATUS_OPTIONS = ["Contactado", "En negociacion", "Propuesta enviada", "No concretado", "Cliente ganado"];
  const TASK_PRIORITY_OPTIONS = ["Alta", "Media", "Baja"];
  const TASK_CHANNEL_OPTIONS = ["Llamada", "WhatsApp", "Correo", "Visita"];
  const API_EVENT_LIMIT = 120;
  const LIMIT = {
    users: 20,
    inventory: 700,
    movements: 5000,
    products: 700,
    sales: 5000,
    clients: 1200,
    leads: 2000,
    interactions: 5000,
    lostDeals: 2000,
    churn: 1200,
    suppliers: 900,
    surveys: 2500,
    tasks: 3500,
    audit: 1200,
    waTemplates: 120,
    waMessages: 4000,
    waQueue: 5000,
    waAutomationLog: 2200,
    waABTests: 300
  };
  const VIEW = { rows: 220, bars: 8, list: 14, opts: 500 };

  const SECTIONS = [
    "dashboard",
    "inventario",
    "productos",
    "clientes",
    "prospectos",
    "oportunidades",
    "churn",
    "proveedores",
    "satisfaccion",
    "automatizacion",
    "entregables"
  ];
  const META = {
    dashboard: ["Dashboard", "KPIs ejecutivos y decisiones operativas."],
    inventario: ["Inventarios", "Control de lotes, costos y kardex."],
    productos: ["Productos y Precios", "Portafolio, margen y cambios de precio."],
    clientes: ["Clientes", "Segmentacion, CLV y estado comercial."],
    prospectos: ["Prospectos", "Embudo comercial e interacciones."],
    oportunidades: ["No concretadas", "Analisis de causas y conversion."],
    churn: ["Perdida de clientes", "Riesgo y recuperacion."],
    proveedores: ["Proveedores", "Costo, cumplimiento y calidad."],
    satisfaccion: ["Satisfaccion", "NPS, reclamos y tiempos de respuesta."],
    automatizacion: ["Automatizacion", "WhatsApp, plantillas, campanas y metricas de contacto."],
    entregables: ["Arquitectura y manuales", "Referencia tecnica y funcional."]
  };
  const SECTION_CATEGORY = {
    dashboard: "Control General",
    automatizacion: "Control General",
    clientes: "Comercial",
    prospectos: "Comercial",
    oportunidades: "Comercial",
    churn: "Comercial",
    inventario: "Operacion y Catalogo",
    productos: "Operacion y Catalogo",
    proveedores: "Operacion y Catalogo",
    satisfaccion: "Operacion y Catalogo",
    entregables: "Soporte y Guia"
  };
  const META_EN = {
    dashboard: ["Dashboard", "Executive KPIs and operating decisions."],
    inventario: ["Inventory", "Batch control, costs, and movement ledger."],
    productos: ["Products and Pricing", "Portfolio, margins, and price updates."],
    clientes: ["Clients", "Segmentation, CLV, and account health."],
    prospectos: ["Prospects", "Commercial funnel and interactions."],
    oportunidades: ["Unclosed Deals", "Loss-reason analysis and conversion follow-up."],
    churn: ["Client Churn", "Risk and recovery tracking."],
    proveedores: ["Suppliers", "Cost, compliance, and quality."],
    satisfaccion: ["Satisfaction", "NPS, claims, and response time."],
    automatizacion: ["Automation", "WhatsApp, templates, campaigns, and contact metrics."],
    entregables: ["Architecture and Manuals", "Functional and technical reference."]
  };
  const SECTION_CATEGORY_EN = {
    dashboard: "General Control",
    automatizacion: "General Control",
    clientes: "Commercial",
    prospectos: "Commercial",
    oportunidades: "Commercial",
    churn: "Commercial",
    inventario: "Operations and Catalog",
    productos: "Operations and Catalog",
    proveedores: "Operations and Catalog",
    satisfaccion: "Operations and Catalog",
    entregables: "Support and Guides"
  };
  const UI_TEXT = {
    es: {
      brandTitle: "CRM Cafe Integral",
      brandSubtitle: "Produccion y comercializacion basada en datos.",
      navFilterLabel: "Filtrar pestanas",
      navFilterPlaceholder: "Ej: clientes, churn, leads",
      navHintDefault: "Filtra por modulo o palabra clave.",
      navHintMatch: (count = 0) => `Coinciden ${count} modulo(s).`,
      navHintEmpty: (query = "") => `Sin coincidencias para \"${query}\". Mostrando modulos por rol.`,
      navGroupControlLabel: "Control General",
      navGroupComercialLabel: "Comercial",
      navGroupOperacionLabel: "Operacion y Catalogo",
      navGroupSoporteLabel: "Soporte y Guia",
      navLabelDashboard: "Dashboard",
      navLabelAutomatizacion: "Automatizacion",
      navLabelClientes: "Clientes",
      navLabelProspectos: "Prospectos",
      navLabelOportunidades: "No concretadas",
      navLabelChurn: "Perdida de clientes",
      navLabelInventario: "Inventarios",
      navLabelProductos: "Productos y Precios",
      navLabelProveedores: "Proveedores",
      navLabelSatisfaccion: "Satisfaccion",
      navLabelEntregables: "Arquitectura y manuales",
      commandBtn: "Comandos",
      apiHealthCheckBtn: "Probar API",
      syncNowBtn: "Sincronizar ahora",
      backupBtn: "Backup manual",
      waCenterBtn: "Centro WhatsApp",
      exportCsvBtn: "Exportar CSV",
      exportPdfBtn: "Exportar PDF",
      logoutBtn: "Cerrar sesion",
      sidebarCompactOff: "Vista compacta",
      sidebarCompactOn: "Vista compacta: activa",
      accessTitle: "Configuracion y accesibilidad",
      accessLead: "Ajusta visualizacion, idioma y lectura para trabajar mas comodo.",
      accessCloseBtn: "Cerrar",
      accessLangLabel: "Idioma interfaz",
      accessThemeLabel: "Tema",
      accessContrastLabel: "Contraste alto",
      accessLargeTextLabel: "Texto grande",
      accessReduceMotionLabel: "Reducir movimiento",
      accessCompactLabel: "Menu lateral compacto por defecto",
      uiResetBtn: "Restaurar ajustes",
      commandTitle: "Comandos rapidos",
      commandCloseBtn: "Cerrar",
      commandPlaceholder: "Escribe modulo o accion (ej: clientes, backup, pdf)",
      commandHint: "Tip: usa Ctrl+K para abrir este panel.",
      commandNoResults: "Sin resultados para tu busqueda.",
      commandCategoryNav: "Navegacion",
      commandCategoryAction: "Acciones",
      commandActionExportPdf: "Descargar informe PDF ejecutivo",
      commandActionExportCsv: "Exportar ventas CSV",
      commandActionSync: "Sincronizar ahora",
      commandActionBackup: "Crear backup manual",
      commandActionGoWA: "Ir a centro WhatsApp",
      langEs: "Espanol",
      langEn: "English",
      themeLight: "Claro",
      themeNight: "Nocturno",
      runtimeNoApi: "Modo: API no disponible. Ejecuta iniciar-crm-completo.cmd",
      runtimeConnected: (dbState = "PostgreSQL") => `Modo: API conectada (${dbState})`,
      runtimeSynced: (stamp = "") => `Modo: API conectada (PostgreSQL) | sync ${stamp}`,
      runtimeSyncError: (err = "") => `Modo: API conectada (error sync: ${err})`,
      pdfBuilding: "Construyendo informe PDF...",
      pdfReady: "Informe PDF descargado correctamente.",
      pdfError: "No se pudo generar el PDF. Revisa conexion a CDN o intenta de nuevo.",
      rolePrefix: "Rol",
      roleEmpty: "Rol: -"
    },
    en: {
      brandTitle: "CRM Cafe Integral",
      brandSubtitle: "Coffee operations and commercial control powered by data.",
      navFilterLabel: "Filter tabs",
      navFilterPlaceholder: "Ex: clients, churn, leads",
      navHintDefault: "Filter by module or keyword.",
      navHintMatch: (count = 0) => `${count} module(s) matched.`,
      navHintEmpty: (query = "") => `No matches for \"${query}\". Showing modules by role.`,
      navGroupControlLabel: "General Control",
      navGroupComercialLabel: "Commercial",
      navGroupOperacionLabel: "Operations and Catalog",
      navGroupSoporteLabel: "Support and Guides",
      navLabelDashboard: "Dashboard",
      navLabelAutomatizacion: "Automation",
      navLabelClientes: "Clients",
      navLabelProspectos: "Prospects",
      navLabelOportunidades: "Unclosed deals",
      navLabelChurn: "Client churn",
      navLabelInventario: "Inventory",
      navLabelProductos: "Products and Pricing",
      navLabelProveedores: "Suppliers",
      navLabelSatisfaccion: "Satisfaction",
      navLabelEntregables: "Architecture and manuals",
      commandBtn: "Commands",
      apiHealthCheckBtn: "Check API",
      syncNowBtn: "Sync now",
      backupBtn: "Manual backup",
      waCenterBtn: "WhatsApp center",
      exportCsvBtn: "Export CSV",
      exportPdfBtn: "Export PDF",
      logoutBtn: "Log out",
      sidebarCompactOff: "Compact view",
      sidebarCompactOn: "Compact view: active",
      accessTitle: "Settings and Accessibility",
      accessLead: "Adjust display, language, and reading options for easier daily work.",
      accessCloseBtn: "Close",
      accessLangLabel: "Interface language",
      accessThemeLabel: "Theme",
      accessContrastLabel: "High contrast",
      accessLargeTextLabel: "Large text",
      accessReduceMotionLabel: "Reduce motion",
      accessCompactLabel: "Compact sidebar by default",
      uiResetBtn: "Restore defaults",
      commandTitle: "Quick commands",
      commandCloseBtn: "Close",
      commandPlaceholder: "Type module or action (ex: clients, backup, pdf)",
      commandHint: "Tip: press Ctrl+K to open this panel.",
      commandNoResults: "No matches for your query.",
      commandCategoryNav: "Navigation",
      commandCategoryAction: "Actions",
      commandActionExportPdf: "Download executive PDF report",
      commandActionExportCsv: "Export sales CSV",
      commandActionSync: "Sync now",
      commandActionBackup: "Create manual backup",
      commandActionGoWA: "Go to WhatsApp center",
      langEs: "Spanish",
      langEn: "English",
      themeLight: "Light",
      themeNight: "Night",
      runtimeNoApi: "Mode: API unavailable. Run iniciar-crm-completo.cmd",
      runtimeConnected: (dbState = "PostgreSQL") => `Mode: API connected (${dbState})`,
      runtimeSynced: (stamp = "") => `Mode: API connected (PostgreSQL) | sync ${stamp}`,
      runtimeSyncError: (err = "") => `Mode: API connected (sync error: ${err})`,
      pdfBuilding: "Building PDF report...",
      pdfReady: "PDF report downloaded successfully.",
      pdfError: "Could not generate PDF. Check CDN connectivity and try again.",
      rolePrefix: "Role",
      roleEmpty: "Role: -"
    }
  };
  const MODULE_SUBTAB_COPY = {
    es: {
      dashboard: {
        resumen: { label: "Resumen ejecutivo", help: "Vista ejecutiva del dia: KPIs, prioridades y acciones inmediatas para decidir rapido." },
        analitica: { label: "Analitica", help: "Analiza tendencia, rentabilidad y riesgo para planear la semana con datos claros." },
        operacion: { label: "Operacion", help: "Acciones directas de operacion: registra ventas y ejecuta tareas sin distraerte con reportes." },
        sistema: { label: "Sistema", help: "Estado tecnico y calidad del sistema: API, sincronizacion, eventos y consistencia de datos." }
      },
      inventario: {
        resumen: { label: "Resumen", help: "Monitorea stock y estado de lotes. Usa esta vista para control diario rapido." },
        registro: { label: "Registro de lotes", help: "Registra nuevos lotes con datos completos para mantener trazabilidad limpia." },
        movimientos: { label: "Movimientos y kardex", help: "Gestiona entradas/salidas y revisa el kardex para auditoria de inventario." }
      },
      productos: {
        catalogo: { label: "Catalogo", help: "Consulta el catalogo, margenes y estado comercial de cada producto." },
        registro: { label: "Registro", help: "Crea productos nuevos con estructura completa para no perder consistencia." },
        precios: { label: "Precios", help: "Actualiza precios sin salir de foco y verifica el impacto por canal." },
        simulador: { label: "Simulador", help: "Simula escenarios de margen antes de tomar decisiones de tarifa." }
      },
      clientes: {
        resumen: { label: "Resumen", help: "Revisa segmentacion y salud comercial de clientes en una vista limpia." },
        registro: { label: "Registro", help: "Registra clientes nuevos con datos completos y consistentes." },
        base: { label: "Base de clientes", help: "Administra la base de clientes y ejecuta acciones sobre cada cuenta." },
        "360": { label: "Vista 360", help: "Vista 360 del cliente: valor, actividad, riesgo y accion recomendada para seguimiento." }
      },
      oportunidades: {
        resumen: { label: "Resumen", help: "Analiza causas de no concretar y vigila la conversion total comercial." },
        registro: { label: "Registro", help: "Registra oportunidades perdidas con detalle para aprender del proceso." },
        historial: { label: "Historial", help: "Consulta historial para seguimiento, limpieza y decisiones de recuperacion." }
      },
      churn: {
        resumen: { label: "Resumen", help: "Observa clientes en riesgo y estado general de abandono en una sola vista." },
        registro: { label: "Registro", help: "Registra casos de churn con estrategia clara de recuperacion." },
        seguimiento: { label: "Seguimiento", help: "Haz seguimiento del historial de abandono y su evolucion." }
      },
      proveedores: {
        resumen: { label: "Resumen", help: "Compara costos y desempeno para evaluar rapidamente tu red de proveedores." },
        registro: { label: "Registro", help: "Registra o actualiza proveedores con metricas clave de calidad y cumplimiento." },
        ranking: { label: "Ranking y detalle", help: "Consulta ranking y detalle operativo para decisiones de compra." }
      },
      entregables: {
        guia: { label: "Guia rapida", help: "Empieza aqui: resumen funcional del CRM y mapa rapido de uso por modulo." },
        arquitectura: { label: "Arquitectura", help: "Detalle tecnico del sistema: arquitectura, modelo de datos y schema base." },
        manuales: { label: "Manuales", help: "Documentacion de operacion diaria para uso funcional y tecnico del CRM." }
      }
    },
    en: {
      dashboard: {
        resumen: { label: "Executive summary", help: "Executive day view: KPIs, priorities, and immediate actions for fast decisions." },
        analitica: { label: "Analytics", help: "Review trends, profitability, and risk to plan your week with clear data." },
        operacion: { label: "Operations", help: "Direct execution actions: register sales and complete tasks without report noise." },
        sistema: { label: "System", help: "Technical and data-quality status: API, sync events, and consistency checks." }
      },
      inventario: {
        resumen: { label: "Overview", help: "Monitor stock and batch status. Use this view for quick daily control." },
        registro: { label: "Batch intake", help: "Register new batches with complete data to keep traceability clean." },
        movimientos: { label: "Movements and ledger", help: "Manage in/out movements and review inventory ledger for audit." }
      },
      productos: {
        catalogo: { label: "Catalog", help: "Review catalog, margins, and commercial status for each product." },
        registro: { label: "Product setup", help: "Create new products with complete structure to keep consistency." },
        precios: { label: "Pricing", help: "Update prices with focus and validate impact by channel." },
        simulador: { label: "Simulator", help: "Simulate margin scenarios before deciding new pricing." }
      },
      clientes: {
        resumen: { label: "Overview", help: "Review segmentation and account health in a cleaner view." },
        registro: { label: "Client intake", help: "Register new clients with complete and consistent data." },
        base: { label: "Client base", help: "Manage the client base and run actions per account." },
        "360": { label: "360 view", help: "Full client profile: value, activity, risk, and next recommended action." }
      },
      oportunidades: {
        resumen: { label: "Overview", help: "Analyze unclosed-deal reasons and monitor total conversion." },
        registro: { label: "Register", help: "Register lost opportunities with detail to learn from the process." },
        historial: { label: "History", help: "Review history for follow-up, cleanup, and recovery decisions." }
      },
      churn: {
        resumen: { label: "Overview", help: "Track at-risk clients and overall churn status in one view." },
        registro: { label: "Register", help: "Register churn cases with clear recovery strategy." },
        seguimiento: { label: "Tracking", help: "Track churn history and how each case evolves." }
      },
      proveedores: {
        resumen: { label: "Overview", help: "Compare cost and performance to evaluate your supplier network quickly." },
        registro: { label: "Register", help: "Register or update suppliers with key quality/compliance metrics." },
        ranking: { label: "Ranking and detail", help: "Review ranking and operational detail for purchasing decisions." }
      },
      entregables: {
        guia: { label: "Quick guide", help: "Start here: functional CRM summary and fast usage map by module." },
        arquitectura: { label: "Architecture", help: "Technical detail: architecture, data model, and base schema." },
        manuales: { label: "Manuals", help: "Daily operation docs for functional and technical CRM usage." }
      }
    }
  };
  const SPECIAL_SUBTAB_COPY = {
    es: {
      wa: {
        resumen: "Ruta rapida",
        setup: "Paso 1: Configurar",
        plantillas: "Paso 2: Plantillas",
        asistente: "Paso 3: Asistente",
        campanas: "Paso 4: Enviar",
        autopilot: "Avanzado: Automatizar",
        analitica: "Seguimiento"
      },
      prospect: { resumen: "Resumen", tareas: "Tareas", leads: "Leads" },
      sat: { resumen: "Resumen", encuestas: "Encuestas" }
    },
    en: {
      wa: {
        resumen: "Quick route",
        setup: "Step 1: Setup",
        plantillas: "Step 2: Templates",
        asistente: "Step 3: Assistant",
        campanas: "Step 4: Send",
        autopilot: "Advanced: Automate",
        analitica: "Tracking"
      },
      prospect: { resumen: "Overview", tareas: "Tasks", leads: "Leads" },
      sat: { resumen: "Overview", encuestas: "Surveys" }
    }
  };
  const FORM_ACTION_COPY = {
    es: {
      "#saleForm button[type='submit']": "Guardar venta",
      "#inventoryForm button[type='submit']": "Registrar item",
      "#movementForm button[type='submit']": "Aplicar movimiento",
      "#productForm button[type='submit']": "Crear producto",
      "#priceForm button[type='submit']": "Guardar cambio",
      "#scenarioForm button[type='submit']": "Simular escenario",
      "#clientForm button[type='submit']": "Guardar cliente",
      "#leadForm button[type='submit']": "Guardar lead",
      "#interactionForm button[type='submit']": "Agregar interaccion",
      "#taskForm button[type='submit']": "Guardar tarea",
      "#lostDealForm button[type='submit']": "Guardar perdida",
      "#churnForm button[type='submit']": "Guardar churn",
      "#supplierForm button[type='submit']": "Guardar proveedor",
      "#surveyForm button[type='submit']": "Guardar encuesta",
      "#waSettingsForm button[type='submit']": "Guardar y aplicar",
      "#waTemplateForm button[type='submit']": "Guardar plantilla",
      "#waCampaignForm button[type='submit']": "1) Preparar audiencia",
      "#waWizardForm button[type='submit']": "Aplicar y preparar ahora",
      "#waAutomationForm button[type='submit']": "Guardar autopilot",
      "#loginForm button[type='submit']": "Ingresar",
      "#downloadSchemaBtn": "Descargar schema.sql"
    },
    en: {
      "#saleForm button[type='submit']": "Save sale",
      "#inventoryForm button[type='submit']": "Register item",
      "#movementForm button[type='submit']": "Apply movement",
      "#productForm button[type='submit']": "Create product",
      "#priceForm button[type='submit']": "Save change",
      "#scenarioForm button[type='submit']": "Run simulation",
      "#clientForm button[type='submit']": "Save client",
      "#leadForm button[type='submit']": "Save lead",
      "#interactionForm button[type='submit']": "Add interaction",
      "#taskForm button[type='submit']": "Save task",
      "#lostDealForm button[type='submit']": "Save lost deal",
      "#churnForm button[type='submit']": "Save churn case",
      "#supplierForm button[type='submit']": "Save supplier",
      "#surveyForm button[type='submit']": "Save survey",
      "#waSettingsForm button[type='submit']": "Save and apply",
      "#waTemplateForm button[type='submit']": "Save template",
      "#waCampaignForm button[type='submit']": "1) Prepare audience",
      "#waWizardForm button[type='submit']": "Apply and prepare now",
      "#waAutomationForm button[type='submit']": "Save autopilot",
      "#loginForm button[type='submit']": "Sign in",
      "#downloadSchemaBtn": "Download schema.sql"
    }
  };
  const PDF_LIB_URLS = {
    jspdf: [
      "https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js",
      "https://unpkg.com/jspdf@2.5.1/dist/jspdf.umd.min.js"
    ],
    autotable: [
      "https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js",
      "https://unpkg.com/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js"
    ]
  };
  const QA_SECTION_CASES = {
    dashboard: [
      ["KPI de salud", "El score de calidad cambia si agregas datos incompletos o duplicados."],
      ["Prioridades", "Deben subir tareas vencidas e inventario bajo a la parte alta de la lista."],
      ["API center", "Si API cae, Runtime y eventos deben pasar a estado advertencia."]
    ],
    inventario: [
      ["Nuevo lote", "Crear item + validar alerta por minimo/caducidad en tiempo real."],
      ["Kardex salida", "Aplicar salida y revisar trazabilidad de stock resultante."],
      ["Consistencia", "No permitir costos <= 0 ni fechas de caducidad vencidas."]
    ],
    productos: [
      ["Margen", "Precio retail mayor a costo para evitar margenes negativos."],
      ["Simulador", "Comparar utilidad base vs simulada con delta de precio/costo."],
      ["Cambio tarifario", "Actualizar mayorista/minorista/volumen y verificar tabla."]
    ],
    clientes: [
      ["Segmentacion", "CLV y clase A/B/C deben reaccionar a compras y pedidos."],
      ["WhatsApp directo", "Boton WhatsApp debe abrir/registrar trazabilidad del contacto."],
      ["Edicion inline", "Guardar cambios de telefono/email sin perder historico."]
    ],
    prospectos: [
      ["Embudo", "Estados de lead deben alimentar barras de conversion."],
      ["SLA", "Leads vencidos y tareas fuera de tiempo deben marcarse en alerta."],
      ["Promocion", "Lead en 'Cliente ganado' debe crear/actualizar cliente."]
    ],
    oportunidades: [
      ["No concretadas", "Registrar motivo/valor y actualizar conversion acumulada."],
      ["Causas", "La grafica por motivo debe priorizar perdida de mayor valor."]
    ],
    churn: [
      ["Riesgo", "Clientes con 60+ dias sin compra deben aparecer en riesgo."],
      ["Recuperacion", "Registrar churn con estrategia y estado visible en historial."]
    ],
    proveedores: [
      ["Indice proveedor", "Calidad + cumplimiento + precio deben mover ranking."],
      ["Comparativo", "Barras deben reflejar cambios al editar costos."]
    ],
    satisfaccion: [
      ["NPS/score", "Indicadores promedio se recalculan tras cada encuesta."],
      ["Quejas abiertas", "Casos no resueltos deben quedar visibles y contables."]
    ],
    automatizacion: [
      ["Flujo WA", "Configurar > preparar > enviar > seguir estados enviado/leido/respondido."],
      ["Autopilot", "Cola debe respetar ventana horaria, limite/h y cooldown."],
      ["Trazabilidad", "Toda accion debe dejar rastro en historial y bitacora."]
    ],
    entregables: [
      ["Schema", "Descargar SQL y validar tablas clave del CRM."],
      ["Manual", "Verificar que el flujo operativo corresponde con la interfaz."]
    ]
  };
  const QA_PANE_CASES = {
    prospectos: {
      resumen: [
        ["Lead + interaccion", "Cambiar estado y revisar impacto inmediato en embudo."]
      ],
      tareas: [
        ["SLA tareas", "Completar/reabrir tarea y validar badges de vencimiento."]
      ],
      leads: [
        ["Tabla leads", "Editar lead y validar proxima accion + interacciones."]
      ]
    },
    satisfaccion: {
      resumen: [
        ["Postventa", "Registrar encuesta y validar NPS/satisfaccion promedio."]
      ],
      encuestas: [
        ["Quejas", "Ver quejas en tabla y estado resuelto/no resuelto."]
      ]
    },
    automatizacion: {
      resumen: [
        ["Estado rapido", "Revisar ultimo mensaje y guia de estados operativos."]
      ],
      setup: [
        ["Canal + prueba", "Guardar proveedor WA y enviar prueba controlada."]
      ],
      campanas: [
        ["Lote", "Preparar audiencia y validar resumen por estado de envio."]
      ],
      asistente: [
        ["Wizard", "Aplicar objetivo + plantilla + modo y verificar campana preparada."]
      ],
      autopilot: [
        ["Cola", "Ejecutar ciclo y confirmar seguimiento automatico/cancelaciones."]
      ],
      analitica: [
        ["Conversaciones", "Validar tabla por cliente con enviado/leido/respondido."]
      ]
    }
  };
  const WA_STATUS_ORDER = {
    pending: 0,
    queued: 1,
    opened: 2,
    sent: 3,
    read: 4,
    replied: 5,
    failed: 90,
    canceled: 91
  };

  const ROLE = {
    admin: { label: "Administrador", sections: SECTIONS, write: ["*"] }
  };

  const FORM_LABEL = {
    saleForm: "Registrar venta",
    inventoryForm: "Registrar inventario",
    movementForm: "Aplicar movimiento",
    productForm: "Crear producto",
    priceForm: "Actualizar precios",
    clientForm: "Guardar cliente",
    leadForm: "Guardar lead",
    interactionForm: "Agregar interaccion",
    taskForm: "Guardar tarea comercial",
    lostDealForm: "Guardar perdida",
    churnForm: "Guardar churn",
    supplierForm: "Guardar proveedor",
    surveyForm: "Guardar encuesta",
    waSettingsForm: "Guardar configuracion WhatsApp",
    waTemplateForm: "Guardar plantilla WhatsApp",
    waCampaignForm: "Preparar campana WhatsApp",
    waWizardForm: "Aplicar asistente rapido WhatsApp",
    waAutomationForm: "Guardar autopilot de WhatsApp"
  };

  const S = {
    db: null,
    session: null,
    section: "dashboard",
    timer: null,
    automationTimer: null,
    apiSyncTimer: null,
    snapshotSyncTimer: null,
    waSyncTimer: null,
    waSyncCursor: "",
    waTechStatus: null,
    scenario: null,
    waCampaign: null,
    waUIMode: "basic",
    waFocusMode: true,
    waPane: "resumen",
    prospectPane: "resumen",
    satPane: "resumen",
    ui: {
      lang: "es",
      theme: "light",
      contrast: false,
      largeText: false,
      reduceMotion: false,
      sidebarCompact: false,
      navGroups: {
        control: true,
        comercial: true,
        operacion: true,
        soporte: true
      }
    },
    inlineEdit: {
      clientId: "",
      leadId: "",
      taskId: ""
    },
    command: {
      open: false,
      index: 0
    },
    api: {
      base: "",
      token: "",
      user: null,
      adminUsers: [],
      enabled: false,
      syncing: false,
      pending: false,
      localDirty: false,
      snapshotHash: "",
      lastError: "",
      resetStatus: "",
      resetBusy: false,
      events: []
    }
  };
  const $ = (id) => document.getElementById(id);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));
  const nowISO = () => new Date().toISOString();
  const todayISO = () => nowISO().slice(0, 10);
  const plusDays = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return d.toISOString().slice(0, 10);
  };
  const uid = (p) => `${p}_${Date.now()}_${Math.floor(Math.random() * 1e5)}`;
  const num = (v, f = 0) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const round = (v, d = 3) => Math.round((num(v) + Number.EPSILON) * 10 ** d) / 10 ** d;
  const norm = (v = "") => String(v).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const localeTag = () => (S.ui?.lang === "en" ? "en-US" : "es-CO");
  const fmtMoney = (v) => num(v).toLocaleString(localeTag(), { style: "currency", currency: "COP", maximumFractionDigits: 0 });
  const fmtNum = (v, d = 1) => num(v).toLocaleString(localeTag(), { minimumFractionDigits: d, maximumFractionDigits: d });
  const fmtDate = (v) => {
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? "-" : d.toLocaleDateString(localeTag());
  };
  const fmtDateTime = (v) => {
    const d = new Date(v);
    return Number.isNaN(d.getTime()) ? "-" : d.toLocaleString(localeTag(), { hour12: false });
  };
  const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const monthKey = (d) => {
    const x = new Date(d);
    return Number.isNaN(x.getTime()) ? "" : `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}`;
  };
  const daysUntil = (d) => {
    const target = new Date(d).getTime();
    if (Number.isNaN(target)) return 99999;
    return Math.ceil((target - new Date(todayISO()).getTime()) / 86400000);
  };
  const daysSince = (d) => {
    const target = new Date(d).getTime();
    if (Number.isNaN(target)) return 99999;
    return Math.ceil((new Date(todayISO()).getTime() - target) / 86400000);
  };
  const avg = (arr) => (arr.length ? arr.reduce((a, b) => a + num(b), 0) / arr.length : 0);

  function defaultWATemplates() {
    return [
      {
        id: "wa_tpl_reactivacion",
        name: "Reactivacion base",
        type: "reactivacion",
        body: "Hola {cliente}, notamos {dias_sin_compra} dias sin compra. Tenemos una propuesta especial para tu segmento {segmento}. Te interesa que te la comparta?",
        createdAt: nowISO()
      },
      {
        id: "wa_tpl_upsell",
        name: "Upsell premium",
        type: "upsell",
        body: "Hola {cliente}, te recomiendo una linea premium ideal para {segmento}. Si quieres, te comparto opciones y precio hoy mismo.",
        createdAt: nowISO()
      },
      {
        id: "wa_tpl_postventa",
        name: "Postventa NPS",
        type: "postventa",
        body: "Hola {cliente}, gracias por tu compra reciente del {ultima_compra}. Queremos asegurar que todo haya salido perfecto. Te apoyo en algo adicional?",
        createdAt: nowISO()
      },
      {
        id: "wa_tpl_cobranza",
        name: "Cobranza cordial",
        type: "cobranza",
        body: "Hola {cliente}, te escribe CRM Cafe Integral. Queremos ayudarte a regularizar tu proceso pendiente de forma simple y ordenada. Coordinamos por este medio?",
        createdAt: nowISO()
      }
    ];
  }

  function defaultWAIntegration() {
    const automation = {
      enabled: true,
      eventRisk: true,
      eventInactive: true,
      sequenceEnabled: true,
      sequenceReminderHours: 48,
      sequenceClosureHours: 120,
      cooldownDays: 14,
      webhookAutoReply: true
    };
    const compliance = {
      startHour: 8,
      endHour: 19,
      maxPerHour: 20,
      excludeSunday: true,
      holidays: ""
    };
    const abTest = {
      enabled: true,
      autoPromote: true,
      minSample: 8
    };
    const smartRules = {
      enabled: true,
      autoKeywordReply: false,
      noReplyReminderHours: 18,
      escalateAfterHours: 48,
      escalateCreateTask: true,
      escalateOwner: "Coordinacion comercial",
      keywordMap: [
        "precio|precios => Hola {cliente}, te comparto precios vigentes y opciones por volumen para tu segmento {segmento}.",
        "catalogo|portafolio => Claro {cliente}, te envio el catalogo actualizado con presentaciones y disponibilidad.",
        "pedido|orden => Perfecto {cliente}, te apoyo con el pedido y fecha estimada de entrega."
      ].join("\n"),
      defaultReply: "Gracias por escribirnos, {cliente}. En minutos te responde un asesor con el detalle."
    };
    return {
      provider: "wa_link",
      businessPhone: WHATSAPP_BUSINESS_PHONE,
      phoneNumberId: "",
      accessToken: "",
      autoSend: false,
      automation,
      compliance,
      abTest,
      smartRules,
      updatedAt: nowISO()
    };
  }

  function parseHolidayList(raw = "") {
    return String(raw || "")
      .split(/[\n,;]+/)
      .map((x) => x.trim())
      .filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x));
  }

  function normalizeWAHours(startRaw, endRaw) {
    let start = Math.max(0, Math.min(23, Math.floor(num(startRaw, 8))));
    let end = Math.max(1, Math.min(24, Math.floor(num(endRaw, 19))));
    if (end <= start) end = Math.min(24, start + 1);
    return { start, end };
  }

  function normalizeWAIntegration(raw = {}) {
    const base = defaultWAIntegration();
    const cfg = typeof raw === "object" && raw ? raw : {};
    const provider = cfg.provider === "meta_cloud" ? "meta_cloud" : "wa_link";
    const businessPhone = waDigits(cfg.businessPhone || WHATSAPP_BUSINESS_PHONE) || WHATSAPP_BUSINESS_PHONE;
    const phoneNumberId = String(cfg.phoneNumberId || "").trim();
    const accessToken = String(cfg.accessToken || "").trim();
    const autoSend = Boolean(cfg.autoSend);

    const aRaw = typeof cfg.automation === "object" && cfg.automation ? cfg.automation : {};
    const cRaw = typeof cfg.compliance === "object" && cfg.compliance ? cfg.compliance : {};
    const bRaw = typeof cfg.abTest === "object" && cfg.abTest ? cfg.abTest : {};
    const sRaw = typeof cfg.smartRules === "object" && cfg.smartRules ? cfg.smartRules : {};

    const hours = normalizeWAHours(cRaw.startHour, cRaw.endHour);
    const holidays = parseHolidayList(cRaw.holidays || "").join("\n");

    return {
      provider,
      businessPhone,
      phoneNumberId,
      accessToken,
      autoSend,
      automation: {
        enabled: aRaw.enabled ?? base.automation.enabled,
        eventRisk: aRaw.eventRisk ?? base.automation.eventRisk,
        eventInactive: aRaw.eventInactive ?? base.automation.eventInactive,
        sequenceEnabled: aRaw.sequenceEnabled ?? base.automation.sequenceEnabled,
        sequenceReminderHours: Math.max(6, Math.min(240, Math.floor(num(aRaw.sequenceReminderHours, base.automation.sequenceReminderHours)))),
        sequenceClosureHours: Math.max(24, Math.min(480, Math.floor(num(aRaw.sequenceClosureHours, base.automation.sequenceClosureHours)))),
        cooldownDays: Math.max(1, Math.min(90, Math.floor(num(aRaw.cooldownDays, base.automation.cooldownDays)))),
        webhookAutoReply: aRaw.webhookAutoReply ?? base.automation.webhookAutoReply
      },
      compliance: {
        startHour: hours.start,
        endHour: hours.end,
        maxPerHour: Math.max(1, Math.min(200, Math.floor(num(cRaw.maxPerHour, base.compliance.maxPerHour)))),
        excludeSunday: cRaw.excludeSunday ?? base.compliance.excludeSunday,
        holidays
      },
      abTest: {
        enabled: bRaw.enabled ?? base.abTest.enabled,
        autoPromote: bRaw.autoPromote ?? base.abTest.autoPromote,
        minSample: Math.max(2, Math.min(100, Math.floor(num(bRaw.minSample, base.abTest.minSample))))
      },
      smartRules: {
        enabled: sRaw.enabled ?? base.smartRules.enabled,
        autoKeywordReply: sRaw.autoKeywordReply ?? base.smartRules.autoKeywordReply,
        noReplyReminderHours: Math.max(1, Math.min(120, Math.floor(num(sRaw.noReplyReminderHours, base.smartRules.noReplyReminderHours)))),
        escalateAfterHours: Math.max(2, Math.min(240, Math.floor(num(sRaw.escalateAfterHours, base.smartRules.escalateAfterHours)))),
        escalateCreateTask: sRaw.escalateCreateTask ?? base.smartRules.escalateCreateTask,
        escalateOwner: String(sRaw.escalateOwner || base.smartRules.escalateOwner || "").trim() || base.smartRules.escalateOwner,
        keywordMap: String(sRaw.keywordMap || base.smartRules.keywordMap || "").trim(),
        defaultReply: String(sRaw.defaultReply || base.smartRules.defaultReply || "").trim()
      },
      updatedAt: cfg.updatedAt || nowISO()
    };
  }

  function hash(s = "") {
    let h = 2166136261;
    for (let i = 0; i < s.length; i += 1) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `h_${(h >>> 0).toString(16)}`;
  }

  function read(key, fb) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fb;
    } catch {
      try { localStorage.removeItem(key); } catch {}
      return fb;
    }
  }
  const write = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  function readSessionValue(key, fb) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : fb;
    } catch {
      return read(key, fb);
    }
  }
  function writeSessionValue(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
      try { localStorage.removeItem(key); } catch {}
      return true;
    } catch {
      return safeWrite(key, value);
    }
  }
  function removeSessionValue(key) {
    try { sessionStorage.removeItem(key); } catch {}
    try { localStorage.removeItem(key); } catch {}
  }
  const safeWrite = (k, v) => {
    try {
      write(k, v);
      return true;
    } catch {
      return false;
    }
  };
  const pushCap = (arr, item, max) => { arr.unshift(item); if (arr.length > max) arr.length = max; };
  const defaultNavGroups = () => ({ control: true, comercial: true, operacion: true, soporte: true });

  function uiLang() {
    return S.ui?.lang === "en" ? "en" : "es";
  }

  function t(key, ...args) {
    const source = UI_TEXT[uiLang()] || UI_TEXT.es;
    const fallback = UI_TEXT.es[key];
    const value = source[key] ?? fallback ?? key;
    return typeof value === "function" ? value(...args) : value;
  }

  function roleBadgeText(roleLabel = "-") {
    return `${t("rolePrefix")}: ${roleLabel}`;
  }

  function sectionMetaByLang(id = "dashboard") {
    const map = uiLang() === "en" ? META_EN : META;
    return map[id] || map.dashboard || META.dashboard;
  }

  function sectionCategoryByLang(id = "dashboard") {
    const map = uiLang() === "en" ? SECTION_CATEGORY_EN : SECTION_CATEGORY;
    return map[id] || map.dashboard || SECTION_CATEGORY.dashboard;
  }

  function readUIPrefs() {
    const raw = read(UI_PREF_KEY, {});
    const groupsRaw = raw?.navGroups && typeof raw.navGroups === "object" ? raw.navGroups : {};
    const defaults = defaultNavGroups();
    return {
      lang: raw?.lang === "en" ? "en" : "es",
      theme: raw?.theme === "night" ? "night" : "light",
      contrast: raw?.contrast === true,
      largeText: raw?.largeText === true,
      reduceMotion: raw?.reduceMotion === true,
      sidebarCompact: raw?.sidebarCompact === true,
      navGroups: {
        ...defaults,
        control: groupsRaw.control !== false,
        comercial: groupsRaw.comercial !== false,
        operacion: groupsRaw.operacion !== false,
        soporte: groupsRaw.soporte !== false
      }
    };
  }

  function saveUIPrefs() {
    safeWrite(UI_PREF_KEY, {
      ...S.ui,
      navGroups: { ...defaultNavGroups(), ...(S.ui.navGroups || {}) },
      updatedAt: nowISO()
    });
  }

  function updateCompactToggleLabel() {
    const btn = $("sidebarCompactToggle");
    if (!btn) return;
    const isCompact = S.ui?.sidebarCompact === true;
    btn.textContent = isCompact ? t("sidebarCompactOn") : t("sidebarCompactOff");
    btn.setAttribute("aria-pressed", isCompact ? "true" : "false");
  }

  function ensureSectionGroupOpen(sectionId = "") {
    const target = String(sectionId || S.section || "dashboard").trim();
    const btn = document.querySelector(`#navMenu .nav-btn[data-section="${target}"]`);
    const group = btn?.closest(".nav-group");
    const groupName = String(group?.dataset.navGroup || "").trim();
    if (!groupName) return;
    S.ui.navGroups = { ...defaultNavGroups(), ...(S.ui.navGroups || {}), [groupName]: true };
  }

  function applyNavGroupState() {
    const states = { ...defaultNavGroups(), ...(S.ui.navGroups || {}) };
    $$("#navMenu .nav-group").forEach((group) => {
      const key = String(group.dataset.navGroup || "").trim();
      const open = states[key] !== false;
      group.classList.toggle("collapsed", !open);
      const toggle = group.querySelector("[data-nav-group-toggle]");
      if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function setSidebarCompactMode(compact = false, persist = true) {
    S.ui.sidebarCompact = compact === true;
    const sidebar = $("sidebar");
    if (sidebar) sidebar.classList.toggle("compact", S.ui.sidebarCompact);
    if (S.ui.sidebarCompact) {
      ensureSectionGroupOpen(S.section);
      const activeGroup = document.querySelector(`#navMenu .nav-btn.active`)?.closest(".nav-group")?.dataset.navGroup || "";
      if (activeGroup) {
        const nextState = Object.keys(defaultNavGroups()).reduce((acc, key) => ({ ...acc, [key]: key === activeGroup }), {});
        S.ui.navGroups = { ...nextState };
      }
    }
    applyNavGroupState();
    updateCompactToggleLabel();
    const compactToggle = $("uiSidebarCompactToggle");
    if (compactToggle) compactToggle.checked = S.ui.sidebarCompact;
    if (persist) saveUIPrefs();
  }

  function syncUIControls() {
    if ($("uiLangSelect")) $("uiLangSelect").value = uiLang();
    if ($("uiThemeSelect")) $("uiThemeSelect").value = S.ui.theme === "night" ? "night" : "light";
    if ($("uiContrastToggle")) $("uiContrastToggle").checked = S.ui.contrast === true;
    if ($("uiLargeTextToggle")) $("uiLargeTextToggle").checked = S.ui.largeText === true;
    if ($("uiReduceMotionToggle")) $("uiReduceMotionToggle").checked = S.ui.reduceMotion === true;
    if ($("uiSidebarCompactToggle")) $("uiSidebarCompactToggle").checked = S.ui.sidebarCompact === true;
  }

  function applyUIText() {
    document.documentElement.lang = uiLang();
    const textMap = {
      brandTitle: "brandTitle",
      brandSubtitle: "brandSubtitle",
      navFilterLabel: "navFilterLabel",
      navGroupControlLabel: "navGroupControlLabel",
      navGroupComercialLabel: "navGroupComercialLabel",
      navGroupOperacionLabel: "navGroupOperacionLabel",
      navGroupSoporteLabel: "navGroupSoporteLabel",
      navLabelDashboard: "navLabelDashboard",
      navLabelAutomatizacion: "navLabelAutomatizacion",
      navLabelClientes: "navLabelClientes",
      navLabelProspectos: "navLabelProspectos",
      navLabelOportunidades: "navLabelOportunidades",
      navLabelChurn: "navLabelChurn",
      navLabelInventario: "navLabelInventario",
      navLabelProductos: "navLabelProductos",
      navLabelProveedores: "navLabelProveedores",
      navLabelSatisfaccion: "navLabelSatisfaccion",
      navLabelEntregables: "navLabelEntregables",
      commandBtn: "commandBtn",
      apiHealthCheckBtn: "apiHealthCheckBtn",
      syncNowBtn: "syncNowBtn",
      backupBtn: "backupBtn",
      waCenterBtn: "waCenterBtn",
      exportCsvBtn: "exportCsvBtn",
      exportPdfBtn: "exportPdfBtn",
      logoutBtn: "logoutBtn",
      accessTitle: "accessTitle",
      accessLead: "accessLead",
      accessCloseBtn: "accessCloseBtn",
      accessLangLabel: "accessLangLabel",
      accessThemeLabel: "accessThemeLabel",
      accessContrastLabel: "accessContrastLabel",
      accessLargeTextLabel: "accessLargeTextLabel",
      accessReduceMotionLabel: "accessReduceMotionLabel",
      accessCompactLabel: "accessCompactLabel",
      uiResetBtn: "uiResetBtn",
      commandTitle: "commandTitle",
      commandCloseBtn: "commandCloseBtn",
      commandHint: "commandHint"
    };
    Object.entries(textMap).forEach(([id, key]) => setText(id, t(key)));
    if ($("navFilter")) $("navFilter").placeholder = t("navFilterPlaceholder");
    if ($("commandInput")) $("commandInput").placeholder = t("commandPlaceholder");
    if (!$("navFilter")?.value) setText("navFilterHint", t("navHintDefault"));
    if ($("accessBtn")) $("accessBtn").setAttribute("aria-label", t("accessTitle"));
    const langSelect = $("uiLangSelect");
    if (langSelect) {
      Array.from(langSelect.options).forEach((opt) => {
        if (opt.value === "es") opt.textContent = t("langEs");
        if (opt.value === "en") opt.textContent = t("langEn");
      });
    }
    const themeSelect = $("uiThemeSelect");
    if (themeSelect) {
      Array.from(themeSelect.options).forEach((opt) => {
        if (opt.value === "light") opt.textContent = t("themeLight");
        if (opt.value === "night") opt.textContent = t("themeNight");
      });
    }
    applyModuleSubtabCopy();
    applySpecialSubtabCopy();
    applyFormActionCopy();
    updateCompactToggleLabel();
    if (S.command.open) renderCommandPalette();
  }

  function applyModuleSubtabCopy() {
    const lang = uiLang();
    const map = MODULE_SUBTAB_COPY[lang] || MODULE_SUBTAB_COPY.es;
    Object.entries(map).forEach(([sectionId, panes]) => {
      Object.entries(panes || {}).forEach(([paneId, copy]) => {
        const btn = document.querySelector(`#${sectionId} .module-subtabs [data-md-pane-btn="${paneId}"]`);
        if (!btn) return;
        if (copy?.label) btn.textContent = copy.label;
        if (copy?.help) btn.dataset.mdPaneHelp = copy.help;
      });
    });
    applyAllModulePanes();
  }

  function applySpecialSubtabCopy() {
    const lang = uiLang();
    const map = SPECIAL_SUBTAB_COPY[lang] || SPECIAL_SUBTAB_COPY.es;
    Object.entries(map.wa || {}).forEach(([paneId, label]) => {
      const btn = document.querySelector(`#waSubtabs [data-wa-pane-btn="${paneId}"]`);
      if (btn) btn.textContent = label;
    });
    Object.entries(map.prospect || {}).forEach(([paneId, label]) => {
      const btn = document.querySelector(`#prospectSubtabs [data-pr-pane-btn="${paneId}"]`);
      if (btn) btn.textContent = label;
    });
    Object.entries(map.sat || {}).forEach(([paneId, label]) => {
      const btn = document.querySelector(`#satSubtabs [data-sat-pane-btn="${paneId}"]`);
      if (btn) btn.textContent = label;
    });
    applyWAPane();
    applyProspectPane();
    applySatisfactionPane();
  }

  function applyFormActionCopy() {
    const lang = uiLang();
    const map = FORM_ACTION_COPY[lang] || FORM_ACTION_COPY.es;
    Object.entries(map).forEach(([selector, label]) => {
      const node = document.querySelector(selector);
      if (!node) return;
      node.textContent = label;
    });
  }

  function applyUIPreferences({ persist = false } = {}) {
    document.body.classList.toggle("theme-night", S.ui.theme === "night");
    document.body.classList.toggle("access-contrast", S.ui.contrast === true);
    document.body.classList.toggle("reduce-motion", S.ui.reduceMotion === true);
    document.documentElement.classList.toggle("access-large-text", S.ui.largeText === true);
    setSidebarCompactMode(S.ui.sidebarCompact === true, false);
    applyUIText();
    if (!S.session) setText("roleBadge", t("roleEmpty"));
    syncUIControls();
    if (persist) saveUIPrefs();
  }

  function toggleNavGroup(groupName = "", persist = true) {
    const clean = String(groupName || "").trim();
    if (!clean) return;
    const states = { ...defaultNavGroups(), ...(S.ui.navGroups || {}) };
    states[clean] = !states[clean];
    if (states[clean] === false && document.querySelector(`#navMenu .nav-group[data-nav-group="${clean}"] .nav-btn.active`)) {
      states[clean] = true;
    }
    S.ui.navGroups = states;
    applyNavGroupState();
    if (persist) saveUIPrefs();
  }

  function openAccessPanel() {
    if (S.command.open) closeCommandPalette();
    $("accessPanel")?.classList.add("open");
    $("accessPanel")?.setAttribute("aria-hidden", "false");
    $("accessBackdrop")?.classList.add("open");
    setTimeout(() => $("uiLangSelect")?.focus(), 20);
  }

  function closeAccessPanel() {
    const wasOpen = $("accessPanel")?.classList.contains("open");
    $("accessPanel")?.classList.remove("open");
    $("accessPanel")?.setAttribute("aria-hidden", "true");
    $("accessBackdrop")?.classList.remove("open");
    if (wasOpen) $("accessBtn")?.focus();
  }

  let pdfLibLoadPromise = null;

  function loadExternalScriptOnce(src = "") {
    return new Promise((resolve, reject) => {
      if (!src) return reject(new Error("missing_src"));
      const existing = Array.from(document.querySelectorAll("script[src]")).find((node) => String(node.src || "").includes(src));
      if (existing?.dataset.loaded === "1") return resolve(true);
      if (existing) {
        existing.addEventListener("load", () => resolve(true), { once: true });
        existing.addEventListener("error", () => reject(new Error(`script_error:${src}`)), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.dataset.runtime = "1";
      script.addEventListener("load", () => {
        script.dataset.loaded = "1";
        resolve(true);
      }, { once: true });
      script.addEventListener("error", () => reject(new Error(`script_error:${src}`)), { once: true });
      document.head.appendChild(script);
    });
  }

  async function loadScriptFromSources(sources = []) {
    const list = Array.isArray(sources) ? sources : [sources];
    let lastError = null;
    for (const src of list) {
      try {
        await loadExternalScriptOnce(src);
        return true;
      } catch (err) {
        lastError = err;
      }
    }
    if (lastError) throw lastError;
    throw new Error("script_source_missing");
  }

  async function ensurePDFLibraries() {
    if (window.jspdf?.jsPDF && typeof window.jspdf.jsPDF === "function") return true;
    if (!pdfLibLoadPromise) {
      pdfLibLoadPromise = (async () => {
        await loadScriptFromSources(PDF_LIB_URLS.jspdf);
        await loadScriptFromSources(PDF_LIB_URLS.autotable);
        return true;
      })().catch((err) => {
        pdfLibLoadPromise = null;
        throw err;
      });
    }
    return pdfLibLoadPromise;
  }

  function reportTopProducts(limit = 8) {
    const prodMap = new Map(S.db.products.map((x) => [x.id, x.name || "Producto"]));
    const stats = new Map();
    S.db.sales.forEach((sale) => {
      const key = sale.productId || "na";
      const row = stats.get(key) || { qty: 0, total: 0, profit: 0 };
      row.qty += num(sale.quantity);
      row.total += num(sale.total);
      row.profit += num(sale.profit);
      stats.set(key, row);
    });
    return [...stats.entries()]
      .map(([id, row]) => ({
        name: prodMap.get(id) || "Producto eliminado",
        qty: row.qty,
        total: row.total,
        profit: row.profit,
        margin: row.total > 0 ? (row.profit / row.total) * 100 : 0
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }

  function reportTopClients(limit = 8) {
    const clientMap = new Map(S.db.clients.map((x) => [x.id, x.name || "Cliente"]));
    const stats = new Map();
    S.db.sales.forEach((sale) => {
      const key = sale.clientId || "na";
      const row = stats.get(key) || { orders: 0, total: 0, profit: 0 };
      row.orders += 1;
      row.total += num(sale.total);
      row.profit += num(sale.profit);
      stats.set(key, row);
    });
    return [...stats.entries()]
      .map(([id, row]) => ({
        name: clientMap.get(id) || "Cliente eliminado",
        orders: row.orders,
        total: row.total,
        profit: row.profit
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }

  function reportInventoryRisks(limit = 10) {
    return S.db.inventory
      .map((item) => {
        const [status] = statusInv(item);
        return {
          category: item.category || "-",
          batch: item.batch || "-",
          qty: num(item.quantity),
          min: num(item.min),
          expiry: item.expiryDate || "-",
          days: daysUntil(item.expiryDate),
          status
        };
      })
      .filter((row) => row.status !== "OK")
      .sort((a, b) => {
        if (a.status !== b.status) return a.status === "Bajo" ? -1 : 1;
        return a.days - b.days;
      })
      .slice(0, limit);
  }

  function reportRecentSales(limit = 18) {
    const productMap = new Map(S.db.products.map((x) => [x.id, x.name || "Producto"]));
    const clientMap = new Map(S.db.clients.map((x) => [x.id, x.name || "Cliente"]));
    return [...S.db.sales]
      .sort((a, b) => new Date(b.date || b.createdAt || 0).getTime() - new Date(a.date || a.createdAt || 0).getTime())
      .slice(0, limit)
      .map((sale) => ({
        date: sale.date,
        client: clientMap.get(sale.clientId) || "Cliente eliminado",
        product: productMap.get(sale.productId) || "Producto eliminado",
        qty: num(sale.quantity),
        total: num(sale.total),
        profit: num(sale.profit),
        vendor: sale.vendor || "-"
      }));
  }

  function reportWAStatusRows() {
    const counts = new Map();
    S.db.waMessages.forEach((msg) => {
      const key = msg.status || "queued";
      counts.set(key, (counts.get(key) || 0) + 1);
    });
    const order = ["queued", "sent", "opened", "read", "replied", "failed", "canceled"];
    return order.map((key) => ({ status: key, count: counts.get(key) || 0 })).filter((row) => row.count > 0);
  }

  function tableY(doc, y = 40) {
    if (doc.lastAutoTable?.finalY) return Math.max(y, doc.lastAutoTable.finalY + 8);
    return y;
  }

  function drawPdfKpiCard(doc, card = {}) {
    const { x = 36, y = 36, w = 120, h = 58, title = "-", value = "-", meta = "" } = card;
    doc.setFillColor(248, 240, 227);
    doc.roundedRect(x, y, w, h, 8, 8, "F");
    doc.setDrawColor(214, 194, 172);
    doc.roundedRect(x, y, w, h, 8, 8, "S");
    doc.setTextColor(97, 73, 48);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(String(title), x + 8, y + 14);
    doc.setTextColor(32, 49, 37);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(String(value), x + 8, y + 32);
    if (meta) {
      doc.setTextColor(108, 86, 62);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.text(String(meta), x + 8, y + 47);
    }
  }

  async function generateExecutivePDFReport() {
    try {
      toast(t("pdfBuilding"), "info");
      await ensurePDFLibraries();
      const jsPDF = window.jspdf?.jsPDF;
      if (!jsPDF) throw new Error("missing_jspdf");

      const dashboard = dashboardMetrics();
      const pipeline = pipelineSlaSummary();
      const quality = dataQualitySummary();
      const tasks = taskSummary();
      const nextActions = buildNextActions(dashboard, pipeline).slice(0, 8);
      const topProducts = reportTopProducts(10);
      const topClients = reportTopClients(10);
      const inventoryRisk = reportInventoryRisks(12);
      const salesRecent = reportRecentSales(22);
      const waStatus = reportWAStatusRows();

      const doc = new jsPDF({ unit: "pt", format: "a4", compress: true });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 34;

      doc.setFillColor(35, 76, 54);
      doc.rect(0, 0, pageW, 88, "F");
      doc.setTextColor(255, 250, 242);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(19);
      doc.text("CRM Cafe Integral", margin, 36);
      doc.setFontSize(12);
      doc.text("Informe Ejecutivo Profesional", margin, 55);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(`Corte: ${fmtDate(nowISO())} ${fmtDateTime(nowISO()).split(" ").slice(-1)[0] || ""}`.trim(), margin, 72);
      doc.text(`Usuario: ${S.session?.name || "Administrador"}`, pageW - margin, 72, { align: "right" });

      let y = 108;
      const kpiCards = [
        { title: "Ventas mes", value: fmtMoney(dashboard.sales), meta: `Utilidad ${fmtMoney(dashboard.prof)}` },
        { title: "Rentabilidad", value: `${fmtNum(dashboard.profPct, 1)}%`, meta: `${dashboard.prof > 0 ? "Positiva" : "Revisar costos"}` },
        { title: "Conversion", value: `${fmtNum(dashboard.conv, 1)}%`, meta: `${dashboard.won} ganados / ${dashboard.lostLeads} no concretados` },
        { title: "Churn", value: `${fmtNum(dashboard.churnPct, 1)}%`, meta: `${dashboard.lost} cliente(s) perdidos` },
        { title: "Inventario", value: `${fmtNum(dashboard.stock, 1)} kg`, meta: `${dashboard.low} item(s) criticos` },
        { title: "Calidad de datos", value: `${quality.grade} (${quality.score})`, meta: `${quality.issues.length} hallazgo(s)` }
      ];
      const gap = 10;
      const cardW = (pageW - (margin * 2) - (gap * 2)) / 3;
      const cardH = 60;
      kpiCards.forEach((card, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        drawPdfKpiCard(doc, {
          x: margin + ((cardW + gap) * col),
          y: y + ((cardH + gap) * row),
          w: cardW,
          h: cardH,
          ...card
        });
      });

      y += ((cardH + gap) * 2) + 20;
      doc.setTextColor(55, 43, 30);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.text("Resumen de seguimiento comercial", margin, y);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      const summaryLines = [
        `Pipeline activo: ${pipeline.activeCount} lead(s) | fuera SLA: ${pipeline.late} | por vencer 48h: ${pipeline.soon}.`,
        `Tareas comerciales: abiertas ${tasks.open}, vencidas ${tasks.overdue}, vencen hoy ${tasks.today}.`,
        `WhatsApp tracking: ${waStatus.reduce((acc, row) => acc + row.count, 0)} mensaje(s) con trazabilidad registrada.`
      ];
      summaryLines.forEach((line, idx) => doc.text(line, margin, y + 16 + (idx * 13)));

      y += 62;
      if (typeof doc.autoTable === "function") {
        doc.autoTable({
          startY: y,
          theme: "grid",
          styles: { fontSize: 8.6, cellPadding: 5, textColor: [45, 36, 29] },
          headStyles: { fillColor: [47, 91, 69], textColor: [255, 250, 242], fontStyle: "bold" },
          head: [["Accion prioritaria", "Detalle", "Prioridad"]],
          body: nextActions.map((row) => [row.title, row.detail, String(row.prio || "-")])
        });
      } else {
        doc.setFontSize(9);
        nextActions.forEach((row, idx) => doc.text(`${idx + 1}. ${row.title} | ${row.detail}`, margin, y + 16 + (idx * 12)));
      }

      doc.addPage();
      y = margin + 10;
      doc.setFont("helvetica", "bold");
      doc.setTextColor(43, 34, 27);
      doc.setFontSize(13);
      doc.text("Ventas recientes", margin, y);
      if (typeof doc.autoTable === "function") {
        doc.autoTable({
          startY: y + 8,
          theme: "striped",
          styles: { fontSize: 8.2, cellPadding: 4 },
          headStyles: { fillColor: [106, 82, 58], textColor: [255, 250, 242] },
          head: [["Fecha", "Cliente", "Producto", "Cant.", "Total", "Utilidad", "Vendedor"]],
          body: salesRecent.length
            ? salesRecent.map((s) => [fmtDate(s.date), s.client, s.product, fmtNum(s.qty, 0), fmtMoney(s.total), fmtMoney(s.profit), s.vendor])
            : [["-", "-", "-", "-", "-", "-", "-"]]
        });
      }

      y = tableY(doc, y + 20);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("Top productos por ingreso", margin, y + 8);
      if (typeof doc.autoTable === "function") {
        doc.autoTable({
          startY: y + 14,
          theme: "grid",
          styles: { fontSize: 8.2, cellPadding: 4 },
          headStyles: { fillColor: [47, 91, 69], textColor: [255, 250, 242] },
          head: [["Producto", "Unidades", "Ingreso", "Utilidad", "Margen %"]],
          body: topProducts.length
            ? topProducts.map((row) => [row.name, fmtNum(row.qty, 0), fmtMoney(row.total), fmtMoney(row.profit), `${fmtNum(row.margin, 1)}%`])
            : [["Sin datos", "-", "-", "-", "-"]]
        });
      }

      y = tableY(doc, y + 24);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("Top clientes por facturacion", margin, y + 8);
      if (typeof doc.autoTable === "function") {
        doc.autoTable({
          startY: y + 14,
          theme: "striped",
          styles: { fontSize: 8.2, cellPadding: 4 },
          headStyles: { fillColor: [133, 106, 78], textColor: [255, 250, 242] },
          head: [["Cliente", "Pedidos", "Ingreso", "Utilidad"]],
          body: topClients.length
            ? topClients.map((row) => [row.name, String(row.orders), fmtMoney(row.total), fmtMoney(row.profit)])
            : [["Sin datos", "-", "-", "-"]]
        });
      }

      doc.addPage();
      y = margin + 8;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.setTextColor(43, 34, 27);
      doc.text("Riesgos de inventario y operaciones", margin, y);

      if (typeof doc.autoTable === "function") {
        doc.autoTable({
          startY: y + 8,
          theme: "grid",
          styles: { fontSize: 8.2, cellPadding: 4 },
          headStyles: { fillColor: [127, 84, 52], textColor: [255, 250, 242] },
          head: [["Categoria", "Lote", "Stock", "Min", "Caducidad", "Estado"]],
          body: inventoryRisk.length
            ? inventoryRisk.map((row) => [row.category, row.batch, fmtNum(row.qty, 1), fmtNum(row.min, 1), fmtDate(row.expiry), row.status])
            : [["Sin alertas", "-", "-", "-", "-", "OK"]]
        });
      }

      y = tableY(doc, y + 20);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("Tracking WhatsApp", margin, y + 8);
      if (typeof doc.autoTable === "function") {
        doc.autoTable({
          startY: y + 14,
          theme: "striped",
          styles: { fontSize: 8.2, cellPadding: 4 },
          headStyles: { fillColor: [47, 91, 69], textColor: [255, 250, 242] },
          head: [["Estado", "Mensajes"]],
          body: waStatus.length
            ? waStatus.map((row) => [row.status, String(row.count)])
            : [["Sin actividad", "0"]]
        });
      }

      y = tableY(doc, y + 20);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text("Hallazgos de calidad de datos", margin, y + 8);
      if (typeof doc.autoTable === "function") {
        doc.autoTable({
          startY: y + 14,
          theme: "grid",
          styles: { fontSize: 8.2, cellPadding: 4 },
          headStyles: { fillColor: [106, 82, 58], textColor: [255, 250, 242] },
          head: [["Nivel", "Hallazgo", "Detalle"]],
          body: quality.issues.map((row) => [String(row.cls || "info").toUpperCase(), row.title, row.detail])
        });
      }

      const pageCount = doc.internal.getNumberOfPages();
      for (let page = 1; page <= pageCount; page += 1) {
        doc.setPage(page);
        doc.setFontSize(8);
        doc.setTextColor(112, 93, 74);
        doc.text("CRM Cafe Integral | Informe Ejecutivo", margin, pageH - 16);
        doc.text(`Pagina ${page}/${pageCount}`, pageW - margin, pageH - 16, { align: "right" });
      }

      const filename = `informe_crm_cafe_${todayISO()}.pdf`;
      doc.save(filename);
      toast(t("pdfReady"), "ok");
      return true;
    } catch {
      toast(t("pdfError"), "error");
      return false;
    }
  }

  function commandCatalog() {
    const navItems = SECTIONS
      .filter((sec) => policy().sections.includes(sec))
      .map((sec) => {
        const [label] = sectionMetaByLang(sec);
        return {
          id: `section:${sec}`,
          title: label,
          meta: t("commandCategoryNav"),
          keywords: `${sec} ${label}`
        };
      });
    const actionItems = [
      { id: "action:pdf", title: t("commandActionExportPdf"), meta: t("commandCategoryAction"), keywords: "pdf informe reporte export" },
      { id: "action:csv", title: t("commandActionExportCsv"), meta: t("commandCategoryAction"), keywords: "csv ventas export" },
      { id: "action:sync", title: t("commandActionSync"), meta: t("commandCategoryAction"), keywords: "sync sincronizar refrescar actualizar" },
      { id: "action:backup", title: t("commandActionBackup"), meta: t("commandCategoryAction"), keywords: "backup respaldo" },
      { id: "action:wa", title: t("commandActionGoWA"), meta: t("commandCategoryAction"), keywords: "whatsapp campanas automatizacion" }
    ];
    return [...navItems, ...actionItems];
  }

  function filteredCommandItems(queryRaw = "") {
    const q = norm(queryRaw || "");
    const rows = commandCatalog();
    if (!q) return rows;
    return rows.filter((row) => norm(`${row.title} ${row.meta} ${row.keywords || ""}`).includes(q));
  }

  function renderCommandPalette() {
    const list = $("commandList");
    if (!list) return;
    const query = $("commandInput")?.value || "";
    const rows = filteredCommandItems(query);
    S.command.rows = rows;
    if (!rows.length) {
      S.command.index = 0;
      list.innerHTML = `<li class="command-item"><span class="command-title">${esc(t("commandNoResults"))}</span></li>`;
      return;
    }
    if (!Number.isFinite(S.command.index)) S.command.index = 0;
    S.command.index = Math.max(0, Math.min(S.command.index, rows.length - 1));
    list.innerHTML = rows.map((row, idx) => (
      `<li class="command-item ${idx === S.command.index ? "active" : ""}" data-command-id="${esc(row.id)}">
         <span class="command-title">${esc(row.title)}</span>
         <span class="command-meta">${esc(row.meta)}</span>
       </li>`
    )).join("");
  }

  function openCommandPalette() {
    S.command.open = true;
    $("commandBackdrop")?.classList.add("open");
    $("commandPalette")?.classList.add("open");
    $("commandPalette")?.setAttribute("aria-hidden", "false");
    const input = $("commandInput");
    if (input) {
      input.value = "";
      S.command.index = 0;
      renderCommandPalette();
      setTimeout(() => input.focus(), 16);
    }
  }

  function closeCommandPalette() {
    if (!S.command.open) return;
    S.command.open = false;
    $("commandBackdrop")?.classList.remove("open");
    $("commandPalette")?.classList.remove("open");
    $("commandPalette")?.setAttribute("aria-hidden", "true");
    $("commandBtn")?.focus();
  }

  async function executeCommand(id = "") {
    const action = String(id || "").trim();
    if (!action) return;
    if (action.startsWith("section:")) {
      const sectionId = action.slice(8);
      if (!policy().sections.includes(sectionId)) return toast("Acceso no permitido en tu rol", "error");
      setSection(sectionId);
      closeCommandPalette();
      return;
    }
    if (action === "action:pdf") {
      closeCommandPalette();
      await generateExecutivePDFReport();
      return;
    }
    if (action === "action:csv") {
      closeCommandPalette();
      $("exportCsvBtn")?.click();
      return;
    }
    if (action === "action:sync") {
      closeCommandPalette();
      $("syncNowBtn")?.click();
      return;
    }
    if (action === "action:backup") {
      closeCommandPalette();
      $("backupBtn")?.click();
      return;
    }
    if (action === "action:wa") {
      closeCommandPalette();
      $("waCenterBtn")?.click();
    }
  }

  function toast(msg, kind = "info") {
    let host = $("crmToastHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "crmToastHost";
      Object.assign(host.style, { position: "fixed", right: "16px", bottom: "16px", zIndex: "9999", display: "grid", gap: "8px" });
      document.body.appendChild(host);
    }
    const el = document.createElement("div");
    el.textContent = msg;
    Object.assign(el.style, {
      minWidth: "220px",
      maxWidth: "340px",
      padding: "10px 12px",
      borderRadius: "10px",
      color: "#fff",
      fontSize: "13px",
      background: kind === "error" ? "#9d2f2a" : kind === "ok" ? "#22603b" : "#2d241d",
      boxShadow: "0 12px 26px rgba(0,0,0,.25)",
      opacity: "0",
      transform: "translateY(8px)",
      transition: "all .25s"
    });
    host.prepend(el);
    while (host.children.length > 4) host.lastElementChild.remove();
    requestAnimationFrame(() => { el.style.opacity = "1"; el.style.transform = "translateY(0)"; });
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      setTimeout(() => el.remove(), 260);
    }, 2400);
  }

  function defaultLocalAdminUser() {
    return {
      id: "u_admin",
      name: "Admin Cafe",
      email: "admin@cafe.com",
      role: "admin",
      passwordHash: hash("Admin123*")
    };
  }

  function emptyOperationalDB(existingUsers = []) {
    const adminUsers = (Array.isArray(existingUsers) ? existingUsers : [])
      .filter((u) => norm(u?.role) === "admin")
      .map((u) => ({
        id: String(u.id || uid("u")),
        name: String(u.name || "Admin").trim() || "Admin",
        email: String(u.email || "").trim().toLowerCase(),
        role: "admin",
        passwordHash: String(u.passwordHash || "")
      }))
      .filter((u) => u.email);

    if (!adminUsers.length) {
      adminUsers.push(defaultLocalAdminUser());
    } else if (!adminUsers.some((u) => norm(u.email) === "admin@cafe.com")) {
      adminUsers.unshift(defaultLocalAdminUser());
    }

    return {
      users: adminUsers.slice(0, LIMIT.users),
      inventory: [],
      movements: [],
      products: [],
      clients: [],
      leads: [],
      interactions: [],
      lostDeals: [],
      churn: [],
      suppliers: [],
      surveys: [],
      tasks: [],
      sales: [],
      audit: [],
      waTemplates: defaultWATemplates(),
      waMessages: [],
      waQueue: [],
      waAutomationLog: [],
      waABTests: [],
      integrations: {
        whatsapp: defaultWAIntegration()
      }
    };
  }

  function ensureDB(force = false) {
    if (!force && read(DB_KEY, null)) return;
    const db = emptyOperationalDB([]);
    write(DB_KEY, db);
  }
  function migrate() {
    const db = read(DB_KEY, {});
    const arr = (k) => (Array.isArray(db[k]) ? db[k] : []);
    S.db = {
      users: arr("users").slice(0, LIMIT.users),
      inventory: arr("inventory").slice(0, LIMIT.inventory),
      movements: arr("movements").slice(0, LIMIT.movements),
      products: arr("products").slice(0, LIMIT.products),
      clients: arr("clients").slice(0, LIMIT.clients),
      leads: arr("leads").slice(0, LIMIT.leads),
      interactions: arr("interactions").slice(0, LIMIT.interactions),
      lostDeals: arr("lostDeals").slice(0, LIMIT.lostDeals),
      churn: arr("churn").slice(0, LIMIT.churn),
      suppliers: arr("suppliers").slice(0, LIMIT.suppliers),
      surveys: arr("surveys").slice(0, LIMIT.surveys),
      tasks: arr("tasks").slice(0, LIMIT.tasks),
      sales: arr("sales").slice(0, LIMIT.sales),
      audit: arr("audit").slice(0, LIMIT.audit),
      waTemplates: arr("waTemplates").slice(0, LIMIT.waTemplates),
      waMessages: arr("waMessages").slice(0, LIMIT.waMessages),
      waQueue: arr("waQueue").slice(0, LIMIT.waQueue),
      waAutomationLog: arr("waAutomationLog").slice(0, LIMIT.waAutomationLog),
      waABTests: arr("waABTests").slice(0, LIMIT.waABTests),
      integrations: typeof db.integrations === "object" && db.integrations ? db.integrations : {}
    };
    S.db.users = S.db.users.filter((u) => norm(u.role) === "admin");
    const must = [
      ["admin@cafe.com", "Admin123*", "admin", "Admin Cafe"]
    ];
    must.forEach(([email, pass, role, name]) => {
      if (!S.db.users.some((u) => norm(u.email) === norm(email))) S.db.users.push({ id: uid("u"), email, name, role, passwordHash: hash(pass) });
    });
    S.db.inventory.forEach((i) => {
      i.quantity = Math.max(0, num(i.quantity));
      i.min = Math.max(0, num(i.min));
      i.cost = Math.max(0, num(i.cost));
      if (!i.updatedAt) i.updatedAt = nowISO();
      if (!i.createdAt) i.createdAt = nowISO();
    });

    S.db.lostDeals.forEach((deal) => {
      const lead = S.db.leads.find((l) => l.id === deal.leadId);
      if (lead && lead.status !== "Cliente ganado") lead.status = "No concretado";
    });

    S.db.leads.forEach((lead) => {
      if (lead.status === "Cliente ganado") promoteLeadToClient(lead);
      if (!lead.createdAt) lead.createdAt = nowISO();
    });

    if (!Array.isArray(S.db.waTemplates) || !S.db.waTemplates.length) {
      S.db.waTemplates = defaultWATemplates();
    }
    if (!Array.isArray(S.db.tasks)) S.db.tasks = [];
    if (!Array.isArray(S.db.waMessages)) S.db.waMessages = [];
    if (!Array.isArray(S.db.waQueue)) S.db.waQueue = [];
    if (!Array.isArray(S.db.waAutomationLog)) S.db.waAutomationLog = [];
    if (!Array.isArray(S.db.waABTests)) S.db.waABTests = [];
    if (!S.db.integrations || typeof S.db.integrations !== "object") S.db.integrations = {};
    S.db.integrations.whatsapp = normalizeWAIntegration(S.db.integrations.whatsapp || {});

    S.db.waQueue.forEach((q) => {
      q.status = q.status || "pending";
      q.sequenceId = q.sequenceId || "";
      q.step = Math.max(1, Math.min(3, Math.floor(num(q.step, 1))));
      q.createdAt = q.createdAt || nowISO();
      q.dueAt = q.dueAt || q.createdAt;
      q.audience = q.audience || "risk";
      q.clientId = q.clientId || "";
      q.message = String(q.message || "");
      q.templateId = q.templateId || "";
      q.templateName = q.templateName || "";
      q.ruleType = q.ruleType || "";
      q.abKey = q.abKey || "";
      q.variantId = q.variantId || "";
    });
    S.db.waAutomationLog.forEach((x) => {
      x.id = x.id || uid("waa");
      x.at = x.at || nowISO();
      x.level = x.level || "info";
      x.action = x.action || "Evento";
      x.detail = x.detail || "";
    });
    S.db.waABTests.forEach((ab) => {
      ab.id = ab.id || `ab_${ab.audience || "general"}`;
      ab.audience = ab.audience || "general";
      ab.variants = Array.isArray(ab.variants) ? ab.variants.slice(0, 3) : [];
      ab.stats = typeof ab.stats === "object" && ab.stats ? ab.stats : {};
      ab.winnerId = ab.winnerId || "";
      ab.updatedAt = ab.updatedAt || nowISO();
    });
    const leadIds = new Set(S.db.leads.map((x) => x.id));
    S.db.tasks = S.db.tasks
      .filter((task) => !task.leadId || leadIds.has(task.leadId))
      .map((task) => ({
        id: task.id || uid("tsk"),
        title: String(task.title || "").trim(),
        owner: String(task.owner || "Sin responsable").trim(),
        leadId: task.leadId || "",
        channel: task.channel || "Llamada",
        priority: task.priority || "Media",
        dueDate: task.dueDate || plusDays(2),
        notes: String(task.notes || ""),
        status: task.status === "Completada" ? "Completada" : "Pendiente",
        createdAt: task.createdAt || nowISO(),
        completedAt: task.completedAt || ""
      }))
      .filter((task) => task.title);
    const clientIds = new Set(S.db.clients.map((x) => x.id));
    S.db.waQueue = S.db.waQueue.filter((q) => !q.clientId || clientIds.has(q.clientId));
    S.db.waMessages = S.db.waMessages.map((msg) => {
      const next = { ...msg };
      if (next.clientId && !clientIds.has(next.clientId)) next.clientId = "";
      hydrateWAMessage(next);
      return next;
    });

    refreshClientStatuses();

    clampCollections();
    write(DB_KEY, S.db);
  }

  function readAPISession() {
    const raw = readSessionValue(API_SESSION_KEY, read(API_SESSION_KEY, null));
    if (!raw || typeof raw !== "object") return null;
    const token = String(raw.token || "").trim();
    if (!token) return null;
    return {
      token,
      user: raw.user && typeof raw.user === "object" ? raw.user : null
    };
  }

  function recordAPIEvent(level = "info", event = "Evento", detail = "") {
    const normalized = level === "error" ? "danger" : level === "warn" ? "warn" : level === "ok" ? "ok" : "info";
    const safeEvent = String(event || "Evento").trim() || "Evento";
    const safeDetail = String(detail || "").trim();
    const stamp = nowISO();
    const key = `${normalized}|${safeEvent}|${safeDetail}`;
    const prev = S.api.events[0];
    if (prev && prev.key === key) {
      const gap = new Date(stamp).getTime() - new Date(prev.at || 0).getTime();
      if (Number.isFinite(gap) && gap >= 0 && gap < 12000) return;
    }
    S.api.events.unshift({
      id: uid("api"),
      at: stamp,
      level: normalized,
      event: safeEvent,
      detail: safeDetail,
      key
    });
    if (S.api.events.length > API_EVENT_LIMIT) S.api.events.length = API_EVENT_LIMIT;
  }

  function setAPISession(payload) {
    const token = String(payload?.token || "").trim();
    if (!token) return false;
    const user = payload?.user && typeof payload.user === "object" ? payload.user : null;
    S.api.token = token;
    S.api.user = user;
    S.api.enabled = true;
    S.api.lastError = "";
    recordAPIEvent("ok", "Sesion API", user?.email ? `Token activo para ${user.email}` : "Token activo");
    writeSessionValue(API_SESSION_KEY, { token, user, at: nowISO() });
    return true;
  }

  function clearAPISession() {
    S.api.token = "";
    S.api.user = null;
    S.api.adminUsers = [];
    S.api.enabled = false;
    S.api.lastError = "";
    S.api.resetStatus = "";
    S.api.resetBusy = false;
    S.api.syncing = false;
    S.api.pending = false;
    S.api.localDirty = false;
    S.api.snapshotHash = "";
    if (S.apiSyncTimer) clearTimeout(S.apiSyncTimer);
    S.apiSyncTimer = null;
    if (S.snapshotSyncTimer) clearInterval(S.snapshotSyncTimer);
    S.snapshotSyncTimer = null;
    stopWARealtimeSync();
    S.waSyncCursor = "";
    removeSessionValue(API_SESSION_KEY);
    recordAPIEvent("warn", "Sesion API", "Sesion API limpiada");
  }

  function loadAPISession() {
    const stored = readAPISession();
    if (!stored) return false;
    S.api.token = stored.token;
    S.api.user = stored.user;
    S.api.enabled = true;
    writeSessionValue(API_SESSION_KEY, { token: stored.token, user: stored.user, at: nowISO() });
    recordAPIEvent("info", "Sesion API", "Sesion API restaurada desde cache");
    return true;
  }

  function normalizeAPIBase(raw = "") {
    const text = String(raw || "").trim();
    if (!text) return "";
    let parsed;
    try {
      parsed = new URL(text);
    } catch {
      return "";
    }
    if (!/^https?:$/i.test(parsed.protocol)) return "";
    parsed.search = "";
    parsed.hash = "";
    let path = String(parsed.pathname || "").replace(/\/+$/g, "");
    if (!path || path === "/") path = "/api";
    if (!/\/api$/i.test(path)) path = `${path}/api`;
    parsed.pathname = path;
    return parsed.toString().replace(/\/+$/g, "");
  }

  function readAPIBaseOverride() {
    const queryRaw = new URLSearchParams(window.location.search || "").get("api");
    const queryBase = normalizeAPIBase(queryRaw || "");
    if (queryBase) {
      safeWrite(API_BASE_OVERRIDE_KEY, { base: queryBase, updatedAt: nowISO() });
      return queryBase;
    }

    const windowBase = normalizeAPIBase(window.CRM_API_BASE || "");
    if (windowBase) {
      safeWrite(API_BASE_OVERRIDE_KEY, { base: windowBase, updatedAt: nowISO() });
      return windowBase;
    }

    const stored = read(API_BASE_OVERRIDE_KEY, {});
    const storedBase = normalizeAPIBase(stored?.base || "");
    if (storedBase) return storedBase;

    const fallback = normalizeAPIBase(API_DEFAULT_REMOTE_BASE);
    if (fallback) {
      safeWrite(API_BASE_OVERRIDE_KEY, { base: fallback, updatedAt: nowISO() });
    }
    return fallback;
  }

  function apiBaseCandidates() {
    const ordered = [];
    const add = (base) => {
      const normalized = normalizeAPIBase(base);
      if (!normalized || ordered.includes(normalized)) return;
      ordered.push(normalized);
    };

    add(API_DEFAULT_REMOTE_BASE);
    add(S.api.base);
    add(readAPIBaseOverride());

    if (window.location && /^https?:$/i.test(window.location.protocol || "")) {
      add(`${window.location.origin}/api`);
    }

    API_LOCAL_BASES.forEach(add);
    return ordered;
  }

  async function resolveAPIBase(force = false) {
    if (!force && S.api.base) return S.api.base;
    const ordered = apiBaseCandidates();
    for (const base of ordered) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 2500);
        const resp = await fetch(`${base}/health`, {
          method: "GET",
          cache: "no-store",
          signal: ctrl.signal,
          headers: { ...API_COMMON_HEADERS }
        });
        clearTimeout(timer);
        const data = await resp.json().catch(() => ({}));
        if (resp.ok && String(data?.service || "").trim() === "crm-cafe-api") {
          S.api.base = base;
          return base;
        }
      } catch {}
    }
    S.api.base = "";
    return ordered[0] || API_LOCAL_BASES[0];
  }

  async function apiRequest(path, options = {}) {
    const method = (options.method || "GET").toUpperCase();
    const headers = { ...API_COMMON_HEADERS, ...(options.headers || {}) };
    let body;
    if (options.body !== undefined) {
      headers["Content-Type"] = "application/json";
      body = JSON.stringify(options.body);
    }
    const auth = options.auth !== false;
    if (auth && S.api.token) headers.Authorization = `Bearer ${S.api.token}`;
    let lastError = null;

    for (let attempt = 0; attempt < 2; attempt += 1) {
      const base = await resolveAPIBase(attempt > 0);
      try {
        const resp = await fetch(`${base}${path}`, { method, headers, body, cache: "no-store" });
        const payload = await resp.json().catch(() => ({}));
        if (!resp.ok) {
          const error = payload?.error || `HTTP ${resp.status}`;
          throw new Error(error);
        }
        return payload;
      } catch (err) {
        lastError = err;
        S.api.base = "";
      }
    }
    throw lastError || new Error("API no disponible");
  }

  async function apiLogin(email, password) {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      auth: false,
      body: { email, password }
    });
    if (!data?.token || !data?.user) throw new Error("Respuesta de login API incompleta");
    setAPISession({ token: data.token, user: data.user });
    return data.user;
  }

  function cloneDBSnapshot(dbObj) {
    try {
      return JSON.parse(JSON.stringify(dbObj || {}));
    } catch {
      return null;
    }
  }

  function snapshotFingerprint(dbObj) {
    try {
      return hash(JSON.stringify(dbObj || {}));
    } catch {
      return "";
    }
  }

  function countDBRecords(dbObj) {
    if (!dbObj || typeof dbObj !== "object") return 0;
    const keys = [
      "clients",
      "leads",
      "interactions",
      "tasks",
      "products",
      "inventory",
      "movements",
      "sales",
      "lostDeals",
      "churn",
      "suppliers",
      "surveys",
      "waTemplates",
      "waMessages",
      "waQueue",
      "waABTests",
      "waAutomationLog",
      "audit"
    ];
    return keys.reduce((acc, key) => {
      const len = Array.isArray(dbObj[key]) ? dbObj[key].length : 0;
      return acc + len;
    }, 0);
  }

  function mergeSnapshotIntoDB(remote) {
    if (!remote || typeof remote !== "object") return false;
    const listKeys = [
      "clients",
      "leads",
      "interactions",
      "tasks",
      "products",
      "inventory",
      "movements",
      "sales",
      "lostDeals",
      "churn",
      "suppliers",
      "surveys",
      "waTemplates",
      "waMessages",
      "waQueue",
      "waABTests",
      "waAutomationLog",
      "audit"
    ];
    listKeys.forEach((key) => {
      if (Array.isArray(remote[key])) S.db[key] = remote[key];
    });
    if (remote.integrations && typeof remote.integrations === "object") {
      S.db.integrations = {
        ...(S.db.integrations || {}),
        ...(remote.integrations || {})
      };
      S.db.integrations.whatsapp = normalizeWAIntegration(S.db.integrations.whatsapp || {});
    }
    return true;
  }

  async function pullSnapshotFromAPI(options = {}) {
    if (!S.api.token) return false;
    const skipWhenDirty = options.skipWhenDirty !== false;
    if (skipWhenDirty && (S.api.localDirty || S.api.syncing || S.api.pending || Boolean(S.apiSyncTimer))) {
      return false;
    }
    try {
      const data = await apiRequest("/migration/snapshot");
      if (!data?.db) return false;
      const remoteHash = snapshotFingerprint(data.db);
      if (remoteHash && S.api.snapshotHash && remoteHash === S.api.snapshotHash) return false;
      const localBackup = options.localBackup || null;
      const localCount = countDBRecords(localBackup || S.db);
      const remoteCount = countDBRecords(data.db);
      if (options.preferLocalIfRemoteEmpty && remoteCount === 0 && localCount > 0) {
        if (localBackup) {
          S.db = cloneDBSnapshot(localBackup) || S.db;
          clampCollections();
          write(DB_KEY, S.db);
        }
        await runAPISync("bootstrap");
        recordAPIEvent("warn", "Snapshot API", "Servidor vacio, se uso bootstrap desde datos locales");
        if (!options.silent) toast("Servidor inicializado con tus datos locales", "ok");
        return true;
      }
      if (!mergeSnapshotIntoDB(data.db)) return false;
      clampCollections();
      write(DB_KEY, S.db);
      S.api.snapshotHash = remoteHash || snapshotFingerprint(S.db);
      recordAPIEvent("ok", "Snapshot API", `Datos cargados (${remoteCount} registros)`);
      if (options.refreshOnChange || !options.silent) {
        refresh();
      }
      if (!options.silent) {
        toast("Datos sincronizados desde API", "ok");
      }
      return true;
    } catch (err) {
      S.api.lastError = String(err?.message || err || "snapshot_error");
      recordAPIEvent("warn", "Snapshot API", S.api.lastError);
      if (!options.silent) toast(`No se pudo leer snapshot API: ${S.api.lastError}`, "warn");
      return false;
    }
  }

  function mapApiWAMessageRow(row = {}) {
    const timeline = Array.isArray(row.timeline) ? row.timeline : [];
    return hydrateWAMessage({
      id: row.id || uid("wam"),
      clientId: row.client_id || row.clientId || "",
      to: row.to || "",
      provider: row.provider || "wa_link",
      status: row.status || "queued",
      templateId: row.template_id || row.templateId || "",
      templateName: row.template_name || row.templateName || "",
      audience: row.audience || "",
      message: row.message || "",
      externalId: row.external_id || row.externalId || "",
      error: row.error || "",
      sequenceId: row.sequence_id || row.sequenceId || "",
      sequenceStep: num(row.sequence_step ?? row.sequenceStep, 0),
      ruleType: row.rule_type || row.ruleType || "",
      source: row.source || "",
      abKey: row.ab_key || row.abKey || "",
      variantId: row.variant_id || row.variantId || "",
      statusSource: row.status_source || row.statusSource || row.source || "system",
      statusUpdatedAt: row.status_updated_at || row.statusUpdatedAt || row.updated_at || row.updatedAt || row.created_at || row.at || nowISO(),
      sentAt: row.sent_at || row.sentAt || "",
      openedAt: row.opened_at || row.openedAt || "",
      readAt: row.read_at || row.readAt || "",
      repliedAt: row.replied_at || row.repliedAt || "",
      failedAt: row.failed_at || row.failedAt || "",
      canceledAt: row.canceled_at || row.canceledAt || "",
      timeline,
      at: row.created_at || row.at || nowISO(),
      updatedAt: row.updated_at || row.updatedAt || row.created_at || row.at || nowISO()
    });
  }

  function mergeWAMessagesFromAPI(items = []) {
    if (!Array.isArray(items) || !items.length) return false;
    const current = Array.isArray(S.db.waMessages) ? S.db.waMessages : [];
    const byId = new Map(current.map((msg) => [msg.id, msg]));
    let changed = false;

    items.forEach((raw) => {
      const mapped = mapApiWAMessageRow(raw);
      if (!mapped?.id) return;
      const prev = byId.get(mapped.id);
      if (
        !prev
        || prev.status !== mapped.status
        || prev.statusUpdatedAt !== mapped.statusUpdatedAt
        || prev.readAt !== mapped.readAt
        || prev.repliedAt !== mapped.repliedAt
        || prev.failedAt !== mapped.failedAt
        || prev.error !== mapped.error
      ) {
        changed = true;
      }
      byId.set(mapped.id, { ...(prev || {}), ...mapped });
    });

    if (!changed && byId.size === current.length) return false;

    S.db.waMessages = Array.from(byId.values())
      .sort((a, b) => {
        const aTime = new Date(a.statusUpdatedAt || a.updatedAt || a.at || 0).getTime();
        const bTime = new Date(b.statusUpdatedAt || b.updatedAt || b.at || 0).getTime();
        return bTime - aTime;
      })
      .slice(0, LIMIT.waMessages);
    save(true);
    return true;
  }

  function updateWASyncCursor(rows = []) {
    if (!Array.isArray(rows) || !rows.length) return;
    let max = S.waSyncCursor ? new Date(S.waSyncCursor).getTime() : 0;
    rows.forEach((row) => {
      const stamp = row?.updated_at || row?.status_updated_at || row?.created_at || row?.updatedAt || row?.statusUpdatedAt || row?.at;
      const ms = new Date(stamp || 0).getTime();
      if (Number.isFinite(ms) && ms > max) max = ms;
    });
    if (Number.isFinite(max) && max > 0) S.waSyncCursor = new Date(max).toISOString();
  }

  async function pullWAMessagesFromAPI(options = {}) {
    if (!S.api.enabled || !S.api.token || !S.session) return false;
    const forceFull = Boolean(options.forceFull);
    const refreshOnChange = options.refreshOnChange !== false;
    const limit = Math.max(50, Math.min(600, Math.floor(num(options.limit, 260))));

    const params = new URLSearchParams();
    params.set("limit", String(limit));
    if (!forceFull && S.waSyncCursor) params.set("since", S.waSyncCursor);
    try {
      const data = await apiRequest(`/whatsapp/messages?${params.toString()}`);
      const items = Array.isArray(data?.items) ? data.items : [];
      if (!items.length) return false;
      updateWASyncCursor(items);
      const changed = mergeWAMessagesFromAPI(items);
      if (changed && refreshOnChange) refresh();
      return changed;
    } catch (err) {
      if (!options.silent) toast(`No se pudo sincronizar WhatsApp API: ${String(err?.message || err || "error")}`, "warn");
      return false;
    }
  }

  function mapApiWAQueueRow(row = {}) {
    return {
      id: row.id || uid("waq"),
      sequenceId: row.sequence_id || row.sequenceId || "",
      step: Math.max(1, Math.floor(num(row.step, 1))),
      clientId: row.client_id || row.clientId || "",
      audience: row.audience || "",
      ruleType: row.rule_type || row.ruleType || "",
      templateId: row.template_id || row.templateId || "",
      templateName: row.template_name || row.templateName || "",
      templateBody: row.template_body || row.templateBody || "",
      message: row.message || "",
      dueAt: row.due_at || row.dueAt || "",
      status: row.status || "pending",
      lastError: row.last_error || row.lastError || "",
      attempts: Math.max(0, Math.floor(num(row.attempts, 0))),
      abKey: row.ab_key || row.abKey || "",
      variantId: row.variant_id || row.variantId || "",
      sentAt: row.sent_at || row.sentAt || "",
      canceledAt: row.canceled_at || row.canceledAt || "",
      createdAt: row.created_at || row.createdAt || nowISO()
    };
  }

  function mergeWAQueueFromAPI(items = []) {
    if (!Array.isArray(items) || !items.length) return false;
    const current = Array.isArray(S.db.waQueue) ? S.db.waQueue : [];
    const byId = new Map(current.map((row) => [row.id, row]));
    let changed = false;
    items.forEach((raw) => {
      const mapped = mapApiWAQueueRow(raw);
      const prev = byId.get(mapped.id);
      if (
        !prev
        || prev.status !== mapped.status
        || prev.dueAt !== mapped.dueAt
        || num(prev.attempts) !== num(mapped.attempts)
        || String(prev.lastError || "") !== String(mapped.lastError || "")
      ) {
        changed = true;
      }
      byId.set(mapped.id, { ...(prev || {}), ...mapped });
    });
    if (!changed && byId.size === current.length) return false;
    S.db.waQueue = Array.from(byId.values())
      .sort((a, b) => new Date(a.dueAt || a.createdAt || 0).getTime() - new Date(b.dueAt || b.createdAt || 0).getTime())
      .slice(0, LIMIT.waQueue);
    save(true);
    return true;
  }

  async function pullWAQueueFromAPI(options = {}) {
    if (!S.api.enabled || !S.api.token || !S.session) return false;
    const refreshOnChange = options.refreshOnChange !== false;
    const limit = Math.max(40, Math.min(500, Math.floor(num(options.limit, 260))));
    try {
      const data = await apiRequest(`/whatsapp/queue?limit=${limit}`);
      const items = Array.isArray(data?.items) ? data.items : [];
      if (!items.length) return false;
      const changed = mergeWAQueueFromAPI(items);
      if (changed && refreshOnChange) refresh();
      return changed;
    } catch (err) {
      if (!options.silent) toast(`No se pudo sincronizar cola WhatsApp: ${String(err?.message || err || "error")}`, "warn");
      return false;
    }
  }

  async function pullWATechStatusFromAPI(options = {}) {
    if (!S.api.enabled || !S.api.token || !S.session) return false;
    try {
      const status = await apiRequest("/whatsapp/status");
      if (!status || typeof status !== "object") return false;
      S.waTechStatus = status;
      if (options.refreshOnChange) renderWATechPanel();
      return true;
    } catch (err) {
      if (!options.silent) toast(`No se pudo cargar panel tecnico: ${String(err?.message || err || "error")}`, "warn");
      return false;
    }
  }

  function stopWARealtimeSync() {
    if (S.waSyncTimer) clearInterval(S.waSyncTimer);
    S.waSyncTimer = null;
  }

  function stopSnapshotRealtimeSync() {
    if (S.snapshotSyncTimer) clearInterval(S.snapshotSyncTimer);
    S.snapshotSyncTimer = null;
  }

  function startSnapshotRealtimeSync() {
    stopSnapshotRealtimeSync();
    if (!S.api.enabled || !S.api.token || !S.session) return;
    pullSnapshotFromAPI({ silent: true, refreshOnChange: true }).catch(() => {});
    S.snapshotSyncTimer = setInterval(() => {
      pullSnapshotFromAPI({ silent: true, refreshOnChange: true }).catch(() => {});
    }, API_SNAPSHOT_POLL_MS);
  }

  function startWARealtimeSync() {
    stopWARealtimeSync();
    startSnapshotRealtimeSync();
    if (!S.api.enabled || !S.api.token || !S.session) return;
    pullWAMessagesFromAPI({ forceFull: true, refreshOnChange: true, silent: true }).catch(() => {});
    pullWAQueueFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
    pullWATechStatusFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
    S.waSyncTimer = setInterval(() => {
      pullWAMessagesFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
      pullWAQueueFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
      pullWATechStatusFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
    }, WA_API_POLL_MS);
  }

  async function runAPISync(reason = "save") {
    if (!S.api.enabled || !S.api.token || !S.session) return false;
    if (S.api.syncing) {
      S.api.pending = true;
      return false;
    }
    S.api.syncing = true;
    S.api.pending = false;
    recordAPIEvent("info", "Sync API", `Sincronizando (${reason})`);
    try {
      await pullWAMessagesFromAPI({ silent: true, refreshOnChange: false }).catch(() => false);
      await pullWAQueueFromAPI({ silent: true, refreshOnChange: false }).catch(() => false);
      await pullWATechStatusFromAPI({ silent: true, refreshOnChange: false }).catch(() => false);
      await apiRequest("/migration/import-local", {
        method: "POST",
        body: { replaceExisting: false, db: S.db }
      });
      S.api.lastError = "";
      S.api.localDirty = false;
      S.api.snapshotHash = snapshotFingerprint(S.db);
      recordAPIEvent("ok", "Sync API", `Sincronizacion completada (${reason})`);
      const badge = $("runtimeBadge");
      if (badge) {
        badge.textContent = t("runtimeSynced", fmtDateTime(nowISO()));
        badge.classList.remove("warn");
        badge.classList.add("ok");
      }
      return true;
    } catch (err) {
      S.api.lastError = String(err?.message || err || "sync_error");
      recordAPIEvent("warn", "Sync API", S.api.lastError);
      const badge = $("runtimeBadge");
      if (badge) {
        badge.textContent = t("runtimeSyncError", S.api.lastError);
        badge.classList.remove("ok");
        badge.classList.add("warn");
      }
      return false;
    } finally {
      S.api.syncing = false;
      if (S.api.pending) {
        S.api.pending = false;
        setTimeout(() => { runAPISync("pending").catch(() => {}); }, 250);
      }
    }
  }

  async function runManualFullSync() {
    if (!S.api.enabled || !S.api.token || !S.session) {
      toast("Inicia sesion API para sincronizar.", "warn");
      return false;
    }
    const hasPendingLocal = S.api.localDirty || S.api.syncing || S.api.pending || Boolean(S.apiSyncTimer);
    if (hasPendingLocal) {
      await runAPISync("manual_push");
    }
    await pullSnapshotFromAPI({ silent: true, refreshOnChange: true, skipWhenDirty: false }).catch(() => false);
    await pullWAMessagesFromAPI({ forceFull: true, refreshOnChange: true, silent: true }).catch(() => false);
    await pullWAQueueFromAPI({ refreshOnChange: true, silent: true }).catch(() => false);
    await pullWATechStatusFromAPI({ refreshOnChange: true, silent: true }).catch(() => false);
    await fetchAdminUsersFromAPI({ silent: true }).catch(() => false);
    await updateRuntimeBadge().catch(() => false);
    renderAPICenter();
    refresh();
    toast("Sincronizacion completada.", "ok");
    return true;
  }

  function scheduleAPISync(reason = "save") {
    if (!S.api.enabled || !S.api.token || !S.session) return;
    S.api.localDirty = true;
    if (S.apiSyncTimer) clearTimeout(S.apiSyncTimer);
    S.apiSyncTimer = setTimeout(() => {
      runAPISync(reason).catch(() => {});
    }, API_SYNC_DEBOUNCE_MS);
  }

  function save(skipAPISync = false) {
    clampCollections();
    write(DB_KEY, S.db);
    if (!skipAPISync) scheduleAPISync("save");
  }
  function sess() { S.session = read(SESSION_KEY, null); }
  function setSess(x) { S.session = x; write(SESSION_KEY, x); }
  function clearSess() { S.session = null; localStorage.removeItem(SESSION_KEY); }

  function policy() { return ROLE[S.session?.role] || ROLE.admin; }
  function canWrite(formId) {
    const p = policy();
    return p.write.includes("*") || p.write.includes(formId);
  }
  function requireWrite(formId) {
    if (canWrite(formId)) return true;
    toast(`Tu rol no puede: ${FORM_LABEL[formId] || "accion"}`, "error");
    return false;
  }

  function statusInv(i) {
    if (num(i.quantity) <= num(i.min)) return ["Bajo", "danger"];
    if (daysUntil(i.expiryDate) <= 20) return ["Por vencer", "warn"];
    return ["OK", "ok"];
  }
  function supplierIndex(s) { return num(s.quality) * 0.45 + num(s.compliance) * 0.35 + (11 - num(s.price)) * 0.2; }
  function clv(c) {
    const o = Math.max(0, Math.floor(num(c.totalOrders)));
    const t = Math.max(0, num(c.totalPurchases));
    const ticket = o ? t / o : 0;
    const value = ticket * (1.2 + o * 0.65);
    return { o, t, ticket, value, freq: o >= 20 ? "Alta" : o >= 10 ? "Media" : "Baja", cls: value >= 2500000 ? "A" : value >= 1000000 ? "B" : "C" };
  }

  function waDigits(value = "") {
    const raw = String(value || "").replace(/[^\d]/g, "");
    if (!raw) return "";
    if (raw.length === 10) return `57${raw}`;
    if (raw.length === 11 && raw.startsWith("0")) return `57${raw.slice(1)}`;
    return raw;
  }

  function waLink(phone, message = "") {
    const digits = waDigits(phone) || WHATSAPP_BUSINESS_PHONE;
    const text = String(message || "").trim();
    return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
  }

  function openWhatsApp(phone, message = "") {
    window.open(waLink(phone, message), "_blank", "noopener,noreferrer");
  }

  function buildMessage(template, client) {
    if (!client) return template || "";
    const replacements = {
      cliente: client.name || "cliente",
      segmento: client.segment || "general",
      dias_sin_compra: String(Math.max(0, daysSince(client.lastPurchase))),
      ultima_compra: fmtDate(client.lastPurchase),
      ciudad: client.city || "-",
      region: client.region || "-"
    };
    let msg = String(template || "");
    Object.entries(replacements).forEach(([key, value]) => {
      msg = msg.replace(new RegExp(`\\{${key}\\}`, "gi"), String(value));
    });
    return msg;
  }

  function waClientBtn(client, message = "") {
    const validPhone = waDigits(client?.phone || "");
    const disabled = validPhone ? "" : " disabled";
    return `<button class="mini-btn whatsapp" type="button" data-wa-client="${esc(client?.id || "")}" data-wa-message="${esc(message)}"${disabled}>WhatsApp</button>`;
  }

  function getAudienceClients(audience) {
    const lost = new Set(S.db.churn.map((x) => x.clientId));
    const activeClients = S.db.clients.filter((c) => !lost.has(c.id));

    if (audience === "inactive") {
      return activeClients
        .filter((c) => daysSince(c.lastPurchase) > 120)
        .sort((a, b) => daysSince(b.lastPurchase) - daysSince(a.lastPurchase));
    }
    if (audience === "class_a") {
      return activeClients
        .filter((c) => clv(c).cls === "A")
        .sort((a, b) => clv(b).value - clv(a).value);
    }
    if (audience === "active") {
      return activeClients
        .filter((c) => daysSince(c.lastPurchase) <= 120)
        .sort((a, b) => daysSince(a.lastPurchase) - daysSince(b.lastPurchase));
    }

    return activeClients
      .filter((c) => daysSince(c.lastPurchase) >= 60)
      .sort((a, b) => daysSince(b.lastPurchase) - daysSince(a.lastPurchase));
  }

  function duplicateCount(values) {
    const seen = new Set();
    const dup = new Set();
    values.forEach((value) => {
      const key = norm(value);
      if (!key) return;
      if (seen.has(key)) dup.add(key);
      else seen.add(key);
    });
    return dup.size;
  }

  function dataQualitySummary() {
    const today = todayISO();
    const clientIds = new Set(S.db.clients.map((c) => c.id));
    const productIds = new Set(S.db.products.map((p) => p.id));

    const orphanSales = S.db.sales.filter((s) => !clientIds.has(s.clientId) || !productIds.has(s.productId)).length;
    const missingClientFields = S.db.clients.filter((c) => !c.name || !c.email || !c.phone || !c.city || !c.region).length;
    const weakProductPricing = S.db.products.filter((p) => (
      num(p.retail) <= 0 || num(p.cost) <= 0 || num(p.retail) <= num(p.cost) || num(p.wholesale) <= 0 || num(p.volume) <= 0
    )).length;
    const expiredLots = S.db.inventory.filter((i) => i.expiryDate && i.expiryDate < today).length;
    const futureDates = [
      ...S.db.sales.map((x) => x.date),
      ...S.db.lostDeals.map((x) => x.date),
      ...S.db.churn.map((x) => x.date),
      ...S.db.surveys.map((x) => x.date),
      ...S.db.suppliers.map((x) => x.lastPurchase)
    ].filter((d) => d && d > today).length;
    const overdueLeads = S.db.leads.filter((l) => (
      !["Cliente ganado", "No concretado"].includes(l.status) && l.nextAction && l.nextAction < today
    )).length;
    const overdueTasks = (S.db.tasks || []).filter((t) => t.status !== "Completada" && t.dueDate && t.dueDate < today).length;

    const dupEmails = duplicateCount(S.db.clients.map((c) => c.email));
    const dupProducts = duplicateCount(S.db.products.map((p) => `${p.name}|${Math.round(num(p.presentation))}`));
    const dupLots = duplicateCount(S.db.inventory.map((i) => `${i.category}|${i.origin}|${i.batch}`));
    const dupTotal = dupEmails + dupProducts + dupLots;

    let score = 100;
    score -= orphanSales * 7;
    score -= missingClientFields * 3;
    score -= weakProductPricing * 4;
    score -= expiredLots * 2;
    score -= futureDates * 2;
    score -= dupTotal * 5;
    score -= overdueLeads * 2;
    score -= overdueTasks * 2;
    score = Math.max(0, Math.round(score));

    const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "D";
    const issues = [];

    if (orphanSales) issues.push({ cls: "danger", title: "Ventas huerfanas", detail: `${orphanSales} venta(s) sin cliente o producto valido.` });
    if (missingClientFields) issues.push({ cls: "warn", title: "Clientes incompletos", detail: `${missingClientFields} registro(s) con datos obligatorios faltantes.` });
    if (weakProductPricing) issues.push({ cls: "warn", title: "Precios inconsistentes", detail: `${weakProductPricing} producto(s) con margen o precios invalidos.` });
    if (expiredLots) issues.push({ cls: "warn", title: "Lotes vencidos", detail: `${expiredLots} item(s) de inventario con fecha vencida.` });
    if (dupTotal) issues.push({ cls: "danger", title: "Duplicados", detail: `${dupTotal} conflicto(s) entre email, producto o lote.` });
    if (futureDates) issues.push({ cls: "warn", title: "Fechas futuras", detail: `${futureDates} registro(s) operativos con fecha posterior a hoy.` });
    if (overdueLeads) issues.push({ cls: "warn", title: "Leads sin seguimiento", detail: `${overdueLeads} lead(s) con proxima accion vencida.` });
    if (overdueTasks) issues.push({ cls: "warn", title: "Tareas vencidas", detail: `${overdueTasks} tarea(s) comerciales fuera de SLA.` });

    if (!issues.length) {
      issues.push({ cls: "ok", title: "Integridad estable", detail: "Sin inconsistencias criticas en el corte actual." });
    }

    return { score, grade, issues: issues.slice(0, VIEW.list) };
  }

  function clampCollections() {
    S.db.users = S.db.users.slice(0, LIMIT.users);
    S.db.inventory = S.db.inventory.slice(0, LIMIT.inventory);
    S.db.movements = S.db.movements.slice(0, LIMIT.movements);
    S.db.products = S.db.products.slice(0, LIMIT.products);
    S.db.sales = S.db.sales.slice(0, LIMIT.sales);
    S.db.clients = S.db.clients.slice(0, LIMIT.clients);
    S.db.leads = S.db.leads.slice(0, LIMIT.leads);
    S.db.interactions = S.db.interactions.slice(0, LIMIT.interactions);
    S.db.lostDeals = S.db.lostDeals.slice(0, LIMIT.lostDeals);
    S.db.churn = S.db.churn.slice(0, LIMIT.churn);
    S.db.suppliers = S.db.suppliers.slice(0, LIMIT.suppliers);
    S.db.surveys = S.db.surveys.slice(0, LIMIT.surveys);
    S.db.tasks = S.db.tasks.slice(0, LIMIT.tasks);
    S.db.audit = S.db.audit.slice(0, LIMIT.audit);
    S.db.waTemplates = S.db.waTemplates.slice(0, LIMIT.waTemplates);
    S.db.waMessages = S.db.waMessages.slice(0, LIMIT.waMessages);
    S.db.waQueue = S.db.waQueue.slice(0, LIMIT.waQueue);
    S.db.waAutomationLog = S.db.waAutomationLog.slice(0, LIMIT.waAutomationLog);
    S.db.waABTests = S.db.waABTests.slice(0, LIMIT.waABTests);
  }

  function priceBySegment(client, product) {
    if (!client || !product) return num(product?.retail);
    const seg = norm(client.segment);
    if (seg === "mayorista") return num(product.wholesale || product.retail);
    if (seg === "exportacion" || seg === "horeca") return num(product.volume || product.retail);
    return num(product.retail);
  }

  function slugFromText(v) {
    const s = norm(v).replace(/[^a-z0-9]+/g, ".").replace(/(^[.]+|[.]+$)/g, "");
    return s || "prospecto";
  }

  function promoteLeadToClient(lead) {
    if (!lead) return;
    const byName = S.db.clients.find((c) => norm(c.name) === norm(lead.name));
    if (byName) {
      byName.segment = lead.segment || byName.segment;
      byName.status = "Activo";
      return;
    }
    pushCap(S.db.clients, {
      id: uid("cli"),
      name: lead.name,
      segment: lead.segment || "Minorista",
      city: "Por definir",
      region: "Por definir",
      email: `${slugFromText(lead.name)}@prospecto.local`,
      phone: "No registrado",
      totalPurchases: 0,
      totalOrders: 0,
      lastPurchase: todayISO(),
      createdAt: nowISO(),
      status: "Activo"
    }, LIMIT.clients);
  }

  const DELETE_FORM = {
    inventory: "inventoryForm",
    product: "productForm",
    client: "clientForm",
    lead: "leadForm",
    lostDeal: "lostDealForm",
    churn: "churnForm",
    supplier: "supplierForm",
    survey: "surveyForm"
  };

  function canDeleteKind(kind) {
    const formId = DELETE_FORM[kind];
    return formId ? canWrite(formId) : false;
  }

  function deleteBtn(kind, id) {
    const disabled = canDeleteKind(kind) ? "" : " disabled";
    return `<button class="mini-btn danger" type="button" data-del-kind="${kind}" data-del-id="${esc(id)}"${disabled}>Eliminar</button>`;
  }

  function logAudit(action, detail, level = "info") {
    pushCap(S.db.audit, {
      id: uid("aud"),
      at: nowISO(),
      actor: S.session?.email || "sistema",
      action,
      detail,
      level
    }, LIMIT.audit);
  }

  function saleIdFromMovement(move) {
    if (!move || move.source !== "Venta" || typeof move.note !== "string") return "";
    const parts = move.note.trim().split(/\s+/);
    return parts.length >= 2 ? parts[1] : "";
  }

  function rollbackSalesEffects(removedSales) {
    if (!removedSales.length) return;
    const saleIds = new Set(removedSales.map((s) => s.id));
    const revertedByItem = new Map();
    const keep = [];
    S.db.movements.forEach((mov) => {
      const saleId = saleIdFromMovement(mov);
      if (!saleId || !saleIds.has(saleId)) {
        keep.push(mov);
        return;
      }
      const prev = revertedByItem.get(mov.itemId) || 0;
      revertedByItem.set(mov.itemId, prev + num(mov.quantity));
    });
    S.db.movements = keep;

    revertedByItem.forEach((qty, itemId) => {
      const item = S.db.inventory.find((x) => x.id === itemId);
      if (!item) return;
      item.quantity = round(num(item.quantity) + qty, 3);
      item.updatedAt = nowISO();
    });
  }

  function dashboardPriorities() {
    const out = [];
    const lowStock = S.db.inventory.filter((i) => num(i.quantity) <= num(i.min)).slice(0, 4);
    lowStock.forEach((i) => out.push({
      level: "Urgente",
      cls: "danger",
      text: `Reponer lote ${i.batch} (${i.category})`,
      meta: `Stock ${fmtNum(i.quantity, 1)} kg / minimo ${fmtNum(i.min, 1)} kg`
    }));

    const expiring = S.db.inventory
      .map((i) => ({ i, days: daysUntil(i.expiryDate) }))
      .filter((x) => x.days >= 0 && x.days <= 12)
      .sort((a, b) => a.days - b.days)
      .slice(0, 3);
    expiring.forEach((x) => out.push({
      level: "Alerta",
      cls: "warn",
      text: `Priorizar salida del lote ${x.i.batch}`,
      meta: `Vence en ${x.days} dias`
    }));

    const overdueLeads = S.db.leads
      .filter((l) => !["Cliente ganado", "No concretado"].includes(l.status) && daysUntil(l.nextAction) <= 0)
      .sort((a, b) => daysUntil(a.nextAction) - daysUntil(b.nextAction))
      .slice(0, 3);
    overdueLeads.forEach((l) => out.push({
      level: "Comercial",
      cls: "warn",
      text: `Hacer seguimiento a ${l.name}`,
      meta: `Estado ${l.status} | accion programada ${fmtDate(l.nextAction)}`
    }));

    const lostSet = new Set(S.db.churn.map((x) => x.clientId));
    const riskClients = S.db.clients
      .filter((c) => !lostSet.has(c.id))
      .map((c) => ({ c, gap: daysSince(c.lastPurchase) }))
      .filter((x) => x.gap >= 80)
      .sort((a, b) => b.gap - a.gap)
      .slice(0, 2);
    riskClients.forEach((x) => out.push({
      level: "Retention",
      cls: "danger",
      text: `Activar plan de retencion para ${x.c.name}`,
      meta: `${x.gap} dias sin compra`
    }));

    const openComplaints = S.db.surveys.filter((s) => s.complaint && !s.resolved).length;
    if (openComplaints > 0) {
      out.push({
        level: "Servicio",
        cls: "warn",
        text: "Atender quejas abiertas de clientes",
        meta: `${openComplaints} casos pendientes`
      });
    }
    const overdueTasks = (S.db.tasks || [])
      .filter((task) => task.status !== "Completada" && daysUntil(task.dueDate) < 0)
      .sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate))
      .slice(0, 2);
    overdueTasks.forEach((task) => out.push({
      level: "SLA",
      cls: "danger",
      text: `Resolver tarea vencida: ${task.title}`,
      meta: `${task.owner || "Sin responsable"} | vencio ${fmtDate(task.dueDate)}`
    }));

    if (!out.length) {
      out.push({
        level: "OK",
        cls: "ok",
        text: "Operacion estable para hoy",
        meta: "No hay alertas criticas en inventario, ventas o clientes"
      });
    }

    return out.slice(0, VIEW.list);
  }

  function pipelineSlaSummary() {
    const active = S.db.leads.filter((l) => !["Cliente ganado", "No concretado"].includes(l.status));
    const ownerMap = new Map();
    const flagged = [];

    active.forEach((lead) => {
      const due = daysUntil(lead.nextAction);
      const owner = lead.owner || "Sin responsable";
      const bucket = ownerMap.get(owner) || { late: 0, soon: 0, open: 0 };
      bucket.open += 1;
      if (due < 0) bucket.late += 1;
      else if (due <= 2) bucket.soon += 1;
      ownerMap.set(owner, bucket);

      if (due <= 2) {
        flagged.push({
          id: lead.id,
          name: lead.name,
          owner,
          status: lead.status,
          due,
          value: num(lead.value)
        });
      }
    });

    flagged.sort((a, b) => a.due - b.due || b.value - a.value);

    const ownerBars = [...ownerMap.entries()]
      .map(([label, v]) => ({
        label,
        value: round((v.late * 2) + v.soon + (v.open * 0.25), 2)
      }))
      .sort((a, b) => b.value - a.value);

    return {
      activeCount: active.length,
      late: flagged.filter((x) => x.due < 0).length,
      soon: flagged.filter((x) => x.due >= 0).length,
      pipeValue: active.reduce((acc, lead) => acc + num(lead.value), 0),
      flagged: flagged.slice(0, VIEW.list),
      ownerBars
    };
  }

  function leadStageProbability(status = "") {
    const key = norm(status);
    if (key === "contactado") return 0.2;
    if (key === "en negociacion") return 0.45;
    if (key === "propuesta enviada") return 0.7;
    if (key === "cliente ganado") return 1;
    return 0.1;
  }

  function pipelineForecastSummary() {
    const active = S.db.leads.filter((l) => !["Cliente ganado", "No concretado"].includes(l.status));
    const stageMap = new Map();
    active.forEach((lead) => {
      const stage = lead.status || "Contactado";
      const bucket = stageMap.get(stage) || {
        stage,
        count: 0,
        gross: 0,
        weighted: 0,
        probability: leadStageProbability(stage),
        ageDaysTotal: 0
      };
      const value = Math.max(0, num(lead.value));
      const age = Math.max(0, daysSince(lead.createdAt || lead.nextAction || todayISO()));
      bucket.count += 1;
      bucket.gross += value;
      bucket.weighted += value * bucket.probability;
      bucket.ageDaysTotal += age;
      stageMap.set(stage, bucket);
    });

    const rows = [...stageMap.values()]
      .map((row) => ({
        ...row,
        ageDaysAvg: row.count ? row.ageDaysTotal / row.count : 0
      }))
      .sort((a, b) => b.weighted - a.weighted);

    const gross = rows.reduce((acc, row) => acc + row.gross, 0);
    const weighted = rows.reduce((acc, row) => acc + row.weighted, 0);
    const activeCount = rows.reduce((acc, row) => acc + row.count, 0);
    const aging = rows.length ? avg(rows.map((x) => x.ageDaysAvg)) : 0;
    return { rows, gross, weighted, activeCount, aging };
  }

  function taskPriorityScore(priority = "Media") {
    const key = norm(priority);
    if (key === "alta") return 3;
    if (key === "baja") return 1;
    return 2;
  }

  function taskSLAStatus(task) {
    if (!task) return { label: "Pendiente", cls: "" };
    if (task.status === "Completada") return { label: "Completada", cls: "ok" };
    const gap = daysUntil(task.dueDate);
    if (gap < 0) return { label: `Vencida ${Math.abs(gap)}d`, cls: "danger" };
    if (gap === 0) return { label: "Vence hoy", cls: "warn" };
    if (gap <= 2) return { label: `Vence ${gap}d`, cls: "warn" };
    return { label: "En tiempo", cls: "ok" };
  }

  function taskSummary() {
    const tasks = S.db.tasks || [];
    const open = tasks.filter((t) => t.status !== "Completada");
    const done = tasks.filter((t) => t.status === "Completada");
    const overdue = open.filter((t) => daysUntil(t.dueDate) < 0);
    const today = open.filter((t) => daysUntil(t.dueDate) === 0);
    const ownerLoad = new Map();
    open.forEach((t) => {
      const owner = t.owner || "Sin responsable";
      ownerLoad.set(owner, (ownerLoad.get(owner) || 0) + taskPriorityScore(t.priority));
    });
    const topOwner = [...ownerLoad.entries()].sort((a, b) => b[1] - a[1])[0];
    return {
      open: open.length,
      done: done.length,
      overdue: overdue.length,
      today: today.length,
      topOwner
    };
  }

  function buildNextActions(dashboard, pipeline) {
    const actions = [];
    const complaintsOpen = S.db.surveys.filter((s) => s.complaint && !s.resolved).length;
    const badMarginProducts = S.db.products.filter((p) => num(p.retail) <= num(p.cost)).length;
    const dormantAClients = S.db.clients.filter((c) => clv(c).cls === "A" && daysSince(c.lastPurchase) >= 60).length;
    const taskInfo = taskSummary();

    if (dashboard.low > 0) {
      actions.push({
        prio: 1,
        cls: "danger",
        title: "Reabastecer inventario critico",
        detail: `${dashboard.low} item(s) por debajo de minimo.`
      });
    }
    if (pipeline.late > 0) {
      actions.push({
        prio: 1,
        cls: "danger",
        title: "Recuperar disciplina comercial",
        detail: `${pipeline.late} lead(s) fuera de SLA.`
      });
    }
    if (pipeline.soon > 0) {
      actions.push({
        prio: 2,
        cls: "warn",
        title: "Evitar vencimientos de seguimiento",
        detail: `${pipeline.soon} lead(s) vencen hoy o en 48h.`
      });
    }
    if (taskInfo.overdue > 0) {
      actions.push({
        prio: 1,
        cls: "danger",
        title: "Cerrar tareas comerciales vencidas",
        detail: `${taskInfo.overdue} tarea(s) fuera de SLA comercial.`
      });
    }
    if (taskInfo.today > 0) {
      actions.push({
        prio: 2,
        cls: "warn",
        title: "Ejecutar tareas con vencimiento hoy",
        detail: `${taskInfo.today} tarea(s) deben cerrarse hoy.`
      });
    }
    if (complaintsOpen > 0) {
      actions.push({
        prio: 2,
        cls: "warn",
        title: "Cerrar quejas abiertas",
        detail: `${complaintsOpen} caso(s) de servicio pendientes.`
      });
    }
    if (badMarginProducts > 0) {
      actions.push({
        prio: 2,
        cls: "warn",
        title: "Corregir margenes negativos",
        detail: `${badMarginProducts} producto(s) con precio <= costo.`
      });
    }
    if (dormantAClients > 0) {
      actions.push({
        prio: 3,
        cls: "warn",
        title: "Activar retencion de clientes A",
        detail: `${dormantAClients} cliente(s) de alto valor sin compra reciente.`
      });
    }
    if (dashboard.conv < 30 && pipeline.activeCount >= 6) {
      actions.push({
        prio: 3,
        cls: "warn",
        title: "Subir conversion comercial",
        detail: `Conversion actual ${fmtNum(dashboard.conv, 1)}% con pipeline activo alto.`
      });
    }

    if (!actions.length) {
      actions.push({
        prio: 4,
        cls: "ok",
        title: "Operacion equilibrada",
        detail: "Sin riesgos criticos inmediatos. Mantener ritmo actual."
      });
    }

    return actions
      .sort((a, b) => a.prio - b.prio)
      .slice(0, VIEW.list);
  }

  function executiveAlertFeed(dashboard, pipeline) {
    const alerts = [];
    const taskInfo = taskSummary();
    const waLogs = S.db.waMessages || [];
    const waSentBase = waLogs.filter((x) => ["sent", "read", "replied", "failed"].includes(x.status)).length;
    const waFailed = waLogs.filter((x) => x.status === "failed").length;
    const waFailureRate = waSentBase > 0 ? (waFailed / waSentBase) * 100 : 0;

    if (dashboard.profPct < 18) {
      alerts.push({
        cls: "warn",
        title: "Margen operativo bajo",
        detail: `Rentabilidad actual ${fmtNum(dashboard.profPct, 1)}%. Revisa precio/costo en lineas de baja contribucion.`
      });
    }
    if (dashboard.low > 0) {
      alerts.push({
        cls: "danger",
        title: "Riesgo de quiebre de inventario",
        detail: `${dashboard.low} item(s) bajo minimo. Prioriza compra y reabastecimiento hoy.`
      });
    }
    if (pipeline.late > 0 || taskInfo.overdue > 0) {
      alerts.push({
        cls: "danger",
        title: "SLA comercial comprometido",
        detail: `${pipeline.late} lead(s) y ${taskInfo.overdue} tarea(s) vencida(s).`
      });
    }
    if (dashboard.churnPct >= 12) {
      alerts.push({
        cls: "warn",
        title: "Churn en nivel de alerta",
        detail: `Perdida acumulada ${fmtNum(dashboard.churnPct, 1)}%. Activa secuencia de recuperacion para clientes A/B.`
      });
    }
    if (waFailureRate >= 8) {
      alerts.push({
        cls: "warn",
        title: "Entregabilidad WhatsApp en riesgo",
        detail: `Tasa de fallo ${fmtNum(waFailureRate, 1)}% en ${waSentBase} envio(s). Revisa token, plantillas y ventana 24h.`
      });
    }
    if (S.api.lastError) {
      alerts.push({
        cls: "danger",
        title: "Error de sincronizacion API",
        detail: `Ultimo error: ${S.api.lastError}`
      });
    }
    if (!alerts.length) {
      alerts.push({
        cls: "ok",
        title: "Operacion estable",
        detail: "Sin alertas criticas en margen, SLA, inventario o entregabilidad."
      });
    }
    return alerts.slice(0, VIEW.list);
  }

  function renderOperationalFeed() {
    const priorities = dashboardPriorities();
    setHTML("priorityList", priorities.map((p) => (
      `<li><span class="priority-tag ${esc(p.cls || "")}">${esc(p.level)}</span><strong>${esc(p.text)}</strong><div class="audit-meta">${esc(p.meta)}</div></li>`
    )).join(""));

    const recentAudit = S.db.audit.slice(0, VIEW.list);
    if (!recentAudit.length) {
      setHTML("auditList", "<li>Sin eventos recientes. Las acciones clave apareceran aqui.</li>");
      return;
    }
    setHTML("auditList", recentAudit.map((a) => {
      const tag = a.level === "error" ? "Critico" : a.level === "warn" ? "Alerta" : a.level === "ok" ? "OK" : "Info";
      const cls = a.level === "error" ? "danger" : a.level === "warn" ? "warn" : a.level === "ok" ? "ok" : "";
      return `<li><span class="priority-tag ${cls}">${tag}</span><strong>${esc(a.action)}</strong><div class="audit-meta">${esc(a.detail || "-")} | ${esc(a.actor || "sistema")} | ${fmtDateTime(a.at)}</div></li>`;
    }).join(""));
  }

  function renderAPICenter() {
    const lastEvent = S.api.events[0] || null;
    const lastSyncEvent = S.api.events.find((x) => x.event === "Sync API" && x.level === "ok");
    const mode = S.api.enabled && S.api.token ? "API activa" : "Sin sesion API";
    const syncState = S.api.syncing ? "Sincronizando..." : S.api.pending ? "Sync en cola" : "Sincronizado";
    const errorText = S.api.lastError ? S.api.lastError : "Sin errores";

    setHTML("apiStatusList", [
      `<li><span class="priority-tag ${S.api.enabled && S.api.token ? "ok" : "warn"}">Modo</span>${esc(mode)}</li>`,
      `<li><span class="priority-tag ${S.api.lastError ? "warn" : "ok"}">Estado</span>${esc(syncState)} | ${esc(errorText)}</li>`,
      `<li><span class="priority-tag">Ultimo sync OK</span>${lastSyncEvent ? fmtDateTime(lastSyncEvent.at) : "Sin registro aun"}</li>`,
      `<li><span class="priority-tag ${lastEvent?.level === "warn" || lastEvent?.level === "danger" ? "warn" : "ok"}">Ultimo evento</span>${lastEvent ? `${esc(lastEvent.event)} | ${fmtDateTime(lastEvent.at)}` : "Sin eventos de API"}</li>`
    ].join(""));

    setHTML(
      "apiEventsBody",
      S.api.events.length
        ? S.api.events.slice(0, 16).map((x) => `<tr>
            <td>${fmtDateTime(x.at)}</td>
            <td><span class="badge ${x.level === "danger" ? "danger" : x.level === "warn" ? "warn" : x.level === "ok" ? "ok" : ""}">${esc(x.level.toUpperCase())}</span></td>
            <td>${esc(x.event)}</td>
            <td>${esc(x.detail || "-")}</td>
          </tr>`).join("")
        : "<tr><td colspan=\"4\">Sin eventos de API todavia.</td></tr>"
    );
  }

  function renderAdminUsersPanel() {
    const rows = Array.isArray(S.api.adminUsers) ? S.api.adminUsers : [];
    setHTML(
      "adminUsersBody",
      rows.length
        ? rows.slice(0, VIEW.rows).map((row) => `<tr>
            <td>${esc(row.name || "-")}</td>
            <td>${esc(row.email || "-")}</td>
            <td>${esc(row.role || "-")}</td>
            <td><span class="badge ${row.is_active ? "ok" : "warn"}">${row.is_active ? "Activo" : "Inactivo"}</span></td>
            <td>${fmtDateTime(row.created_at || row.createdAt || "")}</td>
          </tr>`).join("")
        : "<tr><td colspan=\"5\">Sin administradores disponibles en API.</td></tr>"
    );

    const adminReady = Boolean(S.session && S.session.role === "admin" && S.api.enabled && S.api.token);
    ["adminUserName", "adminUserEmail", "adminUserPassword", "adminUserCreateBtn"].forEach((id) => {
      const el = $(id);
      if (el) el.disabled = !adminReady;
    });
    const resetBtn = $("resetSystemBtn");
    if (resetBtn) resetBtn.disabled = !adminReady || Boolean(S.api.resetBusy);

    if (!S.api.resetStatus) {
      S.api.resetStatus = adminReady
        ? "Estado: listo para operar."
        : "Estado: inicia sesion API admin para habilitar gestion y reinicio.";
    }
    setText("resetSystemStatus", S.api.resetStatus);
  }

  async function fetchAdminUsersFromAPI(options = {}) {
    if (!S.api.enabled || !S.api.token || !S.session) {
      S.api.adminUsers = [];
      renderAdminUsersPanel();
      return false;
    }
    try {
      const data = await apiRequest("/auth/admin-users");
      S.api.adminUsers = Array.isArray(data?.items) ? data.items : [];
      renderAdminUsersPanel();
      return true;
    } catch (err) {
      S.api.adminUsers = [];
      renderAdminUsersPanel();
      if (!options.silent) {
        toast(`No se pudo cargar administradores: ${String(err?.message || err || "error")}`, "warn");
      }
      return false;
    }
  }

  async function resetOperationalSystem() {
    if (!S.session || S.session.role !== "admin" || !S.api.enabled || !S.api.token) {
      toast("Necesitas sesion API admin para reiniciar.", "warn");
      return false;
    }
    if (S.api.resetBusy) return false;
    const confirmed = window.confirm("Se eliminara toda la data comercial y de WhatsApp del CRM. Continuar?");
    if (!confirmed) return false;

    const btn = $("resetSystemBtn");
    const previousText = btn?.textContent || "";
    S.api.resetBusy = true;
    if (btn) {
      btn.disabled = true;
      btn.textContent = "Reiniciando...";
    }
    S.api.resetStatus = "Estado: reiniciando base operativa...";
    renderAdminUsersPanel();

    try {
      await apiRequest("/migration/reset-operational", {
        method: "POST",
        body: { keepTemplates: true }
      });

      S.db = emptyOperationalDB(S.db?.users || []);
      clampCollections();
      write(DB_KEY, S.db);
      S.api.localDirty = false;
      S.api.pending = false;
      S.api.snapshotHash = "";
      if (S.apiSyncTimer) {
        clearTimeout(S.apiSyncTimer);
        S.apiSyncTimer = null;
      }

      await pullSnapshotFromAPI({
        silent: true,
        refreshOnChange: false,
        skipWhenDirty: false,
        preferLocalIfRemoteEmpty: false
      }).catch(() => false);
      await pullWAMessagesFromAPI({ forceFull: true, refreshOnChange: false, silent: true }).catch(() => false);
      await pullWAQueueFromAPI({ refreshOnChange: false, silent: true }).catch(() => false);
      await pullWATechStatusFromAPI({ refreshOnChange: false, silent: true }).catch(() => false);
      await fetchAdminUsersFromAPI({ silent: true }).catch(() => false);

      S.api.resetStatus = `Estado: reiniciado en limpio (${fmtDateTime(nowISO())}).`;
      renderAdminUsersPanel();
      refresh();
      toast("Sistema reiniciado. CRM listo para empezar sin datos.", "ok");
      return true;
    } catch (err) {
      S.api.resetStatus = `Estado: error en reinicio (${String(err?.message || err || "error")}).`;
      renderAdminUsersPanel();
      toast(`No se pudo reiniciar: ${String(err?.message || err || "error")}`, "error");
      return false;
    } finally {
      S.api.resetBusy = false;
      if (btn) {
        btn.disabled = false;
        btn.textContent = previousText || "Reiniciar sistema (sin datos)";
      }
      renderAdminUsersPanel();
    }
  }

  function refreshClientStatuses() {
    S.db.clients.forEach((client) => {
      const churned = S.db.churn.some((c) => c.clientId === client.id);
      if (churned) client.status = "Perdido";
      else if (daysSince(client.lastPurchase) > 120) client.status = "Inactivo";
      else client.status = "Activo";
    });
  }

  function pullSales(filterFn) {
    const removed = [];
    const kept = [];
    S.db.sales.forEach((sale) => {
      if (filterFn(sale)) removed.push(sale);
      else kept.push(sale);
    });
    S.db.sales = kept;
    return removed;
  }

  function syncClientsAfterSalesRemoval(removedSales) {
    if (!removedSales.length) return;
    const removedByClient = new Map();
    removedSales.forEach((sale) => {
      const prev = removedByClient.get(sale.clientId) || { total: 0, orders: 0 };
      prev.total += num(sale.total);
      prev.orders += 1;
      removedByClient.set(sale.clientId, prev);
    });

    const latestRemaining = new Map();
    S.db.sales.forEach((sale) => {
      const prevDate = latestRemaining.get(sale.clientId);
      if (!prevDate || new Date(sale.date) > new Date(prevDate)) latestRemaining.set(sale.clientId, sale.date);
    });

    removedByClient.forEach((delta, clientId) => {
      const client = S.db.clients.find((c) => c.id === clientId);
      if (!client) return;
      client.totalPurchases = Math.max(0, round(num(client.totalPurchases) - delta.total, 2));
      client.totalOrders = Math.max(0, Math.floor(num(client.totalOrders) - delta.orders));
      if (latestRemaining.has(clientId)) client.lastPurchase = latestRemaining.get(clientId);
    });
  }

  function deleteEntity(kind, id) {
    if (!canDeleteKind(kind)) return toast("Tu rol no puede eliminar este registro", "error");
    if (!window.confirm("Confirmar eliminacion del registro?")) return;
    let removedSales = [];
    let detail = "";

    if (kind === "inventory") {
      S.db.inventory = S.db.inventory.filter((x) => x.id !== id);
      S.db.movements = S.db.movements.filter((x) => x.itemId !== id);
      detail = `Item inventario ${id}`;
    } else if (kind === "product") {
      S.db.products = S.db.products.filter((x) => x.id !== id);
      removedSales = pullSales((sale) => sale.productId === id);
      syncClientsAfterSalesRemoval(removedSales);
      rollbackSalesEffects(removedSales);
      detail = `Producto ${id} y ${removedSales.length} ventas asociadas`;
    } else if (kind === "client") {
      S.db.clients = S.db.clients.filter((x) => x.id !== id);
      S.db.churn = S.db.churn.filter((x) => x.clientId !== id);
      S.db.surveys = S.db.surveys.filter((x) => x.clientId !== id);
      S.db.waQueue = (S.db.waQueue || []).filter((x) => x.clientId !== id);
      S.db.waMessages = (S.db.waMessages || []).filter((x) => x.clientId !== id);
      removedSales = pullSales((sale) => sale.clientId === id);
      rollbackSalesEffects(removedSales);
      detail = `Cliente ${id}, ventas ${removedSales.length}, WhatsApp cola/log limpiados`;
    } else if (kind === "lead") {
      S.db.leads = S.db.leads.filter((x) => x.id !== id);
      S.db.interactions = S.db.interactions.filter((x) => x.leadId !== id);
      S.db.lostDeals = S.db.lostDeals.filter((x) => x.leadId !== id);
      S.db.tasks = (S.db.tasks || []).filter((x) => x.leadId !== id);
      detail = `Lead ${id} e historial relacionado`;
    } else if (kind === "lostDeal") {
      S.db.lostDeals = S.db.lostDeals.filter((x) => x.id !== id);
      detail = `No concretada ${id}`;
    } else if (kind === "churn") {
      S.db.churn = S.db.churn.filter((x) => x.id !== id);
      detail = `Registro churn ${id}`;
    } else if (kind === "supplier") {
      S.db.suppliers = S.db.suppliers.filter((x) => x.id !== id);
      detail = `Proveedor ${id}`;
    } else if (kind === "survey") {
      S.db.surveys = S.db.surveys.filter((x) => x.id !== id);
      detail = `Encuesta ${id}`;
    }

    if (kind === "client" && S.inlineEdit.clientId === id) S.inlineEdit.clientId = "";
    if (kind === "lead" && S.inlineEdit.leadId === id) S.inlineEdit.leadId = "";

    refreshClientStatuses();
    logAudit("Eliminacion de registro", detail || `${kind} ${id}`, "warn");
    save();
    refresh();
    toast("Registro eliminado", "ok");
  }

  function setText(id, v) { const e = $(id); if (e) e.textContent = v; }
  function setHTML(id, v) { const e = $(id); if (e) e.innerHTML = v; }

  function activePaneForSection(sectionId = "") {
    if (sectionId === "prospectos") return S.prospectPane || "resumen";
    if (sectionId === "satisfaccion") return S.satPane || "resumen";
    if (sectionId === "automatizacion") return S.waPane || "resumen";
    return "";
  }

  function ensureQAPanel(sectionId = "") {
    const section = $(sectionId);
    if (!section) return null;
    let panel = section.querySelector(`.qa-panel[data-qa-for="${sectionId}"]`);
    if (panel) return panel;
    panel = document.createElement("article");
    panel.className = "panel qa-panel";
    panel.dataset.qaFor = sectionId;
    panel.innerHTML = `
      <h3>Ejemplos de prueba</h3>
      <div class="table-wrap compact-table">
        <table class="mini-table">
          <thead><tr><th>Caso</th><th>Resultado esperado</th></tr></thead>
          <tbody data-qa-body="${sectionId}"></tbody>
        </table>
      </div>
    `;
    section.appendChild(panel);
    return panel;
  }

  function renderQAPanels() {
    document.querySelectorAll(".qa-panel").forEach((panel) => panel.remove());
  }

  async function updateRuntimeBadge() {
    const badge = $("runtimeBadge");
    if (!badge) return;
    badge.textContent = t("runtimeNoApi");
    badge.classList.remove("ok");
    badge.classList.add("warn");
    try {
      const base = await resolveAPIBase(true);
      const resp = await fetch(`${base}/health`, {
        method: "GET",
        cache: "no-store",
        headers: { ...API_COMMON_HEADERS }
      });
      if (!resp.ok) return false;
      const data = await resp.json().catch(() => ({}));
      if (String(data?.service || "").trim() !== "crm-cafe-api") {
        recordAPIEvent("warn", "Health API", `Endpoint invalido en ${base.replace("/api", "")}`);
        return false;
      }
      const dbState = data?.database === "ok" ? "PostgreSQL" : (uiLang() === "en" ? "Unknown DB" : "DB desconocida");
      badge.textContent = t("runtimeConnected", dbState);
      badge.classList.remove("warn");
      badge.classList.add("ok");
      recordAPIEvent("ok", "Health API", `Conexion activa (${dbState}) en ${base.replace("/api", "")}`);
      return true;
    } catch {
      recordAPIEvent("warn", "Health API", "API no disponible");
      return false;
    }
  }

  function readWAUIMode() {
    const raw = read(WA_UI_KEY, { mode: "basic" });
    return raw?.mode === "advanced" ? "advanced" : "basic";
  }

  function saveWAUIMode(mode = "basic") {
    const nextMode = mode === "advanced" ? "advanced" : "basic";
    S.waUIMode = nextMode;
    if (nextMode === "basic" && WA_ADVANCED_PANES.includes(S.waPane)) {
      S.waPane = "resumen";
      safeWrite(WA_PANE_KEY, { pane: S.waPane, updatedAt: nowISO() });
    }
    safeWrite(WA_UI_KEY, { mode: S.waUIMode, updatedAt: nowISO() });
    applyWAUIMode();
  }

  function readWAFocusMode() {
    const raw = read(WA_FOCUS_KEY, { focused: true });
    return raw?.focused !== false;
  }

  function saveWAFocusMode(focused = true) {
    S.waFocusMode = focused !== false;
    safeWrite(WA_FOCUS_KEY, { focused: S.waFocusMode, updatedAt: nowISO() });
    applyWAFocusMode();
  }

  function applyWAFocusMode() {
    const focused = S.waFocusMode !== false;
    const section = $("automatizacion");
    if (section) {
      section.classList.toggle("is-focused", focused);
      section.classList.toggle("is-full", !focused);
    }
    if ($("waFocusMode")) $("waFocusMode").checked = focused;
    const hint = focused
      ? "Vista enfocada activa: se ocultan paneles secundarios para reducir saturacion."
      : "Vista completa activa: se muestran paneles secundarios y tablas de detalle.";
    setText("waFocusHint", hint);
  }

  function readWAPane() {
    const raw = read(WA_PANE_KEY, { pane: "resumen" });
    return WA_PANES.includes(raw?.pane) ? raw.pane : "resumen";
  }

  function saveWAPane(pane = "resumen") {
    S.waPane = WA_PANES.includes(pane) ? pane : "resumen";
    safeWrite(WA_PANE_KEY, { pane: S.waPane, updatedAt: nowISO() });
    applyWAPane();
    renderQAPanels();
  }

  function applyWAPane() {
    const section = $("automatizacion");
    if (!section) return;
    let pane = WA_PANES.includes(S.waPane) ? S.waPane : "resumen";
    if (S.waUIMode !== "advanced" && WA_ADVANCED_PANES.includes(pane)) pane = "resumen";
    const nodes = $$("#automatizacion [data-wa-pane]");
    if (!nodes.some((node) => node.dataset.waPane === pane)) pane = "resumen";
    section.dataset.waPaneActive = pane;
    S.waPane = pane;

    nodes.forEach((node) => {
      const show = node.dataset.waPane === pane;
      node.hidden = !show;
      node.style.display = show ? "" : "none";
    });
    $$("#waSubtabs [data-wa-pane-btn]").forEach((btn) => {
      const isActive = btn.dataset.waPaneBtn === pane;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.tabIndex = isActive ? 0 : -1;
    });
    renderWAPaneGuide();
  }

  function renderWAPaneGuide() {
    const pane = WA_PANES.includes(S.waPane) ? S.waPane : "resumen";
    const map = {
      resumen: "Ruta rapida: revisa progreso y usa el boton del siguiente paso recomendado.",
      setup: "Paso 1: configura canal, numero y credenciales. Guarda y valida checklist.",
      plantillas: "Paso 2: crea/edita plantillas en un solo lugar para mantener orden y claridad.",
      asistente: "Paso 3: usa el asistente para preparar audiencia sin tocar configuraciones complejas.",
      campanas: "Paso 4: prepara y envia. Si autoenvio esta activo, se ejecuta al preparar.",
      autopilot: "Avanzado: define reglas automaticas, secuencias y compliance.",
      analitica: "Seguimiento (avanzado): mide estados, conversaciones y rendimiento del canal."
    };
    setText("waPaneGuide", map[pane] || map.resumen);
  }

  function readProspectPane() {
    const raw = read(PROSPECT_PANE_KEY, { pane: "resumen" });
    return PROSPECT_PANES.includes(raw?.pane) ? raw.pane : "resumen";
  }

  function saveProspectPane(pane = "resumen") {
    S.prospectPane = PROSPECT_PANES.includes(pane) ? pane : "resumen";
    safeWrite(PROSPECT_PANE_KEY, { pane: S.prospectPane, updatedAt: nowISO() });
    applyProspectPane();
    renderQAPanels();
  }

  function applyProspectPane() {
    const section = $("prospectos");
    if (!section) return;
    let pane = PROSPECT_PANES.includes(S.prospectPane) ? S.prospectPane : "resumen";
    const nodes = $$("#prospectos [data-pr-pane]");
    if (!nodes.some((node) => node.dataset.prPane === pane)) pane = "resumen";
    section.dataset.prPaneActive = pane;
    S.prospectPane = pane;
    nodes.forEach((node) => {
      const show = node.dataset.prPane === pane;
      node.hidden = !show;
      node.style.display = show ? "" : "none";
    });
    $$("#prospectSubtabs [data-pr-pane-btn]").forEach((btn) => {
      const isActive = btn.dataset.prPaneBtn === pane;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.tabIndex = isActive ? 0 : -1;
    });
  }

  function readSatisfactionPane() {
    const raw = read(SAT_PANE_KEY, { pane: "resumen" });
    return SAT_PANES.includes(raw?.pane) ? raw.pane : "resumen";
  }

  function saveSatisfactionPane(pane = "resumen") {
    S.satPane = SAT_PANES.includes(pane) ? pane : "resumen";
    safeWrite(SAT_PANE_KEY, { pane: S.satPane, updatedAt: nowISO() });
    applySatisfactionPane();
    renderQAPanels();
  }

  function applySatisfactionPane() {
    const section = $("satisfaccion");
    if (!section) return;
    let pane = SAT_PANES.includes(S.satPane) ? S.satPane : "resumen";
    const nodes = $$("#satisfaccion [data-sat-pane]");
    if (!nodes.some((node) => node.dataset.satPane === pane)) pane = "resumen";
    section.dataset.satPaneActive = pane;
    S.satPane = pane;
    nodes.forEach((node) => {
      const show = node.dataset.satPane === pane;
      node.hidden = !show;
      node.style.display = show ? "" : "none";
    });
    $$("#satSubtabs [data-sat-pane-btn]").forEach((btn) => {
      const isActive = btn.dataset.satPaneBtn === pane;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.tabIndex = isActive ? 0 : -1;
    });
  }

  function modulePaneKey(sectionId = "") {
    const clean = String(sectionId || "").trim().toLowerCase();
    return clean ? `${MODULE_PANE_KEY_PREFIX}${clean}` : "";
  }

  function getModulePaneOptions(sectionId = "") {
    const section = $(sectionId);
    if (!section) return [];
    const options = Array.from(section.querySelectorAll(".module-subtabs [data-md-pane-btn]"))
      .map((btn) => String(btn.dataset.mdPaneBtn || "").trim())
      .filter(Boolean);
    return options.filter((pane, idx, arr) => arr.indexOf(pane) === idx);
  }

  function readModulePane(sectionId = "", fallback = "resumen") {
    const key = modulePaneKey(sectionId);
    if (!key) return fallback;
    const options = getModulePaneOptions(sectionId);
    if (!options.length) return fallback;
    const raw = read(key, { pane: fallback });
    const pane = String(raw?.pane || fallback).trim();
    return options.includes(pane) ? pane : (options[0] || fallback);
  }

  function saveModulePane(sectionId = "", pane = "resumen") {
    const key = modulePaneKey(sectionId);
    if (!key) return;
    safeWrite(key, { pane, updatedAt: nowISO() });
  }

  function applyModulePane(sectionId = "", forcedPane = "") {
    const section = $(sectionId);
    if (!section) return;
    const buttons = Array.from(section.querySelectorAll(".module-subtabs [data-md-pane-btn]"));
    if (!buttons.length) return;
    const options = buttons
      .map((btn) => String(btn.dataset.mdPaneBtn || "").trim())
      .filter(Boolean);
    if (!options.length) return;

    let pane = String(forcedPane || "").trim();
    if (!pane || !options.includes(pane)) pane = readModulePane(sectionId, options[0] || "resumen");
    if (!options.includes(pane)) pane = options[0];

    section.dataset.mdPaneActive = pane;
    section.querySelectorAll("[data-md-pane]").forEach((node) => {
      const show = node.dataset.mdPane === pane;
      node.hidden = !show;
      node.style.display = show ? "" : "none";
    });

    buttons.forEach((btn) => {
      const isActive = btn.dataset.mdPaneBtn === pane;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", isActive ? "true" : "false");
      btn.tabIndex = isActive ? 0 : -1;
    });

    const guide = section.querySelector(".module-guide");
    if (guide) {
      const activeBtn = buttons.find((btn) => btn.dataset.mdPaneBtn === pane);
      const help = String(activeBtn?.dataset.mdPaneHelp || "").trim();
      if (help) guide.textContent = help;
    }

    saveModulePane(sectionId, pane);
  }

  function applyAllModulePanes() {
    $$(".module").forEach((section) => {
      if (!section.querySelector(".module-subtabs [data-md-pane-btn]")) return;
      applyModulePane(section.id);
    });
  }

  function applyWAUIMode() {
    const mode = S.waUIMode === "advanced" ? "advanced" : "basic";
    const section = $("automatizacion");
    if (section) {
      section.classList.toggle("is-basic", mode === "basic");
      section.classList.toggle("is-advanced", mode === "advanced");
    }
    $$("#waSubtabs [data-wa-pane-btn]").forEach((btn) => {
      const pane = String(btn.dataset.waPaneBtn || "").trim();
      const isAdvanced = WA_ADVANCED_PANES.includes(pane);
      btn.style.display = mode === "advanced" || !isAdvanced ? "" : "none";
    });
    $$("#automatizacion [data-wa-ui-mode]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.waUiMode === mode);
    });
    const explain = mode === "advanced"
      ? "Modo avanzado: incluye autopilot, panel tecnico, cola y seguimiento completo."
      : "Modo basico: solo muestra la ruta esencial (Configurar -> Plantillas -> Asistente -> Enviar).";
    setText("waModeExplain", explain);
    if (mode !== "advanced" && WA_ADVANCED_PANES.includes(S.waPane)) S.waPane = "resumen";
    applyWAFocusMode();
    applyWAPane();
    renderQAPanels();
  }

  function setSection(id) {
    S.section = id;
    $$(".module").forEach((m) => m.classList.toggle("active", m.id === id));
    $$("#navMenu .nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.section === id));
    const [t, s] = sectionMetaByLang(id);
    setText("sectionCategory", sectionCategoryByLang(id));
    setText("sectionTitle", t);
    setText("sectionSubtitle", s);
    ensureSectionGroupOpen(id);
    applyNavGroupState();
    applyModulePane(id);
    if (id === "automatizacion") applyWAPane();
    if (id === "prospectos") applyProspectPane();
    if (id === "satisfaccion") applySatisfactionPane();
  }

  function syncNavGroupVisibility() {
    $$("#navMenu .nav-group").forEach((group) => {
      const buttons = Array.from(group.querySelectorAll(".nav-btn"));
      const hasVisible = buttons.some((btn) => btn.style.display !== "none");
      group.style.display = hasVisible ? "" : "none";
    });
  }

  function renderTabCounts() {
    const currentMonth = monthKey(todayISO());
    const salesMonth = S.db.sales.filter((s) => monthKey(s.date) === currentMonth).length;
    const low = S.db.inventory.filter((i) => num(i.quantity) <= num(i.min)).length;
    const openLeads = S.db.leads.filter((l) => !["Cliente ganado", "No concretado"].includes(l.status)).length;
    const overdueTasks = (S.db.tasks || []).filter((t) => t.status !== "Completada" && daysUntil(t.dueDate) < 0).length;
    const quality = dataQualitySummary();
    const waDay = S.db.waMessages.filter((m) => (m.at || "").slice(0, 10) === todayISO()).length;

    setText("tabCountDashboard", `${salesMonth}`);
    setText("tabCountInventario", `${low}`);
    setText("tabCountProductos", `${S.db.products.length}`);
    setText("tabCountClientes", `${S.db.clients.length}`);
    setText("tabCountProspectos", `${openLeads}${overdueTasks ? `+${overdueTasks}` : ""}`);
    setText("tabCountOportunidades", `${S.db.lostDeals.length}`);
    setText("tabCountChurn", `${S.db.churn.length}`);
    setText("tabCountProveedores", `${S.db.suppliers.length}`);
    setText("tabCountSatisfaccion", `${S.db.surveys.length}`);
    setText("tabCountAutomatizacion", `${waDay}`);
    setText("tabCountEntregables", `${quality.grade}${quality.score}`);
  }

  function applyNavVisibility() {
    const p = policy();
    const rawQuery = ($("navFilter")?.value || "").trim();
    const query = norm(rawQuery);
    let firstVisible = null;
    let hasActiveVisible = false;
    let visibleCount = 0;

    $$("#navMenu .nav-btn").forEach((btn) => {
      const sec = btn.dataset.section;
      const text = norm(btn.dataset.search || btn.textContent || "");
      const allowed = p.sections.includes(sec);
      const match = !query || text.includes(query);
      const show = allowed && match;
      btn.style.display = show ? "" : "none";
      if (show && !firstVisible) firstVisible = sec;
      if (show && sec === S.section) hasActiveVisible = true;
      if (show) visibleCount += 1;
    });
    syncNavGroupVisibility();

    if (query && visibleCount === 0) {
      firstVisible = null;
      hasActiveVisible = false;
      $$("#navMenu .nav-btn").forEach((btn) => {
        const allowed = p.sections.includes(btn.dataset.section);
        btn.style.display = allowed ? "" : "none";
        if (allowed && !firstVisible) firstVisible = btn.dataset.section;
        if (allowed && btn.dataset.section === S.section) hasActiveVisible = true;
      });
      syncNavGroupVisibility();
      setText("navFilterHint", t("navHintEmpty", rawQuery));
      $("navFilterHint")?.classList.add("warn");
    } else if (query) {
      setText("navFilterHint", t("navHintMatch", visibleCount));
      $("navFilterHint")?.classList.remove("warn");
    } else {
      setText("navFilterHint", t("navHintDefault"));
      $("navFilterHint")?.classList.remove("warn");
    }

    if (!hasActiveVisible) S.section = firstVisible || p.sections[0] || "dashboard";
    setSection(S.section);
  }

  function lockFormsByRole() {
    Object.keys(FORM_LABEL).forEach((id) => {
      const f = $(id);
      if (!f) return;
      const lock = !canWrite(id);
      f.querySelectorAll("input,select,textarea,button").forEach((x) => { if (x.type !== "hidden") x.disabled = lock; });
    });
  }

  function applyRoleUI() {
    const p = policy();
    const roleName = S.session?.role === "admin"
      ? (uiLang() === "en" ? "Administrator" : "Administrador")
      : p.label;
    setText("roleBadge", roleBadgeText(roleName));
    lockFormsByRole();
    if ($("backupBtn")) $("backupBtn").style.display = S.session && S.session.role === "admin" ? "" : "none";
    applyNavVisibility();
  }

  function bars(id, rows, fmt = (x) => String(Math.round(x))) {
    const host = $(id);
    if (!host) return;
    const data = (rows || []).filter((x) => num(x.value) > 0).slice(0, VIEW.bars);
    if (!data.length) return (host.innerHTML = "<p>Sin datos.</p>");
    const max = Math.max(...data.map((x) => num(x.value)), 1);
    host.innerHTML = data.map((x) => {
      const w = Math.max(3, Math.round((num(x.value) / max) * 100));
      return `<div class="bar-row"><span>${esc(x.label)}</span><div class="track"><div class="fill" style="width:${w}%"></div></div><strong>${esc(fmt(x.value))}</strong></div>`;
    }).join("");
  }

  function dashboardMetrics() {
    const m = monthKey(todayISO());
    const ms = S.db.sales.filter((s) => monthKey(s.date) === m);
    const sales = ms.reduce((a, b) => a + num(b.total), 0);
    const prof = ms.reduce((a, b) => a + num(b.profit), 0);
    const stock = S.db.inventory.reduce((a, b) => a + num(b.quantity), 0);
    const low = S.db.inventory.filter((i) => num(i.quantity) <= num(i.min)).length;
    const newCli = S.db.clients.filter((c) => monthKey(c.createdAt || c.lastPurchase) === m).length;
    const lost = S.db.churn.filter((c) => monthKey(c.date) === m).length;
    const won = S.db.leads.filter((l) => l.status === "Cliente ganado").length;
    const lostLeads = Math.max(
      S.db.lostDeals.length,
      S.db.leads.filter((l) => l.status === "No concretado").length
    );
    const conv = won + lostLeads > 0 ? (won / (won + lostLeads)) * 100 : 0;
    const churnPct = S.db.clients.length ? (new Set(S.db.churn.map((c) => c.clientId)).size / S.db.clients.length) * 100 : 0;
    const sat = avg(S.db.surveys.map((s) => s.score));
    const quality = dataQualitySummary();

    const pMap = new Map(S.db.products.map((p) => [p.id, p]));
    const qMap = new Map(), vMap = new Map(), lineMap = new Map();
    S.db.sales.forEach((s) => {
      qMap.set(s.productId, (qMap.get(s.productId) || 0) + num(s.quantity));
      vMap.set(s.vendor || "Sin vendedor", (vMap.get(s.vendor || "Sin vendedor") || 0) + num(s.total));
      const line = pMap.get(s.productId)?.category || "Sin linea";
      lineMap.set(line, (lineMap.get(line) || 0) + num(s.profit));
    });
    const topProducts = [...qMap.entries()].map(([id, v]) => ({ label: pMap.get(id)?.name || "Producto eliminado", value: v })).sort((a, b) => b.value - a.value);
    const vendors = [...vMap.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
    const lines = [...lineMap.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);

    const d30 = new Date(); d30.setDate(d30.getDate() - 30);
    const dem = new Map(), stockBy = new Map(), minBy = new Map();
    S.db.sales.filter((s) => new Date(s.date) >= d30).forEach((s) => {
      const p = pMap.get(s.productId); if (!p) return;
      dem.set(p.category, (dem.get(p.category) || 0) + (num(s.quantity) * num(p.presentation, 250)) / 1000);
    });
    S.db.inventory.forEach((i) => {
      stockBy.set(i.category, (stockBy.get(i.category) || 0) + num(i.quantity));
      minBy.set(i.category, (minBy.get(i.category) || 0) + num(i.min));
    });
    const fore = [...new Set([...stockBy.keys(), ...dem.keys()])].map((c) => {
      const st = stockBy.get(c) || 0, mi = minBy.get(c) || 0, dd = (dem.get(c) || 0) / 30;
      return { c, st, mi, days: dd > 0 ? st / dd : 9999 };
    }).filter((x) => x.st <= x.mi * 1.15 || x.days < 18).sort((a, b) => a.days - b.days);

    const monthSales = new Map();
    S.db.sales.forEach((s) => {
      const key = monthKey(s.date);
      if (!key) return;
      monthSales.set(key, (monthSales.get(key) || 0) + num(s.total));
    });
    const now = new Date(todayISO());
    const salesTrend = [];
    for (let i = 5; i >= 0; i -= 1) {
      const point = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${point.getFullYear()}-${String(point.getMonth() + 1).padStart(2, "0")}`;
      const monthLabel = point.toLocaleDateString("es-CO", { month: "short" }).replace(".", "");
      const yearLabel = String(point.getFullYear()).slice(-2);
      salesTrend.push({
        label: `${monthLabel} ${yearLabel}`.trim(),
        value: round(monthSales.get(key) || 0, 2)
      });
    }

    return {
      sales,
      profPct: sales ? (prof / sales) * 100 : 0,
      stock,
      low,
      newCli,
      lost,
      conv,
      churnPct,
      sat,
      topProducts,
      vendors,
      lines,
      fore,
      quality,
      salesTrend
    };
  }

  function riskLevelFromPct(pct = 0) {
    if (pct >= 35) return { level: "Alto", cls: "danger" };
    if (pct >= 15) return { level: "Medio", cls: "warn" };
    return { level: "Controlado", cls: "ok" };
  }

  function dashboardRiskMatrix(dashboard, pipeline) {
    const taskInfo = taskSummary();
    const complaintsOpen = S.db.surveys.filter((s) => s.complaint && !s.resolved).length;
    const inventoryTotal = Math.max(1, S.db.inventory.length);
    const pipelineTotal = Math.max(1, pipeline.activeCount);
    const openTasks = Math.max(1, taskInfo.open);
    const surveyTotal = Math.max(1, S.db.surveys.length);
    const rows = [
      {
        area: "Inventario",
        pct: (dashboard.low / inventoryTotal) * 100,
        indicator: `${dashboard.low}/${S.db.inventory.length || 0} item(s) bajo minimo`
      },
      {
        area: "Pipeline SLA",
        pct: (pipeline.late / pipelineTotal) * 100,
        indicator: `${pipeline.late}/${pipeline.activeCount} lead(s) vencidos`
      },
      {
        area: "Tareas SLA",
        pct: (taskInfo.overdue / openTasks) * 100,
        indicator: `${taskInfo.overdue}/${taskInfo.open} tarea(s) vencidas`
      },
      {
        area: "Servicio",
        pct: (complaintsOpen / surveyTotal) * 100,
        indicator: `${complaintsOpen} queja(s) abierta(s)`
      },
      {
        area: "Churn",
        pct: dashboard.churnPct,
        indicator: `${fmtNum(dashboard.churnPct, 1)}% de base con perdida`
      },
      {
        area: "Calidad datos",
        pct: Math.max(0, 100 - dashboard.quality.score),
        indicator: `Score ${dashboard.quality.grade} (${dashboard.quality.score})`
      }
    ];

    return rows
      .map((row) => ({ ...row, ...riskLevelFromPct(row.pct) }))
      .sort((a, b) => b.pct - a.pct)
      .slice(0, 6);
  }

  function renderDashboard() {
    const d = dashboardMetrics();
    const pipeline = pipelineSlaSummary();
    const nextActions = buildNextActions(d, pipeline);
    const executiveAlerts = executiveAlertFeed(d, pipeline);
    const riskRows = dashboardRiskMatrix(d, pipeline);
    setText("kpiSales", fmtMoney(d.sales));
    setText("kpiProfit", `${fmtNum(d.profPct, 1)}%`);
    setText("kpiStock", `${fmtNum(d.stock, 1)} kg`);
    setText("kpiLow", String(d.low));
    setText("kpiFlow", `${d.newCli} / ${d.lost}`);
    setText("kpiConversion", `${fmtNum(d.conv, 1)}%`);
    setText("kpiChurn", `${fmtNum(d.churnPct, 1)}%`);
    setText("kpiSat", `${fmtNum(d.sat, 1)}/10`);
    setText("kpiDataHealth", `${d.quality.grade} (${d.quality.score})`);
    bars("topProductsBars", d.topProducts, (v) => `${fmtNum(v, 0)} u`);
    bars("vendorBars", d.vendors, fmtMoney);
    bars("profitBars", d.lines, fmtMoney);
    bars("salesTrendBars", d.salesTrend, fmtMoney);
    const forecastRows = d.fore.slice(0, VIEW.list);
    setHTML("forecastList", forecastRows.length
      ? forecastRows.map((x) => `<li><strong>${esc(x.c)}:</strong> stock ${fmtNum(x.st, 1)} kg, minimo ${fmtNum(x.mi, 1)} kg, cobertura ${x.days > 8000 ? "demanda nula" : `${fmtNum(x.days, 1)} dias`}.</li>`).join("")
      : "<li>Stock estable para los proximos 18 dias.</li>");
    setHTML("forecastBody", forecastRows.length
      ? forecastRows.map((x) => {
        const coverage = x.days > 8000 ? "Demanda nula" : `${fmtNum(x.days, 1)} dias`;
        let st = { label: "Controlado", cls: "ok" };
        if (x.days <= 7 || x.st <= x.mi) st = { label: "Critico", cls: "danger" };
        else if (x.days <= 18 || x.st <= x.mi * 1.15) st = { label: "Alerta", cls: "warn" };
        return `<tr>
          <td>${esc(x.c)}</td>
          <td>${fmtNum(x.st, 1)} kg</td>
          <td>${fmtNum(x.mi, 1)} kg</td>
          <td>${esc(coverage)}</td>
          <td><span class="badge ${st.cls}">${st.label}</span></td>
        </tr>`;
      }).join("")
      : "<tr><td colspan=\"5\">Stock estable para los proximos 18 dias.</td></tr>");
    setHTML("riskMatrixBody", riskRows.length
      ? riskRows.map((r) => `<tr>
          <td>${esc(r.area)}</td>
          <td><span class="badge ${esc(r.cls)}">${esc(r.level)}</span></td>
          <td>${fmtNum(r.pct, 1)}%</td>
          <td>${esc(r.indicator)}</td>
        </tr>`).join("")
      : "<tr><td colspan=\"4\">Sin riesgos relevantes para este corte.</td></tr>");
    setHTML("qualityList", d.quality.issues.map((x) => `<li><span class="priority-tag ${esc(x.cls)}">${esc(x.title)}</span>${esc(x.detail)}</li>`).join(""));
    setHTML("qualityBody", d.quality.issues.length
      ? d.quality.issues.map((x) => `<tr>
          <td><span class="badge ${esc(x.cls)}">${esc(x.cls === "danger" ? "Critico" : x.cls === "warn" ? "Alerta" : "OK")}</span></td>
          <td>${esc(x.title)}</td>
          <td>${esc(x.detail)}</td>
        </tr>`).join("")
      : "<tr><td colspan=\"3\">Sin hallazgos de calidad de datos.</td></tr>");
    setHTML("nextActionsList", nextActions.map((a) => `<li><span class="priority-tag ${esc(a.cls)}">${esc(a.title)}</span>${esc(a.detail)}</li>`).join(""));
    setHTML("nextActionsBody", nextActions.length
      ? nextActions.map((a) => `<tr>
          <td><span class="badge ${esc(a.cls)}">P${Math.max(1, Math.floor(num(a.prio, 4)))}</span></td>
          <td>${esc(a.title)}</td>
          <td>${esc(a.detail)}</td>
        </tr>`).join("")
      : "<tr><td colspan=\"3\">Sin acciones urgentes en este momento.</td></tr>");
    setHTML(
      "executiveAlertsList",
      executiveAlerts.map((row) => `<li><span class="priority-tag ${esc(row.cls)}">${esc(row.title)}</span>${esc(row.detail)}</li>`).join("")
    );
    renderScenarioResult();
    renderWACampaignResult();
    renderOperationalFeed();
    renderAPICenter();
  }
  function renderInventory() {
    setHTML("inventoryBody", S.db.inventory.slice(0, VIEW.rows).map((i) => {
      const [st, cls] = statusInv(i);
      return `<tr><td>${esc(i.category)}</td><td>${esc(i.origin)}</td><td>${esc(i.batch)}</td><td>${fmtDate(i.expiryDate)}</td><td>${fmtNum(i.quantity, 1)}</td><td>${fmtNum(i.min, 1)}</td><td><span class="badge ${cls}">${st}</span></td><td>${fmtMoney(i.cost)}</td><td>${deleteBtn("inventory", i.id)}</td></tr>`;
    }).join(""));
    const alerts = [];
    S.db.inventory.forEach((i) => {
      const [st] = statusInv(i);
      if (st === "Bajo") alerts.push(`Stock bajo en ${i.batch} (${i.category}) - ${fmtNum(i.quantity, 1)} kg.`);
      else if (daysUntil(i.expiryDate) <= 20) alerts.push(`Lote ${i.batch} vence en ${daysUntil(i.expiryDate)} dias.`);
    });
    setHTML("inventoryAlerts", alerts.length ? alerts.slice(0, VIEW.list).map((x) => `<li>${esc(x)}</li>`).join("") : "<li>Sin alertas activas.</li>");
    const map = new Map(S.db.inventory.map((i) => [i.id, i]));
    setHTML("kardexBody", S.db.movements.slice(0, VIEW.rows).map((m) => {
      const it = map.get(m.itemId);
      const q = m.type === "salida" ? -num(m.quantity) : num(m.quantity);
      return `<tr><td>${fmtDateTime(m.date)}</td><td>${esc(it?.category || "Item eliminado")}</td><td>${esc(m.batch || it?.batch || "-")}</td><td>${esc(m.type)}</td><td>${fmtNum(q, 1)}</td><td>${fmtNum(m.resultingQty, 1)}</td><td>${esc(m.source || "-")}</td><td>${esc(m.note || "-")}</td></tr>`;
    }).join(""));
  }

  function renderProducts() {
    setHTML("productsBody", S.db.products.slice(0, VIEW.rows).map((p) => {
      const m = num(p.retail) > 0 ? ((num(p.retail) - num(p.cost)) / num(p.retail)) * 100 : 0;
      return `<tr><td>${esc(p.name)}</td><td>${esc(p.type)}</td><td>${esc(p.origin)}</td><td>${esc(p.roast)}</td><td>${fmtNum(p.presentation, 0)} g</td><td>${fmtMoney(p.wholesale)}</td><td>${fmtMoney(p.retail)}</td><td>${fmtMoney(p.volume)}</td><td>${fmtMoney(p.cost)}</td><td>${fmtNum(m, 1)}%</td><td>${fmtDate(p.lastChange)}</td><td>${deleteBtn("product", p.id)}</td></tr>`;
    }).join(""));
  }

  function optionTags(options, current = "") {
    const values = Array.isArray(options) ? [...options] : [];
    const active = String(current || "").trim();
    if (active && !values.some((opt) => String(opt) === active)) values.unshift(active);
    return values.map((opt) => (
      `<option value="${esc(opt)}"${String(opt) === String(current) ? " selected" : ""}>${esc(opt)}</option>`
    )).join("");
  }

  function leadSelectTags(current = "") {
    const rows = S.db.leads
      .filter((lead) => lead.id === current || !["Cliente ganado", "No concretado"].includes(lead.status))
      .slice(0, VIEW.opts);
    const base = `<option value="">Sin lead asociado</option>`;
    return `${base}${rows.map((lead) => `<option value="${esc(lead.id)}"${lead.id === current ? " selected" : ""}>${esc(lead.name)} (${esc(lead.status)})</option>`).join("")}`;
  }

  function startInlineEdit(kind, id = "") {
    const formMap = { client: "clientForm", lead: "leadForm", task: "taskForm" };
    const formId = formMap[kind];
    if (!formId || !id) return;
    if (!requireWrite(formId)) return;
    if (kind === "client") S.inlineEdit.clientId = id;
    if (kind === "lead") S.inlineEdit.leadId = id;
    if (kind === "task") S.inlineEdit.taskId = id;
    refresh();
  }

  function cancelInlineEdit(kind) {
    if (kind === "client") S.inlineEdit.clientId = "";
    if (kind === "lead") S.inlineEdit.leadId = "";
    if (kind === "task") S.inlineEdit.taskId = "";
    refresh();
  }

  function isISODate(value = "") {
    return /^\d{4}-\d{2}-\d{2}$/.test(String(value || "").trim());
  }

  function client360Rows() {
    const churnSet = new Set((S.db.churn || []).map((x) => x.clientId));
    const surveysByClient = new Map();
    (S.db.surveys || []).forEach((s) => {
      const key = s.clientId || "";
      if (!key) return;
      const bucket = surveysByClient.get(key) || [];
      bucket.push(num(s.nps, 0));
      surveysByClient.set(key, bucket);
    });

    const clientPhoneMap = new Map();
    (S.db.clients || []).forEach((client) => {
      const digits = waDigits(client.phone || "");
      if (digits) clientPhoneMap.set(digits, client.id);
    });

    const waByClient = new Map();
    (S.db.waMessages || []).forEach((msg) => {
      const mappedId = msg.clientId || clientPhoneMap.get(waDigits(msg.to || "")) || "";
      if (!mappedId) return;
      const bucket = waByClient.get(mappedId) || { sent: 0, replied: 0, failed: 0 };
      if (["queued", "sent", "read", "replied", "opened"].includes(msg.status)) bucket.sent += 1;
      if (msg.status === "replied") bucket.replied += 1;
      if (msg.status === "failed") bucket.failed += 1;
      waByClient.set(mappedId, bucket);
    });

    const leadById = new Map((S.db.leads || []).map((lead) => [lead.id, lead]));
    const taskByClient = new Map();
    (S.db.tasks || [])
      .filter((task) => task.status !== "Completada")
      .forEach((task) => {
        const lead = leadById.get(task.leadId || "");
        if (!lead) return;
        const key = norm(lead.name || "");
        if (!key) return;
        taskByClient.set(key, (taskByClient.get(key) || 0) + 1);
      });

    const rows = (S.db.clients || []).map((client) => {
      const churned = churnSet.has(client.id);
      const days = Math.max(0, daysSince(client.lastPurchase));
      const value = clv(client);
      const surveyList = surveysByClient.get(client.id) || [];
      const nps = surveyList.length ? avg(surveyList) : null;
      const wa = waByClient.get(client.id) || { sent: 0, replied: 0, failed: 0 };
      const openTasks = taskByClient.get(norm(client.name || "")) || 0;

      let risk = "Bajo";
      let riskCls = "ok";
      if (churned || days >= 120 || wa.failed >= 2) {
        risk = "Alto";
        riskCls = "danger";
      } else if (days >= 75 || (Number.isFinite(nps) && nps < 7) || openTasks > 0) {
        risk = "Medio";
        riskCls = "warn";
      }

      const nextAction = risk === "Alto"
        ? "Llamada directa + oferta de recuperacion"
        : risk === "Medio"
          ? "Seguimiento en 24h con propuesta"
          : "Upsell de rutina con recordatorio";

      return {
        id: client.id,
        name: client.name || "Cliente",
        class: value.cls,
        lastPurchase: client.lastPurchase || "",
        days,
        wa,
        openTasks,
        nps,
        risk,
        riskCls,
        nextAction
      };
    });

    return rows.sort((a, b) => b.days - a.days || b.openTasks - a.openTasks || (b.wa.failed - a.wa.failed));
  }

  function renderClients() {
    const lost = new Set(S.db.churn.map((x) => x.clientId));
    const editingId = S.inlineEdit.clientId || "";
    const canEdit = canWrite("clientForm");
    setHTML("clientsBody", S.db.clients.slice(0, VIEW.rows).map((c) => {
      const x = clv(c);
      const st = lost.has(c.id) ? "Perdido" : daysSince(c.lastPurchase) > 120 ? "Inactivo" : "Activo";
      const waMsg = buildMessage("Hola {cliente}, te saluda CRM Cafe Integral. Estamos listos para apoyarte en tu siguiente pedido.", c);
      if (editingId === c.id) {
        return `<tr>
          <td><input class="table-edit-input" data-client-field="name" type="text" value="${esc(c.name)}" /></td>
          <td><select class="table-edit-select" data-client-field="segment">${optionTags(CLIENT_SEGMENTS, c.segment || "Minorista")}</select></td>
          <td>
            <div class="inline-edit-grid two">
              <input class="table-edit-input" data-client-field="city" type="text" value="${esc(c.city || "")}" placeholder="Ciudad" />
              <input class="table-edit-input" data-client-field="region" type="text" value="${esc(c.region || "")}" placeholder="Region" />
            </div>
          </td>
          <td>
            <div class="inline-edit-grid">
              <input class="table-edit-input" data-client-field="phone" type="text" value="${esc(c.phone || "")}" placeholder="Telefono" />
              <input class="table-edit-input" data-client-field="email" type="email" value="${esc(c.email || "")}" placeholder="Email" />
            </div>
          </td>
          <td>${fmtMoney(x.ticket)}</td>
          <td>${x.freq}</td>
          <td>${fmtMoney(x.value)}</td>
          <td>${x.cls}</td>
          <td><span class="badge ${st === "Activo" ? "ok" : st === "Inactivo" ? "warn" : "danger"}">${st}</span></td>
          <td>
            <div class="inline-actions">
              <button class="mini-btn whatsapp" type="button" data-client-save="${esc(c.id)}">Guardar</button>
              <button class="mini-btn" type="button" data-client-cancel="${esc(c.id)}">Cancelar</button>
            </div>
          </td>
        </tr>`;
      }
      return `<tr><td>${esc(c.name)}</td><td>${esc(c.segment)}</td><td>${esc(`${c.city}, ${c.region}`)}</td><td>${fmtMoney(x.t)} / ${x.o} pedidos</td><td>${fmtMoney(x.ticket)}</td><td>${x.freq}</td><td>${fmtMoney(x.value)}</td><td>${x.cls}</td><td><span class="badge ${st === "Activo" ? "ok" : st === "Inactivo" ? "warn" : "danger"}">${st}</span></td><td><div class="inline-actions"><button class="mini-btn" type="button" data-client-edit="${esc(c.id)}"${canEdit ? "" : " disabled"}>Editar</button>${waClientBtn(c, waMsg)}${deleteBtn("client", c.id)}</div></td></tr>`;
    }).join(""));
    const seg = new Map(); S.db.clients.forEach((c) => seg.set(c.segment, (seg.get(c.segment) || 0) + 1));
    const top = [...seg.entries()].sort((a, b) => b[1] - a[1])[0];
    const avgTicket = avg(S.db.clients.map((c) => clv(c).ticket));
    const A = S.db.clients.filter((c) => clv(c).cls === "A").length;
    const active = S.db.clients.filter((c) => !lost.has(c.id)).length;
    setHTML("clientInsights", `<li>Clase A: ${A} clientes de alto valor.</li><li>Segmento dominante: ${esc(top?.[0] || "Sin datos")} (${top?.[1] || 0}).</li><li>Ticket promedio: ${fmtMoney(avgTicket)}.</li><li>Clientes activos: ${active} de ${S.db.clients.length}.</li>`);
    const rows360 = client360Rows();
    const highRisk = rows360.filter((x) => x.risk === "Alto").length;
    const mediumRisk = rows360.filter((x) => x.risk === "Medio").length;
    const avgNps360 = avg(rows360.filter((x) => Number.isFinite(x.nps)).map((x) => x.nps));
    setHTML(
      "client360Summary",
      [
        `<li><span class="priority-tag danger">Riesgo alto</span>${highRisk} cliente(s).</li>`,
        `<li><span class="priority-tag warn">Riesgo medio</span>${mediumRisk} cliente(s).</li>`,
        `<li><span class="priority-tag">NPS promedio</span>${Number.isFinite(avgNps360) ? fmtNum(avgNps360, 1) : "Sin datos"}.</li>`,
        `<li><span class="priority-tag ok">Cobertura WhatsApp</span>${rows360.filter((x) => x.wa.sent > 0).length}/${rows360.length} cliente(s) con trazabilidad.</li>`
      ].join("")
    );
    setHTML(
      "client360Body",
      rows360.length
        ? rows360.slice(0, VIEW.rows).map((row) => `<tr>
            <td>${esc(row.name)}</td>
            <td>${esc(row.class)}</td>
            <td>${fmtDate(row.lastPurchase)}</td>
            <td>${row.days}</td>
            <td>${row.wa.sent}/${row.wa.replied}/${row.wa.failed}</td>
            <td>${row.openTasks}</td>
            <td>${Number.isFinite(row.nps) ? fmtNum(row.nps, 1) : "-"}</td>
            <td><span class="badge ${esc(row.riskCls)}">${esc(row.risk)}</span></td>
            <td>${esc(row.nextAction)}</td>
          </tr>`).join("")
        : "<tr><td colspan=\"9\">Sin datos de cliente para vista 360.</td></tr>"
    );
  }

  function renderProspects() {
    const status = ["Contactado", "En negociacion", "Propuesta enviada", "Cliente ganado", "No concretado"];
    const c = new Map(status.map((s) => [s, 0]));
    S.db.leads.forEach((l) => c.set(l.status, (c.get(l.status) || 0) + 1));
    bars("funnelBars", status.map((s) => ({ label: s, value: c.get(s) || 0 })));

    const sla = pipelineSlaSummary();
    setHTML(
      "pipelineSlaList",
      [
        `<li><span class="priority-tag danger">Fuera SLA</span>${sla.late} lead(s) vencidos.</li>`,
        `<li><span class="priority-tag warn">Proximos 2 dias</span>${sla.soon} lead(s) por gestionar.</li>`,
        `<li><span class="priority-tag">Pipeline activo</span>${sla.activeCount} lead(s) por ${fmtMoney(sla.pipeValue)}.</li>`,
        `<li><span class="priority-tag ok">Conversion</span>${fmtNum(conversionPct(), 1)}% acumulada.</li>`
      ].join("")
    );
    bars("ownerSlaBars", sla.ownerBars, (v) => fmtNum(v, 2));
    setHTML(
      "slaLeadList",
      sla.flagged.length
        ? sla.flagged.map((x) => {
          const cls = x.due < 0 ? "danger" : "warn";
          const dueText = x.due < 0 ? `${Math.abs(x.due)} dia(s) vencido` : x.due === 0 ? "vence hoy" : `vence en ${x.due} dia(s)`;
          return `<li><span class="priority-tag ${cls}">${dueText}</span><strong>${esc(x.name)}</strong> | ${esc(x.owner)} | ${esc(x.status)} | ${fmtMoney(x.value)}</li>`;
        }).join("")
        : "<li>Sin alertas de SLA en prospectos.</li>"
    );
    const forecast = pipelineForecastSummary();
    setHTML(
      "pipelineForecastList",
      [
        `<li><span class="priority-tag">Pipeline activo</span>${forecast.activeCount} lead(s).</li>`,
        `<li><span class="priority-tag warn">Valor bruto</span>${fmtMoney(forecast.gross)}.</li>`,
        `<li><span class="priority-tag ok">Valor ponderado</span>${fmtMoney(forecast.weighted)}.</li>`,
        `<li><span class="priority-tag">Edad promedio</span>${fmtNum(forecast.aging, 1)} dia(s) por etapa.</li>`
      ].join("")
    );
    setHTML(
      "pipelineForecastBody",
      forecast.rows.length
        ? forecast.rows.map((row) => `<tr>
            <td>${esc(row.stage)}</td>
            <td>${row.count}</td>
            <td>${fmtMoney(row.gross)}</td>
            <td>${fmtNum(row.probability * 100, 0)}%</td>
            <td>${fmtMoney(row.weighted)}</td>
            <td>${fmtNum(row.ageDaysAvg, 1)} dias</td>
          </tr>`).join("")
        : "<tr><td colspan=\"6\">Sin leads activos para forecast.</td></tr>"
    );

    const leadsMap = new Map(S.db.leads.map((lead) => [lead.id, lead]));
    const tasks = (S.db.tasks || []).slice().sort((a, b) => {
      const doneA = a.status === "Completada" ? 1 : 0;
      const doneB = b.status === "Completada" ? 1 : 0;
      if (doneA !== doneB) return doneA - doneB;
      const byDue = new Date(a.dueDate || 0).getTime() - new Date(b.dueDate || 0).getTime();
      if (byDue !== 0) return byDue;
      return taskPriorityScore(b.priority) - taskPriorityScore(a.priority);
    });
    const tSummary = taskSummary();
    setHTML(
      "taskSummaryList",
      [
        `<li><span class="priority-tag ${tSummary.overdue ? "danger" : "ok"}">Vencidas</span>${tSummary.overdue} tarea(s).</li>`,
        `<li><span class="priority-tag warn">Vencen hoy</span>${tSummary.today} tarea(s).</li>`,
        `<li><span class="priority-tag">Abiertas</span>${tSummary.open} | <span class="priority-tag ok">Completadas</span>${tSummary.done}.</li>`,
        `<li><span class="priority-tag">Carga</span>${esc(tSummary.topOwner?.[0] || "Sin responsable")} (${tSummary.topOwner?.[1] || 0} pts).</li>`
      ].join("")
    );
    const taskEditingId = S.inlineEdit.taskId || "";
    const canTaskEdit = canWrite("taskForm");
    setHTML(
      "tasksBody",
      tasks.slice(0, VIEW.rows).map((task) => {
        const st = taskSLAStatus(task);
        const lead = leadsMap.get(task.leadId);
        const done = task.status === "Completada";
        const actionLabel = done ? "Reabrir" : "Completar";
        const actionCls = done ? "" : "whatsapp";
        if (taskEditingId === task.id) {
          return `<tr>
            <td>${fmtDateTime(task.createdAt)}</td>
            <td><input class="table-edit-input" data-task-field="title" type="text" value="${esc(task.title)}" /></td>
            <td><input class="table-edit-input" data-task-field="owner" type="text" value="${esc(task.owner || "")}" /></td>
            <td><select class="table-edit-select" data-task-field="leadId">${leadSelectTags(task.leadId || "")}</select></td>
            <td><select class="table-edit-select" data-task-field="channel">${optionTags(TASK_CHANNEL_OPTIONS, task.channel || "Llamada")}</select></td>
            <td><select class="table-edit-select" data-task-field="priority">${optionTags(TASK_PRIORITY_OPTIONS, task.priority || "Media")}</select></td>
            <td><input class="table-edit-input" data-task-field="dueDate" type="date" value="${esc(task.dueDate || plusDays(1))}" /></td>
            <td><select class="table-edit-select" data-task-field="status">${optionTags(["Pendiente", "Completada"], task.status || "Pendiente")}</select></td>
            <td>
              <div class="inline-actions">
                <button class="mini-btn whatsapp" type="button" data-task-save="${esc(task.id)}">Guardar</button>
                <button class="mini-btn" type="button" data-task-cancel="${esc(task.id)}">Cancelar</button>
              </div>
            </td>
          </tr>`;
        }
        return `<tr>
          <td>${fmtDateTime(task.createdAt)}</td>
          <td>${esc(task.title)}</td>
          <td>${esc(task.owner || "Sin responsable")}</td>
          <td>${esc(lead?.name || "-")}</td>
          <td>${esc(task.channel || "-")}</td>
          <td>${esc(task.priority || "Media")}</td>
          <td>${fmtDate(task.dueDate)}</td>
          <td><span class="badge ${st.cls}">${esc(st.label)}</span></td>
          <td>
            <div class="inline-actions">
              <button class="mini-btn" type="button" data-task-edit="${esc(task.id)}"${canTaskEdit ? "" : " disabled"}>Editar</button>
              <button class="mini-btn ${actionCls}" type="button" data-task-toggle="${esc(task.id)}">${actionLabel}</button>
              <button class="mini-btn danger" type="button" data-task-del="${esc(task.id)}">Eliminar</button>
            </div>
          </td>
        </tr>`;
      }).join("")
    );

    const i = new Map(); S.db.interactions.forEach((x) => i.set(x.leadId, (i.get(x.leadId) || 0) + 1));
    const leadEditingId = S.inlineEdit.leadId || "";
    const canLeadEdit = canWrite("leadForm");
    setHTML("leadsBody", S.db.leads.slice(0, VIEW.rows).map((l) => {
      if (leadEditingId === l.id) {
        return `<tr>
          <td><input class="table-edit-input" data-lead-field="name" type="text" value="${esc(l.name)}" /></td>
          <td><input class="table-edit-input" data-lead-field="channel" type="text" value="${esc(l.channel || "")}" /></td>
          <td><select class="table-edit-select" data-lead-field="status">${optionTags(LEAD_STATUS_OPTIONS, l.status || "Contactado")}</select></td>
          <td><input class="table-edit-input" data-lead-field="value" type="number" min="0" step="0.01" value="${esc(num(l.value, 0))}" /></td>
          <td><input class="table-edit-input" data-lead-field="owner" type="text" value="${esc(l.owner || "")}" /></td>
          <td><input class="table-edit-input" data-lead-field="nextAction" type="date" value="${esc(l.nextAction || plusDays(3))}" /></td>
          <td>${i.get(l.id) || 0}</td>
          <td>
            <div class="inline-actions">
              <button class="mini-btn whatsapp" type="button" data-lead-save="${esc(l.id)}">Guardar</button>
              <button class="mini-btn" type="button" data-lead-cancel="${esc(l.id)}">Cancelar</button>
            </div>
          </td>
        </tr>`;
      }
      return `<tr><td>${esc(l.name)}</td><td>${esc(l.channel)}</td><td>${esc(l.status)}</td><td>${fmtMoney(l.value)}</td><td>${esc(l.owner)}</td><td>${fmtDate(l.nextAction)}</td><td>${i.get(l.id) || 0}</td><td><div class="inline-actions"><button class="mini-btn" type="button" data-lead-edit="${esc(l.id)}"${canLeadEdit ? "" : " disabled"}>Editar</button>${deleteBtn("lead", l.id)}</div></td></tr>`;
    }).join(""));
  }

  function conversionPct() {
    const won = S.db.leads.filter((l) => l.status === "Cliente ganado").length;
    const lost = Math.max(S.db.lostDeals.length, S.db.leads.filter((l) => l.status === "No concretado").length);
    return won + lost > 0 ? (won / (won + lost)) * 100 : 0;
  }
  function renderLostDeals() {
    const lmap = new Map(S.db.leads.map((l) => [l.id, l]));
    const rsn = new Map();
    S.db.lostDeals.forEach((x) => rsn.set(x.reason, (rsn.get(x.reason) || 0) + num(x.value)));
    bars("lostReasonBars", [...rsn.entries()].map(([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value), fmtMoney);
    setText("conversionDetail", `${fmtNum(conversionPct(), 1)}%`);
    setHTML("lostDealsBody", S.db.lostDeals.slice(0, VIEW.rows).map((x) => `<tr><td>${esc(lmap.get(x.leadId)?.name || "Lead eliminado")}</td><td>${esc(x.reason)}</td><td>${fmtMoney(x.value)}</td><td>${fmtDate(x.date)}</td><td>${esc(x.notes || "-")}</td><td>${deleteBtn("lostDeal", x.id)}</td></tr>`).join(""));
  }

  function renderChurn() {
    const lost = new Set(S.db.churn.map((x) => x.clientId));
    const risk = S.db.clients.filter((c) => !lost.has(c.id)).map((c) => ({ c, d: daysSince(c.lastPurchase) })).filter((x) => x.d >= 60).sort((a, b) => b.d - a.d).slice(0, VIEW.list);
    setHTML("riskClientsList", risk.length ? risk.map((x) => {
      const msg = buildMessage("Hola {cliente}, notamos {dias_sin_compra} dias sin compra. Podemos ayudarte con una oferta especial hoy.", x.c);
      return `<li><span class="priority-tag warn">Riesgo</span>${esc(x.c.name)}: ${x.d} dias sin compra.<div class="inline-actions">${waClientBtn(x.c, msg)}</div></li>`;
    }).join("") : "<li>Sin clientes en riesgo critico.</li>");
    const cMap = new Map(S.db.clients.map((c) => [c.id, c]));
    setHTML("churnBody", S.db.churn.slice(0, VIEW.rows).map((x) => `<tr><td>${esc(cMap.get(x.clientId)?.name || "Cliente eliminado")}</td><td>${esc(x.reason)}</td><td>${fmtDate(x.date)}</td><td>${esc(x.strategy)}</td><td><span class="badge warn">${esc(x.status || "En recuperacion")}</span></td><td>${deleteBtn("churn", x.id)}</td></tr>`).join(""));
  }

  function renderSuppliers() {
    bars("supplierCostBars", S.db.suppliers.map((s) => ({ label: s.name, value: supplierIndex(s) })).sort((a, b) => b.value - a.value), (v) => fmtNum(v, 2));
    setHTML("suppliersBody", S.db.suppliers.slice(0, VIEW.rows).map((s) => `<tr><td>${esc(s.name)}</td><td>${esc(s.type)}</td><td>${esc(s.city)}</td><td>${fmtNum(s.quality, 1)}</td><td>${fmtNum(s.compliance, 1)}</td><td>${fmtNum(s.price, 1)}</td><td>${fmtNum(supplierIndex(s), 2)}</td><td>${fmtMoney(s.spend)}</td><td>${deleteBtn("supplier", s.id)}</td></tr>`).join(""));
  }

  function renderSatisfaction() {
    const y = S.db.surveys;
    setHTML("satisfactionInsights", `<li>NPS promedio: ${fmtNum(avg(y.map((s) => s.nps)), 1)}.</li><li>Satisfaccion promedio: ${fmtNum(avg(y.map((s) => s.score)), 1)} / 10.</li><li>Tasa de resolucion: ${fmtNum(y.length ? (y.filter((s) => s.resolved).length / y.length) * 100 : 0, 1)}%.</li><li>Tiempo medio de respuesta: ${fmtNum(avg(y.map((s) => s.responseHours)), 1)} horas.</li><li>Quejas abiertas: ${y.filter((s) => s.complaint && !s.resolved).length}.</li>`);
    const cMap = new Map(S.db.clients.map((c) => [c.id, c]));
    setHTML("surveysBody", y.slice(0, VIEW.rows).map((s) => `<tr><td>${esc(cMap.get(s.clientId)?.name || "Cliente eliminado")}</td><td>${fmtDate(s.date)}</td><td>${fmtNum(s.nps, 1)}</td><td>${fmtNum(s.score, 1)}</td><td>${esc(s.complaint || "-")}</td><td>${fmtNum(s.responseHours, 1)} h</td><td><span class="badge ${s.resolved ? "ok" : "warn"}">${s.resolved ? "Si" : "No"}</span></td><td>${deleteBtn("survey", s.id)}</td></tr>`).join(""));
  }

  function fill(id, list, ph, map) {
    const el = $(id); if (!el) return;
    const cur = el.value;
    const items = list.slice(0, VIEW.opts);
    el.innerHTML = `<option value="">${esc(ph)}</option>${items.map((x) => { const o = map(x); return `<option value="${esc(o.v)}">${esc(o.l)}</option>`; }).join("")}`;
    if (items.some((x) => String(map(x).v) === cur)) el.value = cur;
  }
  function selectors() {
    fill("saleClient", S.db.clients, "Selecciona cliente", (c) => ({ v: c.id, l: `${c.name} (${c.segment})` }));
    fill("saleProduct", S.db.products, "Selecciona producto", (p) => ({ v: p.id, l: `${p.name} - ${fmtMoney(p.retail)}` }));
    fill("scenarioProduct", S.db.products, "Selecciona producto", (p) => ({ v: p.id, l: `${p.name} (${fmtNum(p.presentation, 0)} g)` }));
    fill("moveItem", S.db.inventory, "Selecciona item inventario", (i) => ({ v: i.id, l: `${i.category} | ${i.batch} (${fmtNum(i.quantity, 1)} kg)` }));
    fill("priceProduct", S.db.products, "Selecciona producto", (p) => ({ v: p.id, l: p.name }));
    fill("interactionLead", S.db.leads, "Selecciona lead", (l) => ({ v: l.id, l: `${l.name} (${l.status})` }));
    fill("taskLead", S.db.leads.filter((l) => !["Cliente ganado", "No concretado"].includes(l.status)), "Sin lead asociado", (l) => ({ v: l.id, l: `${l.name} (${l.status})` }));
    fill("lostLead", S.db.leads.filter((l) => l.status !== "Cliente ganado"), "Selecciona lead", (l) => ({ v: l.id, l: `${l.name} (${l.status})` }));
    fill("churnClient", S.db.clients, "Selecciona cliente", (c) => ({ v: c.id, l: `${c.name} (${c.segment})` }));
    fill("surveyClient", S.db.clients, "Selecciona cliente", (c) => ({ v: c.id, l: c.name }));
    fill("waTemplateSelect", S.db.waTemplates, "Selecciona plantilla", (t) => ({ v: t.id, l: `${t.name} (${t.type})` }));
    fill("waWizardTemplate", S.db.waTemplates, "Selecciona plantilla", (t) => ({ v: t.id, l: `${t.name} (${t.type})` }));
    fill("waTestClient", S.db.clients.filter((c) => waDigits(c.phone)), "Selecciona contacto", (c) => ({ v: c.id, l: `${c.name} (${c.phone})` }));
    const scenarioSelect = $("scenarioProduct");
    if (scenarioSelect && !scenarioSelect.value && S.db.products[0]) scenarioSelect.value = S.db.products[0].id;
    const waTemplateSelect = $("waTemplateSelect");
    const audience = $("waAudience")?.value || "risk";
    if (waTemplateSelect && !waTemplateSelect.value) suggestTemplateByAudience(audience, false);
    else loadTemplateDraftById(waTemplateSelect?.value || "", false);
    const wizardSelect = $("waWizardTemplate");
    if (wizardSelect && !wizardSelect.value) {
      const audienceWizard = $("waWizardAudience")?.value || audience;
      const candidate = getAudienceTemplateCandidates(audienceWizard)[0];
      if (candidate?.id) wizardSelect.value = candidate.id;
    }
    syncSuggestedSalePrice();
  }

  function refresh() {
    selectors();
    renderDashboard();
    renderAdminUsersPanel();
    renderInventory();
    renderProducts();
    renderClients();
    renderProspects();
    renderLostDeals();
    renderChurn();
    renderSuppliers();
    renderSatisfaction();
    renderAutomation();
    renderQAPanels();
    renderTabCounts();
  }

  function setDefaults() {
    const d = {
      saleDate: todayISO(),
      invExpiry: plusDays(120),
      clientLastPurchase: todayISO(),
      leadNextAction: plusDays(3),
      taskDueDate: plusDays(1),
      lostDate: todayISO(),
      churnDate: todayISO(),
      supplierLastPurchase: todayISO(),
      surveyDate: todayISO(),
      waAudience: "risk",
      waTestPhone: DEFAULT_WA_TEST_PHONE,
      waReminderHours: "48",
      waClosureHours: "120",
      waCooldownDays: "14",
      waWindowStart: "8",
      waWindowEnd: "19",
      waMaxPerHour: "20",
      waABMinSample: "8",
      waSmartNoReplyHours: "18",
      waSmartEscalateHours: "48",
      waSmartEscalateOwner: "Coordinacion comercial",
      waWizardMode: "manual",
      waWizardStrategy: "lote_simple",
      scenarioUnits: "120",
      scenarioPriceDelta: "0",
      scenarioCostDelta: "0"
    };
    Object.entries(d).forEach(([k, v]) => { const x = $(k); if (x && !x.value) x.value = v; });
  }

  function pickFirstSelectable(id) {
    const el = $(id);
    if (!el || !Array.isArray(Array.from(el.options || []))) return "";
    const option = Array.from(el.options).find((opt) => String(opt.value || "").trim());
    if (!option) return "";
    el.value = option.value;
    return option.value;
  }

  function setValue(id, value) {
    const el = $(id);
    if (!el) return false;
    el.value = value;
    return true;
  }

  function formExampleHint(formId = "") {
    const hints = {
      saleForm: "Venta sugerida con cliente y producto activos.",
      inventoryForm: "Lote de cafe con stock y costos realistas.",
      movementForm: "Salida de kardex para validar trazabilidad.",
      productForm: "Producto con margen positivo para simulacion.",
      priceForm: "Cambio de precios para revisar impacto.",
      clientForm: "Cliente con telefono WA y datos completos.",
      leadForm: "Lead en gestion con valor comercial.",
      interactionForm: "Interaccion de seguimiento con recordatorio.",
      taskForm: "Tarea comercial con prioridad y vencimiento.",
      lostDealForm: "Registro de no concretada con motivo y valor.",
      churnForm: "Cliente en riesgo con estrategia de recuperacion.",
      supplierForm: "Proveedor con scoring de calidad/costo.",
      surveyForm: "Encuesta postventa para NPS y quejas.",
      waSettingsForm: "Configuracion base de canal y autoenvio.",
      waTemplateForm: "Plantilla lista con variables dinamicas.",
      waCampaignForm: "Campana preparada para audiencia objetivo.",
      waWizardForm: "Asistente guiado para lanzar campana en 3 clics.",
      waAutomationForm: "Reglas de autopilot y compliance estandar."
    };
    return hints[formId] || "Autocompleta un ejemplo para test rapido.";
  }

  function mountFormExampleButtons() {
    // Modo operativo: no se inyectan atajos de ejemplo/demo en formularios.
    return;
    Object.keys(FORM_LABEL).forEach((formId) => {
      const form = $(formId);
      if (!form) return;
      if (form.querySelector(`[data-fill-example="${formId}"]`)) return;
      const row = document.createElement("div");
      row.className = "inline-actions form-example-row";
      if (form.classList.contains("form-grid")) row.classList.add("full");
      row.innerHTML = `
        <button class="mini-btn" type="button" data-fill-example="${formId}">Cargar ejemplo</button>
        <span class="form-example-note">${esc(formExampleHint(formId))}</span>
      `;
      form.prepend(row);
    });
  }

  function applyFormExample(formId = "") {
    // Modo operativo: deshabilitado para evitar cargas de datos de prueba.
    return false;
    const code = String(formId || "").trim();
    if (!code) return false;
    const stamp = new Date();
    const stampId = `${String(stamp.getHours()).padStart(2, "0")}${String(stamp.getMinutes()).padStart(2, "0")}${String(stamp.getSeconds()).padStart(2, "0")}`;
    const firstValue = (id) => {
      const el = $(id);
      if (!el) return "";
      const opt = Array.from(el.options || []).find((x) => String(x.value || "").trim());
      return opt ? String(opt.value) : "";
    };
    const firstClientId = firstValue("saleClient") || firstValue("churnClient") || firstValue("surveyClient");
    const firstProductId = firstValue("saleProduct") || firstValue("priceProduct") || firstValue("scenarioProduct");
    const firstLeadId = firstValue("interactionLead") || firstValue("lostLead") || firstValue("taskLead");

    if (code === "saleForm") {
      if (!firstClientId || !firstProductId) return toast("Necesitas al menos 1 cliente y 1 producto para ejemplo de venta", "warn"), false;
      setValue("saleQty", "18");
      syncSuggestedSalePrice();
      setValue("saleVendor", "Equipo Comercial");
      setValue("saleDate", todayISO());
      return true;
    }
    if (code === "inventoryForm") {
      setValue("invCategory", "Cafe verde");
      setValue("invOrigin", "Huila");
      setValue("invBatch", `L-EX-${stampId}`);
      setValue("invExpiry", plusDays(160));
      setValue("invQty", "320");
      setValue("invMin", "90");
      setValue("invCost", "29750");
      return true;
    }
    if (code === "movementForm") {
      const itemId = pickFirstSelectable("moveItem");
      if (!itemId) return toast("Primero crea inventario para probar kardex", "warn"), false;
      setValue("moveType", "salida");
      setValue("moveQty", "8.5");
      setValue("moveNote", "Salida demo QA");
      return true;
    }
    if (code === "productForm") {
      setValue("prodName", `Blend QA ${stampId}`);
      setValue("prodType", "Arabaica lavado");
      setValue("prodOrigin", "Narino");
      setValue("prodRoast", "Medio");
      setValue("prodPresentation", "250");
      setValue("prodCategory", "Cafe tostado");
      setValue("prodWholesale", "26500");
      setValue("prodRetail", "31200");
      setValue("prodVolume", "28900");
      setValue("prodCost", "18800");
      return true;
    }
    if (code === "priceForm") {
      const productId = pickFirstSelectable("priceProduct");
      if (!productId) return toast("No hay productos para ejemplo de precios", "warn"), false;
      const product = S.db.products.find((x) => x.id === productId);
      if (!product) return false;
      setValue("newWholesale", String(round(num(product.wholesale) * 1.04, 2)));
      setValue("newRetail", String(round(num(product.retail) * 1.05, 2)));
      setValue("newVolume", String(round(num(product.volume) * 1.03, 2)));
      return true;
    }
    if (code === "clientForm") {
      setValue("clientName", `Cliente QA ${stampId}`);
      setValue("clientSegment", "Mayorista");
      setValue("clientCity", "Bogota");
      setValue("clientRegion", "Cundinamarca");
      setValue("clientEmail", `qa.${stampId}@cafe-demo.com`);
      setValue("clientPhone", `57${Math.floor(3000000000 + Math.random() * 99999999)}`);
      setValue("clientTotal", "1800000");
      setValue("clientOrders", "9");
      setValue("clientLastPurchase", plusDays(-12));
      return true;
    }
    if (code === "leadForm") {
      setValue("leadName", `Lead QA ${stampId}`);
      setValue("leadChannel", "WhatsApp");
      setValue("leadSegment", "HORECA");
      setValue("leadStatus", "En negociacion");
      setValue("leadValue", "640000");
      setValue("leadOwner", "Equipo Comercial");
      setValue("leadNextAction", plusDays(2));
      setValue("leadNotes", "Prospecto con alto potencial para prueba de pipeline.");
      return true;
    }
    if (code === "interactionForm") {
      if (!firstLeadId) return toast("Necesitas al menos 1 lead para ejemplo de interaccion", "warn"), false;
      pickFirstSelectable("interactionLead");
      setValue("interactionType", "Llamada");
      setValue("interactionStatus", "Propuesta enviada");
      setValue("interactionReminder", plusDays(2));
      setValue("interactionNote", "Llamada de seguimiento con interes alto y pendiente de cierre.");
      return true;
    }
    if (code === "taskForm") {
      setValue("taskTitle", `Seguimiento QA ${stampId}`);
      setValue("taskOwner", "Asesor Comercial");
      setValue("taskPriority", "Alta");
      setValue("taskDueDate", plusDays(1));
      if (firstLeadId) pickFirstSelectable("taskLead");
      setValue("taskChannel", "WhatsApp");
      setValue("taskNotes", "Confirmar condiciones finales y fecha de cierre.");
      return true;
    }
    if (code === "lostDealForm") {
      if (!firstLeadId) return toast("Necesitas al menos 1 lead para ejemplo de no concretada", "warn"), false;
      pickFirstSelectable("lostLead");
      setValue("lostReason", "Precio");
      setValue("lostValue", "420000");
      setValue("lostDate", todayISO());
      setValue("lostNotes", "Cliente comparo contra competidor de menor precio.");
      return true;
    }
    if (code === "churnForm") {
      if (!firstClientId) return toast("Necesitas al menos 1 cliente para ejemplo de churn", "warn"), false;
      pickFirstSelectable("churnClient");
      setValue("churnReason", "Inactividad");
      setValue("churnDate", todayISO());
      setValue("churnStrategy", "Oferta reactivacion + visita comercial");
      return true;
    }
    if (code === "supplierForm") {
      setValue("supplierName", `Proveedor QA ${stampId}`);
      setValue("supplierType", "Productor de cafe");
      setValue("supplierCity", "Pereira");
      setValue("supplierQuality", "8.7");
      setValue("supplierCompliance", "8.9");
      setValue("supplierPrice", "7.6");
      setValue("supplierSpend", "6800000");
      setValue("supplierLastPurchase", plusDays(-7));
      return true;
    }
    if (code === "surveyForm") {
      if (!firstClientId) return toast("Necesitas al menos 1 cliente para ejemplo de encuesta", "warn"), false;
      pickFirstSelectable("surveyClient");
      setValue("surveyDate", todayISO());
      setValue("surveyNps", "8");
      setValue("surveyScore", "9");
      setValue("surveyResponse", "5");
      setValue("surveyResolved", "true");
      setValue("surveyComplaint", "Entrega parcialmente tardia, ya corregida.");
      return true;
    }
    if (code === "waSettingsForm") {
      setValue("waProvider", "wa_link");
      setValue("waBusinessPhone", WHATSAPP_BUSINESS_PHONE);
      setValue("waPhoneNumberId", "");
      setValue("waAccessToken", "");
      if ($("waAutoSend")) $("waAutoSend").checked = false;
      renderWAFlowHints(true);
      return true;
    }
    if (code === "waTemplateForm") {
      setValue("waTemplateName", `Plantilla QA ${stampId}`);
      setValue("waTemplateType", "reactivacion");
      setValue("waTemplateBody", "Hola {cliente}, te contactamos desde CRM Cafe para reactivar tu compra. Llevas {dias_sin_compra} dias sin pedido. Te comparto oferta hoy?");
      return true;
    }
    if (code === "waCampaignForm") {
      setValue("waAudience", "risk");
      if (!pickFirstSelectable("waTemplateSelect")) return toast("Crea una plantilla para cargar ejemplo de campana", "warn"), false;
      const tpl = S.db.waTemplates.find((x) => x.id === ($("waTemplateSelect")?.value || ""));
      setValue("waTemplateDraft", tpl?.body || "Hola {cliente}, tenemos propuesta especial para tu segmento {segmento}. Te la envio?");
      renderWAFlowHints(true);
      return true;
    }
    if (code === "waWizardForm") {
      setValue("waWizardAudience", "risk");
      if (!pickFirstSelectable("waWizardTemplate")) return toast("Crea una plantilla para cargar ejemplo de asistente", "warn"), false;
      const tpl = S.db.waTemplates.find((x) => x.id === ($("waWizardTemplate")?.value || ""));
      setValue("waWizardMode", "manual");
      setValue("waWizardStrategy", "seguimiento_3_pasos");
      setValue("waWizardPreview", tpl?.body || "Hola {cliente}, te compartimos propuesta especial para reactivar tu compra.");
      renderWAWizard();
      return true;
    }
    if (code === "waAutomationForm") {
      if ($("waAutoPilotEnabled")) $("waAutoPilotEnabled").checked = true;
      if ($("waRuleRisk")) $("waRuleRisk").checked = true;
      if ($("waRuleInactive")) $("waRuleInactive").checked = true;
      if ($("waSequenceEnabled")) $("waSequenceEnabled").checked = true;
      if ($("waWebhookAutoReply")) $("waWebhookAutoReply").checked = true;
      if ($("waSmartEnabled")) $("waSmartEnabled").checked = true;
      if ($("waSmartKeywordReply")) $("waSmartKeywordReply").checked = true;
      if ($("waSmartEscalateTask")) $("waSmartEscalateTask").checked = true;
      if ($("waExcludeSunday")) $("waExcludeSunday").checked = true;
      if ($("waABEnabled")) $("waABEnabled").checked = true;
      if ($("waABAutoPromote")) $("waABAutoPromote").checked = true;
      setValue("waReminderHours", "36");
      setValue("waClosureHours", "108");
      setValue("waCooldownDays", "12");
      setValue("waSmartNoReplyHours", "20");
      setValue("waSmartEscalateHours", "54");
      setValue("waSmartEscalateOwner", "Coordinacion comercial");
      setValue("waSmartKeywordMap", "precio|precios => Hola {cliente}, te comparto la lista de precios vigente y opciones por volumen.\ncatalogo|portafolio => Claro {cliente}, te envio el catalogo actualizado.\npedido|orden => Perfecto {cliente}, te apoyo con la gestion de tu pedido hoy.");
      setValue("waSmartDefaultReply", "Gracias por escribirnos, {cliente}. En breve te responde un asesor.");
      setValue("waWindowStart", "8");
      setValue("waWindowEnd", "20");
      setValue("waMaxPerHour", "25");
      setValue("waABMinSample", "6");
      return true;
    }
    return false;
  }

  function seedQADemoData() {
    toast("Modo operativo activo: la carga de datos demo esta deshabilitada.", "warn");
    return;
    const nowMs = Date.now();
    const agoHoursISO = (hours) => new Date(nowMs - (hours * 3600000)).toISOString();
    const agoDaysISO = (days) => new Date(nowMs - (days * 86400000)).toISOString().slice(0, 10);
    const plusHoursISO = (hours) => new Date(nowMs + (hours * 3600000)).toISOString();
    const counters = {
      products: 0,
      inventory: 0,
      clients: 0,
      leads: 0,
      interactions: 0,
      tasks: 0,
      lostDeals: 0,
      churn: 0,
      suppliers: 0,
      surveys: 0,
      sales: 0,
      waMessages: 0,
      waQueue: 0,
      waAutomationLog: 0
    };

    const ensure = (arr, limitKey, matchFn, factory, counterKey) => {
      const found = arr.find(matchFn);
      if (found) return found;
      const item = factory();
      pushCap(arr, item, LIMIT[limitKey]);
      counters[counterKey] += 1;
      return item;
    };

    const p1 = ensure(
      S.db.products,
      "products",
      (x) => norm(x.name) === norm("Tostado Sierra QA"),
      () => ({
        id: uid("pro"),
        name: "Tostado Sierra QA",
        type: "Arabaica lavado",
        origin: "Huila",
        roast: "Medio",
        presentation: 250,
        category: "Cafe tostado",
        wholesale: 26800,
        retail: 31500,
        volume: 29100,
        cost: 18800,
        lastChange: agoDaysISO(1),
        createdAt: agoDaysISO(25),
        demoTag: "qa_product_1"
      }),
      "products"
    );
    const p2 = ensure(
      S.db.products,
      "products",
      (x) => norm(x.name) === norm("Molido Altura QA"),
      () => ({
        id: uid("pro"),
        name: "Molido Altura QA",
        type: "Blend regional",
        origin: "Caldas",
        roast: "Medio alto",
        presentation: 500,
        category: "Cafe molido",
        wholesale: 41200,
        retail: 46800,
        volume: 43900,
        cost: 29600,
        lastChange: agoDaysISO(2),
        createdAt: agoDaysISO(30),
        demoTag: "qa_product_2"
      }),
      "products"
    );
    const p3 = ensure(
      S.db.products,
      "products",
      (x) => norm(x.name) === norm("Cold Brew Base QA"),
      () => ({
        id: uid("pro"),
        name: "Cold Brew Base QA",
        type: "Extracto",
        origin: "Quindio",
        roast: "Frio",
        presentation: 1000,
        category: "Derivado",
        wholesale: 55900,
        retail: 61900,
        volume: 58500,
        cost: 39200,
        lastChange: agoDaysISO(3),
        createdAt: agoDaysISO(42),
        demoTag: "qa_product_3"
      }),
      "products"
    );

    ensure(
      S.db.inventory,
      "inventory",
      (x) => norm(x.batch) === norm("QA-L001"),
      () => ({
        id: uid("inv"),
        category: "Cafe tostado",
        origin: "Huila",
        batch: "QA-L001",
        expiryDate: plusDays(150),
        quantity: 420,
        min: 130,
        cost: 18600,
        createdAt: agoDaysISO(28),
        updatedAt: agoDaysISO(1),
        demoTag: "qa_inventory_1"
      }),
      "inventory"
    );
    ensure(
      S.db.inventory,
      "inventory",
      (x) => norm(x.batch) === norm("QA-L002"),
      () => ({
        id: uid("inv"),
        category: "Cafe molido",
        origin: "Caldas",
        batch: "QA-L002",
        expiryDate: plusDays(120),
        quantity: 260,
        min: 95,
        cost: 28200,
        createdAt: agoDaysISO(24),
        updatedAt: agoDaysISO(2),
        demoTag: "qa_inventory_2"
      }),
      "inventory"
    );
    ensure(
      S.db.inventory,
      "inventory",
      (x) => norm(x.batch) === norm("QA-L003"),
      () => ({
        id: uid("inv"),
        category: "Derivado",
        origin: "Quindio",
        batch: "QA-L003",
        expiryDate: plusDays(90),
        quantity: 110,
        min: 60,
        cost: 37400,
        createdAt: agoDaysISO(20),
        updatedAt: agoDaysISO(3),
        demoTag: "qa_inventory_3"
      }),
      "inventory"
    );

    const c1 = ensure(
      S.db.clients,
      "clients",
      (x) => norm(x.email) === norm("aurora.qa@cafe.com"),
      () => ({
        id: uid("cli"),
        name: "Cafe Aurora SAS",
        segment: "Mayorista",
        city: "Bogota",
        region: "Cundinamarca",
        email: "aurora.qa@cafe.com",
        phone: WHATSAPP_BUSINESS_PHONE,
        totalPurchases: 0,
        totalOrders: 0,
        lastPurchase: agoDaysISO(18),
        createdAt: agoDaysISO(120),
        status: "Activo",
        demoTag: "qa_client_1"
      }),
      "clients"
    );
    const c2 = ensure(
      S.db.clients,
      "clients",
      (x) => norm(x.email) === norm("mirador.qa@cafe.com"),
      () => ({
        id: uid("cli"),
        name: "Distribuidora Mirador",
        segment: "Minorista",
        city: "Medellin",
        region: "Antioquia",
        email: "mirador.qa@cafe.com",
        phone: DEFAULT_WA_TEST_PHONE,
        totalPurchases: 0,
        totalOrders: 0,
        lastPurchase: agoDaysISO(72),
        createdAt: agoDaysISO(140),
        status: "Activo",
        demoTag: "qa_client_2"
      }),
      "clients"
    );
    const c3 = ensure(
      S.db.clients,
      "clients",
      (x) => norm(x.email) === norm("grano.vivo.qa@cafe.com"),
      () => ({
        id: uid("cli"),
        name: "Tienda Grano Vivo",
        segment: "HORECA",
        city: "Cali",
        region: "Valle",
        email: "grano.vivo.qa@cafe.com",
        phone: "573001112233",
        totalPurchases: 0,
        totalOrders: 0,
        lastPurchase: agoDaysISO(35),
        createdAt: agoDaysISO(95),
        status: "Activo",
        demoTag: "qa_client_3"
      }),
      "clients"
    );
    const c4 = ensure(
      S.db.clients,
      "clients",
      (x) => norm(x.email) === norm("monteverde.qa@cafe.com"),
      () => ({
        id: uid("cli"),
        name: "Hotel Monteverde",
        segment: "Exportacion",
        city: "Santa Marta",
        region: "Magdalena",
        email: "monteverde.qa@cafe.com",
        phone: "573022334455",
        totalPurchases: 0,
        totalOrders: 0,
        lastPurchase: agoDaysISO(132),
        createdAt: agoDaysISO(200),
        status: "Inactivo",
        demoTag: "qa_client_4"
      }),
      "clients"
    );

    const lead1 = ensure(
      S.db.leads,
      "leads",
      (x) => norm(x.name) === norm("Lead Aurora QA"),
      () => ({
        id: uid("led"),
        name: "Lead Aurora QA",
        channel: "WhatsApp",
        segment: "Mayorista",
        status: "En negociacion",
        value: 850000,
        owner: "Laura Comercial",
        nextAction: plusDays(1),
        notes: "Solicita propuesta de suministro quincenal.",
        createdAt: agoDaysISO(6),
        demoTag: "qa_lead_1"
      }),
      "leads"
    );
    const lead2 = ensure(
      S.db.leads,
      "leads",
      (x) => norm(x.name) === norm("Lead Mirador QA"),
      () => ({
        id: uid("led"),
        name: "Lead Mirador QA",
        channel: "Correo",
        segment: "Minorista",
        status: "Propuesta enviada",
        value: 420000,
        owner: "Daniel Ventas",
        nextAction: plusDays(2),
        notes: "Pendiente confirmacion de volumen mensual.",
        createdAt: agoDaysISO(10),
        demoTag: "qa_lead_2"
      }),
      "leads"
    );
    ensure(
      S.db.leads,
      "leads",
      (x) => norm(x.name) === norm("Lead Monteverde QA"),
      () => ({
        id: uid("led"),
        name: "Lead Monteverde QA",
        channel: "Llamada",
        segment: "Exportacion",
        status: "No concretado",
        value: 510000,
        owner: "Paula B2B",
        nextAction: agoDaysISO(1),
        notes: "No avanzo por precio frente a competencia.",
        createdAt: agoDaysISO(16),
        demoTag: "qa_lead_3"
      }),
      "leads"
    );

    ensure(
      S.db.interactions,
      "interactions",
      (x) => x.demoTag === "qa_interaction_1",
      () => ({
        id: uid("int"),
        leadId: lead1.id,
        type: "Llamada",
        status: "En negociacion",
        reminder: plusDays(1),
        date: agoHoursISO(36),
        note: "Confirmo interes y envio de lista de precios.",
        demoTag: "qa_interaction_1"
      }),
      "interactions"
    );
    ensure(
      S.db.interactions,
      "interactions",
      (x) => x.demoTag === "qa_interaction_2",
      () => ({
        id: uid("int"),
        leadId: lead2.id,
        type: "Correo",
        status: "Propuesta enviada",
        reminder: plusDays(2),
        date: agoHoursISO(24),
        note: "Adjunta propuesta con condiciones de pago.",
        demoTag: "qa_interaction_2"
      }),
      "interactions"
    );

    ensure(
      S.db.tasks,
      "tasks",
      (x) => x.demoTag === "qa_task_1",
      () => ({
        id: uid("tsk"),
        title: "Llamar cierre Aurora",
        owner: "Laura Comercial",
        dueDate: plusDays(1),
        leadId: lead1.id,
        priority: "Alta",
        channel: "WhatsApp",
        notes: "Validar fecha de primer despacho.",
        status: "Pendiente",
        createdAt: agoHoursISO(20),
        completedAt: "",
        demoTag: "qa_task_1"
      }),
      "tasks"
    );
    ensure(
      S.db.tasks,
      "tasks",
      (x) => x.demoTag === "qa_task_2",
      () => ({
        id: uid("tsk"),
        title: "Seguimiento propuesta Mirador",
        owner: "Daniel Ventas",
        dueDate: plusDays(-1),
        leadId: lead2.id,
        priority: "Media",
        channel: "Correo",
        notes: "Actualizar condiciones por volumen.",
        status: "Pendiente",
        createdAt: agoHoursISO(40),
        completedAt: "",
        demoTag: "qa_task_2"
      }),
      "tasks"
    );

    ensure(
      S.db.lostDeals,
      "lostDeals",
      (x) => x.demoTag === "qa_lost_1",
      () => ({
        id: uid("lst"),
        leadId: lead2.id,
        reason: "Precio",
        value: 320000,
        date: agoDaysISO(4),
        notes: "Competidor ofrecio 8% menos.",
        createdAt: agoDaysISO(4),
        demoTag: "qa_lost_1"
      }),
      "lostDeals"
    );

    ensure(
      S.db.churn,
      "churn",
      (x) => x.demoTag === "qa_churn_1",
      () => ({
        id: uid("chr"),
        clientId: c4.id,
        reason: "Inactividad",
        date: agoDaysISO(3),
        strategy: "Oferta de reactivacion con visita comercial.",
        status: "En recuperacion",
        createdAt: agoDaysISO(3),
        demoTag: "qa_churn_1"
      }),
      "churn"
    );

    ensure(
      S.db.suppliers,
      "suppliers",
      (x) => norm(x.name) === norm("Cooperativa QA Norte"),
      () => ({
        id: uid("sup"),
        name: "Cooperativa QA Norte",
        type: "Productor de cafe",
        city: "Manizales",
        quality: 8.9,
        compliance: 8.5,
        price: 7.8,
        spend: 9200000,
        lastPurchase: agoDaysISO(9),
        createdAt: agoDaysISO(120),
        demoTag: "qa_supplier_1"
      }),
      "suppliers"
    );
    ensure(
      S.db.suppliers,
      "suppliers",
      (x) => norm(x.name) === norm("Insumos QA Empaques"),
      () => ({
        id: uid("sup"),
        name: "Insumos QA Empaques",
        type: "Empaques",
        city: "Bogota",
        quality: 7.9,
        compliance: 8.2,
        price: 8.7,
        spend: 4100000,
        lastPurchase: agoDaysISO(12),
        createdAt: agoDaysISO(90),
        demoTag: "qa_supplier_2"
      }),
      "suppliers"
    );

    ensure(
      S.db.surveys,
      "surveys",
      (x) => x.demoTag === "qa_survey_1",
      () => ({
        id: uid("srv"),
        clientId: c1.id,
        date: agoDaysISO(2),
        nps: 9,
        score: 9,
        responseHours: 3,
        resolved: true,
        complaint: "",
        createdAt: agoDaysISO(2),
        demoTag: "qa_survey_1"
      }),
      "surveys"
    );
    ensure(
      S.db.surveys,
      "surveys",
      (x) => x.demoTag === "qa_survey_2",
      () => ({
        id: uid("srv"),
        clientId: c2.id,
        date: agoDaysISO(1),
        nps: 6,
        score: 7,
        responseHours: 15,
        resolved: false,
        complaint: "Demora en confirmacion del pedido.",
        createdAt: agoDaysISO(1),
        demoTag: "qa_survey_2"
      }),
      "surveys"
    );

    [
      { key: "qa_sale_1", client: c1, product: p1, qty: 24, unit: 31500, vendor: "Laura Comercial", days: 6 },
      { key: "qa_sale_2", client: c2, product: p2, qty: 11, unit: 46800, vendor: "Daniel Ventas", days: 14 },
      { key: "qa_sale_3", client: c3, product: p3, qty: 6, unit: 61900, vendor: "Paula B2B", days: 27 }
    ].forEach((sale) => {
      ensure(
        S.db.sales,
        "sales",
        (x) => x.demoTag === sale.key,
        () => {
          const date = agoDaysISO(sale.days);
          const total = round(sale.qty * sale.unit, 2);
          const costTotal = round(sale.qty * num(sale.product.cost), 2);
          const profit = round(total - costTotal, 2);
          sale.client.totalPurchases = round(num(sale.client.totalPurchases) + total, 2);
          sale.client.totalOrders = Math.floor(num(sale.client.totalOrders) + 1);
          if (!sale.client.lastPurchase || sale.client.lastPurchase < date) sale.client.lastPurchase = date;
          return {
            id: uid("sal"),
            clientId: sale.client.id,
            productId: sale.product.id,
            quantity: sale.qty,
            unitPrice: sale.unit,
            vendor: sale.vendor,
            date,
            total,
            costTotal,
            profit,
            createdAt: agoHoursISO(sale.days * 24),
            demoTag: sale.key
          };
        },
        "sales"
      );
    });

    if (!S.db.waMessages.some((x) => x.demoTag === "qa_wam_opened")) {
      recordWAMessage({
        at: agoHoursISO(18),
        clientId: c1.id,
        to: waDigits(c1.phone),
        provider: "wa_link",
        status: "opened",
        templateName: "Reactivacion base",
        audience: "risk",
        message: "Hola Cafe Aurora SAS, tenemos propuesta especial para reactivar pedidos.",
        sequenceId: "qa_seq_1",
        sequenceStep: 1,
        source: "automation",
        demoTag: "qa_wam_opened"
      });
      counters.waMessages += 1;
    }
    if (!S.db.waMessages.some((x) => x.demoTag === "qa_wam_sent")) {
      recordWAMessage({
        at: agoHoursISO(14),
        sentAt: agoHoursISO(14),
        clientId: c2.id,
        to: waDigits(c2.phone),
        provider: "meta_cloud",
        status: "sent",
        templateName: "Upsell premium",
        audience: "class_a",
        message: "Hola Distribuidora Mirador, te compartimos upsell premium disponible esta semana.",
        source: "campaign",
        demoTag: "qa_wam_sent"
      });
      counters.waMessages += 1;
    }
    if (!S.db.waMessages.some((x) => x.demoTag === "qa_wam_read")) {
      recordWAMessage({
        at: agoHoursISO(11),
        sentAt: agoHoursISO(11),
        readAt: agoHoursISO(8),
        clientId: c3.id,
        to: waDigits(c3.phone),
        provider: "meta_cloud",
        status: "read",
        templateName: "Postventa NPS",
        audience: "active",
        message: "Hola Tienda Grano Vivo, gracias por tu compra. Quedamos atentos.",
        source: "campaign",
        demoTag: "qa_wam_read"
      });
      counters.waMessages += 1;
    }
    if (!S.db.waMessages.some((x) => x.demoTag === "qa_wam_reply")) {
      recordWAMessage({
        at: agoHoursISO(9),
        sentAt: agoHoursISO(9),
        readAt: agoHoursISO(7),
        repliedAt: agoHoursISO(6),
        clientId: c2.id,
        to: waDigits(c2.phone),
        provider: "meta_cloud",
        status: "replied",
        templateName: "Reactivacion base",
        audience: "risk",
        message: "Perfecto, enviame por favor el detalle y cerramos hoy.",
        source: "webhook",
        demoTag: "qa_wam_reply"
      });
      counters.waMessages += 1;
    }
    if (!S.db.waMessages.some((x) => x.demoTag === "qa_wam_failed")) {
      recordWAMessage({
        at: agoHoursISO(5),
        clientId: c4.id,
        to: waDigits(c4.phone),
        provider: "meta_cloud",
        status: "failed",
        templateName: "Cobranza cordial",
        audience: "inactive",
        message: "No fue posible completar el envio por token expirado.",
        error: "Token de API expirado",
        source: "automation",
        demoTag: "qa_wam_failed"
      });
      counters.waMessages += 1;
    }

    ensure(
      S.db.waQueue,
      "waQueue",
      (x) => x.demoTag === "qa_waq_1",
      () => ({
        id: uid("waq"),
        sequenceId: "qa_seq_1",
        step: 2,
        clientId: c1.id,
        audience: "risk",
        ruleType: "evento_riesgo",
        templateId: "",
        templateName: "Seguimiento QA",
        templateBody: "",
        message: "Hola Cafe Aurora SAS, seguimos atentos para apoyar tu siguiente compra.",
        dueAt: plusHoursISO(4),
        status: "pending",
        createdAt: agoHoursISO(2),
        abKey: "",
        variantId: "",
        demoTag: "qa_waq_1"
      }),
      "waQueue"
    );
    ensure(
      S.db.waQueue,
      "waQueue",
      (x) => x.demoTag === "qa_waq_2",
      () => ({
        id: uid("waq"),
        sequenceId: "qa_seq_2",
        step: 1,
        clientId: c2.id,
        audience: "class_a",
        ruleType: "evento_riesgo",
        templateId: "",
        templateName: "Upsell premium",
        templateBody: "",
        message: "Hola Distribuidora Mirador, tenemos nuevo lote premium disponible.",
        dueAt: agoHoursISO(6),
        status: "sent",
        sentAt: agoHoursISO(6),
        createdAt: agoHoursISO(7),
        abKey: "",
        variantId: "",
        demoTag: "qa_waq_2"
      }),
      "waQueue"
    );

    const qaAutoLogs = [
      { key: "qa_walog_1", action: "Regla automatica", detail: "[QA] Cliente en riesgo agregado a cola.", level: "info", at: agoHoursISO(7) },
      { key: "qa_walog_2", action: "Despacho automatico", detail: "[QA] Mensaje enviado a Distribuidora Mirador.", level: "ok", at: agoHoursISO(6) },
      { key: "qa_walog_3", action: "Respuesta detectada", detail: "[QA] Cliente respondio y secuencia se pauso.", level: "ok", at: agoHoursISO(5) }
    ];
    qaAutoLogs.forEach((row) => {
      ensure(
        S.db.waAutomationLog,
        "waAutomationLog",
        (x) => x.demoTag === row.key,
        () => ({
          id: uid("waa"),
          at: row.at,
          action: row.action,
          detail: row.detail,
          level: row.level,
          demoTag: row.key
        }),
        "waAutomationLog"
      );
    });

    refreshClientStatuses();
    logAudit("Carga demo QA", "Se cargaron ejemplos para todas las pestanas y mini-pestanas.", "info");
    save();
    refresh();
    const totalAdded = Object.values(counters).reduce((acc, n) => acc + n, 0);
    if (!totalAdded) {
      toast("Demo QA ya estaba cargado. No se duplicaron registros.", "info");
      return;
    }
    const detail = `+${counters.products} prod, +${counters.clients} clientes, +${counters.leads} leads, +${counters.sales} ventas, +${counters.waMessages} WA`;
    toast(`Demo QA cargado: ${detail}.`, "ok");
  }

  function renderScenarioResult() {
    if (!S.scenario) {
      setHTML("scenarioResult", "<li>Simula precio y costo para estimar utilidad esperada y margen.</li>");
      return;
    }

    const product = S.db.products.find((p) => p.id === S.scenario.productId);
    if (!product) {
      setHTML("scenarioResult", "<li>El producto del escenario ya no existe. Crea una nueva simulacion.</li>");
      return;
    }

    const deltaProfit = round(S.scenario.simProfit - S.scenario.baseProfit, 2);
    const deltaRevenue = round(S.scenario.simRevenue - S.scenario.baseRevenue, 2);
    const deltaCls = deltaProfit >= 0 ? "ok" : "danger";

    setHTML("scenarioResult", [
      `<li><span class="priority-tag ${deltaCls}">Utilidad</span>${fmtMoney(S.scenario.baseProfit)} -> ${fmtMoney(S.scenario.simProfit)} (${deltaProfit >= 0 ? "+" : ""}${fmtMoney(deltaProfit)}).</li>`,
      `<li><span class="priority-tag">Ingresos</span>${fmtMoney(S.scenario.baseRevenue)} -> ${fmtMoney(S.scenario.simRevenue)} (${deltaRevenue >= 0 ? "+" : ""}${fmtMoney(deltaRevenue)}).</li>`,
      `<li><span class="priority-tag">Margen</span>${fmtNum(S.scenario.baseMargin, 1)}% -> ${fmtNum(S.scenario.simMargin, 1)}%.</li>`,
      `<li><span class="priority-tag">Punto equilibrio</span>Precio minimo sugerido por unidad: ${fmtMoney(S.scenario.breakEvenPrice)}.</li>`,
      `<li><span class="priority-tag">Producto</span>${esc(product.name)} | ${S.scenario.units} unidades simuladas.</li>`
    ].join(""));
  }

  function runScenario() {
    const productId = $("scenarioProduct")?.value || "";
    const units = Math.floor(num($("scenarioUnits")?.value, 0));
    const priceDelta = num($("scenarioPriceDelta")?.value, 0);
    const costDelta = num($("scenarioCostDelta")?.value, 0);
    const product = S.db.products.find((p) => p.id === productId);

    if (!product) return toast("Selecciona un producto para simular", "error");
    if (!Number.isInteger(units) || units <= 0) return toast("Unidades invalidas para simulacion", "error");

    const basePrice = round(num(product.retail), 2);
    const baseCost = round(num(product.cost), 2);
    if (basePrice <= 0 || baseCost <= 0) return toast("El producto necesita precio y costo validos", "error");

    const newPrice = round(basePrice * (1 + (priceDelta / 100)), 2);
    const newCost = round(baseCost * (1 + (costDelta / 100)), 2);
    if (newPrice <= 0 || newCost <= 0) return toast("El escenario genera precio o costo no validos", "error");

    const baseRevenue = round(basePrice * units, 2);
    const simRevenue = round(newPrice * units, 2);
    const baseProfit = round((basePrice - baseCost) * units, 2);
    const simProfit = round((newPrice - newCost) * units, 2);
    const baseMargin = baseRevenue > 0 ? (baseProfit / baseRevenue) * 100 : 0;
    const simMargin = simRevenue > 0 ? (simProfit / simRevenue) * 100 : 0;

    S.scenario = {
      productId,
      units,
      priceDelta,
      costDelta,
      baseRevenue,
      simRevenue,
      baseProfit,
      simProfit,
      baseMargin,
      simMargin,
      breakEvenPrice: round(newCost, 2)
    };

    renderScenarioResult();
    logAudit("Escenario financiero", `${product.name} | ${units} und | precio ${priceDelta}% | costo ${costDelta}%`, "info");
  }

  function providerLabel(provider) {
    return provider === "meta_cloud" ? "Meta Cloud API" : "wa.me";
  }

  function normalizeWAStatus(status = "") {
    const key = String(status || "").trim().toLowerCase();
    return WA_STATUS_ORDER[key] !== undefined ? key : "queued";
  }

  function ensureWATimeline(log, source = "system") {
    if (!log || typeof log !== "object") return;
    if (!Array.isArray(log.timeline)) log.timeline = [];
    if (log.timeline.length > 0) return;
    log.timeline.push({
      status: normalizeWAStatus(log.status || "queued"),
      at: log.at || nowISO(),
      source: source || log.source || "system",
      note: ""
    });
  }

  function hydrateWAMessage(log) {
    if (!log || typeof log !== "object") return log;
    log.status = normalizeWAStatus(log.status || "queued");
    log.at = log.at || nowISO();
    log.source = log.source || "";
    log.statusSource = log.statusSource || log.source || "system";
    log.statusUpdatedAt = log.statusUpdatedAt || log.at;
    ensureWATimeline(log, log.source || "system");

    if ((log.status === "sent" || log.status === "read" || log.status === "replied") && !log.sentAt) {
      log.sentAt = log.at;
    }
    if (log.status === "opened" && !log.openedAt) {
      log.openedAt = log.at;
    }
    if ((log.status === "read" || log.status === "replied") && !log.readAt) {
      log.readAt = log.repliedAt || log.at;
    }
    if (log.status === "replied" && !log.repliedAt) {
      log.repliedAt = log.readAt || log.sentAt || log.at;
    }
    if (log.status === "failed" && !log.failedAt) {
      log.failedAt = log.at;
    }
    if (log.status === "canceled" && !log.canceledAt) {
      log.canceledAt = log.at;
    }
    return log;
  }

  function setWAMessageStatus(log, nextStatus, source = "system", note = "") {
    if (!log || typeof log !== "object") return false;
    hydrateWAMessage(log);
    const current = normalizeWAStatus(log.status || "queued");
    const next = normalizeWAStatus(nextStatus || current);
    const currentRank = WA_STATUS_ORDER[current] ?? 0;
    const nextRank = WA_STATUS_ORDER[next] ?? 0;
    const currentTerminal = current === "failed" || current === "canceled";
    const nextTerminal = next === "failed" || next === "canceled";
    if (!nextTerminal && !currentTerminal && nextRank < currentRank) return false;
    if (current === next && next !== "replied") return false;

    const stamp = nowISO();
    log.status = next;
    log.statusSource = source || "system";
    log.statusUpdatedAt = stamp;
    ensureWATimeline(log, source || "system");
    const last = log.timeline[log.timeline.length - 1];
    if (!last || last.status !== next) {
      log.timeline.push({
        status: next,
        at: stamp,
        source: source || "system",
        note: String(note || "").trim()
      });
    }

    if ((next === "sent" || next === "read" || next === "replied") && !log.sentAt) {
      log.sentAt = stamp;
    }
    if (next === "opened") {
      log.openedAt = log.openedAt || stamp;
    }
    if (next === "read") {
      log.readAt = log.readAt || stamp;
    }
    if (next === "replied") {
      log.readAt = log.readAt || stamp;
      log.repliedAt = log.repliedAt || stamp;
    }
    if (next === "failed") {
      log.failedAt = stamp;
    }
    if (next === "canceled") {
      log.canceledAt = stamp;
    }
    return true;
  }

  function waStatusLabel(status = "") {
    const key = normalizeWAStatus(status || "queued");
    const labels = {
      pending: "Pendiente",
      queued: "En cola",
      opened: "Abierto en WA",
      sent: "Enviado",
      read: "Leido",
      failed: "Fallido",
      replied: "Respondido",
      canceled: "Cancelado"
    };
    return labels[key] || status || "-";
  }

  function formatWAErrorMessage(raw = "") {
    const msg = String(raw || "").trim();
    const low = msg.toLowerCase();
    if (!msg) return "Error desconocido en WhatsApp.";
    if (low.includes("#131030") || low.includes("allowed list")) {
      return "Meta Cloud esta en modo prueba: agrega este numero en Meta > WhatsApp > Numeros de prueba.";
    }
    if (low.includes("unsupported post request") || low.includes("object with id")) {
      return "Phone Number ID invalido o sin permisos. Usa el ID numerico real del numero en Meta.";
    }
    if (low.includes("permissions") || low.includes("whatsapp_business_messaging")) {
      return "El token no tiene permisos de WhatsApp Business Messaging/Management.";
    }
    if (low.includes("expired") && low.includes("token")) {
      return "Token de acceso vencido. Genera uno nuevo y guardalo en Paso 1.";
    }
    return msg;
  }

  function syncWAProviderUI(provider = "wa_link") {
    const needsMeta = provider === "meta_cloud";
    ["waPhoneNumberId", "waAccessToken"].forEach((id) => {
      const input = $(id);
      if (!input) return;
      input.required = needsMeta;
    });
    $$(".wa-meta-field").forEach((el) => { el.hidden = !needsMeta; });
  }

  function renderWAFlowHints(useInputs = false) {
    const saved = getWASettings();
    const rawProvider = useInputs ? String($("waProvider")?.value || saved.provider).trim() : saved.provider;
    const provider = rawProvider === "meta_cloud" ? "meta_cloud" : "wa_link";
    const autoSend = useInputs ? Boolean($("waAutoSend")?.checked) : Boolean(saved.autoSend);
    syncWAProviderUI(provider);

    let modeHint = "";
    let providerHelp = "";
    let autoHelp = "";
    let campaignHelp = "";

    if (provider === "meta_cloud") {
      providerHelp = "Meta Cloud API envia desde backend y actualiza estados reales por webhook (sent/read/replied).";
      if (autoSend) {
        modeHint = "Modo actual: Meta Cloud API + autoenvio activo. Al preparar audiencia, el CRM envia el lote automaticamente.";
        autoHelp = "Autoenvio activo: no necesitas boton extra y el seguimiento llega automaticamente por webhook.";
        campaignHelp = "Flujo rapido: solo usa '1) Preparar audiencia' y el lote sale de inmediato.";
      } else {
        modeHint = "Modo actual: Meta Cloud API + envio manual. Primero prepara audiencia y luego pulsa '2) Enviar lote manual'.";
        autoHelp = "Si activas autoenvio, el CRM enviara automaticamente al preparar audiencia y trazara respuestas en tiempo real.";
        campaignHelp = "Flujo manual: Paso 1 prepara audiencia. Paso 2 pulsa 'Enviar lote manual'.";
      }
    } else {
      providerHelp = "wa.me es el modo simple para operar rapido: abre WhatsApp Web con el mensaje listo.";
      if (autoSend) {
        modeHint = "Modo actual: wa.me + autoenvio en CRM. Se abrira WhatsApp Web por contacto para confirmacion final.";
        autoHelp = "Con wa.me el CRM automatiza la apertura, pero el envio final se confirma en WhatsApp Web.";
        campaignHelp = "Flujo asistido: prepara audiencia y el CRM abrira WhatsApp Web automaticamente.";
      } else {
        modeHint = "Modo actual: wa.me + envio manual por lote. Ideal para revisar antes de enviar.";
        autoHelp = "Activa autoenvio si quieres que se abra WhatsApp Web al preparar audiencia.";
        campaignHelp = "Flujo manual: Paso 1 prepara audiencia. Paso 2 pulsa 'Enviar lote manual'.";
      }
    }

    setText("waModeHint", modeHint);
    setText("waProviderHelp", providerHelp);
    setText("waAutoSendHelp", autoHelp);
    setText("waCampaignHelp", campaignHelp);
  }

  function getWASettings() {
    return normalizeWAIntegration(S.db.integrations?.whatsapp || defaultWAIntegration());
  }

  function applyWASettingsToUI() {
    const cfg = getWASettings();
    const phoneLabel = cfg.businessPhone.startsWith("57") && cfg.businessPhone.length >= 12
      ? `+57 ${cfg.businessPhone.slice(2, 5)} ${cfg.businessPhone.slice(5)}`
      : `+${cfg.businessPhone}`;
    if ($("waProvider")) $("waProvider").value = cfg.provider;
    if ($("waBusinessPhone")) $("waBusinessPhone").value = cfg.businessPhone;
    if ($("waPhoneNumberId")) $("waPhoneNumberId").value = cfg.phoneNumberId;
    if ($("waAccessToken")) $("waAccessToken").value = cfg.accessToken;
    if ($("waAutoSend")) $("waAutoSend").checked = Boolean(cfg.autoSend);
    syncWAProviderUI(cfg.provider);
    applyWAAutomationToUI();
    renderWAFlowHints(false);
    setText("waBusinessLabel", `WA negocio: ${phoneLabel}`);
  }

  function saveWASettingsFromUI() {
    const provider = ($("waProvider")?.value || "wa_link").trim();
    const businessPhone = waDigits($("waBusinessPhone")?.value || "");
    const phoneNumberId = String($("waPhoneNumberId")?.value || "").trim();
    const accessToken = String($("waAccessToken")?.value || "").trim();
    const autoSend = Boolean($("waAutoSend")?.checked);

    if (!businessPhone) {
      toast("Ingresa un telefono de negocio valido", "error");
      return false;
    }
    if (provider === "meta_cloud" && (!phoneNumberId || !accessToken)) {
      toast("Para Meta Cloud API debes completar Phone Number ID y Access Token", "error");
      return false;
    }
    if (provider === "meta_cloud") {
      const phoneIdDigitsOnly = /^\d+$/.test(phoneNumberId);
      const looksLikePhone = /[+\s()\-]/.test(phoneNumberId) || phoneNumberId.length < 12;
      if (/^1555\d{7,}$/.test(phoneNumberId)) {
        toast("Ese valor parece un numero de telefono. En 'Phone Number ID' debes pegar el ID de Meta (ej: 1045464288646318).", "error");
        return false;
      }
      if (!phoneIdDigitsOnly || looksLikePhone) {
        toast("Phone Number ID invalido. Usa el 'Identificador de numero de telefono' de Meta (solo numeros, sin + ni espacios).", "error");
        return false;
      }
    }

    const prev = getWASettings();
    if (!S.db.integrations || typeof S.db.integrations !== "object") S.db.integrations = {};
    S.db.integrations.whatsapp = normalizeWAIntegration({
      ...prev,
      provider: provider === "meta_cloud" ? "meta_cloud" : "wa_link",
      businessPhone,
      phoneNumberId,
      accessToken,
      autoSend,
      updatedAt: nowISO()
    });
    save();
    applyWASettingsToUI();
    toast("Configuracion WhatsApp guardada", "ok");
    if (autoSend && provider !== "meta_cloud") {
      toast("Autoenvio con wa.me abre WhatsApp Web; la confirmacion final se hace alli.", "warn");
    }
    return true;
  }

  function applyWAAutomationToUI() {
    const cfg = getWASettings();
    const a = cfg.automation;
    const c = cfg.compliance;
    const b = cfg.abTest;
    const s = cfg.smartRules;
    if ($("waAutoPilotEnabled")) $("waAutoPilotEnabled").checked = Boolean(a.enabled);
    if ($("waRuleRisk")) $("waRuleRisk").checked = Boolean(a.eventRisk);
    if ($("waRuleInactive")) $("waRuleInactive").checked = Boolean(a.eventInactive);
    if ($("waSequenceEnabled")) $("waSequenceEnabled").checked = Boolean(a.sequenceEnabled);
    if ($("waReminderHours")) $("waReminderHours").value = String(a.sequenceReminderHours);
    if ($("waClosureHours")) $("waClosureHours").value = String(a.sequenceClosureHours);
    if ($("waCooldownDays")) $("waCooldownDays").value = String(a.cooldownDays);
    if ($("waWebhookAutoReply")) $("waWebhookAutoReply").checked = Boolean(a.webhookAutoReply);
    if ($("waSmartEnabled")) $("waSmartEnabled").checked = Boolean(s.enabled);
    if ($("waSmartKeywordReply")) $("waSmartKeywordReply").checked = Boolean(s.autoKeywordReply);
    if ($("waSmartNoReplyHours")) $("waSmartNoReplyHours").value = String(s.noReplyReminderHours);
    if ($("waSmartEscalateHours")) $("waSmartEscalateHours").value = String(s.escalateAfterHours);
    if ($("waSmartEscalateOwner")) $("waSmartEscalateOwner").value = String(s.escalateOwner || "");
    if ($("waSmartEscalateTask")) $("waSmartEscalateTask").checked = Boolean(s.escalateCreateTask);
    if ($("waSmartKeywordMap")) $("waSmartKeywordMap").value = String(s.keywordMap || "");
    if ($("waSmartDefaultReply")) $("waSmartDefaultReply").value = String(s.defaultReply || "");
    if ($("waWindowStart")) $("waWindowStart").value = String(c.startHour);
    if ($("waWindowEnd")) $("waWindowEnd").value = String(c.endHour);
    if ($("waMaxPerHour")) $("waMaxPerHour").value = String(c.maxPerHour);
    if ($("waExcludeSunday")) $("waExcludeSunday").checked = Boolean(c.excludeSunday);
    if ($("waHolidayDates")) $("waHolidayDates").value = c.holidays || "";
    if ($("waABEnabled")) $("waABEnabled").checked = Boolean(b.enabled);
    if ($("waABAutoPromote")) $("waABAutoPromote").checked = Boolean(b.autoPromote);
    if ($("waABMinSample")) $("waABMinSample").value = String(b.minSample);
    const hint = `Autopilot ${a.enabled ? "activo" : "inactivo"} | ventana ${String(c.startHour).padStart(2, "0")}:00-${String(c.endHour).padStart(2, "0")}:00 | limite ${c.maxPerHour}/h.`;
    setText("waAutomationHint", hint);
  }

  function saveWAAutomationFromUI() {
    const prev = getWASettings();
    const hours = normalizeWAHours($("waWindowStart")?.value, $("waWindowEnd")?.value);
    const automation = {
      enabled: Boolean($("waAutoPilotEnabled")?.checked),
      eventRisk: Boolean($("waRuleRisk")?.checked),
      eventInactive: Boolean($("waRuleInactive")?.checked),
      sequenceEnabled: Boolean($("waSequenceEnabled")?.checked),
      sequenceReminderHours: Math.max(6, Math.min(240, Math.floor(num($("waReminderHours")?.value, prev.automation.sequenceReminderHours)))),
      sequenceClosureHours: Math.max(24, Math.min(480, Math.floor(num($("waClosureHours")?.value, prev.automation.sequenceClosureHours)))),
      cooldownDays: Math.max(1, Math.min(90, Math.floor(num($("waCooldownDays")?.value, prev.automation.cooldownDays)))),
      webhookAutoReply: Boolean($("waWebhookAutoReply")?.checked)
    };
    const compliance = {
      startHour: hours.start,
      endHour: hours.end,
      maxPerHour: Math.max(1, Math.min(200, Math.floor(num($("waMaxPerHour")?.value, prev.compliance.maxPerHour)))),
      excludeSunday: Boolean($("waExcludeSunday")?.checked),
      holidays: parseHolidayList($("waHolidayDates")?.value || "").join("\n")
    };
    const abTest = {
      enabled: Boolean($("waABEnabled")?.checked),
      autoPromote: Boolean($("waABAutoPromote")?.checked),
      minSample: Math.max(2, Math.min(100, Math.floor(num($("waABMinSample")?.value, prev.abTest.minSample))))
    };
    const smartRules = {
      enabled: Boolean($("waSmartEnabled")?.checked),
      autoKeywordReply: Boolean($("waSmartKeywordReply")?.checked),
      noReplyReminderHours: Math.max(1, Math.min(120, Math.floor(num($("waSmartNoReplyHours")?.value, prev.smartRules.noReplyReminderHours)))),
      escalateAfterHours: Math.max(2, Math.min(240, Math.floor(num($("waSmartEscalateHours")?.value, prev.smartRules.escalateAfterHours)))),
      escalateCreateTask: Boolean($("waSmartEscalateTask")?.checked),
      escalateOwner: String($("waSmartEscalateOwner")?.value || prev.smartRules.escalateOwner || "").trim() || prev.smartRules.escalateOwner,
      keywordMap: String($("waSmartKeywordMap")?.value || prev.smartRules.keywordMap || "").trim(),
      defaultReply: String($("waSmartDefaultReply")?.value || prev.smartRules.defaultReply || "").trim()
    };
    if (automation.sequenceClosureHours <= automation.sequenceReminderHours) {
      automation.sequenceClosureHours = Math.min(480, automation.sequenceReminderHours + 24);
    }
    if (smartRules.escalateAfterHours <= smartRules.noReplyReminderHours) {
      smartRules.escalateAfterHours = Math.min(240, smartRules.noReplyReminderHours + 6);
    }

    if (!S.db.integrations || typeof S.db.integrations !== "object") S.db.integrations = {};
    S.db.integrations.whatsapp = normalizeWAIntegration({
      ...prev,
      automation,
      compliance,
      abTest,
      smartRules,
      updatedAt: nowISO()
    });
    save();
    applyWAAutomationToUI();
    toast("Autopilot guardado", "ok");
    return true;
  }

  function loadTemplateDraftById(templateId, force = false) {
    const tpl = S.db.waTemplates.find((x) => x.id === templateId);
    const draftEl = $("waTemplateDraft");
    if (!tpl || !draftEl) return;
    const current = String(draftEl.value || "").trim();
    const sourceTemplateId = String(draftEl.dataset.templateId || "").trim();
    const sourceTemplate = S.db.waTemplates.find((x) => x.id === sourceTemplateId);
    const sourceBody = String(sourceTemplate?.body || "").trim();
    const shouldReplace = force
      || !current
      || (sourceBody && current === sourceBody);
    if (!shouldReplace) return;
    draftEl.value = tpl.body || "";
    draftEl.dataset.templateId = tpl.id;
  }

  function suggestTemplateByAudience(audience, forceDraft = false) {
    const select = $("waTemplateSelect");
    if (!select || !Array.isArray(S.db.waTemplates) || !S.db.waTemplates.length) return "";
    const desiredTypes = WA_AUDIENCE_TEMPLATE_TYPES[audience] || ["general"];
    const candidate = desiredTypes
      .map((type) => S.db.waTemplates.find((tpl) => tpl.type === type))
      .find(Boolean) || S.db.waTemplates[0];
    if (!candidate) return "";

    const prevTemplateId = select.value || "";
    const prevTemplate = S.db.waTemplates.find((tpl) => tpl.id === prevTemplateId);
    const draftEl = $("waTemplateDraft");
    const draftValue = (draftEl?.value || "").trim();
    const prevBody = String(prevTemplate?.body || "").trim();
    const sourceTemplateId = String(draftEl?.dataset?.templateId || "").trim();
    const canReplaceDraft = forceDraft || !draftValue || !prevTemplate || sourceTemplateId === prevTemplateId || draftValue === prevBody;

    select.value = candidate.id;
    loadTemplateDraftById(candidate.id, canReplaceDraft);
    return candidate.id;
  }

  function waAudienceLabel(audience = "") {
    return WA_AUDIENCE_LABEL[audience] || audience || "General";
  }

  function parseSmartKeywordRules(raw = "") {
    return String(raw || "")
      .split(/\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const sep = line.includes("=>") ? "=>" : (line.includes(":") ? ":" : "");
        if (!sep) return null;
        const parts = line.split(sep);
        const left = String(parts.shift() || "").trim();
        const right = String(parts.join(sep) || "").trim();
        if (!left || !right) return null;
        const keywords = left
          .split(/[|,;/]+/)
          .map((x) => x.trim().toLowerCase())
          .filter((x) => x.length >= 2);
        if (!keywords.length) return null;
        return { keywords, reply: right };
      })
      .filter(Boolean);
  }

  function extractInboundTextFromLog(log) {
    if (!log || typeof log !== "object") return "";
    if (String(log.source || "").includes("webhook_inbound") && String(log.message || "").trim()) {
      return String(log.message || "").trim().toLowerCase();
    }
    const timeline = Array.isArray(log.timeline) ? log.timeline.slice().reverse() : [];
    for (const step of timeline) {
      const source = String(step?.source || "").toLowerCase();
      const note = String(step?.note || "").trim();
      if (!note || !source.includes("webhook")) continue;
      const prefixMatch = note.match(/cliente respondio:\s*(.+)$/i);
      if (prefixMatch && prefixMatch[1]) return prefixMatch[1].trim().toLowerCase();
      if (note.length > 4) return note.toLowerCase();
    }
    return "";
  }

  function resolveClientForWALog(log) {
    if (!log) return null;
    if (log.clientId) {
      const found = S.db.clients.find((x) => x.id === log.clientId);
      if (found) return found;
    }
    const to = waDigits(log.to || "");
    if (to) {
      const byPhone = S.db.clients.find((x) => waDigits(x.phone || "") === to);
      if (byPhone) return byPhone;
      return {
        id: "",
        name: "Cliente",
        segment: "general",
        city: "",
        region: "",
        lastPurchase: todayISO(),
        phone: to
      };
    }
    return null;
  }

  function hasSmartQueueRule(ruleKey = "") {
    if (!ruleKey) return false;
    return (S.db.waQueue || []).some((q) => {
      if (q.ruleType !== ruleKey) return false;
      return ["pending", "failed", "sent", "queued", "replied"].includes(q.status || "pending");
    });
  }

  function hasEscalationTask(logId = "") {
    if (!logId) return false;
    const token = `[WA_ESC:${logId}]`;
    return (S.db.tasks || []).some((t) => {
      if (String(t.status || "").toLowerCase() === "completada") return false;
      return String(t.notes || "").includes(token);
    });
  }

  async function maybeRunSmartKeywordReply(log) {
    const cfg = getWASettings();
    const rulesCfg = cfg.smartRules;
    if (!rulesCfg.enabled || !rulesCfg.autoKeywordReply) return false;
    if (cfg.provider !== "meta_cloud") return false;
    if (!S.api.enabled || !S.api.token) return false;
    if (!log || log.status !== "replied" || log.smartKeywordReplyAt) return false;

    const inbound = extractInboundTextFromLog(log);
    if (!inbound) return false;
    const rules = parseSmartKeywordRules(rulesCfg.keywordMap);
    let replyBody = "";
    for (const rule of rules) {
      if (rule.keywords.some((kw) => inbound.includes(kw))) {
        replyBody = rule.reply;
        break;
      }
    }
    if (!replyBody && rulesCfg.defaultReply) replyBody = rulesCfg.defaultReply;
    if (!replyBody) return false;

    const client = resolveClientForWALog(log);
    if (!client || !waDigits(client.phone || "")) return false;

    try {
      const finalMessage = buildMessage(replyBody, client);
      await sendWhatsAppMessage(client, finalMessage, {
        audience: log.audience || "smart",
        templateName: "Auto keyword",
        source: "smart_rule",
        ruleType: "smart_keyword"
      });
      log.smartKeywordReplyAt = nowISO();
      recordWAAutomation("Auto-respuesta keyword", `${client.name || client.phone} | respuesta automatica aplicada.`, "ok");
      save();
      return true;
    } catch (err) {
      recordWAAutomation("Auto-respuesta keyword (fallo)", String(err?.message || err || "error"), "warn");
      return false;
    }
  }

  function queueSmartKeywordReply(log) {
    if (!log || log.smartKeywordReplyQueued) return;
    log.smartKeywordReplyQueued = true;
    Promise.resolve()
      .then(() => maybeRunSmartKeywordReply(log))
      .catch(() => {})
      .finally(() => {
        delete log.smartKeywordReplyQueued;
      });
  }

  function runSmartFollowupRules(limit = 16) {
    const cfg = getWASettings();
    const smart = cfg.smartRules;
    if (!smart.enabled) return { reminders: 0, escalations: 0 };
    const logs = (S.db.waMessages || [])
      .map((row) => hydrateWAMessage(row))
      .filter((row) => ["opened", "sent", "read", "queued"].includes(row.status))
      .sort((a, b) => new Date(a.at || 0).getTime() - new Date(b.at || 0).getTime());
    const nowMs = Date.now();
    const reminderMs = Math.max(1, smart.noReplyReminderHours) * 3600000;
    const escalateMs = Math.max(2, smart.escalateAfterHours) * 3600000;
    let reminders = 0;
    let escalations = 0;

    for (const log of logs) {
      if (reminders + escalations >= limit) break;
      if (log.repliedAt || log.status === "replied") continue;
      const at = new Date(log.readAt || log.sentAt || log.at || 0).getTime();
      if (!Number.isFinite(at)) continue;
      const elapsed = nowMs - at;
      const client = resolveClientForWALog(log);
      if (!client || !waDigits(client.phone || "")) continue;

      if (elapsed >= reminderMs) {
        const ruleKey = `smart_no_reply:${log.id}`;
        if (!hasSmartQueueRule(ruleKey)) {
          const message = buildMessage(
            "Hola {cliente}, te escribimos para confirmar si alcanzaste a revisar el mensaje anterior. Si quieres, te apoyo en este momento.",
            client
          );
          pushCap(S.db.waQueue, {
            id: uid("waq"),
            sequenceId: log.sequenceId || uid("sq"),
            step: 1,
            clientId: client.id || "",
            audience: log.audience || "followup",
            ruleType: ruleKey,
            templateId: "",
            templateName: "Recordatorio inteligente",
            templateBody: "",
            message,
            dueAt: nowISO(),
            status: "pending",
            lastError: "",
            attempts: 0,
            createdAt: nowISO()
          }, LIMIT.waQueue);
          reminders += 1;
          recordWAAutomation("Regla inteligente", `${client.name || client.phone} agregado a recordatorio por no respuesta.`, "info");
        }
      }

      if (smart.escalateCreateTask && elapsed >= escalateMs && !hasEscalationTask(log.id)) {
        const owner = String(smart.escalateOwner || "Coordinacion comercial").trim() || "Coordinacion comercial";
        const ageHours = Math.max(1, Math.floor(elapsed / 3600000));
        pushCap(S.db.tasks, {
          id: uid("tsk"),
          title: `Escalar WhatsApp: ${client.name || client.phone}`,
          owner,
          dueDate: todayISO(),
          leadId: "",
          priority: "Alta",
          channel: "WhatsApp",
          notes: `[WA_ESC:${log.id}] Sin respuesta ${ageHours}h. Revisar contexto y ejecutar seguimiento humano.`,
          status: "Pendiente",
          createdAt: nowISO(),
          completedAt: ""
        }, LIMIT.tasks);
        escalations += 1;
        recordWAAutomation("Escalamiento comercial", `${client.name || client.phone} asignado a ${owner}.`, "warn");
      }
    }

    return { reminders, escalations };
  }

  function renderWAWizard() {
    const audience = $("waWizardAudience")?.value || $("waAudience")?.value || "risk";
    const templateSelect = $("waWizardTemplate");
    const previewEl = $("waWizardPreview");
    const candidates = getAudienceTemplateCandidates(audience);
    if (!candidates.length) {
      if (templateSelect) templateSelect.value = "";
      if (previewEl) {
        previewEl.value = "";
        previewEl.dataset.templateId = "";
      }
      setHTML("waWizardChecklist", [
        "<li><span class=\"priority-tag warn\">Plantillas</span>No hay plantillas disponibles. Crea una en Paso 2.</li>",
        "<li><span class=\"priority-tag\">Siguiente</span>Luego vuelve al asistente para preparar la campaña.</li>"
      ].join(""));
      setHTML("waWizardFlowBody", "<tr><td>1</td><td>Crea plantilla en Paso 2 para habilitar el asistente.</td></tr>");
      return;
    }
    if (templateSelect && !templateSelect.value && candidates[0]?.id) {
      templateSelect.value = candidates[0].id;
    }
    const templateId = templateSelect?.value || candidates[0]?.id || "";
    const selectedTemplate = S.db.waTemplates.find((tpl) => tpl.id === templateId) || candidates[0] || null;
    if (previewEl && selectedTemplate) {
      const prevTpl = previewEl.dataset.templateId || "";
      const currentText = String(previewEl.value || "").trim();
      if (!currentText || prevTpl !== selectedTemplate.id) {
        previewEl.value = selectedTemplate.body || "";
      }
      previewEl.dataset.templateId = selectedTemplate.id;
    }
    const mode = $("waWizardMode")?.value || "manual";
    const strategy = $("waWizardStrategy")?.value || "lote_simple";
    const cfg = getWASettings();
    const checklist = [
      `<li><span class="priority-tag">Canal actual</span>${esc(providerLabel(cfg.provider))}.</li>`,
      `<li><span class="priority-tag">Objetivo</span>${esc(waAudienceLabel(audience))}.</li>`,
      `<li><span class="priority-tag">Modo</span>${mode === "auto" ? "Automatico" : "Manual con revision"}.</li>`,
      `<li><span class="priority-tag">Estrategia</span>${strategy === "seguimiento_3_pasos" ? "Secuencia 3 pasos" : "Lote simple"}.</li>`,
      `<li><span class="priority-tag ${cfg.smartRules.enabled ? "ok" : "warn"}">Reglas inteligentes</span>${cfg.smartRules.enabled ? "Activas" : "Inactivas"}.</li>`
    ];
    setHTML("waWizardChecklist", checklist.join(""));
    const flowRows = [
      ["1. Objetivo", "Define audiencia y plantilla base para preparar lote con contexto."],
      ["2. Ejecucion", "El asistente configura autoenvio y estrategia de seguimiento segun tu seleccion."],
      ["3. Resultado", "Se crea campana y queda trazabilidad en cola, metricas y historial."]
    ];
    setHTML("waWizardFlowBody", flowRows.map((row) => `<tr><td>${esc(row[0])}</td><td>${esc(row[1])}</td></tr>`).join(""));
  }

  async function runWAWizard() {
    const audience = $("waWizardAudience")?.value || "risk";
    let templateId = $("waWizardTemplate")?.value || "";
    if (!templateId) {
      templateId = getAudienceTemplateCandidates(audience)[0]?.id || "";
      if (templateId && $("waWizardTemplate")) $("waWizardTemplate").value = templateId;
    }
    const mode = $("waWizardMode")?.value || "manual";
    const strategy = $("waWizardStrategy")?.value || "lote_simple";
    const preview = String($("waWizardPreview")?.value || "").trim();
    if (!preview) {
      toast("El asistente requiere una vista previa de mensaje", "error");
      return null;
    }
    if (!templateId) {
      toast("Selecciona una plantilla para el asistente", "error");
      return null;
    }
    const selectedTemplate = S.db.waTemplates.find((x) => x.id === templateId);
    if (!selectedTemplate) {
      toast("La plantilla seleccionada ya no existe. Elige otra.", "error");
      return null;
    }

    if ($("waAudience")) $("waAudience").value = audience;
    if ($("waTemplateSelect")) $("waTemplateSelect").value = templateId;
    if ($("waTemplateDraft")) {
      $("waTemplateDraft").value = preview;
      $("waTemplateDraft").dataset.templateId = templateId;
    }
    if ($("waAutoSend")) $("waAutoSend").checked = mode === "auto";
    if ($("waSequenceEnabled")) $("waSequenceEnabled").checked = strategy === "seguimiento_3_pasos";

    if (!saveWASettingsFromUI()) return null;
    if (!saveWAAutomationFromUI()) return null;
    const campaign = await runWACampaign();
    renderWAWizard();
    saveWAPane("campanas");
    return campaign;
  }

  function localDateKey(dateObj = new Date()) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const d = String(dateObj.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function localHourKey(dateObj = new Date()) {
    return `${localDateKey(dateObj)} ${String(dateObj.getHours()).padStart(2, "0")}`;
  }

  function addHoursISO(iso, hours = 0) {
    const dt = new Date(iso || nowISO());
    dt.setHours(dt.getHours() + Number(hours || 0));
    return dt.toISOString();
  }

  function recordWAAutomation(action, detail, level = "info") {
    pushCap(S.db.waAutomationLog, {
      id: uid("waa"),
      at: nowISO(),
      action,
      detail,
      level
    }, LIMIT.waAutomationLog);
  }

  function getAudienceTemplateCandidates(audience) {
    const desiredTypes = WA_AUDIENCE_TEMPLATE_TYPES[audience] || ["general"];
    const out = [];
    const used = new Set();

    desiredTypes.forEach((type) => {
      S.db.waTemplates
        .filter((tpl) => tpl.type === type)
        .forEach((tpl) => {
          if (used.has(tpl.id)) return;
          used.add(tpl.id);
          out.push(tpl);
        });
    });
    S.db.waTemplates.forEach((tpl) => {
      if (used.has(tpl.id)) return;
      used.add(tpl.id);
      out.push(tpl);
    });

    return out;
  }

  function ensureWAAudienceAB(audience) {
    const cfg = getWASettings();
    const candidates = getAudienceTemplateCandidates(audience);
    if (!candidates.length) return null;
    const id = `ab_${audience}`;
    let entry = S.db.waABTests.find((x) => x.id === id);
    if (!entry) {
      entry = {
        id,
        audience,
        variants: [],
        stats: {},
        winnerId: "",
        createdAt: nowISO(),
        updatedAt: nowISO()
      };
      pushCap(S.db.waABTests, entry, LIMIT.waABTests);
    }

    if (!Array.isArray(entry.variants)) entry.variants = [];
    entry.variants = entry.variants.filter((variantId) => candidates.some((tpl) => tpl.id === variantId));
    for (const tpl of candidates) {
      if (entry.variants.length >= 2) break;
      if (entry.variants.includes(tpl.id)) continue;
      entry.variants.push(tpl.id);
    }
    if (!entry.variants.length) entry.variants.push(candidates[0].id);
    if (!entry.stats || typeof entry.stats !== "object") entry.stats = {};
    entry.variants.forEach((variantId) => {
      if (!entry.stats[variantId]) entry.stats[variantId] = { sent: 0, replied: 0 };
      else {
        entry.stats[variantId].sent = Math.max(0, Math.floor(num(entry.stats[variantId].sent)));
        entry.stats[variantId].replied = Math.max(0, Math.floor(num(entry.stats[variantId].replied)));
      }
    });
    if (entry.winnerId && !entry.variants.includes(entry.winnerId)) entry.winnerId = "";

    const minSample = cfg.abTest.minSample;
    const [a, b] = entry.variants;
    if (!a || !b || !cfg.abTest.autoPromote) {
      entry.updatedAt = nowISO();
      return entry;
    }

    const sa = entry.stats[a] || { sent: 0, replied: 0 };
    const sb = entry.stats[b] || { sent: 0, replied: 0 };
    if (sa.sent < minSample || sb.sent < minSample) {
      entry.updatedAt = nowISO();
      return entry;
    }

    const rateA = sa.sent > 0 ? sa.replied / sa.sent : 0;
    const rateB = sb.sent > 0 ? sb.replied / sb.sent : 0;
    const diff = Math.abs(rateA - rateB);
    entry.winnerId = diff >= 0.05 ? (rateA >= rateB ? a : b) : "";
    entry.updatedAt = nowISO();
    return entry;
  }

  function chooseTemplateByAudience(audience) {
    const candidates = getAudienceTemplateCandidates(audience);
    if (!candidates.length) return null;
    const cfg = getWASettings();
    if (!cfg.abTest.enabled || candidates.length < 2) {
      const tpl = candidates[0];
      return { template: tpl, abKey: "", variantId: tpl.id };
    }

    const entry = ensureWAAudienceAB(audience);
    if (!entry) {
      const tpl = candidates[0];
      return { template: tpl, abKey: "", variantId: tpl.id };
    }

    if (cfg.abTest.autoPromote && entry.winnerId) {
      const winner = candidates.find((tpl) => tpl.id === entry.winnerId);
      if (winner) return { template: winner, abKey: entry.id, variantId: winner.id, winner: true };
    }

    const [va, vb] = entry.variants;
    const sa = entry.stats[va] || { sent: 0 };
    const sb = entry.stats[vb] || { sent: 0 };
    const selectedId = sa.sent <= sb.sent ? va : vb;
    const selected = candidates.find((tpl) => tpl.id === selectedId) || candidates[0];
    return { template: selected, abKey: entry.id, variantId: selected.id };
  }

  function trackABDelivery(log) {
    if (!log?.abKey || !log?.variantId) return;
    const entry = S.db.waABTests.find((x) => x.id === log.abKey);
    if (!entry) return;
    if (!entry.stats || typeof entry.stats !== "object") entry.stats = {};
    if (!entry.stats[log.variantId]) entry.stats[log.variantId] = { sent: 0, replied: 0 };
    entry.stats[log.variantId].sent += 1;
    ensureWAAudienceAB(entry.audience);
  }

  function trackABReply(log) {
    if (!log?.abKey || !log?.variantId) return;
    const entry = S.db.waABTests.find((x) => x.id === log.abKey);
    if (!entry) return;
    if (!entry.stats || typeof entry.stats !== "object") entry.stats = {};
    if (!entry.stats[log.variantId]) entry.stats[log.variantId] = { sent: 0, replied: 0 };
    entry.stats[log.variantId].replied += 1;
    if (entry.stats[log.variantId].replied > entry.stats[log.variantId].sent) {
      entry.stats[log.variantId].replied = entry.stats[log.variantId].sent;
    }
    ensureWAAudienceAB(entry.audience);
  }

  function hasRecentAudienceContact(clientId, audience, cooldownDays) {
    const now = Date.now();
    const cooldownMs = Math.max(1, num(cooldownDays, 14)) * 86400000;
    return S.db.waMessages.some((msg) => {
      if (msg.clientId !== clientId) return false;
      if (msg.audience !== audience) return false;
      if (!["opened", "sent", "read", "queued", "replied", "failed"].includes(msg.status)) return false;
      const at = new Date(msg.at || 0).getTime();
      return Number.isFinite(at) && now - at <= cooldownMs;
    });
  }

  function queueHasPending(clientId, audience) {
    return S.db.waQueue.some((q) => q.clientId === clientId && q.audience === audience && q.status === "pending");
  }

  function buildSequenceMessage(templateBody, client, step, audience) {
    if (step === 1) return buildMessage(templateBody, client);
    if (step === 2) {
      return buildMessage(
        "Hola {cliente}, te hago seguimiento de nuestra propuesta para tu segmento {segmento}. Si quieres, te apoyo hoy mismo con el siguiente paso.",
        client
      );
    }
    return buildMessage(
      `Hola {cliente}, cierro por ahora este seguimiento para ${waAudienceLabel(audience)}. Cuando quieras reactivarlo, te ayudo por este medio.`,
      client
    );
  }

  function scheduleSequenceFollowups(baseItem, client) {
    const cfg = getWASettings();
    if (!cfg.automation.sequenceEnabled || num(baseItem.step) !== 1) return;
    const hasFollowup = S.db.waQueue.some((q) => q.sequenceId === baseItem.sequenceId && num(q.step) > 1);
    if (hasFollowup) return;
    const reminderHours = cfg.automation.sequenceReminderHours;
    const closeHours = Math.max(cfg.automation.sequenceClosureHours, reminderHours + 24);
    const tplBody = baseItem.templateBody || baseItem.message || "";

    const step2 = {
      id: uid("waq"),
      sequenceId: baseItem.sequenceId,
      step: 2,
      clientId: baseItem.clientId,
      audience: baseItem.audience,
      ruleType: baseItem.ruleType,
      templateId: baseItem.templateId,
      templateName: baseItem.templateName,
      templateBody: tplBody,
      message: buildSequenceMessage(tplBody, client, 2, baseItem.audience),
      dueAt: addHoursISO(nowISO(), reminderHours),
      status: "pending",
      createdAt: nowISO(),
      abKey: "",
      variantId: ""
    };
    const step3 = {
      id: uid("waq"),
      sequenceId: baseItem.sequenceId,
      step: 3,
      clientId: baseItem.clientId,
      audience: baseItem.audience,
      ruleType: baseItem.ruleType,
      templateId: baseItem.templateId,
      templateName: baseItem.templateName,
      templateBody: tplBody,
      message: buildSequenceMessage(tplBody, client, 3, baseItem.audience),
      dueAt: addHoursISO(nowISO(), closeHours),
      status: "pending",
      createdAt: nowISO(),
      abKey: "",
      variantId: ""
    };
    pushCap(S.db.waQueue, step3, LIMIT.waQueue);
    pushCap(S.db.waQueue, step2, LIMIT.waQueue);
  }

  function markWAMessageRead(log, source = "manual") {
    if (!log) return false;
    if (log.status === "read" || log.status === "replied") return false;
    if (!["sent", "opened", "queued"].includes(log.status)) return false;
    if (log.status === "opened") {
      setWAMessageStatus(log, "sent", source, "Confirmacion de envio.");
    }
    return setWAMessageStatus(log, "read", source, "Mensaje leido por cliente.");
  }

  function markWAMessageReplied(log, source = "manual") {
    if (!log || log.status === "replied") return false;
    if (log.status === "opened") {
      setWAMessageStatus(log, "sent", source, "Confirmacion previa de envio.");
    }
    if (["sent", "queued"].includes(log.status)) {
      setWAMessageStatus(log, "read", source, "Lectura confirmada antes de respuesta.");
    }
    if (!setWAMessageStatus(log, "replied", source, "Cliente respondio por WhatsApp.")) return false;
    log.replySource = source;
    trackABReply(log);
    if (log.sequenceId) {
      S.db.waQueue.forEach((q) => {
        if (q.sequenceId !== log.sequenceId) return;
        if (num(q.step) <= 1) {
          if (["pending", "sent", "failed"].includes(q.status || "pending")) {
            q.status = "replied";
            q.repliedAt = nowISO();
            q.lastError = "Cliente respondio y cerro seguimiento.";
          }
          return;
        }
        if (q.status !== "pending") return;
        q.status = "canceled";
        q.canceledAt = nowISO();
        q.lastError = "Secuencia detenida por respuesta del cliente.";
      });
    }
    recordWAAutomation("Respuesta detectada", `${log.to || log.clientId || "Cliente"} respondio.`, "ok");
    queueSmartKeywordReply(log);
    return true;
  }

  function getComplianceBlockReason() {
    const cfg = getWASettings();
    const now = new Date();
    const dateKey = localDateKey(now);
    const hour = now.getHours();
    const holidays = parseHolidayList(cfg.compliance.holidays);
    if (cfg.compliance.excludeSunday && now.getDay() === 0) return "Bloqueado por politica: domingo.";
    if (holidays.includes(dateKey)) return `Bloqueado por feriado: ${dateKey}.`;
    if (hour < cfg.compliance.startHour || hour >= cfg.compliance.endHour) {
      return `Fuera de ventana: ${String(cfg.compliance.startHour).padStart(2, "0")}:00-${String(cfg.compliance.endHour).padStart(2, "0")}:00.`;
    }
    const key = localHourKey(now);
    const used = S.db.waMessages.filter((m) => {
      if (!["sent", "read", "opened", "queued"].includes(m.status)) return false;
      const at = new Date(m.at || 0);
      if (Number.isNaN(at.getTime())) return false;
      return localHourKey(at) === key;
    }).length;
    if (used >= cfg.compliance.maxPerHour) return `Limite horario alcanzado (${cfg.compliance.maxPerHour}/h).`;
    return "";
  }

  function enqueueAutomatedAudienceContact(client, audience, ruleType = "evento") {
    if (!client || !waDigits(client.phone)) return false;
    const cfg = getWASettings();
    if (!cfg.automation.enabled) return false;
    if (queueHasPending(client.id, audience)) return false;
    if (hasRecentAudienceContact(client.id, audience, cfg.automation.cooldownDays)) return false;

    const selected = chooseTemplateByAudience(audience);
    if (!selected?.template) return false;
    const sequenceId = uid("waseq");
    const item = {
      id: uid("waq"),
      sequenceId,
      step: 1,
      clientId: client.id,
      audience,
      ruleType,
      templateId: selected.template.id,
      templateName: selected.template.name,
      templateBody: selected.template.body,
      message: buildSequenceMessage(selected.template.body, client, 1, audience),
      dueAt: nowISO(),
      status: "pending",
      createdAt: nowISO(),
      abKey: selected.abKey || "",
      variantId: selected.variantId || ""
    };
    pushCap(S.db.waQueue, item, LIMIT.waQueue);
    recordWAAutomation(
      "Regla automatica",
      `${waAudienceLabel(audience)} | ${client.name} | ${selected.template.name}`,
      "info"
    );
    return true;
  }

  function seedAutomationRules(maxItems = 16) {
    const cfg = getWASettings();
    if (!cfg.automation.enabled) return 0;
    let added = 0;
    if (cfg.automation.eventRisk) {
      const risk = getAudienceClients("risk").slice(0, 120);
      for (const client of risk) {
        if (added >= maxItems) break;
        if (!enqueueAutomatedAudienceContact(client, "risk", "evento_riesgo")) continue;
        added += 1;
      }
    }
    if (cfg.automation.eventInactive) {
      const inactive = getAudienceClients("inactive").slice(0, 120);
      for (const client of inactive) {
        if (added >= maxItems) break;
        if (!enqueueAutomatedAudienceContact(client, "inactive", "evento_inactivo")) continue;
        added += 1;
      }
    }
    return added;
  }

  async function processAutomationQueue(options = {}) {
    const ignoreCompliance = Boolean(options.ignoreCompliance);
    const silent = Boolean(options.silent);
    const targetId = String(options.targetId || "").trim();
    const cfg = getWASettings();
    if (!cfg.automation.enabled) return { sent: 0, failed: 0, canceled: 0, blocked: "" };

    let blocked = "";
    if (!ignoreCompliance) blocked = getComplianceBlockReason();
    if (blocked) {
      if (!silent) toast(blocked, "warn");
      return { sent: 0, failed: 0, canceled: 0, blocked };
    }

    const now = Date.now();
    let due = S.db.waQueue
      .filter((q) => q.status === "pending" && new Date(q.dueAt || 0).getTime() <= now)
      .sort((a, b) => new Date(a.dueAt || 0).getTime() - new Date(b.dueAt || 0).getTime());
    if (targetId) due = due.filter((q) => q.id === targetId);
    if (!due.length) return { sent: 0, failed: 0, canceled: 0, blocked: "" };

    const hourKey = localHourKey(new Date());
    const used = S.db.waMessages.filter((m) => {
      if (!["sent", "read", "opened", "queued"].includes(m.status)) return false;
      const at = new Date(m.at || 0);
      if (Number.isNaN(at.getTime())) return false;
      return localHourKey(at) === hourKey;
    }).length;
    const capacity = ignoreCompliance
      ? due.length
      : Math.max(0, cfg.compliance.maxPerHour - used);
    const batchLimit = targetId ? 1 : 18;
    const batch = due.slice(0, Math.min(capacity, batchLimit));
    if (!batch.length) return { sent: 0, failed: 0, canceled: 0, blocked: "Sin capacidad horaria disponible." };

    let sent = 0;
    let failed = 0;
    let canceled = 0;
    for (const item of batch) {
      if (item.sequenceId && num(item.step) > 1) {
        const replied = S.db.waMessages.some((m) => m.sequenceId === item.sequenceId && m.status === "replied");
        if (replied) {
          item.status = "canceled";
          item.canceledAt = nowISO();
          item.lastError = "Secuencia cancelada por respuesta previa.";
          canceled += 1;
          continue;
        }
      }

      const client = S.db.clients.find((c) => c.id === item.clientId);
      if (!client) {
        item.status = "failed";
        item.lastError = "Cliente no encontrado";
        item.attempts = Math.floor(num(item.attempts) + 1);
        failed += 1;
        continue;
      }

      try {
        const result = await sendWhatsAppMessage(client, item.message, {
          audience: item.audience,
          templateId: item.templateId,
          templateName: item.templateName,
          sequenceId: item.sequenceId,
          sequenceStep: item.step,
          ruleType: item.ruleType,
          abKey: item.abKey || "",
          variantId: item.variantId || "",
          source: "automation"
        });
        const delivery = normalizeWAStatus(result.status || "queued");
        if (delivery === "failed") {
          item.status = "failed";
        } else if (delivery === "replied") {
          item.status = "replied";
          item.sentAt = item.sentAt || nowISO();
        } else if (delivery === "read" || delivery === "sent") {
          item.status = "sent";
          item.sentAt = item.sentAt || nowISO();
        } else {
          item.status = "queued";
          item.sentAt = item.sentAt || nowISO();
        }
        item.delivery = delivery;
        item.attempts = Math.floor(num(item.attempts) + 1);
        sent += 1;
        recordWAAutomation(
          "Despacho automatico",
          `${waAudienceLabel(item.audience)} | ${client.name} | ${WA_SEQUENCE_STEP_LABEL[num(item.step)] || `Paso ${item.step}`}`,
          "ok"
        );
        if (num(item.step) === 1) scheduleSequenceFollowups(item, client);
      } catch (err) {
        item.status = "failed";
        item.lastError = String(err?.message || err || "error");
        item.attempts = Math.floor(num(item.attempts) + 1);
        failed += 1;
        recordWAAutomation("Fallo automatico", `${client.name} | ${item.lastError}`, "warn");
      }
      await new Promise((resolve) => setTimeout(resolve, 180));
    }

    return { sent, failed, canceled, blocked: "" };
  }

  function simulateWebhookReads(options = {}) {
    if (!options?.silent) toast("Modo operativo: webhook simulado deshabilitado.", "warn");
    return { read: 0 };
    const cfg = getWASettings();
    const force = Boolean(options.force);
    const silent = Boolean(options.silent);
    const allow = force || (cfg.provider === "meta_cloud" && cfg.automation.webhookAutoReply);
    if (!allow) return { read: 0 };

    const minAgeMs = force ? 0 : 15 * 60 * 1000;
    const now = Date.now();
    let read = 0;
    S.db.waMessages.forEach((msg) => {
      hydrateWAMessage(msg);
      if (!["sent", "opened"].includes(msg.status)) return;
      if (msg.readAt || msg.status === "read" || msg.status === "replied") return;
      const at = new Date(msg.at || 0).getTime();
      if (!Number.isFinite(at) || now - at < minAgeMs) return;
      const score = parseInt((hash(msg.id || "") || "h_0").slice(2), 16) % 100;
      if (!force && score >= 62) return;
      if (!markWAMessageRead(msg, "webhook")) return;
      read += 1;
    });
    if (read && !silent) toast(`Webhook: ${read} lectura(s) sincronizada(s).`, "ok");
    return { read };
  }

  function simulateWebhookReplies(options = {}) {
    if (!options?.silent) toast("Modo operativo: webhook simulado deshabilitado.", "warn");
    return { replied: 0 };
    const cfg = getWASettings();
    const force = Boolean(options.force);
    const silent = Boolean(options.silent);
    const allow = force || (cfg.provider === "meta_cloud" && cfg.automation.webhookAutoReply);
    if (!allow) return { replied: 0 };

    const minAgeMs = force ? 0 : 30 * 60 * 1000;
    const now = Date.now();
    let replied = 0;
    S.db.waMessages.forEach((msg) => {
      hydrateWAMessage(msg);
      if (!["read", "sent"].includes(msg.status)) return;
      if (msg.repliedAt || msg.status === "replied") return;
      const at = new Date(msg.at || 0).getTime();
      if (!Number.isFinite(at) || now - at < minAgeMs) return;
      const score = parseInt((hash(msg.id || "") || "h_0").slice(2), 16) % 100;
      if (!force && score >= 28) return;
      if (!markWAMessageReplied(msg, "webhook")) return;
      replied += 1;
    });
    if (replied && !silent) toast(`Webhook: ${replied} respuesta(s) sincronizada(s).`, "ok");
    return { replied };
  }

  async function runWAAutomationCycle(options = {}) {
    const silent = Boolean(options.silent);
    const ignoreCompliance = Boolean(options.ignoreCompliance);
    const cfg = getWASettings();
    if (!cfg.automation.enabled) {
      if (!silent) toast("Autopilot esta inactivo. Activalo en configuracion avanzada.", "warn");
      return { seeded: 0, sent: 0, failed: 0, read: 0, replied: 0, blocked: "" };
    }
    const smartSummary = runSmartFollowupRules(18);
    let seeded = seedAutomationRules(18) + smartSummary.reminders;
    const sendSummary = await processAutomationQueue({ silent: true, ignoreCompliance });
    let readSummary = { read: 0 };
    let webhookSummary = { replied: 0 };
    const usingRealWebhook = cfg.provider === "meta_cloud" && S.api.enabled && S.api.token;

    if (usingRealWebhook) {
      const beforeRead = S.db.waMessages.filter((x) => x.status === "read").length;
      const beforeReplied = S.db.waMessages.filter((x) => x.status === "replied").length;
      await pullWAMessagesFromAPI({ forceFull: false, refreshOnChange: false, silent: true });
      const afterRead = S.db.waMessages.filter((x) => x.status === "read").length;
      const afterReplied = S.db.waMessages.filter((x) => x.status === "replied").length;
      readSummary.read = Math.max(0, afterRead - beforeRead);
      webhookSummary.replied = Math.max(0, afterReplied - beforeReplied);
    }

    if (seeded || sendSummary.sent || sendSummary.failed || sendSummary.canceled || readSummary.read || webhookSummary.replied) {
      save();
      renderWAAutoPanels();
      renderWAMetrics();
      renderWALogs();
      renderWABasicStatus();
      renderWAConversationTable();
      renderTabCounts();
    }
    if (!silent) {
      const blocked = sendSummary.blocked ? ` | ${sendSummary.blocked}` : "";
      const trackNote = usingRealWebhook
        ? `${readSummary.read} leidos, ${webhookSummary.replied} respuestas (webhook real)`
        : "tracking en espera (activa Meta Cloud API + webhook real)";
      const smartNote = smartSummary.escalations ? `, ${smartSummary.escalations} escalamientos` : "";
      toast(`Autopilot: +${seeded} en cola, ${sendSummary.sent} enviados, ${trackNote}, ${sendSummary.failed} fallidos, ${sendSummary.canceled || 0} cancelados${smartNote}${blocked}`, "info");
    }
    return {
      seeded,
      sent: sendSummary.sent,
      failed: sendSummary.failed,
      read: readSummary.read,
      replied: webhookSummary.replied,
      reminders: smartSummary.reminders,
      escalations: smartSummary.escalations,
      blocked: sendSummary.blocked
    };
  }

  function startAutomationEngine() {
    if (S.automationTimer) clearInterval(S.automationTimer);
    S.automationTimer = setInterval(() => {
      if (!S.session) return;
      runWAAutomationCycle({ silent: true }).catch(() => {});
    }, 45000);
  }

  function stopAutomationEngine() {
    if (!S.automationTimer) return;
    clearInterval(S.automationTimer);
    S.automationTimer = null;
  }

  function renderWAAutoPanels() {
    renderWAAutoKpis();
    renderWAAutomationFeed();
    renderWATrackingSummary();
    renderWAQueue();
    renderWAABTests();
    renderWATechPanel();
  }

  function renderWAAutoKpis() {
    const cfg = getWASettings();
    const queuePending = S.db.waQueue.filter((q) => q.status === "pending").length;
    const queueFailed = S.db.waQueue.filter((q) => q.status === "failed").length;
    const queueSent = S.db.waQueue.filter((q) => ["opened", "sent", "replied"].includes(q.status)).length;
    const blocked = getComplianceBlockReason();
    const ruleCount = [cfg.automation.eventRisk, cfg.automation.eventInactive].filter(Boolean).length;
    const abEntries = (S.db.waABTests || []).filter((x) => x.winnerId).length;
    const smart = cfg.smartRules;
    setHTML("waAutoKpiList", [
      `<li><span class="priority-tag ${cfg.automation.enabled ? "ok" : "warn"}">Autopilot</span>${cfg.automation.enabled ? "Activo" : "Inactivo"}.</li>`,
      `<li><span class="priority-tag">Reglas</span>${ruleCount} activas | cooldown ${cfg.automation.cooldownDays} dias.</li>`,
      `<li><span class="priority-tag ${smart.enabled ? "ok" : "warn"}">Smart rules</span>${smart.enabled ? "Activas" : "Inactivas"} | keyword ${smart.autoKeywordReply ? "auto-reply ON" : "auto-reply OFF"}.</li>`,
      `<li><span class="priority-tag warn">Cola</span>${queuePending} pendientes, ${queueSent} despachadas, ${queueFailed} fallidas.</li>`,
      `<li><span class="priority-tag">A/B</span>${abEntries} audiencia(s) con ganador auto-promovido.</li>`,
      `<li><span class="priority-tag ${blocked ? "warn" : "ok"}">Compliance</span>${blocked || "Ventana abierta y con capacidad disponible."}</li>`
    ].join(""));
  }

  function renderWAAutomationFeed() {
    const logs = S.db.waAutomationLog || [];
    setHTML(
      "waAutomationFeed",
      logs.length
        ? logs.slice(0, VIEW.list).map((x) => {
          const cls = x.level === "ok" ? "ok" : x.level === "warn" ? "warn" : "";
          return `<li><span class="priority-tag ${cls}">${esc(x.action)}</span>${esc(x.detail)}<div class="audit-meta">${fmtDateTime(x.at)}</div></li>`;
        }).join("")
        : "<li>Sin eventos aun. Ejecuta un ciclo de autopilot para iniciar trazabilidad.</li>"
    );
  }

  function renderWAQueue() {
    const clientMap = new Map(S.db.clients.map((c) => [c.id, c]));
    const rows = (S.db.waQueue || []).slice(0, VIEW.rows).map((q) => {
      const client = clientMap.get(q.clientId);
      const st = q.status || "pending";
      const cls = st === "sent" || st === "replied" ? "ok" : st === "failed" ? "danger" : st === "canceled" ? "warn" : "";
      const canRun = st === "pending" || st === "failed";
      return `<tr>
        <td>${fmtDateTime(q.createdAt)}</td>
        <td>${fmtDateTime(q.dueAt)}</td>
        <td>${esc(client?.name || q.clientId || "Cliente eliminado")}</td>
        <td>${esc(waAudienceLabel(q.audience))}</td>
        <td>${esc(WA_SEQUENCE_STEP_LABEL[num(q.step)] || `Paso ${q.step || 1}`)}</td>
        <td><span class="badge ${cls}">${esc(waStatusLabel(st))}</span></td>
        <td>${esc(q.lastError || `Intentos: ${Math.max(0, num(q.attempts, 0))}`)}</td>
        <td>
          <div class="inline-actions">
            <button class="mini-btn" type="button" data-wa-queue-view="${esc(q.id)}">Ver</button>
            ${canRun ? `<button class="mini-btn whatsapp" type="button" data-wa-queue-send="${esc(q.id)}">Ejecutar</button>` : ""}
            ${st === "pending" ? `<button class="mini-btn danger" type="button" data-wa-queue-cancel="${esc(q.id)}">Cancelar</button>` : ""}
          </div>
        </td>
      </tr>`;
    });
    setHTML(
      "waQueueBody",
      rows.length ? rows.join("") : "<tr><td colspan=\"8\">Sin secuencias en cola automatica.</td></tr>"
    );
  }

  function renderWAABTests() {
    const templateMap = new Map(S.db.waTemplates.map((tpl) => [tpl.id, tpl]));
    const rows = (S.db.waABTests || []).slice(0, VIEW.rows).map((ab) => {
      const [a, b] = Array.isArray(ab.variants) ? ab.variants : [];
      const sa = ab.stats?.[a] || { sent: 0, replied: 0 };
      const sb = ab.stats?.[b] || { sent: 0, replied: 0 };
      const ra = sa.sent ? (sa.replied / sa.sent) * 100 : 0;
      const rb = sb.sent ? (sb.replied / sb.sent) * 100 : 0;
      const winner = ab.winnerId ? templateMap.get(ab.winnerId)?.name || ab.winnerId : "Sin ganador";
      return `<tr>
        <td>${esc(waAudienceLabel(ab.audience))}</td>
        <td>${esc(templateMap.get(a)?.name || "-")} (${sa.sent}/${sa.replied} | ${fmtNum(ra, 1)}%)</td>
        <td>${esc(templateMap.get(b)?.name || "-")} (${sb.sent}/${sb.replied} | ${fmtNum(rb, 1)}%)</td>
        <td>${esc(winner)}</td>
        <td>${fmtDateTime(ab.updatedAt)}</td>
      </tr>`;
    });
    setHTML(
      "waABBody",
      rows.length ? rows.join("") : "<tr><td colspan=\"5\">Aun no hay experimentos A/B ejecutados.</td></tr>"
    );
  }

  function renderWATemplates() {
    const totalTemplates = Array.isArray(S.db.waTemplates) ? S.db.waTemplates.length : 0;
    const canDeleteAny = totalTemplates > 1;
    const rows = S.db.waTemplates.slice(0, VIEW.rows).map((tpl) => {
      const body = String(tpl.body || "");
      return (
      `<tr>
        <td>${esc(tpl.name)}</td>
        <td>${esc(tpl.type)}</td>
        <td>${esc(body).slice(0, 140)}${body.length > 140 ? "..." : ""}</td>
        <td>
          <div class="inline-actions">
            <button class="mini-btn" type="button" data-wa-use-template="${esc(tpl.id)}">Usar</button>
            <button class="mini-btn" type="button" data-wa-edit-template="${esc(tpl.id)}">Editar</button>
            <button class="mini-btn danger" type="button" data-wa-del-template="${esc(tpl.id)}"${canDeleteAny ? "" : " disabled"}>Eliminar</button>
          </div>
        </td>
      </tr>`
    );
    });
    setHTML(
      "waTemplatesBody",
      rows.length ? rows.join("") : "<tr><td colspan=\"4\">Sin plantillas. Crea una para iniciar campanas.</td></tr>"
    );
  }

  function renderWAMetrics() {
    const logs = (S.db.waMessages || []).map((msg) => hydrateWAMessage(msg));
    const sent = logs.filter((x) => x.status === "sent").length;
    const opened = logs.filter((x) => x.status === "opened").length;
    const read = logs.filter((x) => x.status === "read").length;
    const queued = logs.filter((x) => x.status === "queued").length;
    const failed = logs.filter((x) => x.status === "failed").length;
    const replied = logs.filter((x) => x.status === "replied").length;
    const effective = sent + read + replied + opened;
    const replyRate = effective > 0 ? (replied / effective) * 100 : 0;
    const readRate = effective > 0 ? ((read + replied) / effective) * 100 : 0;
    const statusRows = [
      { key: "opened", label: "Abiertos WA", value: opened, cls: "warn" },
      { key: "sent", label: "Enviados", value: sent, cls: "ok" },
      { key: "read", label: "Leidos", value: read, cls: "ok" },
      { key: "queued", label: "En cola", value: queued, cls: "" },
      { key: "replied", label: "Respuestas", value: replied, cls: "ok" },
      { key: "failed", label: "Fallidos", value: failed, cls: "danger" }
    ];
    const total = statusRows.reduce((acc, row) => acc + row.value, 0);

    setHTML(
      "waMetricsList",
      [
        `<li><span class="priority-tag ok">Enviados</span>${sent}</li>`,
        `<li><span class="priority-tag warn">Abiertos WA</span>${opened}</li>`,
        `<li><span class="priority-tag ok">Leidos</span>${read}</li>`,
        `<li><span class="priority-tag">En cola</span>${queued}</li>`,
        `<li><span class="priority-tag danger">Fallidos</span>${failed}</li>`,
        `<li><span class="priority-tag warn">Respuestas</span>${replied}</li>`,
        `<li><span class="priority-tag">Tasa lectura</span>${fmtNum(readRate, 1)}%</li>`,
        `<li><span class="priority-tag">Tasa respuesta</span>${fmtNum(replyRate, 1)}%</li>`
      ].join("")
    );

    setHTML(
      "waStatusStack",
      total
        ? statusRows
          .filter((row) => row.value > 0)
          .map((row) => {
            const pct = (row.value / total) * 100;
            return `<div class="wa-stack-seg ${esc(row.cls)}" style="width:${pct.toFixed(2)}%" title="${esc(row.label)}: ${row.value}">
              ${esc(row.label)} ${row.value}
            </div>`;
          }).join("")
        : "<div class=\"wa-stack-empty\">Sin mensajes para visualizar.</div>"
    );

    setHTML(
      "waStatusTableBody",
      statusRows.map((row) => {
        const pct = total ? (row.value / total) * 100 : 0;
        const width = row.value > 0 ? Math.max(4, pct) : 0;
        return `<tr>
          <td><span class="priority-tag ${esc(row.cls)}">${esc(row.label)}</span></td>
          <td>${row.value}</td>
          <td>${fmtNum(pct, 1)}%</td>
          <td><div class="meter-track"><div class="meter-fill ${esc(row.cls)}" style="width:${width.toFixed(2)}%"></div></div></td>
        </tr>`;
      }).join("")
    );

    const audienceMap = new Map();
    logs.forEach((log) => {
      const key = log.audience || "direct";
      const bucket = audienceMap.get(key) || { outbound: 0, replied: 0 };
      if (["sent", "read", "opened", "queued", "replied"].includes(log.status)) bucket.outbound += 1;
      if (log.status === "replied") bucket.replied += 1;
      audienceMap.set(key, bucket);
    });
    const audienceRows = [...audienceMap.entries()]
      .map(([aud, stat]) => ({
        label: waAudienceLabel(aud),
        value: stat.outbound > 0 ? (stat.replied / stat.outbound) * 100 : 0
      }))
      .sort((a, b) => b.value - a.value);
    bars("waAudienceBars", audienceRows, (v) => `${fmtNum(v, 1)}%`);
  }

  function renderWABasicStatus() {
    const logs = (S.db.waMessages || []).map((msg) => hydrateWAMessage(msg));
    const today = todayISO();
    const dayLogs = logs.filter((x) => String(x.at || "").slice(0, 10) === today);
    const sent = dayLogs.filter((x) => x.status === "sent").length;
    const opened = dayLogs.filter((x) => x.status === "opened").length;
    const read = dayLogs.filter((x) => x.status === "read").length;
    const queued = dayLogs.filter((x) => x.status === "queued").length;
    const failed = dayLogs.filter((x) => x.status === "failed").length;
    const replied = dayLogs.filter((x) => x.status === "replied").length;
    const cfg = getWASettings();
    const mode = S.waUIMode === "advanced" ? "avanzado" : "basico";
    const queuePending = S.db.waQueue.filter((q) => q.status === "pending").length;
    const cMap = new Map(S.db.clients.map((c) => [c.id, c.name]));
    const last = logs[0];

    if (!last) {
      setHTML("waBasicStatusList", [
        `<li><span class="priority-tag">Canal</span>${esc(providerLabel(cfg.provider))}.</li>`,
        `<li><span class="priority-tag">Modo UI</span>${esc(mode)}.</li>`,
        `<li><span class="priority-tag">Autopilot</span>${cfg.automation.enabled ? "Activo" : "Inactivo"} | cola ${queuePending}.</li>`,
        "<li><span class=\"priority-tag\">Estado</span>Aun no hay mensajes en historial.</li>"
      ].join(""));
      return;
    }

    const lastClient = cMap.get(last.clientId) || last.to || "Cliente";
    const lastMsg = String(last.message || "").trim();
    const lastSnippet = lastMsg ? `${lastMsg.slice(0, 90)}${lastMsg.length > 90 ? "..." : ""}` : "(sin texto)";

    setHTML("waBasicStatusList", [
      `<li><span class="priority-tag">Canal</span>${esc(providerLabel(cfg.provider))} | autoenvio ${cfg.autoSend ? "activo" : "inactivo"}.</li>`,
      `<li><span class="priority-tag">Autopilot</span>${cfg.automation.enabled ? "Activo" : "Inactivo"} | modo ${esc(mode)} | cola ${queuePending}.</li>`,
      `<li><span class="priority-tag ok">Hoy</span>${opened} abiertos, ${sent} enviados, ${read} leidos, ${replied} respondidos, ${queued} en cola, ${failed} fallidos.</li>`,
      `<li><span class="priority-tag warn">Ultimo</span>${esc(waStatusLabel(last.status))} para ${esc(lastClient)} (${fmtDateTime(last.at)}).</li>`,
      `<li><span class="priority-tag">Mensaje</span>${esc(lastSnippet)}</li>`
    ].join(""));
  }

  function waGuidedSummary() {
    const cfg = getWASettings();
    const hasValidPhone = Boolean(waDigits(cfg.businessPhone));
    const hasMetaCreds = cfg.provider !== "meta_cloud" || Boolean(cfg.phoneNumberId && cfg.accessToken);
    const hasTemplates = Array.isArray(S.db.waTemplates) && S.db.waTemplates.length > 0;
    const prepared = Boolean(S.waCampaign && Array.isArray(S.waCampaign.items) && S.waCampaign.items.length > 0);
    const logs = (S.db.waMessages || []).map((msg) => hydrateWAMessage(msg));
    const outbound = logs.filter((x) => ["opened", "sent", "read", "replied"].includes(x.status)).length;

    const steps = [
      {
        id: "setup",
        focus: "waProvider",
        title: "Paso 1: Configura canal",
        done: hasValidPhone && hasMetaCreds,
        doneDetail: "Canal y credenciales listos.",
        pendingDetail: "Falta validar numero o credenciales del canal."
      },
      {
        id: "plantillas",
        focus: "waTemplateName",
        title: "Paso 2: Plantillas",
        done: hasTemplates,
        doneDetail: "Plantillas disponibles para campañas.",
        pendingDetail: "Necesitas al menos una plantilla."
      },
      {
        id: "asistente",
        focus: "waWizardAudience",
        title: "Paso 3: Asistente",
        done: hasTemplates,
        doneDetail: "Asistente listo para preparar audiencia.",
        pendingDetail: "Primero crea plantilla para usar asistente."
      },
      {
        id: "campanas",
        focus: "waAudience",
        title: "Paso 4: Ejecuta envio",
        done: prepared || outbound > 0,
        doneDetail: prepared ? "Hay audiencia preparada." : `Ya tienes ${outbound} envio(s) registrado(s).`,
        pendingDetail: "Prepara audiencia y ejecuta envio."
      },
    ];

    const doneCount = steps.filter((s) => s.done).length;
    const nextStep = steps.find((s) => !s.done) || null;
    return { steps, doneCount, nextStep };
  }

  function renderWAGuidedFlow() {
    const { steps, doneCount, nextStep } = waGuidedSummary();
    const total = Math.max(1, steps.length);
    const pct = Math.max(0, Math.min(100, (doneCount / total) * 100));
    const progressFill = $("waJourneyProgressFill");
    if (progressFill) progressFill.style.width = `${pct.toFixed(1)}%`;
    setText("waJourneyProgressText", `Progreso: ${doneCount}/${total} pasos listos.`);
    setText(
      "waJourneyNext",
      nextStep
        ? `Siguiente accion recomendada: ${nextStep.title}.`
        : "Excelente: ya completaste la ruta base de automatizacion."
    );

    setHTML(
      "waJourneyCards",
      steps.map((step, idx) => `<article class="wa-journey-card ${step.done ? "done" : ""}">
          <div class="wa-journey-head">
            <span class="step-pill">${idx + 1}</span>
            <strong>${esc(step.title)}</strong>
            <span class="badge ${step.done ? "ok" : "warn"}">${step.done ? "Listo" : "Pendiente"}</span>
          </div>
          <p>${esc(step.done ? step.doneDetail : step.pendingDetail)}</p>
          <div class="inline-actions">
            <button class="mini-btn whatsapp" type="button" data-wa-guide-go="${esc(step.id)}" data-wa-guide-focus="${esc(step.focus)}">${step.done ? "Revisar" : "Ir al paso"}</button>
          </div>
        </article>`).join("")
    );
  }

  function renderWAStateGuide() {
    setHTML("waStateGuide", [
      "<li><span class=\"priority-tag\">Abierto WA</span>El CRM abrio WhatsApp Web con el texto, pendiente de envio final.</li>",
      "<li><span class=\"priority-tag ok\">Enviado</span>Mensaje confirmado como enviado al cliente.</li>",
      "<li><span class=\"priority-tag ok\">Leido</span>Cliente ya abrio el mensaje.</li>",
      "<li><span class=\"priority-tag ok\">Respondido</span>Cliente contesto; la secuencia se detiene automaticamente.</li>"
    ].join(""));
  }

  function renderWALogs() {
    const cMap = new Map(S.db.clients.map((c) => [c.id, c]));
    const rows = (S.db.waMessages || []).map((msg) => hydrateWAMessage(msg)).slice(0, VIEW.rows).map((log) => {
      const client = cMap.get(log.clientId);
      const statusCls = log.status === "failed"
        ? "danger"
        : ["sent", "read", "replied"].includes(log.status)
          ? "ok"
          : "warn";
      const statusLabel = waStatusLabel(log.status);
      const template = log.templateName || log.templateId || "-";
      const markSentBtn = log.status === "opened"
        ? `<button class="mini-btn whatsapp" type="button" data-wa-mark-sent="${esc(log.id)}">Confirmar enviado</button>`
        : "";
      const markReadBtn = log.status === "sent"
        ? `<button class="mini-btn" type="button" data-wa-mark-read="${esc(log.id)}">Marcar leido</button>`
        : "";
      const canReply = ["opened", "sent", "read"].includes(log.status);
      const markReplyBtn = canReply
        ? `<button class="mini-btn" type="button" data-wa-mark-replied="${esc(log.id)}">Marcar respuesta</button>`
        : "";
      return `<tr>
        <td>${fmtDateTime(log.at)}</td>
        <td>${esc(client?.name || log.to || "Cliente eliminado")}</td>
        <td>${esc(template)}</td>
        <td>${esc(providerLabel(log.provider))}</td>
        <td><span class="badge ${statusCls}">${esc(statusLabel)}</span></td>
        <td>
          <div class="inline-actions">
            <button class="mini-btn" type="button" data-wa-view-msg="${esc(log.id)}">Ver mensaje</button>
            ${markSentBtn}
            ${markReadBtn}
            ${markReplyBtn}
          </div>
        </td>
      </tr>`;
    });
    setHTML(
      "waLogBody",
      rows.length ? rows.join("") : "<tr><td colspan=\"6\">Sin historial de envios WhatsApp.</td></tr>"
    );
  }

  function campaignSummaryRows() {
    if (!S.waCampaign) {
      return [
        ["Preparacion", "0", "Aun no preparas audiencia."],
        ["Envios", "0", "Sin ejecucion de lote."]
      ];
    }
    const items = Array.isArray(S.waCampaign.items) ? S.waCampaign.items : [];
    const total = items.length;
    const opened = items.filter((x) => x.status === "opened").length;
    const sent = items.filter((x) => x.status === "sent").length;
    const read = items.filter((x) => x.status === "read").length;
    const replied = items.filter((x) => x.status === "replied").length;
    const failed = items.filter((x) => x.status === "failed").length;
    const pending = items.filter((x) => !x.status || x.status === "pending").length;
    return [
      ["Audiencia", String(total), waAudienceLabel(S.waCampaign.audience || "risk")],
      ["Pendientes", String(pending), "Contactos aun sin ejecucion."],
      ["Abiertos WA", String(opened), "Chat abierto en wa.me, falta confirmar envio."],
      ["Enviados", String(sent), "Mensaje confirmado como enviado."],
      ["Leidos", String(read), "Cliente ya abrio el mensaje."],
      ["Respondidos", String(replied), "Cliente contesto en WhatsApp."],
      ["Fallidos", String(failed), failed ? "Revisar telefono/canal/API." : "Sin errores de envio."]
    ];
  }

  function renderWACampaignSummary() {
    const rows = campaignSummaryRows();
    setHTML(
      "waCampaignSummaryBody",
      rows.map((row) => `<tr><td>${esc(row[0])}</td><td>${esc(row[1])}</td><td>${esc(row[2])}</td></tr>`).join("")
    );
  }

  function renderWASetupChecklist() {
    const cfg = getWASettings();
    const techStatus = S.waTechStatus && typeof S.waTechStatus === "object" ? S.waTechStatus : localWATechFallback();
    const runtime = techStatus.runtime || {};
    const hasTemplates = Array.isArray(S.db.waTemplates) && S.db.waTemplates.length > 0;
    const hasValidPhone = Boolean(waDigits(cfg.businessPhone));
    const hasMetaCreds = cfg.provider !== "meta_cloud" || (cfg.phoneNumberId && cfg.accessToken);
    const hasMetaTracking = cfg.provider !== "meta_cloud" || Boolean(S.api.enabled && S.api.token);
    const hasWebhookSignature = cfg.provider !== "meta_cloud"
      || runtime.webhookSignatureRequired === false
      || runtime.webhookSignatureConfigured === true;
    const hasTestClient = S.db.clients.some((c) => waDigits(c.phone));
    const checklist = [
      { ok: hasValidPhone, title: "Numero de negocio", detail: hasValidPhone ? "Configurado." : "Falta numero de WhatsApp valido." },
      { ok: hasMetaCreds, title: "Credenciales API", detail: hasMetaCreds ? "Canal listo." : "Completa Phone Number ID y Access Token." },
      { ok: hasMetaTracking, title: "Webhook/Tracking", detail: hasMetaTracking ? "Sincronizacion de estados activa desde backend API." : "Inicia sesion con API activa para leer estados reales de webhook." },
      { ok: hasWebhookSignature, title: "Firma webhook", detail: hasWebhookSignature ? "Validacion de firma lista." : "Configura META_APP_SECRET para validar firma x-hub-signature-256." },
      { ok: hasTemplates, title: "Plantillas", detail: hasTemplates ? `${S.db.waTemplates.length} plantilla(s) disponible(s).` : "Crea al menos una plantilla." },
      { ok: hasTestClient, title: "Contacto objetivo", detail: hasTestClient ? "Hay clientes con telefono para envio." : "Agrega al menos un cliente con telefono valido." },
      { ok: cfg.automation.enabled, title: "Autopilot", detail: cfg.automation.enabled ? "Activo para cola automatica." : "Inactivo: solo ejecucion manual." }
    ];
    setHTML(
      "waSetupChecklist",
      checklist.map((x) => `<li><span class="priority-tag ${x.ok ? "ok" : "warn"}">${esc(x.title)}</span>${esc(x.detail)}</li>`).join("")
    );
  }

  function localWATechFallback() {
    const cfg = getWASettings();
    const queue = Array.isArray(S.db.waQueue) ? S.db.waQueue : [];
    const failedLogs = (S.db.waMessages || [])
      .filter((x) => x.status === "failed")
      .slice(0, 6)
      .map((x) => ({ id: x.id, to: x.to || "", error: x.error || "", at: x.statusUpdatedAt || x.updatedAt || x.at || nowISO() }));
    const queueByStatus = queue.reduce((acc, q) => {
      const st = String(q.status || "pending");
      acc[st] = (acc[st] || 0) + 1;
      return acc;
    }, {});
    return {
      now: nowISO(),
      integration: {
        provider: cfg.provider,
        hasCredentials: cfg.provider !== "meta_cloud" || Boolean(cfg.phoneNumberId && cfg.accessToken),
        hasAccessToken: Boolean(cfg.accessToken),
        phoneNumberId: cfg.phoneNumberId,
        automationEnabled: cfg.automation.enabled,
        webhookAutoReply: cfg.automation.webhookAutoReply,
        smartRules: cfg.smartRules,
        autoSend: cfg.autoSend,
        compliance: cfg.compliance,
        updatedAt: cfg.updatedAt
      },
      runtime: {
        apiHealthy: Boolean(S.api.enabled && S.api.token),
        workerEnabled: cfg.provider === "meta_cloud",
        workerIntervalMs: 45000,
        webhookVerifyTokenConfigured: true,
        webhookSignatureRequired: false,
        webhookSignatureConfigured: false,
        destructiveSyncEnabled: false
      },
      worker: null,
      webhook: null,
      queue: {
        byStatus: queueByStatus,
        oldestPending: queue
          .filter((q) => ["pending", "failed"].includes(q.status))
          .sort((a, b) => new Date(a.dueAt || 0).getTime() - new Date(b.dueAt || 0).getTime())[0] || null
      },
      messages30d: {
        byStatus: (S.db.waMessages || []).reduce((acc, row) => {
          const st = row.status || "queued";
          acc[st] = (acc[st] || 0) + 1;
          return acc;
        }, {})
      },
      recentErrors: failedLogs
    };
  }

  function renderWATechPanel() {
    const status = S.waTechStatus && typeof S.waTechStatus === "object"
      ? S.waTechStatus
      : localWATechFallback();
    const integration = status.integration || {};
    const runtime = status.runtime || {};
    const queueByStatus = status.queue?.byStatus || {};
    const pending = num(queueByStatus.pending, 0);
    const failed = num(queueByStatus.failed, 0);
    const sent = num(queueByStatus.sent, 0) + num(queueByStatus.queued, 0);
    const workerAt = status.worker?.at || "";
    const webhookAt = status.webhook?.at || "";
    const checklist = [
      {
        ok: runtime.apiHealthy || Boolean(S.api.enabled && S.api.token),
        title: "API",
        detail: runtime.apiHealthy ? "Conectada y respondiendo." : "Sin conexion API en este momento."
      },
      {
        ok: integration.provider !== "meta_cloud" || integration.hasCredentials,
        title: "Credenciales",
        detail: integration.provider === "meta_cloud"
          ? (integration.hasCredentials ? "Phone Number ID y token listos." : "Falta Phone Number ID o Access Token.")
          : "Modo wa.me (sin token)."
      },
      {
        ok: runtime.webhookVerifyTokenConfigured !== false,
        title: "Webhook",
        detail: webhookAt ? `Ultimo evento: ${fmtDateTime(webhookAt)}.` : "Aun sin eventos webhook recientes."
      },
      {
        ok: runtime.webhookSignatureRequired !== true || runtime.webhookSignatureConfigured === true,
        title: "Firma webhook",
        detail: runtime.webhookSignatureRequired
          ? (runtime.webhookSignatureConfigured ? "Firma x-hub-signature-256 validada por backend." : "Configura META_APP_SECRET para validar firmas.")
          : "Firma webhook opcional en este entorno."
      },
      {
        ok: runtime.workerEnabled !== false,
        title: "Worker cola",
        detail: workerAt
          ? `Ultima ejecucion: ${fmtDateTime(workerAt)}.`
          : "Worker activo, pendiente primer ciclo."
      },
      {
        ok: failed === 0,
        title: "Errores",
        detail: failed ? `${failed} item(s) fallidos en cola.` : "Sin fallos activos en cola."
      }
    ];
    setHTML(
      "waTechChecklist",
      checklist.map((x) => `<li><span class="priority-tag ${x.ok ? "ok" : "warn"}">${esc(x.title)}</span>${esc(x.detail)}</li>`).join("")
    );
    const matrixRows = [
      ["Canal", integration.provider === "meta_cloud" ? "Meta Cloud API" : "wa.me", integration.provider === "meta_cloud" ? "Envio directo + estados por webhook." : "Apertura asistida en WhatsApp Web."],
      ["Autopilot", integration.automationEnabled ? "Activo" : "Inactivo", integration.automationEnabled ? "Reglas y cola automatica habilitadas." : "Solo ejecucion manual."],
      ["Webhook auto-reply", integration.webhookAutoReply ? "Activo" : "Inactivo", integration.webhookAutoReply ? "Respuestas entrantes marcan estado automaticamente." : "Se requiere marcacion manual de respuesta."],
      ["Smart rules", integration.smartRules?.enabled ? "Activas" : "Inactivas", integration.smartRules?.autoKeywordReply ? "Keyword auto-reply activo." : "Sin auto-reply por keyword."],
      ["Cola", `${pending} pendiente(s)`, `${sent} enviado(s) | ${failed} fallido(s).`],
      ["Ventana", `${String(integration.compliance?.startHour ?? 8).padStart(2, "0")}:00-${String(integration.compliance?.endHour ?? 19).padStart(2, "0")}:00`, `Max ${integration.compliance?.maxPerHour ?? 20} por hora.`],
      ["Worker", runtime.workerEnabled ? "Activo" : "Inactivo", runtime.workerEnabled ? `Intervalo ${runtime.workerIntervalMs || 0} ms.` : "Activalo en backend (.env)."],
      ["Sync destructivo", runtime.destructiveSyncEnabled ? "Permitido" : "Bloqueado", runtime.destructiveSyncEnabled ? "replaceExisting habilitado por entorno." : "Protegido: solo sync seguro por upsert."]
    ];
    setHTML(
      "waTechMatrixBody",
      matrixRows.map((row) => `<tr><td>${esc(row[0])}</td><td>${esc(row[1])}</td><td>${esc(row[2])}</td></tr>`).join("")
    );
    const errors = Array.isArray(status.recentErrors) ? status.recentErrors : [];
    setHTML(
      "waTechErrorsBody",
      errors.length
        ? errors.map((row) => `<tr><td>${fmtDateTime(row.at)}</td><td>${esc(row.to || "-")}</td><td>${esc(String(row.error || "").slice(0, 180))}</td></tr>`).join("")
        : "<tr><td colspan=\"3\">Sin errores recientes.</td></tr>"
    );
  }

  function renderWAKanbanBoard() {
    const rows = waConversationRows();
    const lanes = [
      { key: "opened", label: "Abierto WA", cls: "warn" },
      { key: "sent", label: "Enviado", cls: "ok" },
      { key: "read", label: "Leido", cls: "ok" },
      { key: "replied", label: "Respondido", cls: "ok" },
      { key: "failed", label: "Fallido", cls: "danger" }
    ];
    const html = lanes.map((lane) => {
      const bucket = rows.filter((row) => (row.last?.status || "queued") === lane.key);
      const items = bucket.slice(0, 7);
      const cards = items.length
        ? items.map((row) => {
          const lastAt = fmtDateTime(row.last?.statusUpdatedAt || row.last?.updatedAt || row.last?.at || nowISO());
          const nextFollow = row.nextQueue?.dueAt ? `Prox: ${fmtDateTime(row.nextQueue.dueAt)}` : "Sin seguimiento";
          return `<article class="wa-kanban-card">
            <strong>${esc(row.name)}</strong>
            <span class="wa-kanban-meta">${esc(lastAt)}</span>
            <span class="wa-kanban-meta">${esc(nextFollow)}</span>
          </article>`;
        }).join("")
        : "<article class=\"wa-kanban-card\"><span class=\"wa-kanban-meta\">Sin conversaciones</span></article>";
      return `<section class="wa-kanban-lane">
        <header class="wa-kanban-head">
          <span>${esc(lane.label)}</span>
          <span class="badge ${esc(lane.cls)}">${bucket.length}</span>
        </header>
        <div class="wa-kanban-list">${cards}</div>
      </section>`;
    }).join("");
    setHTML("waKanbanBoard", html || "<p class=\"hint-inline\">Sin datos de conversaciones.</p>");
  }

  function renderWAStatusMatrix() {
    const rows = waConversationRows();
    const statuses = ["opened", "sent", "read", "replied", "failed"];
    setHTML(
      "waStatusMatrixBody",
      statuses.map((status) => {
        const group = rows.filter((row) => (row.last?.status || "queued") === status);
        const withFollow = group.filter((row) => row.nextQueue).length;
        const withoutFollow = Math.max(0, group.length - withFollow);
        return `<tr>
          <td><span class="priority-tag ${status === "failed" ? "danger" : status === "opened" ? "warn" : "ok"}">${esc(waStatusLabel(status))}</span></td>
          <td>${group.length}</td>
          <td>${withFollow}</td>
          <td>${withoutFollow}</td>
        </tr>`;
      }).join("")
    );
  }

  function waConversationRows() {
    const logs = (S.db.waMessages || []).map((msg) => hydrateWAMessage(msg)).slice();
    const clients = new Map(S.db.clients.map((c) => [c.id, c]));
    const queue = (S.db.waQueue || [])
      .filter((q) => q.status === "pending")
      .slice()
      .sort((a, b) => new Date(a.dueAt || 0).getTime() - new Date(b.dueAt || 0).getTime());
    const nextQueueByClient = new Map();
    queue.forEach((q) => {
      if (!q.clientId || nextQueueByClient.has(q.clientId)) return;
      nextQueueByClient.set(q.clientId, q);
    });

    const map = new Map();
    logs.forEach((log) => {
      const key = log.clientId ? `c:${log.clientId}` : `p:${waDigits(log.to) || log.to || log.id}`;
      const sentAt = log.sentAt || (["sent", "read", "replied"].includes(log.status) ? log.at : "");
      const readAt = log.readAt || (["read", "replied"].includes(log.status) ? (log.repliedAt || log.at) : "");
      const repliedAt = log.repliedAt || (log.status === "replied" ? log.at : "");
      const atMs = new Date(log.at || 0).getTime();
      const row = map.get(key);
      if (!row) {
        map.set(key, {
          key,
          clientId: log.clientId || "",
          name: clients.get(log.clientId)?.name || log.to || "Sin identificar",
          last: log,
          sentAt: sentAt || "",
          readAt: readAt || "",
          repliedAt: repliedAt || "",
          count: 1
        });
        return;
      }
      row.count += 1;
      const lastMs = new Date(row.last?.at || 0).getTime();
      if (atMs > lastMs) row.last = log;
      if (sentAt) {
        const prevMs = new Date(row.sentAt || 0).getTime();
        if (!row.sentAt || new Date(sentAt).getTime() > prevMs) row.sentAt = sentAt;
      }
      if (readAt) {
        const prevMs = new Date(row.readAt || 0).getTime();
        if (!row.readAt || new Date(readAt).getTime() > prevMs) row.readAt = readAt;
      }
      if (repliedAt) {
        const prevMs = new Date(row.repliedAt || 0).getTime();
        if (!row.repliedAt || new Date(repliedAt).getTime() > prevMs) row.repliedAt = repliedAt;
      }
    });

    return [...map.values()]
      .map((row) => ({
        ...row,
        nextQueue: nextQueueByClient.get(row.clientId || "")
      }))
      .sort((a, b) => new Date(b.last?.at || 0).getTime() - new Date(a.last?.at || 0).getTime());
  }

  function renderWAConversationTable() {
    const rows = waConversationRows();
    setHTML(
      "waConversationBody",
      rows.length
        ? rows.slice(0, VIEW.rows).map((row) => {
          const status = row.last?.status || "queued";
          const statusCls = status === "failed"
            ? "danger"
            : ["sent", "read", "replied"].includes(status)
              ? "ok"
              : "warn";
          const nextFollow = row.nextQueue ? fmtDateTime(row.nextQueue.dueAt) : "-";
          return `<tr>
            <td>${esc(row.name)}</td>
            <td><span class="badge ${statusCls}">${esc(waStatusLabel(status))}</span></td>
            <td>${row.sentAt ? fmtDateTime(row.sentAt) : "-"}</td>
            <td>${row.readAt ? fmtDateTime(row.readAt) : "-"}</td>
            <td>${row.repliedAt ? fmtDateTime(row.repliedAt) : "-"}</td>
            <td>${esc(nextFollow)}</td>
            <td><button class="mini-btn" type="button" data-wa-track-view="${esc(row.last?.id || "")}">Ver ultimo</button></td>
          </tr>`;
        }).join("")
        : "<tr><td colspan=\"7\">Sin conversaciones para seguimiento todavia.</td></tr>"
    );
    renderWAKanbanBoard();
    renderWAStatusMatrix();
  }

  function renderWATrackingSummary() {
    const rows = waConversationRows();
    const waitingSend = rows.filter((row) => row.last?.status === "opened").length;
    const waitingRead = rows.filter((row) => row.last?.status === "sent").length;
    const waitingReply = rows.filter((row) => row.last?.status === "read").length;
    const replied = rows.filter((row) => row.last?.status === "replied").length;
    const failed = rows.filter((row) => row.last?.status === "failed").length;
    const queued = rows.filter((row) => row.nextQueue).length;
    setHTML("waTrackingSummary", [
      `<li><span class="priority-tag">Conversaciones</span>${rows.length} activas.</li>`,
      `<li><span class="priority-tag warn">Pendiente envio</span>${waitingSend} en estado abierto WA.</li>`,
      `<li><span class="priority-tag warn">Pendiente lectura</span>${waitingRead} enviadas sin lectura.</li>`,
      `<li><span class="priority-tag">Pendiente respuesta</span>${waitingReply} leidas sin respuesta.</li>`,
      `<li><span class="priority-tag ok">Respondidas</span>${replied} conversaciones cerradas por respuesta.</li>`,
      `<li><span class="priority-tag ${failed ? "danger" : "ok"}">Errores/cola</span>${failed} fallidas | ${queued} con siguiente seguimiento programado.</li>`
    ].join(""));
  }

  function renderAutomation() {
    applyWASettingsToUI();
    applyWAUIMode();
    renderWATemplates();
    renderWAAutoPanels();
    renderWASetupChecklist();
    renderWATechPanel();
    renderWAWizard();
    renderWACampaignSummary();
    renderWAMetrics();
    renderWABasicStatus();
    renderWAGuidedFlow();
    renderWAStateGuide();
    renderWAConversationTable();
    renderWALogs();
    renderWACampaignResult();
  }

  function recordWAMessage(entry) {
    const saved = hydrateWAMessage({ id: uid("wam"), ...entry });
    pushCap(S.db.waMessages, saved, LIMIT.waMessages);
    return saved;
  }

  async function sendWhatsAppMessage(client, message, meta = {}) {
    const cfg = getWASettings();
    const to = waDigits(client?.phone || "");
    if (!client || !to) {
      const error = "Telefono de cliente invalido";
      const failedLog = recordWAMessage({
        at: nowISO(),
        clientId: client?.id || "",
        to,
        provider: cfg.provider,
        status: "failed",
        templateId: meta.templateId || "",
        templateName: meta.templateName || "",
        audience: meta.audience || "",
        message: String(message || "").slice(0, 400),
        error,
        sequenceId: meta.sequenceId || "",
        sequenceStep: num(meta.sequenceStep, 0),
        ruleType: meta.ruleType || "",
        source: meta.source || "",
        abKey: meta.abKey || "",
        variantId: meta.variantId || ""
      });
      if (meta.source === "automation") {
        recordWAAutomation("Fallo automatico", `${to} | ${error}`, "warn");
      }
      save();
      throw new Error(failedLog.error || error);
    }

    if (cfg.provider === "meta_cloud" && (!cfg.phoneNumberId || !cfg.accessToken)) {
      const error = "Credenciales Meta incompletas. Guarda Phone Number ID y Access Token en Paso 1.";
      const failedLog = recordWAMessage({
        at: nowISO(),
        clientId: client?.id || "",
        to,
        provider: "meta_cloud",
        status: "failed",
        templateId: meta.templateId || "",
        templateName: meta.templateName || "",
        audience: meta.audience || "",
        message: String(message || "").slice(0, 400),
        error,
        sequenceId: meta.sequenceId || "",
        sequenceStep: num(meta.sequenceStep, 0),
        ruleType: meta.ruleType || "",
        source: meta.source || "api_send",
        abKey: meta.abKey || "",
        variantId: meta.variantId || ""
      });
      save();
      throw new Error(failedLog.error || error);
    }

    if (cfg.provider === "wa_link") {
      openWhatsApp(client.phone, message);
      const openedLog = recordWAMessage({
        at: nowISO(),
        clientId: client.id,
        to,
        provider: cfg.provider,
        status: "opened",
        templateId: meta.templateId || "",
        templateName: meta.templateName || "",
        audience: meta.audience || "",
        message: String(message || "").slice(0, 400),
        error: "",
        sequenceId: meta.sequenceId || "",
        sequenceStep: num(meta.sequenceStep, 0),
        ruleType: meta.ruleType || "",
        source: meta.source || "",
        abKey: meta.abKey || "",
        variantId: meta.variantId || ""
      });
      if (num(meta.sequenceStep, 0) === 1) trackABDelivery(openedLog);
      save();
      return { status: "opened" };
    }

    if (S.api.enabled && S.api.token) {
      try {
        const payload = await apiRequest("/whatsapp/send", {
          method: "POST",
          body: {
            clientId: client.id || "",
            to,
            message: String(message || "").slice(0, 4096),
            templateId: meta.templateId || "",
            templateName: meta.templateName || "",
            audience: meta.audience || "",
            sequenceId: meta.sequenceId || "",
            sequenceStep: num(meta.sequenceStep, 0),
            ruleType: meta.ruleType || "",
            source: meta.source || "",
            abKey: meta.abKey || "",
            variantId: meta.variantId || "",
            phoneNumberId: cfg.phoneNumberId || "",
            accessToken: cfg.accessToken || ""
          }
        });

        let latest = null;
        if (payload?.item) {
          mergeWAMessagesFromAPI([payload.item]);
          latest = mapApiWAMessageRow(payload.item);
        } else {
          latest = recordWAMessage({
            at: nowISO(),
            clientId: client.id,
            to,
            provider: "meta_cloud",
            status: "queued",
            templateId: meta.templateId || "",
            templateName: meta.templateName || "",
            audience: meta.audience || "",
            message: String(message || "").slice(0, 400),
            error: "",
            sequenceId: meta.sequenceId || "",
            sequenceStep: num(meta.sequenceStep, 0),
            ruleType: meta.ruleType || "",
            source: meta.source || "api_send",
            abKey: meta.abKey || "",
            variantId: meta.variantId || ""
          });
          save(true);
        }
        if (latest?.status === "sent" && num(meta.sequenceStep, 0) === 1) trackABDelivery(latest);
        pullWAMessagesFromAPI({ silent: true, refreshOnChange: false }).catch(() => {});
        return {
          status: latest?.status || "queued",
          graphStatus: String(payload?.graph?.status || "").trim(),
          fallbackTemplateName: String(payload?.graph?.fallbackTemplate?.name || "").trim(),
          graphReason: String(payload?.graph?.reason || "").trim()
        };
      } catch (err) {
        const errorText = formatWAErrorMessage(String(err?.message || err || "error"));
        recordWAMessage({
          at: nowISO(),
          clientId: client.id,
          to,
          provider: "meta_cloud",
          status: "failed",
          templateId: meta.templateId || "",
          templateName: meta.templateName || "",
          audience: meta.audience || "",
          message: String(message || "").slice(0, 400),
          error: errorText,
          sequenceId: meta.sequenceId || "",
          sequenceStep: num(meta.sequenceStep, 0),
          ruleType: meta.ruleType || "",
          source: meta.source || "api_send",
          abKey: meta.abKey || "",
          variantId: meta.variantId || ""
        });
        save(true);
        throw new Error(errorText);
      }
    }

    try {
      const endpoint = `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.phoneNumberId)}/messages`;
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${cfg.accessToken}`
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to,
          type: "text",
          text: { body: String(message || "").slice(0, 4096) }
        })
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload?.error?.message || `HTTP ${response.status}`);
      }
      const sentLog = recordWAMessage({
        at: nowISO(),
        clientId: client.id,
        to,
        provider: cfg.provider,
        status: "sent",
        templateId: meta.templateId || "",
        templateName: meta.templateName || "",
        audience: meta.audience || "",
        message: String(message || "").slice(0, 400),
        externalId: payload?.messages?.[0]?.id || "",
        error: "",
        sequenceId: meta.sequenceId || "",
        sequenceStep: num(meta.sequenceStep, 0),
        ruleType: meta.ruleType || "",
        source: meta.source || "",
        abKey: meta.abKey || "",
        variantId: meta.variantId || ""
      });
      if (num(meta.sequenceStep, 0) === 1) trackABDelivery(sentLog);
      save();
      return { status: "sent" };
    } catch (err) {
      const humanError = formatWAErrorMessage(String(err?.message || err || "error"));
      recordWAMessage({
        at: nowISO(),
        clientId: client.id,
        to,
        provider: cfg.provider,
        status: "failed",
        templateId: meta.templateId || "",
        templateName: meta.templateName || "",
        audience: meta.audience || "",
        message: String(message || "").slice(0, 400),
        error: humanError,
        sequenceId: meta.sequenceId || "",
        sequenceStep: num(meta.sequenceStep, 0),
        ruleType: meta.ruleType || "",
        source: meta.source || "",
        abKey: meta.abKey || "",
        variantId: meta.variantId || ""
      });
      save();
      throw new Error(humanError);
    }
  }

  function renderWACampaignResult() {
    if (!S.waCampaign) {
      setHTML("waCampaignList", "<li>Primero prepara audiencia. Luego envia en lote manual o activa autoenvio.</li>");
      renderWACampaignSummary();
      return;
    }

    if (!S.waCampaign.items.length) {
      setHTML("waCampaignList", `<li>Sin clientes para la audiencia ${esc(WA_AUDIENCE_LABEL[S.waCampaign.audience] || S.waCampaign.audience)}.</li>`);
      renderWACampaignSummary();
      return;
    }

    setHTML(
      "waCampaignList",
      S.waCampaign.items.map((item, idx) => {
        const client = S.db.clients.find((c) => c.id === item.clientId);
        if (!client) return "";
        const status = item.status || "pending";
        const statusLabel = waStatusLabel(status);
        const cls = status === "sent" ? "ok" : status === "failed" ? "danger" : "warn";
        return `<li><span class="priority-tag ${cls}">${esc(statusLabel)}</span><strong>${esc(client.name)}</strong> | ${esc(client.phone || "Sin telefono")} | ${item.days} dia(s) sin compra.<div class="inline-actions"><button class="mini-btn whatsapp" type="button" data-wa-send-item="${idx}">Enviar</button></div></li>`;
      }).join("")
    );
    renderWACampaignSummary();
  }

  async function runWACampaign() {
    const audience = $("waAudience")?.value || "risk";
    let templateId = $("waTemplateSelect")?.value || "";
    if (!templateId) {
      templateId = suggestTemplateByAudience(audience, false) || "";
    }
    const draft = ($("waTemplateDraft")?.value || "").trim();
    if (!draft) {
      toast("Escribe o selecciona una plantilla valida", "error");
      return null;
    }

    const tpl = S.db.waTemplates.find((x) => x.id === templateId);
    if (!templateId || !tpl) {
      toast("Selecciona una plantilla valida en Paso 2 antes de enviar.", "error");
      return null;
    }
    const clients = getAudienceClients(audience)
      .filter((client) => waDigits(client.phone))
      .slice(0, 60);

    S.waCampaign = {
      audience,
      templateId: templateId || "",
      templateName: tpl?.name || "Libre",
      templateBody: draft,
      items: clients.map((client) => ({
        clientId: client.id,
        message: buildMessage(draft, client),
        days: Math.max(0, daysSince(client.lastPurchase)),
        status: "pending",
        lastAt: ""
      }))
    };

    renderWACampaignResult();
    renderWAGuidedFlow();
    logAudit("Campana WhatsApp", `${WA_AUDIENCE_LABEL[audience] || audience}: ${S.waCampaign.items.length} destinatario(s)`, "info");
    const cfg = getWASettings();
    const prepared = S.waCampaign.items.length;
    if (!cfg.autoSend || !prepared) return { prepared, autoSent: false, provider: cfg.provider };

    const summary = await sendCampaignBatch({ autoMode: true, silentMissing: true });
    return {
      prepared,
      autoSent: true,
      provider: cfg.provider,
      sent: summary.sent,
      failed: summary.failed,
      blocked: summary.blocked || ""
    };
  }

  async function sendCampaignItem(index, silent = false) {
    if (!S.waCampaign || !S.waCampaign.items[index]) return false;
    const item = S.waCampaign.items[index];
    const client = S.db.clients.find((c) => c.id === item.clientId);
    if (!client) {
      item.status = "failed";
      if (!silent) renderWACampaignResult();
      return false;
    }
    try {
      const result = await sendWhatsAppMessage(client, item.message, {
        templateId: S.waCampaign.templateId,
        templateName: S.waCampaign.templateName,
        audience: S.waCampaign.audience
      });
      item.status = result.status;
      item.lastAt = nowISO();
      if (!silent) {
        renderWACampaignResult();
        renderWAMetrics();
        renderWALogs();
        renderWABasicStatus();
        renderWAAutoPanels();
        renderWAConversationTable();
      }
      return true;
    } catch {
      item.status = "failed";
      item.lastAt = nowISO();
      if (!silent) {
        renderWACampaignResult();
        renderWAMetrics();
        renderWALogs();
        renderWABasicStatus();
        renderWAAutoPanels();
        renderWAConversationTable();
      }
      return false;
    }
  }

  async function sendCampaignBatch(options = {}) {
    const autoMode = Boolean(options.autoMode);
    const silentMissing = Boolean(options.silentMissing);
    const ignoreCompliance = Boolean(options.ignoreCompliance);
    if (!S.waCampaign || !S.waCampaign.items.length) {
      if (!silentMissing) toast("Primero prepara una audiencia", "error");
      return { sent: 0, failed: 0, blocked: "" };
    }
    const pendingIndexes = S.waCampaign.items
      .map((item, idx) => ({ item, idx }))
      .filter((x) => ["pending", "failed"].includes(x.item.status || "pending"))
      .map((x) => x.idx);
    if (!pendingIndexes.length) {
      if (!silentMissing) toast("No hay destinatarios pendientes para enviar", "info");
      return { sent: 0, failed: 0, blocked: "" };
    }

    let blocked = "";
    if (!ignoreCompliance) blocked = getComplianceBlockReason();
    if (blocked) {
      if (!silentMissing) toast(blocked, "warn");
      return { sent: 0, failed: 0, blocked };
    }

    let cap = pendingIndexes.length;
    if (!ignoreCompliance) {
      const cfg = getWASettings();
      const key = localHourKey(new Date());
      const used = S.db.waMessages.filter((m) => {
        if (!["sent", "read", "opened", "queued"].includes(m.status)) return false;
        const at = new Date(m.at || 0);
        if (Number.isNaN(at.getTime())) return false;
        return localHourKey(at) === key;
      }).length;
      cap = Math.max(0, Math.min(pendingIndexes.length, cfg.compliance.maxPerHour - used));
    }
    if (!cap) {
      if (!silentMissing) toast("Sin capacidad por limite horario. Intenta en la siguiente hora.", "warn");
      return { sent: 0, failed: 0, blocked: "Sin capacidad por limite horario." };
    }

    let sent = 0;
    let failed = 0;

    for (const idx of pendingIndexes.slice(0, cap)) {
      const ok = await sendCampaignItem(idx, true);
      if (ok) sent += 1;
      else failed += 1;
      await new Promise((resolve) => setTimeout(resolve, 180));
    }

    renderWACampaignResult();
    renderWAMetrics();
    renderWALogs();
    renderWABasicStatus();
    renderWAAutoPanels();
    renderWAConversationTable();
    const postfix = autoMode && getWASettings().provider === "wa_link"
      ? ". Recuerda: wa.me abre WhatsApp Web y requiere confirmar envio alli."
      : "";
    const title = autoMode ? "Envio automatico finalizado" : "Envio por lote finalizado";
    toast(`${title}: ${sent} ok / ${failed} fallidos${postfix}`, failed ? "warn" : "ok");
    return { sent, failed, blocked: "" };
  }

  async function triggerClientWhatsApp(clientId, message = "") {
    const client = S.db.clients.find((c) => c.id === clientId);
    if (!client) return toast("Cliente no encontrado para WhatsApp", "error");
    const finalMessage = message || buildMessage("Hola {cliente}, te saluda CRM Cafe Integral.", client);
    try {
      const result = await sendWhatsAppMessage(client, finalMessage, { templateName: "Directo", audience: "direct" });
      renderWAMetrics();
      renderWALogs();
      renderWABasicStatus();
      renderWAConversationTable();
      const type = result.status === "sent" ? "ok" : "info";
      toast("Mensaje enviado a WhatsApp", type);
      logAudit("Contacto WhatsApp", `${client.name} (${client.phone})`, "info");
    } catch (err) {
      renderWAMetrics();
      renderWALogs();
      renderWABasicStatus();
      renderWAConversationTable();
      toast(`Fallo envio WhatsApp: ${err?.message || "error"}`, "error");
    }
  }

  function safePastDate(v, fb = todayISO()) {
    if (!v) return fb;
    return v > todayISO() ? todayISO() : v;
  }

  function stockPlan(product, qtyUnits) {
    const need = round((num(qtyUnits) * num(product.presentation, 250)) / 1000, 3);
    const cand = S.db.inventory
      .filter((i) => i.category === product.category && num(i.quantity) > 0)
      .sort((a, b) => {
        const byCreated = new Date(a.createdAt || 0).getTime() - new Date(b.createdAt || 0).getTime();
        if (byCreated !== 0) return byCreated;
        return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime();
      });
    const out = [];
    let r = need, cost = 0;
    for (const i of cand) {
      if (r <= 0) break;
      const use = round(Math.min(num(i.quantity), r), 3);
      if (use <= 0) continue;
      out.push({ id: i.id, batch: i.batch, use, after: round(num(i.quantity) - use, 3), c: num(i.cost) * use });
      r = round(r - use, 3);
      cost += num(i.cost) * use;
    }
    return r > 0 ? null : { out, cost: round(cost, 2) };
  }

  function applyPlan(plan, ref) {
    plan.out.forEach((x) => {
      const i = S.db.inventory.find((v) => v.id === x.id);
      if (!i) return;
      i.quantity = x.after;
      i.updatedAt = nowISO();
      pushCap(S.db.movements, { id: uid("mov"), date: nowISO(), itemId: i.id, batch: i.batch, type: "salida", quantity: x.use, resultingQty: i.quantity, source: "Venta", note: `Venta ${ref}` }, LIMIT.movements);
    });
  }

  function download(name, content, type) {
    const b = new Blob([content], { type });
    const u = URL.createObjectURL(b);
    const a = document.createElement("a");
    a.href = u;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 500);
  }
  const csvCell = (v) => {
    const s = String(v ?? "");
    return s.includes(",") || s.includes("\"") || s.includes("\n") ? `"${s.replace(/\"/g, "\"\"")}"` : s;
  };

  function backup(reason) {
    const b = read(BACKUP_KEY, []);
    b.unshift({ at: nowISO(), reason, db: S.db });
    b.length = Math.min(4, b.length);
    try {
      write(BACKUP_KEY, b);
      setText("backupStatus", `Backup: ${reason} ${new Date().toLocaleTimeString(localeTag(), { hour12: false })}`);
    } catch {
      setText("backupStatus", "Backup: limite localStorage");
    }
  }

  function startAutoBackup() {
    if (S.timer) clearInterval(S.timer);
    S.timer = setInterval(() => { if (S.session) backup("auto"); }, AUTO_BACKUP_MS);
  }

  function syncSuggestedSalePrice() {
    const product = S.db.products.find((x) => x.id === ($("saleProduct")?.value || ""));
    const client = S.db.clients.find((x) => x.id === ($("saleClient")?.value || ""));
    const input = $("saleUnitPrice");
    if (!product || !input) return;
    input.value = String(priceBySegment(client, product));
  }

  function bind() {
    window.addEventListener("focus", () => {
      if (!S.api.enabled || !S.api.token || !S.session) return;
      pullSnapshotFromAPI({ silent: true, refreshOnChange: true }).catch(() => {});
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) return;
      if (!S.api.enabled || !S.api.token || !S.session) return;
      pullSnapshotFromAPI({ silent: true, refreshOnChange: true }).catch(() => {});
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".module-subtabs [data-md-pane-btn]");
      if (!btn) return;
      const section = btn.closest(".module");
      if (!section?.id) return;
      e.preventDefault();
      applyModulePane(section.id, btn.dataset.mdPaneBtn || "");
    });

    $$("#navMenu .nav-btn").forEach((b) => b.addEventListener("click", () => {
      if (!policy().sections.includes(b.dataset.section)) return;
      setSection(b.dataset.section);
    }));

    $$("#navMenu [data-nav-group-toggle]").forEach((btn) => btn.addEventListener("click", () => {
      toggleNavGroup(btn.dataset.navGroupToggle || "");
    }));

    $("sidebarCompactToggle")?.addEventListener("click", () => {
      setSidebarCompactMode(!S.ui.sidebarCompact, true);
      applyNavVisibility();
    });

    $("accessBtn")?.addEventListener("click", () => {
      const isOpen = $("accessPanel")?.classList.contains("open");
      if (isOpen) return closeAccessPanel();
      syncUIControls();
      openAccessPanel();
    });
    $("accessCloseBtn")?.addEventListener("click", closeAccessPanel);
    $("accessBackdrop")?.addEventListener("click", closeAccessPanel);
    $("commandBtn")?.addEventListener("click", () => {
      if (S.command.open) return closeCommandPalette();
      closeAccessPanel();
      openCommandPalette();
    });
    $("commandCloseBtn")?.addEventListener("click", closeCommandPalette);
    $("commandBackdrop")?.addEventListener("click", closeCommandPalette);
    $("commandInput")?.addEventListener("input", () => {
      S.command.index = 0;
      renderCommandPalette();
    });
    $("commandList")?.addEventListener("click", async (e) => {
      const item = e.target.closest("[data-command-id]");
      if (!item) return;
      await executeCommand(item.dataset.commandId || "");
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
        e.preventDefault();
        closeAccessPanel();
        if (S.command.open) closeCommandPalette();
        else openCommandPalette();
        return;
      }
      if (e.key === "Escape") {
        if (S.command.open) {
          closeCommandPalette();
          return;
        }
        closeAccessPanel();
        return;
      }
      if (!S.command.open) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const rows = Array.isArray(S.command.rows) ? S.command.rows : [];
        if (!rows.length) return;
        const delta = e.key === "ArrowDown" ? 1 : -1;
        const next = S.command.index + delta;
        S.command.index = ((next % rows.length) + rows.length) % rows.length;
        renderCommandPalette();
        return;
      }
      if (e.key === "Enter") {
        const rows = Array.isArray(S.command.rows) ? S.command.rows : [];
        const target = rows[S.command.index];
        if (target?.id) {
          e.preventDefault();
          executeCommand(target.id).catch(() => {});
        }
      }
    });

    $("uiLangSelect")?.addEventListener("change", () => {
      S.ui.lang = $("uiLangSelect")?.value === "en" ? "en" : "es";
      applyUIPreferences({ persist: true });
      applyNavVisibility();
      setSection(S.section);
      if (!S.session) setText("roleBadge", t("roleEmpty"));
      updateRuntimeBadge().catch(() => {});
      refresh();
    });

    $("uiThemeSelect")?.addEventListener("change", () => {
      S.ui.theme = $("uiThemeSelect")?.value === "night" ? "night" : "light";
      applyUIPreferences({ persist: true });
    });

    $("uiContrastToggle")?.addEventListener("change", () => {
      S.ui.contrast = $("uiContrastToggle")?.checked === true;
      applyUIPreferences({ persist: true });
    });

    $("uiLargeTextToggle")?.addEventListener("change", () => {
      S.ui.largeText = $("uiLargeTextToggle")?.checked === true;
      applyUIPreferences({ persist: true });
    });

    $("uiReduceMotionToggle")?.addEventListener("change", () => {
      S.ui.reduceMotion = $("uiReduceMotionToggle")?.checked === true;
      applyUIPreferences({ persist: true });
    });

    $("uiSidebarCompactToggle")?.addEventListener("change", () => {
      setSidebarCompactMode($("uiSidebarCompactToggle")?.checked === true, true);
      applyNavVisibility();
    });

    $("uiResetBtn")?.addEventListener("click", () => {
      S.ui = readUIPrefs();
      S.ui.lang = "es";
      S.ui.theme = "light";
      S.ui.contrast = false;
      S.ui.largeText = false;
      S.ui.reduceMotion = false;
      S.ui.sidebarCompact = false;
      S.ui.navGroups = defaultNavGroups();
      applyUIPreferences({ persist: true });
      applyNavVisibility();
      setSection(S.section);
      if (!S.session) setText("roleBadge", t("roleEmpty"));
      updateRuntimeBadge().catch(() => {});
      toast("Configuracion restaurada", "ok");
    });

    $("waCenterBtn")?.addEventListener("click", () => {
      if (!policy().sections.includes("automatizacion")) return toast("Tu rol no tiene acceso a Automatizacion", "error");
      setSection("automatizacion");
      saveWAPane("campanas");
      const target = $("waCampaignForm");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    $("navFilter")?.addEventListener("input", applyNavVisibility);
    ["inventoryBody", "productsBody", "clientsBody", "leadsBody", "lostDealsBody", "churnBody", "suppliersBody", "surveysBody"].forEach((id) => {
      $(id)?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-del-kind][data-del-id]");
        if (!btn) return;
        deleteEntity(btn.dataset.delKind, btn.dataset.delId);
      });
    });
    ["clientsBody", "riskClientsList"].forEach((id) => {
      $(id)?.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-wa-client]");
        if (!btn) return;
        triggerClientWhatsApp(btn.dataset.waClient, btn.dataset.waMessage || "");
      });
    });

    $("clientsBody")?.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-client-edit]");
      if (editBtn) {
        startInlineEdit("client", editBtn.dataset.clientEdit || "");
        return;
      }

      const cancelBtn = e.target.closest("[data-client-cancel]");
      if (cancelBtn) {
        cancelInlineEdit("client");
        return;
      }

      const saveBtn = e.target.closest("[data-client-save]");
      if (!saveBtn) return;
      if (!requireWrite("clientForm")) return;
      const id = saveBtn.dataset.clientSave || "";
      const row = saveBtn.closest("tr");
      const client = S.db.clients.find((x) => x.id === id);
      if (!row || !client) return;

      const name = (row.querySelector("[data-client-field='name']")?.value || "").trim();
      const segment = (row.querySelector("[data-client-field='segment']")?.value || "Minorista").trim();
      const city = (row.querySelector("[data-client-field='city']")?.value || "").trim();
      const region = (row.querySelector("[data-client-field='region']")?.value || "").trim();
      const phone = (row.querySelector("[data-client-field='phone']")?.value || "").trim();
      const email = (row.querySelector("[data-client-field='email']")?.value || "").trim();
      if (!name || !city || !region || !phone) return toast("Completa nombre, ciudad, region y telefono", "error");
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Email invalido para cliente", "error");

      client.name = name;
      client.segment = CLIENT_SEGMENTS.includes(segment) ? segment : "Minorista";
      client.city = city;
      client.region = region;
      client.phone = phone;
      client.email = email;
      client.updatedAt = nowISO();
      S.inlineEdit.clientId = "";
      logAudit("Cliente actualizado (inline)", `${client.name} (${client.segment})`, "info");
      save();
      refresh();
      toast("Cliente actualizado", "ok");
    });

    $("leadsBody")?.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-lead-edit]");
      if (editBtn) {
        startInlineEdit("lead", editBtn.dataset.leadEdit || "");
        return;
      }

      const cancelBtn = e.target.closest("[data-lead-cancel]");
      if (cancelBtn) {
        cancelInlineEdit("lead");
        return;
      }

      const saveBtn = e.target.closest("[data-lead-save]");
      if (!saveBtn) return;
      if (!requireWrite("leadForm")) return;
      const id = saveBtn.dataset.leadSave || "";
      const row = saveBtn.closest("tr");
      const lead = S.db.leads.find((x) => x.id === id);
      if (!row || !lead) return;

      const name = (row.querySelector("[data-lead-field='name']")?.value || "").trim();
      const channel = (row.querySelector("[data-lead-field='channel']")?.value || "").trim();
      const status = (row.querySelector("[data-lead-field='status']")?.value || "Contactado").trim();
      const value = Math.max(0, num(row.querySelector("[data-lead-field='value']")?.value, 0));
      const owner = (row.querySelector("[data-lead-field='owner']")?.value || "").trim();
      const nextActionRaw = (row.querySelector("[data-lead-field='nextAction']")?.value || "").trim();
      if (!name || !channel || !owner) return toast("Completa nombre, canal y responsable del lead", "error");
      if (!isISODate(nextActionRaw)) return toast("Fecha de proxima accion invalida", "error");

      lead.name = name;
      lead.channel = channel;
      lead.status = LEAD_STATUS_OPTIONS.includes(status) ? status : "Contactado";
      lead.value = value;
      lead.owner = owner;
      lead.nextAction = nextActionRaw;
      lead.updatedAt = nowISO();
      if (lead.status === "Cliente ganado") promoteLeadToClient(lead);
      S.inlineEdit.leadId = "";
      logAudit("Lead actualizado (inline)", `${lead.name} -> ${lead.status}`, "info");
      save();
      refresh();
      toast("Lead actualizado", "ok");
    });

    $("loginForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const emailRaw = ($("loginEmail")?.value || "").trim();
      const pw = $("loginPassword")?.value || "";
      let user = null;
      try {
        user = await apiLogin(emailRaw, pw);
      } catch (err) {
        const apiError = String(err?.message || err || "Error de autenticacion API");
        const blocked = /failed to fetch|network|load failed|cors|mixed content/i.test(apiError);
        const msg = blocked
          ? "Login API: sin conexion con API configurada. Revisa backend + ngrok."
          : (apiError === "Credenciales invalidas" ? "Credenciales invalidas." : `Login API: ${apiError}`);
        return setText("loginError", msg);
      }

      setSess({ id: user.id, name: user.name, email: user.email, role: user.role });
      logAudit("Inicio de sesion", `${user.email} (${ROLE[user.role]?.label || user.role}) [API]`, "ok");
      save(true);
      $("loginModal")?.classList.remove("open");
      setText("loginError", "");
      await updateRuntimeBadge();
      await pullSnapshotFromAPI({
        silent: true,
        preferLocalIfRemoteEmpty: false
      });
      startWARealtimeSync();
      applyRoleUI();
      refresh();
      startAutoBackup();
      startAutomationEngine();
      runWAAutomationCycle({ silent: true }).catch(() => {});
      fetchAdminUsersFromAPI({ silent: true }).catch(() => {});
      toast(`Bienvenido ${user.name} (API)`, "ok");
    });

    $("adminUserForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!S.session || S.session.role !== "admin" || !S.api.enabled || !S.api.token) {
        return toast("Necesitas sesion API admin para crear usuarios.", "warn");
      }
      const name = ($("adminUserName")?.value || "").trim();
      const email = ($("adminUserEmail")?.value || "").trim().toLowerCase();
      const password = $("adminUserPassword")?.value || "";

      if (name.length < 2) return toast("Nombre invalido (minimo 2 caracteres).", "warn");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast("Email invalido.", "warn");
      if (password.length < 8) return toast("Password invalida (minimo 8 caracteres).", "warn");

      const btn = $("adminUserCreateBtn");
      const prev = btn?.textContent || "";
      if (btn) {
        btn.disabled = true;
        btn.textContent = "Guardando...";
      }
      try {
        await apiRequest("/auth/admin-users", {
          method: "POST",
          body: { name, email, password }
        });
        ($("adminUserForm"))?.reset();
        await fetchAdminUsersFromAPI({ silent: true }).catch(() => false);
        toast(`Administrador ${email} creado/actualizado.`, "ok");
      } catch (err) {
        toast(`No se pudo crear admin: ${String(err?.message || err || "error")}`, "error");
      } finally {
        if (btn) {
          btn.disabled = false;
          btn.textContent = prev || "Crear administrador";
        }
      }
    });

    $("resetSystemBtn")?.addEventListener("click", async () => {
      await resetOperationalSystem();
    });

    $("logoutBtn")?.addEventListener("click", () => {
      if (S.session?.email) {
        logAudit("Cierre de sesion", S.session.email, "info");
        save();
      }
      clearSess();
      clearAPISession();
      S.api.adminUsers = [];
      S.api.resetStatus = "";
      S.scenario = null;
      S.waCampaign = null;
      S.waTechStatus = null;
      if (S.timer) clearInterval(S.timer);
      if (S.apiSyncTimer) clearTimeout(S.apiSyncTimer);
      stopAutomationEngine();
      $("loginModal")?.classList.add("open");
      setText("roleBadge", t("roleEmpty"));
      updateRuntimeBadge().catch(() => {});
      lockFormsByRole();
      applyNavVisibility();
      setSection("dashboard");
      toast("Sesion cerrada", "ok");
    });

    $("saleProduct")?.addEventListener("change", syncSuggestedSalePrice);
    $("saleClient")?.addEventListener("change", syncSuggestedSalePrice);

    $("apiHealthCheckBtn")?.addEventListener("click", async () => {
      const btn = $("apiHealthCheckBtn");
      if (!btn) return;
      const original = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Probando...";
      const ok = await updateRuntimeBadge().catch(() => false);
      renderAPICenter();
      btn.disabled = false;
      btn.textContent = original;
      if (ok) toast("API activa y respondiendo correctamente", "ok");
      else toast("API no disponible. Ejecuta iniciar-crm-completo.cmd", "warn");
    });

    $("syncNowBtn")?.addEventListener("click", async () => {
      const btn = $("syncNowBtn");
      if (!btn) return;
      const original = btn.textContent;
      btn.disabled = true;
      btn.textContent = uiLang() === "en" ? "Syncing..." : "Sincronizando...";
      await runManualFullSync().catch(() => false);
      btn.disabled = false;
      btn.textContent = original;
    });

    $("backupBtn")?.addEventListener("click", () => {
      if (!S.session || S.session.role !== "admin") return toast("Solo administrador", "error");
      backup("manual");
      logAudit("Backup manual", `Ejecutado por ${S.session.email}`, "ok");
      save();
      refresh();
      download(`backup_crm_cafe_${todayISO()}.json`, JSON.stringify(S.db, null, 2), "application/json");
      toast("Backup descargado", "ok");
    });

    $("exportCsvBtn")?.addEventListener("click", () => {
      const p = new Map(S.db.products.map((x) => [x.id, x]));
      const c = new Map(S.db.clients.map((x) => [x.id, x]));
      const rows = [["id", "fecha", "cliente", "producto", "cantidad", "precio_unitario", "total", "costo", "utilidad", "vendedor"]];
      S.db.sales.forEach((s) => rows.push([s.id, s.date, c.get(s.clientId)?.name || "Cliente eliminado", p.get(s.productId)?.name || "Producto eliminado", s.quantity, s.unitPrice, s.total, s.costTotal, s.profit, s.vendor]));
      download(`crm_cafe_ventas_${todayISO()}.csv`, `\uFEFF${rows.map((r) => r.map(csvCell).join(",")).join("\n")}`, "text/csv;charset=utf-8");
      toast("CSV exportado", "ok");
    });

    $("exportPdfBtn")?.addEventListener("click", async () => {
      await generateExecutivePDFReport();
    });

    $("downloadSchemaBtn")?.addEventListener("click", () => {
      download("schema.sql", $("sqlSchema")?.textContent || "", "text/plain;charset=utf-8");
      toast("schema.sql descargado", "ok");
    });

    $("waProvider")?.addEventListener("change", () => {
      syncWAProviderUI($("waProvider")?.value || "wa_link");
      renderWAFlowHints(true);
    });

    $("waAutoSend")?.addEventListener("change", () => {
      renderWAFlowHints(true);
    });

    $("waAutomationForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!requireWrite("waAutomationForm")) return;
      if (!saveWAAutomationFromUI()) return;
      renderWAFlowHints(false);
      renderWASetupChecklist();
      renderWAAutoPanels();
      renderWAWizard();
      renderWABasicStatus();
      renderWATrackingSummary();
    });

    $("waRunAutomationBtn")?.addEventListener("click", async () => {
      if (!requireWrite("waAutomationForm")) return;
      await runWAAutomationCycle({ silent: false });
    });

    $("waWebhookBtn")?.addEventListener("click", async () => {
      if (!requireWrite("waAutomationForm")) return;
      const cfg = getWASettings();
      if (cfg.provider === "meta_cloud" && S.api.enabled && S.api.token) {
        const changed = await pullWAMessagesFromAPI({ forceFull: true, refreshOnChange: true, silent: true });
        await pullWAQueueFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
        await pullWATechStatusFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
        if (changed) {
          renderWAMetrics();
          renderWALogs();
          renderWABasicStatus();
          renderWAAutoPanels();
          renderWAConversationTable();
          renderWAKanbanBoard();
          renderWAStatusMatrix();
          renderWATechPanel();
          renderWATrackingSummary();
          return toast("Estados reales sincronizados desde API/Webhook Meta.", "ok");
        }
        return toast("Sin cambios nuevos de webhook por ahora.", "info");
      }
      toast("Sincronizacion webhook disponible solo con Meta Cloud API y sesion API activa.", "warn");
    });

    $("waRefreshTechBtn")?.addEventListener("click", async () => {
      if (S.api.enabled && S.api.token) {
        await pullWATechStatusFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
        await pullWAQueueFromAPI({ refreshOnChange: true, silent: true }).catch(() => {});
      }
      renderWATechPanel();
      toast("Panel tecnico actualizado.", "ok");
    });

    $("waModeSwitch")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-wa-ui-mode]");
      if (!btn) return;
      saveWAUIMode(btn.dataset.waUiMode || "basic");
    });

    $("waFocusMode")?.addEventListener("change", () => {
      saveWAFocusMode(Boolean($("waFocusMode")?.checked));
    });

    $("waSubtabs")?.addEventListener("click", (e) => {
      e.preventDefault();
      const btn = e.target.closest("[data-wa-pane-btn]");
      if (!btn) return;
      const targetPane = btn.dataset.waPaneBtn || "resumen";
      if (WA_ADVANCED_PANES.includes(targetPane) && S.waUIMode !== "advanced") {
        saveWAUIMode("advanced");
        toast("Vista avanzada activada para abrir este modulo.", "info");
      }
      saveWAPane(targetPane);
    });

    $("waJourneyCards")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-wa-guide-go]");
      if (!btn) return;
      const pane = String(btn.dataset.waGuideGo || "resumen").trim();
      const focusId = String(btn.dataset.waGuideFocus || "").trim();
      if (WA_ADVANCED_PANES.includes(pane)) saveWAUIMode("advanced");
      saveWAPane(pane);
      if (focusId) {
        setTimeout(() => {
          const target = $(focusId);
          if (target && typeof target.focus === "function") target.focus();
        }, 80);
      }
    });

    $("prospectSubtabs")?.addEventListener("click", (e) => {
      e.preventDefault();
      const btn = e.target.closest("[data-pr-pane-btn]");
      if (!btn) return;
      saveProspectPane(btn.dataset.prPaneBtn || "resumen");
    });

    $("satSubtabs")?.addEventListener("click", (e) => {
      e.preventDefault();
      const btn = e.target.closest("[data-sat-pane-btn]");
      if (!btn) return;
      saveSatisfactionPane(btn.dataset.satPaneBtn || "resumen");
    });

    $("waAudience")?.addEventListener("change", () => {
      const audience = $("waAudience")?.value || "risk";
      suggestTemplateByAudience(audience, false);
      renderWAFlowHints(true);
    });

    $("waWizardAudience")?.addEventListener("change", () => {
      const audience = $("waWizardAudience")?.value || "risk";
      const candidate = getAudienceTemplateCandidates(audience)[0];
      if (candidate?.id && $("waWizardTemplate")) $("waWizardTemplate").value = candidate.id;
      renderWAWizard();
    });

    $("waWizardTemplate")?.addEventListener("change", () => {
      const tplId = $("waWizardTemplate")?.value || "";
      const tpl = S.db.waTemplates.find((x) => x.id === tplId);
      if (tpl && $("waWizardPreview")) {
        $("waWizardPreview").value = tpl.body || "";
        $("waWizardPreview").dataset.templateId = tpl.id;
      }
      renderWAWizard();
    });

    $("waWizardMode")?.addEventListener("change", renderWAWizard);
    $("waWizardStrategy")?.addEventListener("change", renderWAWizard);

    $("waWizardForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!requireWrite("waCampaignForm")) return;
      const result = await runWAWizard();
      if (!result) return;
      if (!result.prepared) {
        toast("Asistente aplicado, pero no hay clientes validos en la audiencia.", "warn");
        return;
      }
      toast(`Asistente aplicado: ${result.prepared} contacto(s) preparados.`, result.autoSent ? "info" : "ok");
    });

    $("waSettingsForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!requireWrite("waSettingsForm")) return;
      if (saveWASettingsFromUI()) refresh();
    });

    $("waTestBtn")?.addEventListener("click", async () => {
      if (!requireWrite("waCampaignForm")) return;
      const clientId = $("waTestClient")?.value || "";
      const client = S.db.clients.find((c) => c.id === clientId);
      const manualPhone = waDigits($("waTestPhone")?.value || "");
      if (!client && !manualPhone) return toast("Selecciona cliente o ingresa telefono manual", "error");

      const targetPhone = manualPhone || waDigits(client?.phone || "");
      if (!targetPhone) return toast("No hay telefono valido para envio", "error");

      const context = client || {
        id: "",
        name: "Contacto manual",
        segment: "general",
        city: "N/A",
        region: "N/A",
        lastPurchase: todayISO(),
        phone: targetPhone
      };
      const raw = ($("waTemplateDraft")?.value || "").trim() || "Hola {cliente}, te escribe CRM Cafe Integral. Quedamos atentos para ayudarte hoy.";
      const msg = buildMessage(raw, context);

      try {
        const result = await sendWhatsAppMessage({ id: client?.id || "", phone: targetPhone, name: context.name }, msg, {
          templateName: "Manual",
          audience: "manual"
        });
        renderWAMetrics();
        renderWALogs();
        renderWABasicStatus();
        setText("waMessagePreview", msg);
        if (result?.graphStatus === "accepted_template_fallback") {
          const tpl = result?.fallbackTemplateName || "hello_world";
          toast(`Mensaje enviado con plantilla automatica '${tpl}' (fuera de ventana 24h).`, "warn");
        } else {
          toast("Mensaje encolado. Verifica estado en Metricas/Tracking (sent/read/replied/failed).", "info");
        }
      } catch (err) {
        renderWAMetrics();
        renderWALogs();
        renderWABasicStatus();
        toast(`Fallo envio WhatsApp: ${err?.message || "error"}`, "error");
      }
    });

    $("waTemplateSelect")?.addEventListener("change", () => {
      loadTemplateDraftById($("waTemplateSelect")?.value || "", true);
    });

    $("waTemplateForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!requireWrite("waTemplateForm")) return;
      const id = $("waTemplateId")?.value || "";
      const name = ($("waTemplateName")?.value || "").trim();
      const type = ($("waTemplateType")?.value || "general").trim();
      const body = ($("waTemplateBody")?.value || "").trim();
      if (!name || !body) return toast("Completa nombre y mensaje de plantilla", "error");

      let savedId = id;
      if (id) {
        const tpl = S.db.waTemplates.find((x) => x.id === id);
        if (!tpl) return toast("Plantilla no encontrada", "error");
        tpl.name = name;
        tpl.type = type;
        tpl.body = body;
        tpl.updatedAt = nowISO();
      } else {
        if (S.db.waTemplates.length >= LIMIT.waTemplates) {
          return toast(`Limite de plantillas alcanzado (${LIMIT.waTemplates}).`, "warn");
        }
        const newId = uid("watpl");
        pushCap(S.db.waTemplates, { id: newId, name, type, body, createdAt: nowISO() }, LIMIT.waTemplates);
        savedId = newId;
      }
      save();
      $("waTemplateForm")?.reset();
      if ($("waTemplateId")) $("waTemplateId").value = "";
      setDefaults();
      refresh();

      if (savedId && $("waTemplateSelect")) $("waTemplateSelect").value = savedId;
      loadTemplateDraftById(savedId, true);
      if (savedId && $("waWizardTemplate")) $("waWizardTemplate").value = savedId;
      if ($("waWizardPreview") && $("waWizardTemplate")?.value === savedId) {
        $("waWizardPreview").value = body;
        $("waWizardPreview").dataset.templateId = savedId;
      }
      renderWAWizard();
      renderWAGuidedFlow();
      toast(`Plantilla guardada: ${name}`, "ok");
    });

    $("waTemplatesBody")?.addEventListener("click", (e) => {
      const useBtn = e.target.closest("[data-wa-use-template]");
      if (useBtn) {
        const id = useBtn.dataset.waUseTemplate || "";
        if ($("waTemplateSelect")) $("waTemplateSelect").value = id;
        loadTemplateDraftById(id, true);
        if ($("waWizardTemplate")) $("waWizardTemplate").value = id;
        const selected = S.db.waTemplates.find((x) => x.id === id);
        if (selected && $("waWizardPreview")) {
          $("waWizardPreview").value = selected.body || "";
          $("waWizardPreview").dataset.templateId = selected.id;
        }
        renderWAWizard();
        saveWAPane("campanas");
        toast("Plantilla aplicada a campaña.", "ok");
        return;
      }

      const editBtn = e.target.closest("[data-wa-edit-template]");
      if (editBtn) {
        const id = editBtn.dataset.waEditTemplate || "";
        const tpl = S.db.waTemplates.find((x) => x.id === id);
        if (!tpl) return;
        if ($("waTemplateId")) $("waTemplateId").value = tpl.id;
        if ($("waTemplateName")) $("waTemplateName").value = tpl.name;
        if ($("waTemplateType")) $("waTemplateType").value = tpl.type;
        if ($("waTemplateBody")) $("waTemplateBody").value = tpl.body;
        saveWAPane("plantillas");
        setTimeout(() => { $("waTemplateName")?.focus(); }, 40);
        return;
      }

      const delBtn = e.target.closest("[data-wa-del-template]");
      if (!delBtn) return;
      if (!requireWrite("waTemplateForm")) return;
      const id = delBtn.dataset.waDelTemplate || "";
      if (S.db.waTemplates.length <= 1) {
        return toast("Debes conservar al menos 1 plantilla activa.", "warn");
      }
      S.db.waTemplates = S.db.waTemplates.filter((x) => x.id !== id);
      const nextTemplate = S.db.waTemplates[0];
      if ($("waTemplateSelect") && $("waTemplateSelect")?.value === id && nextTemplate) {
        $("waTemplateSelect").value = nextTemplate.id;
        loadTemplateDraftById(nextTemplate.id, true);
      }
      if ($("waWizardTemplate") && $("waWizardTemplate")?.value === id && nextTemplate) {
        $("waWizardTemplate").value = nextTemplate.id;
      }
      if ($("waTemplateDraft") && $("waTemplateDraft")?.dataset?.templateId === id && nextTemplate) {
        $("waTemplateDraft").dataset.templateId = nextTemplate.id;
        $("waTemplateDraft").value = nextTemplate.body || "";
      }
      if ($("waWizardPreview") && $("waWizardPreview")?.dataset?.templateId === id && nextTemplate) {
        $("waWizardPreview").dataset.templateId = nextTemplate.id;
        $("waWizardPreview").value = nextTemplate.body || "";
      }
      save();
      refresh();
      renderWAWizard();
      renderWAGuidedFlow();
      toast("Plantilla eliminada", "ok");
    });

    $("waCampaignForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!requireWrite("waCampaignForm")) return;
      const result = await runWACampaign();
      if (!result) return;
      if (result.autoSent) {
        if (result.blocked) toast(`Campana preparada. Autoenvio en espera: ${result.blocked}`, "warn");
        return;
      }
      if (!result.prepared) {
        toast("No hay clientes validos en la audiencia seleccionada", "warn");
        return;
      }
      toast("Campana WhatsApp lista", "ok");
    });

    $("waSendBatchBtn")?.addEventListener("click", async () => {
      if (!requireWrite("waCampaignForm")) return;
      await sendCampaignBatch();
    });

    $("waCampaignList")?.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-wa-send-item]");
      if (!btn) return;
      if (!requireWrite("waCampaignForm")) return;
      const idx = Number(btn.dataset.waSendItem);
      if (!Number.isInteger(idx) || idx < 0) return;
      await sendCampaignItem(idx);
    });

    $("waQueueBody")?.addEventListener("click", async (e) => {
      const viewBtn = e.target.closest("[data-wa-queue-view]");
      if (viewBtn) {
        const id = viewBtn.dataset.waQueueView || "";
        const q = S.db.waQueue.find((x) => x.id === id);
        if (!q) return;
        const client = S.db.clients.find((x) => x.id === q.clientId);
        const preview = [
          `Cliente: ${client?.name || q.clientId || "-"}`,
          `Audiencia: ${waAudienceLabel(q.audience)}`,
          `Paso: ${WA_SEQUENCE_STEP_LABEL[num(q.step)] || q.step || 1}`,
          `Ejecucion: ${fmtDateTime(q.dueAt)}`,
          `Estado: ${waStatusLabel(q.status)}`,
          "",
          q.message || "(sin contenido)"
        ].join("\n");
        setText("waMessagePreview", preview);
        return;
      }

      const sendBtn = e.target.closest("[data-wa-queue-send]");
      if (sendBtn) {
        if (!requireWrite("waAutomationForm")) return;
        const id = sendBtn.dataset.waQueueSend || "";
        const q = S.db.waQueue.find((x) => x.id === id);
        if (!q) return;
        q.status = "pending";
        q.dueAt = nowISO();
        const summary = await processAutomationQueue({ ignoreCompliance: true, targetId: id, silent: true });
        save();
        renderWAMetrics();
        renderWALogs();
        renderWABasicStatus();
        renderWAAutoPanels();
        renderWAConversationTable();
        const kind = summary.sent > 0 ? "ok" : summary.failed > 0 ? "warn" : "info";
        toast(`Cola manual: ${summary.sent} enviado(s), ${summary.failed} fallido(s).`, kind);
        return;
      }

      const cancelBtn = e.target.closest("[data-wa-queue-cancel]");
      if (!cancelBtn) return;
      if (!requireWrite("waAutomationForm")) return;
      const id = cancelBtn.dataset.waQueueCancel || "";
      const q = S.db.waQueue.find((x) => x.id === id);
      if (!q) return;
      q.status = "canceled";
      q.canceledAt = nowISO();
      q.lastError = "Cancelado manualmente";
      save();
      renderWAAutoPanels();
      renderWAConversationTable();
      toast("Item de cola cancelado", "ok");
    });

    $("waLogBody")?.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-wa-view-msg]");
      if (viewBtn) {
        const id = viewBtn.dataset.waViewMsg || "";
        const log = S.db.waMessages.find((x) => x.id === id);
        if (!log) return;
        hydrateWAMessage(log);
        const history = Array.isArray(log.timeline) && log.timeline.length
          ? log.timeline.map((step) => `${fmtDateTime(step.at)} | ${waStatusLabel(step.status)} | ${step.source || "-"}`).join("\n")
          : "Sin timeline registrado";
        const preview = [
          `Fecha: ${fmtDateTime(log.at)}`,
          `Destino: ${log.to || "-"}`,
          `Estado: ${waStatusLabel(log.status)}`,
          `Proveedor: ${providerLabel(log.provider)}`,
          `Plantilla: ${log.templateName || log.templateId || "-"}`,
          `Enviado: ${log.sentAt ? fmtDateTime(log.sentAt) : "-"}`,
          `Leido: ${log.readAt ? fmtDateTime(log.readAt) : "-"}`,
          `Respondido: ${log.repliedAt ? fmtDateTime(log.repliedAt) : "-"}`,
          "",
          "Timeline:",
          history,
          "",
          log.message || "(sin mensaje)"
        ].join("\n");
        setText("waMessagePreview", preview);
        return;
      }

      const markSentBtn = e.target.closest("[data-wa-mark-sent]");
      if (markSentBtn) {
        const id = markSentBtn.dataset.waMarkSent || "";
        const log = S.db.waMessages.find((x) => x.id === id);
        if (!log || log.status !== "opened") return;
        if (!setWAMessageStatus(log, "sent", "manual", "Envio confirmado por operador.")) return;
        save();
        renderWAMetrics();
        renderWALogs();
        renderWABasicStatus();
        renderWAAutoPanels();
        renderWAConversationTable();
        renderWATrackingSummary();
        toast("Envio confirmado manualmente", "ok");
        return;
      }

      const markReadBtn = e.target.closest("[data-wa-mark-read]");
      if (markReadBtn) {
        const id = markReadBtn.dataset.waMarkRead || "";
        const log = S.db.waMessages.find((x) => x.id === id);
        if (!log) return;
        if (!markWAMessageRead(log, "manual")) return;
        save();
        renderWAMetrics();
        renderWALogs();
        renderWABasicStatus();
        renderWAAutoPanels();
        renderWAConversationTable();
        renderWATrackingSummary();
        toast("Lectura marcada", "ok");
        return;
      }

      const btn = e.target.closest("[data-wa-mark-replied]");
      if (!btn) return;
      const id = btn.dataset.waMarkReplied || "";
      const log = S.db.waMessages.find((x) => x.id === id);
      if (!log) return;
      if (!markWAMessageReplied(log, "manual")) return;
      save();
      renderWAMetrics();
      renderWALogs();
      renderWABasicStatus();
      renderWAAutoPanels();
      renderWAConversationTable();
      renderWATrackingSummary();
      toast("Respuesta marcada", "ok");
    });

    $("waConversationBody")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-wa-track-view]");
      if (!btn) return;
      const id = btn.dataset.waTrackView || "";
      const log = S.db.waMessages.find((x) => x.id === id);
      if (!log) return;
      const view = $("waLogBody")?.querySelector(`[data-wa-view-msg="${id}"]`);
      if (view) {
        view.click();
        return;
      }
      hydrateWAMessage(log);
      const preview = [
        `Fecha: ${fmtDateTime(log.at)}`,
        `Estado: ${waStatusLabel(log.status)}`,
        "",
        log.message || "(sin mensaje)"
      ].join("\n");
      setText("waMessagePreview", preview);
    });

    $("scenarioForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      runScenario();
      toast("Escenario calculado", "ok");
    });

    $("saleForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("saleForm")) return;
      const clientId = $("saleClient")?.value || "", productId = $("saleProduct")?.value || "";
      const qty = num($("saleQty")?.value, 0);
      const unit = round(Math.max(0, num($("saleUnitPrice")?.value, 0)), 2);
      const vendor = ($("saleVendor")?.value || "").trim(), date = safePastDate($("saleDate")?.value || todayISO());
      const c = S.db.clients.find((x) => x.id === clientId), p = S.db.products.find((x) => x.id === productId);
      if (!c || !p || !vendor) return toast("Completa cliente, producto y vendedor", "error");
      if (!Number.isInteger(qty) || qty <= 0) return toast("Cantidad invalida. Usa unidades enteras.", "error");
      if (unit <= 0) return toast("Precio unitario invalido", "error");
      const plan = stockPlan(p, qty); if (!plan) return toast("Stock insuficiente", "error");
      const id = uid("sal"); applyPlan(plan, id);
      const total = round(unit * qty, 2), profit = round(total - plan.cost, 2);
      pushCap(S.db.sales, { id, clientId: c.id, productId: p.id, quantity: qty, unitPrice: unit, vendor, date, total, costTotal: plan.cost, profit, createdAt: nowISO() }, LIMIT.sales);
      c.totalPurchases = round(num(c.totalPurchases) + total, 2); c.totalOrders = Math.floor(num(c.totalOrders) + 1); c.lastPurchase = date; c.status = "Activo";
      logAudit("Venta registrada", `${c.name} compro ${qty} x ${p.name} por ${fmtMoney(total)}`, "ok");
      if (qty > 0 && unit < round(plan.cost / qty, 2)) logAudit("Venta bajo costo", `${p.name} vendido a ${fmtMoney(unit)} con costo unitario aprox ${fmtMoney(plan.cost / qty)}`, "warn");
      save(); e.target.reset(); setDefaults(); refresh(); toast("Venta registrada", "ok");
    });

    $("inventoryForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("inventoryForm")) return;
      const category = $("invCategory")?.value || "", origin = ($("invOrigin")?.value || "").trim(), batch = ($("invBatch")?.value || "").trim();
      const expiry = $("invExpiry")?.value || plusDays(120), qty = round(Math.max(0.1, num($("invQty")?.value, 0)), 3), min = round(Math.max(0, num($("invMin")?.value, 0)), 3), cost = round(Math.max(0, num($("invCost")?.value, 0)), 2);
      if (!category || !origin || !batch) return toast("Completa categoria, origen y lote", "error");
      if (expiry < todayISO()) return toast("La caducidad debe ser hoy o futura", "error");
      if (cost <= 0) return toast("El costo debe ser mayor a cero", "error");
      const i = S.db.inventory.find((x) => norm(x.category) === norm(category) && norm(x.origin) === norm(origin) && norm(x.batch) === norm(batch));
      if (i) {
        i.quantity = round(num(i.quantity) + qty, 3); i.min = min; i.cost = cost; i.expiryDate = expiry; i.updatedAt = nowISO();
        pushCap(S.db.movements, { id: uid("mov"), date: nowISO(), itemId: i.id, batch: i.batch, type: "entrada", quantity: qty, resultingQty: i.quantity, source: "Inventario", note: "Reposicion lote existente" }, LIMIT.movements);
        logAudit("Reposicion inventario", `${i.category} lote ${i.batch} +${fmtNum(qty, 1)} kg`, "info");
      } else {
        const id = uid("inv");
        pushCap(S.db.inventory, { id, category, origin, batch, expiryDate: expiry, quantity: qty, min, cost, createdAt: nowISO(), updatedAt: nowISO() }, LIMIT.inventory);
        pushCap(S.db.movements, { id: uid("mov"), date: nowISO(), itemId: id, batch, type: "entrada", quantity: qty, resultingQty: qty, source: "Inventario", note: "Nuevo item de inventario" }, LIMIT.movements);
        logAudit("Nuevo item inventario", `${category} lote ${batch} (${fmtNum(qty, 1)} kg)`, "ok");
      }
      save(); e.target.reset(); setDefaults(); refresh(); toast("Inventario actualizado", "ok");
    });

    $("movementForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("movementForm")) return;
      const id = $("moveItem")?.value || "", t = $("moveType")?.value || "entrada", q = round(Math.max(0.1, num($("moveQty")?.value, 0)), 3), note = ($("moveNote")?.value || "").trim();
      const i = S.db.inventory.find((x) => x.id === id); if (!i) return toast("Selecciona item valido", "error");
      if (t === "salida" && num(i.quantity) < q) return toast("La salida supera el stock", "error");
      if (t === "entrada") i.quantity = round(num(i.quantity) + q, 3); else if (t === "salida") i.quantity = round(num(i.quantity) - q, 3); else i.quantity = q;
      i.updatedAt = nowISO();
      pushCap(S.db.movements, { id: uid("mov"), date: nowISO(), itemId: i.id, batch: i.batch, type: t, quantity: q, resultingQty: i.quantity, source: "Manual", note: note || "Movimiento manual" }, LIMIT.movements);
      logAudit("Movimiento manual", `${i.category} ${i.batch} | ${t} ${fmtNum(q, 1)} kg`, t === "salida" ? "warn" : "info");
      save(); e.target.reset(); refresh(); toast("Movimiento aplicado", "ok");
    });

    $("productForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("productForm")) return;
      const p = {
        name: ($("prodName")?.value || "").trim(),
        type: ($("prodType")?.value || "").trim(),
        origin: ($("prodOrigin")?.value || "").trim(),
        roast: ($("prodRoast")?.value || "").trim(),
        presentation: Math.max(50, num($("prodPresentation")?.value, 250)),
        category: $("prodCategory")?.value || "Cafe tostado",
        wholesale: Math.max(0, num($("prodWholesale")?.value, 0)),
        retail: Math.max(0, num($("prodRetail")?.value, 0)),
        volume: Math.max(0, num($("prodVolume")?.value, 0)),
        cost: Math.max(0, num($("prodCost")?.value, 0)),
        lastChange: todayISO()
      };
      if (!p.name || !p.type || !p.origin || !p.roast) return toast("Completa datos del producto", "error");
      if (p.cost <= 0 || p.wholesale <= 0 || p.retail <= 0 || p.volume <= 0) return toast("Precios y costos deben ser mayores a cero", "error");
      if (p.retail <= p.cost) return toast("Precio minorista debe ser mayor al costo", "error");
      if (p.wholesale > p.retail) return toast("Mayorista no puede superar minorista", "error");
      if (p.volume > p.retail) return toast("Precio por volumen no puede superar minorista", "error");
      const e0 = S.db.products.find((x) => norm(x.name) === norm(p.name) && num(x.presentation) === num(p.presentation));
      if (e0) {
        Object.assign(e0, p);
        logAudit("Producto actualizado", `${p.name} ${fmtNum(p.presentation, 0)} g`, "info");
      } else {
        pushCap(S.db.products, { id: uid("prd"), ...p, createdAt: nowISO() }, LIMIT.products);
        logAudit("Producto creado", `${p.name} ${fmtNum(p.presentation, 0)} g`, "ok");
      }
      save(); e.target.reset(); refresh(); toast("Producto guardado", "ok");
    });

    $("priceForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("priceForm")) return;
      const p = S.db.products.find((x) => x.id === ($("priceProduct")?.value || ""));
      if (!p) return toast("Selecciona producto", "error");
      const wholesale = Math.max(0, num($("newWholesale")?.value, p.wholesale));
      const retail = Math.max(0, num($("newRetail")?.value, p.retail));
      const volume = Math.max(0, num($("newVolume")?.value, p.volume));
      if (wholesale <= 0 || retail <= 0 || volume <= 0) return toast("Los precios deben ser mayores a cero", "error");
      if (wholesale > retail) return toast("Mayorista no puede superar minorista", "error");
      if (volume > retail) return toast("Precio por volumen no puede superar minorista", "error");
      if (retail <= num(p.cost)) return toast("Precio minorista debe ser mayor al costo para mantener margen", "error");

      p.wholesale = wholesale;
      p.retail = retail;
      p.volume = volume;
      p.lastChange = todayISO();
      logAudit("Precios actualizados", `${p.name} | retail ${fmtMoney(p.retail)}`, "info");
      save(); e.target.reset(); refresh(); toast("Precios actualizados", "ok");
    });

    $("clientForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("clientForm")) return;
      const c = {
        name: ($("clientName")?.value || "").trim(),
        segment: $("clientSegment")?.value || "Minorista",
        city: ($("clientCity")?.value || "").trim(),
        region: ($("clientRegion")?.value || "").trim(),
        email: ($("clientEmail")?.value || "").trim(),
        phone: ($("clientPhone")?.value || "").trim(),
        totalPurchases: Math.max(0, num($("clientTotal")?.value, 0)),
        totalOrders: Math.max(0, Math.floor(num($("clientOrders")?.value, 0))),
        lastPurchase: safePastDate($("clientLastPurchase")?.value || todayISO()),
        status: "Activo"
      };
      if (!c.name || !c.city || !c.region || !c.email || !c.phone) return toast("Completa todos los campos", "error");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) return toast("Email de cliente invalido", "error");
      if (c.totalPurchases > 0 && c.totalOrders === 0) c.totalOrders = 1;
      const e0 = S.db.clients.find((x) => norm(x.email) === norm(c.email));
      if (e0) {
        Object.assign(e0, c);
        logAudit("Cliente actualizado", `${c.name} (${c.segment})`, "info");
      } else {
        pushCap(S.db.clients, { id: uid("cli"), ...c, createdAt: nowISO() }, LIMIT.clients);
        logAudit("Cliente creado", `${c.name} (${c.segment})`, "ok");
      }
      S.inlineEdit.clientId = "";
      save(); e.target.reset(); setDefaults(); refresh(); toast("Cliente guardado", "ok");
    });

    $("leadForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("leadForm")) return;
      const l = {
        name: ($("leadName")?.value || "").trim(),
        channel: ($("leadChannel")?.value || "").trim(),
        segment: $("leadSegment")?.value || "Minorista",
        status: $("leadStatus")?.value || "Contactado",
        value: Math.max(0, num($("leadValue")?.value, 0)),
        owner: ($("leadOwner")?.value || "").trim(),
        nextAction: $("leadNextAction")?.value || todayISO(),
        notes: ($("leadNotes")?.value || "").trim()
      };
      if (!l.name || !l.channel || !l.owner) return toast("Completa los datos del lead", "error");
      const e0 = S.db.leads.find((x) => norm(x.name) === norm(l.name) && !["Cliente ganado", "No concretado"].includes(x.status));
      let leadRef = null;
      if (e0) {
        Object.assign(e0, l);
        leadRef = e0;
        logAudit("Lead actualizado", `${l.name} -> ${l.status}`, "info");
      } else {
        leadRef = { id: uid("led"), ...l, createdAt: nowISO() };
        pushCap(S.db.leads, leadRef, LIMIT.leads);
        logAudit("Lead creado", `${l.name} (${l.channel})`, "ok");
      }
      if (leadRef?.status === "Cliente ganado") promoteLeadToClient(leadRef);
      S.inlineEdit.leadId = "";
      save(); e.target.reset(); setDefaults(); refresh(); toast("Lead guardado", "ok");
    });

    $("interactionForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("interactionForm")) return;
      const leadId = $("interactionLead")?.value || "", note = ($("interactionNote")?.value || "").trim();
      const l = S.db.leads.find((x) => x.id === leadId);
      if (!l || !note) return toast("Selecciona lead y agrega detalle", "error");
      const st = $("interactionStatus")?.value || "", rem = $("interactionReminder")?.value || "";
      pushCap(S.db.interactions, { id: uid("int"), leadId, type: $("interactionType")?.value || "Llamada", status: st, reminder: rem, date: nowISO(), note }, LIMIT.interactions);
      if (st) l.status = st;
      if (rem) l.nextAction = rem;
      if (l.status === "Cliente ganado") promoteLeadToClient(l);
      logAudit("Interaccion registrada", `${l.name} | ${$("interactionType")?.value || "Llamada"}`, "info");
      save(); e.target.reset(); refresh(); toast("Interaccion registrada", "ok");
    });

    $("taskForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("taskForm")) return;
      const title = ($("taskTitle")?.value || "").trim();
      const owner = ($("taskOwner")?.value || "").trim();
      const dueDate = $("taskDueDate")?.value || plusDays(1);
      const leadId = ($("taskLead")?.value || "").trim();
      const priority = ($("taskPriority")?.value || "Media").trim();
      const channel = ($("taskChannel")?.value || "Llamada").trim();
      const notes = ($("taskNotes")?.value || "").trim();
      if (!title || !owner) return toast("Completa titulo y responsable de la tarea", "error");
      if (leadId && !S.db.leads.some((lead) => lead.id === leadId)) return toast("El lead seleccionado no existe", "error");

      const duplicate = (S.db.tasks || []).some((task) => (
        norm(task.title) === norm(title)
        && norm(task.owner) === norm(owner)
        && task.dueDate === dueDate
        && task.status !== "Completada"
      ));
      if (duplicate) return toast("Ya existe una tarea abierta similar", "warn");

      pushCap(S.db.tasks, {
        id: uid("tsk"),
        title,
        owner,
        dueDate,
        leadId,
        priority: ["Alta", "Media", "Baja"].includes(priority) ? priority : "Media",
        channel,
        notes,
        status: "Pendiente",
        createdAt: nowISO(),
        completedAt: ""
      }, LIMIT.tasks);
      const linkedLead = S.db.leads.find((lead) => lead.id === leadId);
      logAudit("Tarea comercial creada", `${title} | ${owner}${linkedLead ? ` | ${linkedLead.name}` : ""}`, "info");
      S.inlineEdit.taskId = "";
      save(); e.target.reset(); setDefaults(); refresh(); toast("Tarea guardada", "ok");
    });

    $("tasksBody")?.addEventListener("click", (e) => {
      const editBtn = e.target.closest("[data-task-edit]");
      if (editBtn) {
        startInlineEdit("task", editBtn.dataset.taskEdit || "");
        return;
      }

      const cancelBtn = e.target.closest("[data-task-cancel]");
      if (cancelBtn) {
        cancelInlineEdit("task");
        return;
      }

      const saveBtn = e.target.closest("[data-task-save]");
      if (saveBtn) {
        if (!requireWrite("taskForm")) return;
        const id = saveBtn.dataset.taskSave || "";
        const row = saveBtn.closest("tr");
        const task = (S.db.tasks || []).find((x) => x.id === id);
        if (!row || !task) return;

        const title = (row.querySelector("[data-task-field='title']")?.value || "").trim();
        const owner = (row.querySelector("[data-task-field='owner']")?.value || "").trim();
        const leadId = (row.querySelector("[data-task-field='leadId']")?.value || "").trim();
        const channel = (row.querySelector("[data-task-field='channel']")?.value || "Llamada").trim();
        const priority = (row.querySelector("[data-task-field='priority']")?.value || "Media").trim();
        const dueDate = (row.querySelector("[data-task-field='dueDate']")?.value || "").trim();
        const status = (row.querySelector("[data-task-field='status']")?.value || "Pendiente").trim();
        if (!title || !owner) return toast("Completa titulo y responsable de la tarea", "error");
        if (!isISODate(dueDate)) return toast("Fecha de vencimiento invalida", "error");
        if (leadId && !S.db.leads.some((lead) => lead.id === leadId)) return toast("Lead no valido para la tarea", "error");

        task.title = title;
        task.owner = owner;
        task.leadId = leadId;
        task.channel = TASK_CHANNEL_OPTIONS.includes(channel) ? channel : "Llamada";
        task.priority = TASK_PRIORITY_OPTIONS.includes(priority) ? priority : "Media";
        task.dueDate = dueDate;
        task.status = status === "Completada" ? "Completada" : "Pendiente";
        task.completedAt = task.status === "Completada" ? (task.completedAt || nowISO()) : "";
        task.updatedAt = nowISO();
        S.inlineEdit.taskId = "";
        logAudit("Tarea actualizada (inline)", `${task.title} | ${task.owner}`, "info");
        save();
        refresh();
        toast("Tarea actualizada", "ok");
        return;
      }

      const toggleBtn = e.target.closest("[data-task-toggle]");
      if (toggleBtn) {
        if (!requireWrite("taskForm")) return;
        const id = toggleBtn.dataset.taskToggle || "";
        const task = (S.db.tasks || []).find((x) => x.id === id);
        if (!task) return;
        if (task.status === "Completada") {
          task.status = "Pendiente";
          task.completedAt = "";
          logAudit("Tarea reabierta", `${task.title} | ${task.owner}`, "warn");
        } else {
          task.status = "Completada";
          task.completedAt = nowISO();
          logAudit("Tarea completada", `${task.title} | ${task.owner}`, "ok");
        }
        save();
        refresh();
        toast("Estado de tarea actualizado", "ok");
        return;
      }

      const delBtn = e.target.closest("[data-task-del]");
      if (!delBtn) return;
      if (!requireWrite("taskForm")) return;
      const id = delBtn.dataset.taskDel || "";
      const task = (S.db.tasks || []).find((x) => x.id === id);
      if (!task) return;
      if (!window.confirm("Confirmar eliminacion de la tarea?")) return;
      S.db.tasks = S.db.tasks.filter((x) => x.id !== id);
      if (S.inlineEdit.taskId === id) S.inlineEdit.taskId = "";
      logAudit("Tarea eliminada", `${task.title} | ${task.owner}`, "warn");
      save();
      refresh();
      toast("Tarea eliminada", "ok");
    });

    $("lostDealForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("lostDealForm")) return;
      const leadId = $("lostLead")?.value || "", value = Math.max(0, num($("lostValue")?.value, 0));
      if (!leadId || value <= 0) return toast("Selecciona lead y valor valido", "error");
      const l = S.db.leads.find((x) => x.id === leadId);
      if (l?.status === "Cliente ganado") return toast("Ese lead ya fue convertido en cliente", "error");
      if (l) l.status = "No concretado";
      const exists = S.db.lostDeals.some((x) => x.leadId === leadId && x.date === ($("lostDate")?.value || todayISO()) && num(x.value) === value);
      if (exists) return toast("Ya existe una perdida igual para ese lead", "error");
      pushCap(S.db.lostDeals, { id: uid("lst"), leadId, reason: $("lostReason")?.value || "Precio", value, date: safePastDate($("lostDate")?.value || todayISO()), notes: ($("lostNotes")?.value || "").trim(), createdAt: nowISO() }, LIMIT.lostDeals);
      logAudit("Oportunidad no concretada", `${l?.name || "Lead"} | ${fmtMoney(value)}`, "warn");
      save(); e.target.reset(); setDefaults(); refresh(); toast("Perdida registrada", "ok");
    });

    $("churnForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("churnForm")) return;
      const clientId = $("churnClient")?.value || "", strategy = ($("churnStrategy")?.value || "").trim();
      const c = S.db.clients.find((x) => x.id === clientId);
      if (!c || !strategy) return toast("Selecciona cliente y estrategia", "error");
      if (S.db.churn.some((x) => x.clientId === clientId && x.status !== "Recuperado")) return toast("Ese cliente ya tiene churn abierto", "error");
      c.status = "Perdido";
      pushCap(S.db.churn, { id: uid("chr"), clientId, reason: $("churnReason")?.value || "Inactividad", date: safePastDate($("churnDate")?.value || todayISO()), strategy, status: "En recuperacion", createdAt: nowISO() }, LIMIT.churn);
      logAudit("Cliente en churn", `${c.name} | estrategia: ${strategy}`, "warn");
      save(); e.target.reset(); setDefaults(); refresh(); toast("Churn registrado", "ok");
    });

    $("supplierForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("supplierForm")) return;
      const s = {
        name: ($("supplierName")?.value || "").trim(),
        type: $("supplierType")?.value || "Insumos",
        city: ($("supplierCity")?.value || "").trim(),
        quality: Math.max(1, Math.min(10, num($("supplierQuality")?.value, 1))),
        compliance: Math.max(1, Math.min(10, num($("supplierCompliance")?.value, 1))),
        price: Math.max(1, Math.min(10, num($("supplierPrice")?.value, 1))),
        spend: Math.max(0, num($("supplierSpend")?.value, 0)),
        lastPurchase: safePastDate($("supplierLastPurchase")?.value || todayISO())
      };
      if (!s.name || !s.city) return toast("Completa nombre y ciudad", "error");
      const e0 = S.db.suppliers.find((x) => norm(x.name) === norm(s.name));
      if (e0) {
        Object.assign(e0, s);
        logAudit("Proveedor actualizado", `${s.name} | indice ${fmtNum(supplierIndex(s), 2)}`, "info");
      } else {
        pushCap(S.db.suppliers, { id: uid("sup"), ...s, createdAt: nowISO() }, LIMIT.suppliers);
        logAudit("Proveedor creado", `${s.name} (${s.city})`, "ok");
      }
      save(); e.target.reset(); setDefaults(); refresh(); toast("Proveedor guardado", "ok");
    });

    $("surveyForm")?.addEventListener("submit", (e) => {
      e.preventDefault(); if (!requireWrite("surveyForm")) return;
      const clientId = $("surveyClient")?.value || "";
      if (!S.db.clients.some((x) => x.id === clientId)) return toast("Selecciona cliente", "error");
      pushCap(S.db.surveys, {
        id: uid("srv"),
        clientId,
        date: safePastDate($("surveyDate")?.value || todayISO()),
        nps: Math.max(0, Math.min(10, num($("surveyNps")?.value, 0))),
        score: Math.max(0, Math.min(10, num($("surveyScore")?.value, 0))),
        responseHours: Math.max(0, num($("surveyResponse")?.value, 0)),
        resolved: ($("surveyResolved")?.value || "true") === "true",
        complaint: ($("surveyComplaint")?.value || "").trim(),
        createdAt: nowISO()
      }, LIMIT.surveys);
      const cli = S.db.clients.find((x) => x.id === clientId);
      logAudit("Encuesta registrada", `${cli?.name || "Cliente"} | NPS ${$("surveyNps")?.value || "0"}`, "info");
      save(); e.target.reset(); setDefaults(); refresh(); toast("Encuesta registrada", "ok");
    });
  }

  function init() {
    const resetMarker = read(OPERATIONAL_RESET_MARKER_KEY, {});
    if (resetMarker?.version !== OPERATIONAL_RESET_MARKER_VERSION) {
      ensureDB(true);
      safeWrite(OPERATIONAL_RESET_MARKER_KEY, {
        version: OPERATIONAL_RESET_MARKER_VERSION,
        at: nowISO()
      });
    }
    ensureDB(false);
    migrate();
    sess();
    loadAPISession();
    S.waUIMode = readWAUIMode();
    S.waFocusMode = readWAFocusMode();
    S.waPane = readWAPane();
    S.prospectPane = readProspectPane();
    S.satPane = readSatisfactionPane();
    const uiPrefs = readUIPrefs();
    S.ui = { ...S.ui, ...uiPrefs, navGroups: { ...defaultNavGroups(), ...(uiPrefs.navGroups || {}) } };
    applyUIPreferences();
    bind();
    setDefaults();
    readAPIBaseOverride();
    updateRuntimeBadge().catch(() => {});
    const b = read(BACKUP_KEY, []);
    setText("backupStatus", b.length ? `Backup: ${fmtDateTime(b[0].at)}` : "Backup: pendiente");
    applyWASettingsToUI();
    applyWAUIMode();
    applyProspectPane();
    applySatisfactionPane();
    applyAllModulePanes();
    const apiSessionOK = Boolean(S.session && S.api.token && ROLE[S.session.role]);
    if (apiSessionOK) {
      $("loginModal")?.classList.remove("open");
      applyRoleUI();
      refresh();
      startAutoBackup();
      startAutomationEngine();
      runWAAutomationCycle({ silent: true }).catch(() => {});
      apiRequest("/auth/me")
        .then(() => pullSnapshotFromAPI({
          silent: true,
          preferLocalIfRemoteEmpty: false
        }))
        .then((ok) => {
          if (ok) refresh();
          startWARealtimeSync();
          fetchAdminUsersFromAPI({ silent: true }).catch(() => {});
        })
        .catch(() => {
          clearAPISession();
          clearSess();
          $("loginModal")?.classList.add("open");
          setText("roleBadge", t("roleEmpty"));
          lockFormsByRole();
          if ($("backupBtn")) $("backupBtn").style.display = "none";
          applyNavVisibility();
          updateRuntimeBadge().catch(() => {});
        });
    } else {
      clearSess();
      clearAPISession();
      stopAutomationEngine();
      $("loginModal")?.classList.add("open");
      setText("roleBadge", t("roleEmpty"));
      lockFormsByRole();
      if ($("backupBtn")) $("backupBtn").style.display = "none";
      setSection("dashboard");
      refresh();
    }
  }

  init();
})();
