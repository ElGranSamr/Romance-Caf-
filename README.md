# CRM Cafe Integral (SPA + API + PostgreSQL)

Aplicacion CRM para operaciones comerciales y de produccion de cafe.
Opera en navegador con sincronizacion contra API REST + PostgreSQL.

## Estructura activa
- `index.html`: interfaz principal.
- `crm-cafe.css`: estilo visual y responsive.
- `crm-cafe.js`: logica de negocio, KPIs, acceso administrador, backup y exportaciones.

## Archivos legado
- `app.js`
- `styles.css`

No son la version activa cargada por `index.html`.

## Capacidades actuales
- Login unico de administrador.
- Dashboard ejecutivo: ventas, rentabilidad, conversion, churn, satisfaccion y calidad de datos.
- Motor de `Next Best Actions` para priorizar acciones comerciales/operativas.
- Simulador financiero en pestana `Productos y Precios`.
- Centro WhatsApp en pestana `Automatizacion` con campanas por audiencia y mensajes prellenados.
- Interfaz `Modo basico` / `Modo avanzado` en Automatizacion para operar sin saturacion.
- `Asistente rapido WhatsApp` (mini-pestana `Asistente`) para lanzar campanas en 3 clics.
- `Panel tecnico API/Worker` con diagnostico en vivo de credenciales, webhook, cola y errores recientes.
- `Tablero visual de conversaciones` (kanban + matriz por estado) para seguimiento grafico.
- Motor de `Autopilot WhatsApp` con reglas por evento (`riesgo`, `inactivo`) y cola de ejecucion.
- `Reglas inteligentes` (keywords, recordatorio por no respuesta, escalamiento automatico a tarea comercial).
- Secuencias multietapa automaticas (contacto inicial + seguimiento + cierre).
- Compliance de envios: ventana horaria, limite por hora, exclusion de domingos y feriados.
- A/B testing por audiencia con auto-promocion de variante ganadora.
- Sincronizacion real por webhook de Meta para estados `sent/read/replied/failed`.
- Gestion de inventario con kardex y alertas.
- Gestion de productos, precios y margen.
- Gestion de clientes, prospectos, oportunidades no concretadas y churn.
- Control de SLA comercial para prospectos (vencidos, proximos y carga por responsable).
- Tablero de tareas comerciales con prioridades, vencimientos, cierre/reapertura y limpieza por lead.
- Gestion de proveedores y encuestas de satisfaccion.
- Auditoria operativa, backup manual/automatico y exportacion CSV/PDF.
- Sincronizacion colaborativa: cambios entre sesiones se reflejan automaticamente desde API (polling + foco de ventana).
- Gestion de usuarios administradores desde la interfaz (alta/listado).
- Reinicio operativo desde dashboard para dejar la base comercial en limpio.

## Credenciales de acceso
- Usa el usuario administrador creado en tu backend (`server`) y su clave activa.

## WhatsApp operativo
- Numero configurado en interfaz: `+57 314 2836314`
- Modos de envio disponibles:
  - `wa.me` (abre WhatsApp Web con mensaje prellenado)
  - `Meta Cloud API` (envio directo desde CRM, requiere token y phone number id)
- Opcion `Envio automatico al preparar campana`:
  - Si esta activa, al preparar audiencia el CRM dispara el lote sin otro clic.
  - Con `Meta Cloud API`, el envio queda totalmente automatico desde CRM.
  - Con `wa.me`, el CRM abre WhatsApp Web pero el envio final se confirma en WhatsApp.
- Sugerencia inteligente de plantilla por audiencia (`riesgo`, `inactivos`, `clase A`, `activos`).
- El CRM registra metricas de envio: `opened` (abierto en WhatsApp), `queued`, `sent`, `read`, `failed`, `replied`.
- En historial puedes usar `Confirmar enviado` para convertir mensajes `opened` a `sent` cuando operas por `wa.me`.
- Con `Meta Cloud API` + webhook de Meta activo, los estados `sent/read/replied` se actualizan automaticamente en backend (sin simulacion/manual).
- Si Meta bloquea texto libre por ventana de 24h (`Re-engagement message`), el backend reintenta automaticamente con plantilla oficial `hello_world` (modo facil).
- Worker backend de WhatsApp activo: procesa cola `wa_queue` automaticamente en servidor (sin depender de tener la pestana abierta).
- Controles avanzados nuevos:
  - `Autopilot y Compliance` para reglas, secuencias y politicas de despacho.
  - `Reglas inteligentes` para auto-responder keywords y escalar seguimiento.
  - `Asistente rapido` para configurar audiencia + plantilla + modo de ejecucion en una sola vista.
  - `Panel tecnico API/Worker` para detectar rapido fallos de token, webhook o cola.
  - `Centro de control automatico` con KPIs + bitacora.
  - `Cola automatica y secuencias` con acciones `Ver`, `Ejecutar`, `Cancelar`.
  - `A/B Testing de plantillas` por audiencia.
  - `Tablero visual` de conversaciones por estado (`abierto`, `enviado`, `leido`, `respondido`, `fallido`).

### Como checar un mensaje
1. Ir a la pestana `Automatizacion`.
2. Usar `Enviar mensaje ahora` (cliente o telefono manual).
3. Revisar `Historial de envios` y hacer click en `Ver mensaje`.
4. Ver detalle completo en `Vista de mensaje`.
5. Para estado tecnico, abrir `Configuracion` y revisar `Panel tecnico API/Worker`.

## Como ejecutar
1. Abrir `index.html` en el navegador.
2. Iniciar sesion con tu credencial de administrador API.
3. La app trae API preconfigurada: `https://hulky-myrta-oversystematically.ngrok-free.dev/api`.
4. Opcional: puedes forzar otra API por URL, ejemplo `?api=https://tu-backend.com/api`.

## API + PostgreSQL (operacion recomendada)
- Se agrego backend en `server/` con:
  - Auth JWT para administrador y password hash `bcrypt`.
  - API REST para `clientes`, `leads`, `tareas` y `WhatsApp` (mensajes + cola).
  - Migracion SQL y seed de usuario administrador base para PostgreSQL.
  - Endpoint de importacion desde el JSON local del CRM.
- El frontend ahora:
  - Requiere login API (sin fallback local de autenticacion).
  - Carga snapshot desde API al iniciar sesion con backend.
  - Sincroniza cambios del CRM al backend automaticamente.

### Arranque rapido backend
1. Configura PostgreSQL y crea una DB (ejemplo: `crm_cafe`).
   - Si prefieres Docker: `docker compose -f server/docker-compose.yml up -d`
2. Copia `server/.env.example` a `server/.env` y ajusta `DATABASE_URL` + `JWT_SECRET`.
   - Recomendado: define tambien `META_APP_SECRET` para validar firma webhook.
3. Ejecuta:
   - `npm --prefix server install`
   - `npm --prefix server run db:setup`
   - `npm --prefix server run dev`
4. Configura webhook de Meta:
   - URL callback: `https://<tu-dominio>/api/meta/whatsapp/webhook`
   - Verify token: el valor de `META_WEBHOOK_VERIFY_TOKEN` en `server/.env`
   - Firma webhook: activa `META_WEBHOOK_REQUIRE_SIGNATURE=1` y configura `META_APP_SECRET`
   - Suscribe el campo `messages` del WhatsApp Business Account.
5. Verifica salud:
   - `GET http://localhost:4000/api/health`
6. Atajo en Windows:
   - Ejecuta `iniciar-api.cmd` desde la raiz del proyecto para levantar solo el backend.
   - Ejecuta `iniciar-crm-completo.cmd` para levantar API + ngrok + servidor web local y abrir el CRM automaticamente.
   - Modo silencioso (sin consola visible):
     - `wscript iniciar-crm-silencioso.vbs edge on`
     - Doble clic en `iniciar-crm-silencioso.vbs` (usa `edge on` por defecto)
   - Puedes forzar navegador y modo ngrok:
     - `iniciar-crm-completo.cmd edge on`
     - `iniciar-crm-completo.cmd chrome on`
     - `iniciar-crm-completo.cmd brave on`
     - `iniciar-crm-completo.cmd edge off` (si solo quieres local, sin ngrok)
   - Autoarranque al iniciar Windows (opcional):
     - `instalar-autoarranque-crm.cmd` (configura modo silencioso)
     - Para quitarlo: `desinstalar-autoarranque-crm.cmd`

### Troubleshooting API
- Si `http://localhost:4000/api/health` no responde:
  1. Ejecuta `npm --prefix server run start` o `npm --prefix server run dev`.
  2. Revisa logs en `server/api-prod.err.log` o `server/api-dev.err.log`.
  3. Verifica `DATABASE_URL` en `server/.env`.
- Si el login devuelve `401 Credenciales invalidas`, confirma usuario/clave de administrador y que corriste `npm --prefix server run db:setup`.
- Si aparece `Login API: failed to fetch`, el frontend no alcanza el backend:
  1. Publica la API en una URL HTTPS accesible.
  2. Si necesitas otra API, abre el CRM con `?api=https://tu-backend.com/api`.
  3. Verifica CORS en `server/.env` (`CORS_ORIGIN`) incluyendo tu dominio de GitHub Pages.
- En la interfaz puedes usar el boton `Probar API` (barra superior) para validar conexion en tiempo real.
- Nota: un `index.html` abierto directo no puede iniciar procesos del sistema por seguridad del navegador.
  Para autoarranque usa `iniciar-crm-completo.cmd`.

### Migrar datos del CRM local a PostgreSQL
1. En el navegador del CRM local, extrae el JSON:
   - `JSON.parse(localStorage.getItem('coffee_crm_v2'))`
2. Haz login API (`POST /api/auth/login`) y toma el `token`.
3. Importa con:
   - `POST /api/migration/import-local`
   - Header: `Authorization: Bearer <token>`
   - Body:
     - `{ "replaceExisting": false, "db": { ...json_local... } }`
   - `replaceExisting=true` queda protegido por servidor (`ALLOW_DESTRUCTIVE_SYNC=1` + header `x-sync-replace: 1`).

## Limitaciones actuales
- La generacion de nuevas oportunidades/colas desde reglas de negocio sigue naciendo en cliente; el despacho de la cola ya se ejecuta en backend worker.
- Si la API no esta disponible, el login queda bloqueado hasta restablecer backend.
- Integraciones empresariales adicionales (MFA, colas distribuidas, observabilidad centralizada) siguen en hoja de ruta.

## Hoja de ruta sugerida (siguiente nivel)
1. Mover automatizaciones a worker backend con colas y reintentos centralizados.
2. Integrar tableros de cohortes, RFM y prediccion de recompra por cliente.
3. Implementar flujo comercial con tareas automatizadas y SLA por etapa.
4. Agregar permisos granulares por accion (RBAC detallado + bitacora forense).
5. Conectar WhatsApp/Email para seguimiento automatico de leads y churn.
6. Incluir motor de recomendaciones de precio dinamico por segmento y margen objetivo.
7. Crear panel financiero con flujo de caja, rentabilidad por canal y simulador de escenarios.
8. Implementar trazabilidad de lotes extremo a extremo (compra -> venta -> reclamo).
