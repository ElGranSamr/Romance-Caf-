
const DB_KEY = "crm_farmacia_tunja_db_v3";
const SESSION_KEY = "crm_farmacia_tunja_session_v1";
const REPORT_REGISTRY_KEY = "crm_farmacia_tunja_reports_v1";
const DB_VERSION = 4;

const ORDER_STATES = ["Pendiente", "En preparacion", "En camino", "Entregado"];
const COVERAGE = [
  { zone: "Norte", status: "Cubierta", capacity: 14, etaMin: 25 },
  { zone: "Centro", status: "Cubierta", capacity: 18, etaMin: 20 },
  { zone: "Sur", status: "Parcialmente cubierta", capacity: 9, etaMin: 45 },
  { zone: "Periferia", status: "No cubierta", capacity: 2, etaMin: 75 }
];

const DEMO_IMAGES = [
  "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1631549916768-4119b4123a3f?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1628771065518-0d82f1938462?auto=format&fit=crop&w=900&q=80"
];

const $ = (id) => document.getElementById(id);
const todayISO = () => new Date().toISOString().slice(0, 10);
const uid = (prefix) => `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

function hashPassword(value = "") {
  let h = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    h ^= value.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `h_${(h >>> 0).toString(16)}`;
}

function normalizeText(value = "") {
  return value
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function parseDate(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

function daysBetween(dateISO) {
  const msPerDay = 1000 * 60 * 60 * 24;
  const now = new Date(todayISO()).getTime();
  const target = new Date(dateISO).getTime();
  if (Number.isNaN(target)) return 999;
  return Math.ceil((target - now) / msPerDay);
}

function formatCOP(value) {
  return Number(value || 0).toLocaleString("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
}

function marginPercent(price, cost) {
  const p = Number(price || 0);
  const c = Number(cost || 0);
  if (p <= 0) return 0;
  return Math.max(0, ((p - c) / p) * 100);
}

function showToast(message, type = "info") {
  const wrap = $("toast-wrap");
  if (!wrap) return;
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  wrap.appendChild(el);
  setTimeout(() => el.classList.add("show"), 10);
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 250);
  }, 2600);
}

function readDB() {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem(DB_KEY);
    return null;
  }
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}

function zoneMeta(zone) {
  return COVERAGE.find((z) => z.zone === zone) || COVERAGE[COVERAGE.length - 1];
}

function computeETA(zone, quantity = 1) {
  const z = zoneMeta(zone);
  const jitter = Math.min(30, Math.max(0, Math.round(quantity * 0.8)));
  return z.etaMin + jitter;
}

function seedData(force = false) {
  if (readDB() && !force) return;

  const inv1 = uid("med");
  const inv2 = uid("med");
  const inv3 = uid("med");
  const cli1 = uid("cli");
  const cli2 = uid("cli");
  const cli3 = uid("cli");
  const cli4 = uid("cli");

  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000).toISOString();

  const demoDB = {
    version: DB_VERSION,
    users: [
      { id: "u_admin", name: "Admin Principal", email: "admin@farmacia.com", passwordHash: hashPassword("Admin123*"), role: "admin" },
      { id: "u_client", name: "Samuel Alejandro Martinez Ramirez", email: "cliente@correo.com", passwordHash: hashPassword("Cliente123*"), role: "client" }
    ],
    inventory: [
      { id: inv1, name: "Acetaminofen 500mg", batch: "A-102", expiryDate: "2026-12-30", quantity: 120, category: "Analgesicos", price: 1800, cost: 900, imageUrl: DEMO_IMAGES[0], favoriteBy: ["u_client"] },
      { id: inv2, name: "Amoxicilina 500mg", batch: "B-221", expiryDate: "2026-10-10", quantity: 34, category: "Antibioticos", price: 3900, cost: 2200, imageUrl: DEMO_IMAGES[1], favoriteBy: [] },
      { id: inv3, name: "Loratadina", batch: "C-908", expiryDate: "2026-09-15", quantity: 12, category: "Antialergicos", price: 2500, cost: 1300, imageUrl: DEMO_IMAGES[2], favoriteBy: [] }
    ],
    clients: [
      { id: cli1, userId: "u_client", name: "Samuel Alejandro Martinez Ramirez", phone: "3000000000", address: "Tunja - Centro", zone: "Centro", notes: "Perfil ligado al usuario demo." },
      { id: cli2, name: "Maria Gomez", phone: "3105551234", address: "Cra 8 # 21-10", zone: "Centro", notes: "Prefiere contacto por WhatsApp." },
      { id: cli3, name: "Carlos Duarte", phone: "3154432211", address: "Barrio Norte, Calle 40", zone: "Norte", notes: "Paciente cronico, compra mensual." },
      { id: cli4, name: "Luisa Perez", phone: "3201012233", address: "Sector Sur", zone: "Sur", notes: "Solicita entregas despues de 6pm." }
    ],
    orders: [
      {
        id: uid("ord"),
        clientId: cli1,
        inventoryId: inv1,
        quantity: 2,
        delivery: true,
        status: "En preparacion",
        createdAt: oneHourAgo,
        updatedAt: oneHourAgo,
        etaMinutes: computeETA("Centro", 2),
        total: 3600,
        totalCost: 1800,
        profit: 1800
      }
    ],
    deliveries: []
  };

  demoDB.deliveries.push({
    id: uid("del"),
    orderId: demoDB.orders[0].id,
    zone: "Centro",
    coverageStatus: "Cubierta",
    assignedAt: oneHourAgo,
    rider: "Moto 01",
    routeOrder: 1
  });

  saveDB(demoDB);
}

function migrateDB(db) {
  if (!db) return null;
  const copy = { ...db };
  let changed = false;

  copy.version = Number(copy.version || 1);
  copy.users = Array.isArray(copy.users) ? copy.users : [];
  copy.inventory = Array.isArray(copy.inventory) ? copy.inventory : [];
  copy.clients = Array.isArray(copy.clients) ? copy.clients : [];
  copy.orders = Array.isArray(copy.orders) ? copy.orders : [];
  copy.deliveries = Array.isArray(copy.deliveries) ? copy.deliveries : [];

  copy.users = copy.users.map((u) => {
    const user = { ...u };
    if (!user.passwordHash && user.password) {
      user.passwordHash = hashPassword(user.password);
      delete user.password;
      changed = true;
    }
    if (!user.passwordHash) {
      user.passwordHash = hashPassword("Temporal123*");
      changed = true;
    }
    return user;
  });

  copy.inventory = copy.inventory.map((i, idx) => {
    const item = { ...i };
    if (typeof item.price !== "number") {
      item.price = 2500;
      changed = true;
    }
    if (typeof item.cost !== "number") {
      item.cost = Math.max(1, Math.round(Number(item.price || 2500) * 0.6));
      changed = true;
    }
    if (!item.imageUrl) {
      item.imageUrl = DEMO_IMAGES[idx % DEMO_IMAGES.length];
      changed = true;
    }
    if (!Array.isArray(item.favoriteBy)) {
      item.favoriteBy = [];
      changed = true;
    }
    return item;
  });

  if (copy.clients.length) {
    if (copy.clients[0].name !== "Samuel Alejandro Martinez Ramirez") {
      copy.clients[0].name = "Samuel Alejandro Martinez Ramirez";
      changed = true;
    }
    if (copy.clients[0].userId !== "u_client") {
      copy.clients[0].userId = "u_client";
      changed = true;
    }
  }

  copy.orders = copy.orders.map((o) => {
    const order = { ...o };
    if (!order.updatedAt) {
      order.updatedAt = order.createdAt || new Date().toISOString();
      changed = true;
    }
    if (!order.status || !ORDER_STATES.includes(order.status)) {
      order.status = "Pendiente";
      changed = true;
    }
    if (typeof order.total !== "number") {
      const inv = copy.inventory.find((i) => i.id === order.inventoryId);
      order.total = Number(order.quantity || 0) * Number(inv?.price || 0);
      changed = true;
    }
    if (typeof order.totalCost !== "number") {
      const inv = copy.inventory.find((i) => i.id === order.inventoryId);
      order.totalCost = Number(order.quantity || 0) * Number(inv?.cost || 0);
      changed = true;
    }
    if (typeof order.profit !== "number") {
      order.profit = Number(order.total || 0) - Number(order.totalCost || 0);
      changed = true;
    }
    if (typeof order.etaMinutes !== "number") {
      const client = copy.clients.find((c) => c.id === order.clientId);
      order.etaMinutes = computeETA(client?.zone, order.quantity);
      changed = true;
    }
    return order;
  });

  copy.deliveries = copy.deliveries.map((d, idx) => {
    const del = { ...d };
    if (!del.rider) {
      del.rider = "Sin asignar";
      changed = true;
    }
    if (typeof del.routeOrder !== "number") {
      del.routeOrder = idx + 1;
      changed = true;
    }
    return del;
  });

  if (copy.version < DB_VERSION) {
    copy.version = DB_VERSION;
    changed = true;
  }

  if (changed) saveDB(copy);
  return copy;
}

function requireDB() {
  seedData();
  const db = readDB();
  return migrateDB(db);
}

function roleLabel(role) {
  return role === "admin" ? "Administrador" : "Cliente";
}

function isAdminSession(session = getSession()) {
  return session?.role === "admin";
}

function getSessionClientIds(db, session = getSession()) {
  if (!session || session.role !== "client") return db.clients.map((c) => c.id);
  const sessionName = normalizeText(session.name);
  const emailUserPart = normalizeText((session.email || "").split("@")[0]);

  const ids = db.clients
    .filter((c) => {
      const clientName = normalizeText(c.name);
      return c.userId === session.id || clientName === sessionName || (emailUserPart && clientName.includes(emailUserPart));
    })
    .map((c) => c.id);

  if (!ids.length && db.clients.length) return [db.clients[0].id];
  return ids;
}

function getSessionClient(db, session = getSession()) {
  const ids = getSessionClientIds(db, session);
  return ids.length ? db.clients.find((c) => c.id === ids[0]) : null;
}

function metricCard(title, value, detail = "") {
  return `
    <article class="metric card">
      <h4>${title}</h4>
      <p>${value}</p>
      <small>${detail}</small>
    </article>
  `;
}

function zoneClass(status) {
  if (status === "Cubierta") return "ok";
  if (status === "Parcialmente cubierta") return "warn";
  return "bad";
}

function orderStatusClass(status) {
  const normalized = normalizeText(status);
  if (normalized === "entregado") return "ok";
  if (normalized === "en camino" || normalized === "en preparacion") return "warn";
  return "";
}

function inventoryStatus(item) {
  if (Number(item.quantity) < 20) return "Bajo stock";
  if (daysBetween(item.expiryDate) <= 30) return "Proximo vencimiento";
  return "OK";
}

function orderProgress(status) {
  const idx = Math.max(0, ORDER_STATES.indexOf(status));
  return ORDER_STATES.map((step, i) => `<span class="step ${i <= idx ? "done" : ""}">${step}</span>`).join("");
}

function renderDashboard() {
  const db = requireDB();
  const today = todayISO();
  const month = today.slice(0, 7);
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  const lowStock = db.inventory.filter((i) => Number(i.quantity) < 20);
  const expiringSoon = db.inventory.filter((i) => daysBetween(i.expiryDate) <= 30);

  const todayOrders = db.orders.filter((o) => (o.createdAt || "").startsWith(today));
  const weekOrders = db.orders.filter((o) => parseDate(o.createdAt) >= weekAgo);
  const monthOrders = db.orders.filter((o) => (o.createdAt || "").startsWith(month));

  const todaySales = todayOrders.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const weekSales = weekOrders.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const monthSales = monthOrders.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const todayProfit = todayOrders.reduce((acc, o) => acc + Number(o.profit || 0), 0);
  const monthProfit = monthOrders.reduce((acc, o) => acc + Number(o.profit || 0), 0);

  const topDemand = db.orders.reduce((acc, order) => {
    acc[order.inventoryId] = (acc[order.inventoryId] || 0) + Number(order.quantity || 0);
    return acc;
  }, {});

  const topClients = db.orders.reduce((acc, order) => {
    acc[order.clientId] = (acc[order.clientId] || 0) + Number(order.total || 0);
    return acc;
  }, {});

  const hotItems = Object.entries(topDemand)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([inventoryId, qty]) => {
      const med = db.inventory.find((i) => i.id === inventoryId);
      return `<li>${med ? med.name : "Producto"}: <strong>${qty}</strong> und.</li>`;
    })
    .join("") || "<li>Sin datos de demanda aun.</li>";

  const topClientList = Object.entries(topClients)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([clientId, amount]) => {
      const client = db.clients.find((c) => c.id === clientId);
      return `<li>${client ? client.name : "Cliente"}: <strong>${formatCOP(amount)}</strong></li>`;
    })
    .join("") || "<li>Sin ventas registradas.</li>";

  $("dashboard").innerHTML = `
    <section class="metrics-grid">
      ${metricCard("Ventas hoy", formatCOP(todaySales), `Pedidos: ${todayOrders.length}`)}
      ${metricCard("Utilidad hoy", formatCOP(todayProfit), `Margen: ${todaySales ? Math.round((todayProfit / todaySales) * 100) : 0}%`)}
      ${metricCard("Ventas mes", formatCOP(monthSales), `${monthOrders.length} pedidos`)}
      ${metricCard("Utilidad mes", formatCOP(monthProfit), `Ventas semana: ${formatCOP(weekSales)}`)}
    </section>
    <section class="panel-grid">
      <article class="card">
        <h3>Alertas operativas</h3>
        <ul class="alerts">
          <li>Stock bajo: <strong>${lowStock.length}</strong> medicamentos</li>
          <li>Proximos a vencer (30 dias): <strong>${expiringSoon.length}</strong></li>
          <li>Pedidos en camino: <strong>${db.orders.filter((o) => o.status === "En camino").length}</strong></li>
        </ul>
      </article>
      <article class="card">
        <h3>Top demanda</h3>
        <ul class="alerts">${hotItems}</ul>
      </article>
      <article class="card">
        <h3>Top clientes</h3>
        <ul class="alerts">${topClientList}</ul>
      </article>
    </section>
  `;
}

function renderInventory() {
  const db = requireDB();
  $("inventory-body").innerHTML = db.inventory.map((item) => `
    <tr>
      <td><img class="thumb" src="${item.imageUrl}" alt="${item.name}" loading="lazy"></td>
      <td>${item.name}</td>
      <td>${item.batch}</td>
      <td>${item.expiryDate}</td>
      <td>${item.quantity}</td>
      <td>${formatCOP(item.price)}</td>
      <td>${formatCOP(item.cost)}</td>
      <td>${marginPercent(item.price, item.cost).toFixed(1)}%</td>
      <td>${item.category}</td>
      <td><span class="badge ${inventoryStatus(item) === "OK" ? "ok" : "warn"}">${inventoryStatus(item)}</span></td>
      <td>
        <button data-edit-med="${item.id}" class="secondary">Editar</button>
        <button data-delete-med="${item.id}" class="danger">Eliminar</button>
      </td>
    </tr>
  `).join("") || `<tr><td colspan="11">Inventario vacio.</td></tr>`;
}

function clientFrequency(clientId, db) {
  return db.orders.filter((o) => o.clientId === clientId).length;
}

function customerSegment(freq) {
  if (freq >= 6) return "Frecuente";
  if (freq >= 3) return "Recurrente";
  if (freq >= 1) return "Ocasional";
  return "Nuevo";
}

function renderClients() {
  const db = requireDB();
  $("clients-list").innerHTML = db.clients.map((c) => {
    const freq = clientFrequency(c.id, db);
    return `
      <article class="list-item">
        <h4>${c.name}</h4>
        <p>${c.phone} | ${c.address} (${c.zone})</p>
        <p>Frecuencia: <strong>${freq}</strong> pedidos (${customerSegment(freq)})</p>
        <p>Nota interna: ${c.notes || "Sin notas"}</p>
        <div class="row-actions">
          <button class="secondary" data-edit-client="${c.id}">Editar</button>
          <button class="danger" data-delete-client="${c.id}">Eliminar</button>
        </div>
      </article>
    `;
  }).join("") || "<p class='empty'>Sin clientes registrados.</p>";
}

function fillOrderSelectors() {
  const db = requireDB();
  const session = getSession();
  const isAdmin = isAdminSession(session);
  const clientIds = getSessionClientIds(db, session);
  const clients = isAdmin ? db.clients : db.clients.filter((c) => clientIds.includes(c.id));

  const clientSelect = $("order-client");
  const clientWrap = $("order-client-wrap");
  clientSelect.innerHTML = `<option value="">Cliente</option>${clients.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}`;
  if (!isAdmin && clients[0]) {
    clientSelect.value = clients[0].id;
    clientSelect.setAttribute("disabled", "disabled");
    clientWrap.classList.add("hidden");
  } else {
    clientSelect.removeAttribute("disabled");
    clientWrap.classList.remove("hidden");
  }

  $("order-product").innerHTML = `<option value="">Medicamento</option>${db.inventory.map((i) => `<option value="${i.id}">${i.name} (${i.quantity}) - ${formatCOP(i.price)}</option>`).join("")}`;
}

function getFilteredOrders(db, session = getSession()) {
  const isAdmin = isAdminSession(session);
  const clientIds = getSessionClientIds(db, session);
  const search = normalizeText($("order-search")?.value || "");
  const status = $("order-status-filter")?.value || "all";
  const dateFrom = $("order-date-from")?.value || "";
  const dateTo = $("order-date-to")?.value || "";

  let orders = isAdmin ? [...db.orders] : db.orders.filter((o) => clientIds.includes(o.clientId));

  if (status !== "all") orders = orders.filter((o) => o.status === status);
  if (dateFrom) orders = orders.filter((o) => (o.createdAt || "").slice(0, 10) >= dateFrom);
  if (dateTo) orders = orders.filter((o) => (o.createdAt || "").slice(0, 10) <= dateTo);

  if (search) {
    orders = orders.filter((o) => {
      const client = db.clients.find((c) => c.id === o.clientId);
      const med = db.inventory.find((i) => i.id === o.inventoryId);
      const bucket = `${client?.name || ""} ${med?.name || ""} ${o.status}`;
      return normalizeText(bucket).includes(search);
    });
  }

  return orders;
}

function renderOrders() {
  const db = requireDB();
  const session = getSession();
  const isAdmin = isAdminSession(session);

  const orders = getFilteredOrders(db, session);

  $("orders-body").innerHTML = orders.map((o) => {
    const client = db.clients.find((c) => c.id === o.clientId);
    const med = db.inventory.find((i) => i.id === o.inventoryId);
    const canReorder = !!med && Number(med.quantity) >= Number(o.quantity);

    return `
      <tr>
        <td>${client ? client.name : "N/A"}</td>
        <td>${med ? med.name : "N/A"}</td>
        <td>${o.quantity}</td>
        <td>
          <span class="badge ${orderStatusClass(o.status)}">${o.status}</span>
          <div class="progress-track">${orderProgress(o.status)}</div>
        </td>
        <td>${o.delivery ? "Si" : "No"}</td>
        <td>${new Date(o.createdAt).toLocaleString("es-CO")}</td>
        <td>${o.delivery ? `${o.etaMinutes} min` : "Recoge en tienda"}</td>
        <td>
          ${isAdmin
            ? `<select data-order-state="${o.id}">${ORDER_STATES.map((s) => `<option ${o.status === s ? "selected" : ""}>${s}</option>`).join("")}</select>`
            : `<button data-reorder-order="${o.id}" ${canReorder ? "" : "disabled"}>Repetir</button>`}
        </td>
      </tr>
    `;
  }).join("") || `<tr><td colspan="8">Sin pedidos para mostrar.</td></tr>`;
}

function renderDelivery() {
  const db = requireDB();

  $("coverage-map").innerHTML = COVERAGE.map((z) => `
    <div class="zone-card ${zoneClass(z.status)}">
      <h4>${z.zone}</h4>
      <p>${z.status}</p>
      <small>Capacidad diaria: ${z.capacity} | ETA base: ${z.etaMin} min</small>
    </div>
  `).join("");

  $("delivery-order").innerHTML = `<option value="">Pedido domicilio</option>${db.orders.filter((o) => o.delivery).map((o) => {
    const client = db.clients.find((c) => c.id === o.clientId);
    return `<option value="${o.id}">${client ? client.name : "Cliente"} - ${o.status}</option>`;
  }).join("")}`;

  $("delivery-list").innerHTML = db.deliveries.map((d) => {
    const order = db.orders.find((o) => o.id === d.orderId);
    const client = db.clients.find((c) => c.id === order?.clientId);
    return `
      <article class="list-item">
        <h4>${client ? client.name : "Cliente"}</h4>
        <p>Zona: ${d.zone} | Estado: ${order?.status || "N/A"}</p>
        <p>Rider: ${d.rider || "Sin asignar"} | Ruta: ${d.routeOrder || "-"}</p>
        <div class="row-actions">
          <input data-delivery-rider="${d.id}" placeholder="Rider" value="${d.rider || ""}">
          <input data-delivery-route="${d.id}" type="number" min="1" value="${d.routeOrder || 1}">
          <button data-save-delivery="${d.id}">Guardar</button>
        </div>
      </article>
    `;
  }).join("") || "<p class='empty'>Sin domicilios activos.</p>";
}

function renderUsers() {
  const db = requireDB();
  $("users-list").innerHTML = db.users.map((u) => `
    <article class="list-item">
      <h4>${u.name}</h4>
      <p>${u.email}</p>
      <span class="badge">${roleLabel(u.role)}</span>
      <div class="row-actions">
        <button class="secondary" data-edit-user="${u.id}">Editar</button>
        ${u.id !== "u_admin" ? `<button class="danger" data-delete-user="${u.id}">Eliminar</button>` : ""}
      </div>
    </article>
  `).join("") || "<p class='empty'>Sin usuarios.</p>";
}

function renderClientExtras() {
  const session = getSession();
  const extras = $("client-extras");
  const adminTools = $("order-admin-tools");

  if (isAdminSession(session)) {
    extras.classList.add("hidden");
    adminTools.classList.remove("hidden");
    return;
  }

  extras.classList.remove("hidden");
  adminTools.classList.add("hidden");

  const db = requireDB();
  const client = getSessionClient(db, session);
  const clientIds = getSessionClientIds(db, session);
  const orders = db.orders.filter((o) => clientIds.includes(o.clientId));
  const active = orders.filter((o) => o.status !== "Entregado").length;
  const last = orders[0];

  $("client-total-orders").textContent = String(orders.length);
  $("client-active-orders").textContent = String(active);
  $("client-last-order").textContent = last ? new Date(last.createdAt).toLocaleDateString("es-CO") : "-";

  const zone = zoneMeta(client?.zone || "Periferia");
  $("client-zone-hint").textContent = client
    ? `Tu zona es ${client.zone}. Estado cobertura: ${zone.status}. ETA base: ${zone.etaMin} min.`
    : "No hay zona de cliente configurada.";

  $("client-coverage-map").innerHTML = COVERAGE.map((z) => `
    <div class="zone-card ${zoneClass(z.status)} ${client?.zone === z.zone ? "focus" : ""}">
      <h4>${z.zone} ${client?.zone === z.zone ? "(Tu zona)" : ""}</h4>
      <p>${z.status}</p>
      <small>Capacidad: ${z.capacity} | ETA base: ${z.etaMin} min</small>
    </div>
  `).join("");

  $("client-last-orders").innerHTML = orders.slice(0, 5).map((o) => {
    const med = db.inventory.find((i) => i.id === o.inventoryId);
    const canReorder = !!med && Number(med.quantity) >= Number(o.quantity);
    return `
      <article class="list-item">
        <h4>${med ? med.name : "Medicamento"}</h4>
        <p>${o.quantity} und | ${o.status} | ${formatCOP(o.total)}</p>
        <button data-reorder-order="${o.id}" ${canReorder ? "" : "disabled"}>Pedir de nuevo</button>
      </article>
    `;
  }).join("") || "<p class='empty'>Aun no tienes pedidos.</p>";

  const favoriteItems = db.inventory.filter((i) => i.favoriteBy.includes(session.id));
  $("favorite-meds").innerHTML = favoriteItems.map((m) => `
    <article class="med-card">
      <img src="${m.imageUrl}" alt="${m.name}" loading="lazy">
      <div>
        <h4>${m.name}</h4>
        <p>${formatCOP(m.price)} | Stock: ${m.quantity}</p>
      </div>
      <button data-quick-order="${m.id}" ${m.quantity > 0 ? "" : "disabled"}>Comprar</button>
    </article>
  `).join("") || "<p class='empty'>No tienes favoritos. Marca medicamentos en el catalogo.</p>";

  $("med-catalog").innerHTML = db.inventory.map((m) => {
    const isFav = m.favoriteBy.includes(session.id);
    return `
      <article class="med-card">
        <img src="${m.imageUrl}" alt="${m.name}" loading="lazy">
        <div>
          <h4>${m.name}</h4>
          <p>${m.category} | ${formatCOP(m.price)}</p>
          <small>Stock: ${m.quantity} | Vence: ${m.expiryDate}</small>
        </div>
        <div class="row-actions">
          <button data-quick-order="${m.id}" ${m.quantity > 0 ? "" : "disabled"}>Compra rapida</button>
          <button class="secondary" data-toggle-fav="${m.id}">${isFav ? "Quitar fav" : "Favorito"}</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderHelpSection() {
  const db = requireDB();
  const session = getSession();
  const isAdmin = isAdminSession(session);
  const reports = getReportRegistry();
  const lastReport = reports[0];

  $("help-content").innerHTML = `
    <section class="metrics-grid">
      ${metricCard("Version sistema", `v${DB_VERSION}`, "Build local CRM Tunja")}
      ${metricCard("Rol actual", roleLabel(session?.role || "client"), session?.email || "-")}
      ${metricCard("Ultimo reporte", lastReport ? new Date(lastReport.generatedAt).toLocaleDateString("es-CO") : "-", lastReport ? lastReport.reportId : "Sin reportes")}
      ${metricCard("Estado base", "Operativa", `Usuarios: ${db.users.length} | Clientes: ${db.clients.length}`)}
    </section>
    <section class="panel-grid">
      <article class="card">
        <h3>Acerca del sistema</h3>
        <p>Este CRM esta orientado a operacion farmaceutica local con foco en inventario, pedidos, domicilios y trazabilidad de reportes para entrega.</p>
        <ul class="alerts">
          <li>Almacenamiento: <strong>LocalStorage</strong> (modo demo/producto academico).</li>
          <li>Reportes: CSV + PDF profesional con validacion por codigo y QR.</li>
          <li>Seguridad base: control de rol y hash local de contrasenas.</li>
        </ul>
      </article>
      <article class="card">
        <h3>Guia rapida (${isAdmin ? "Administrador" : "Cliente"})</h3>
        <ol class="alerts">
          ${isAdmin
            ? `
              <li>Registra o actualiza inventario con precio y costo.</li>
              <li>Crea clientes/usuarios y verifica permisos por rol.</li>
              <li>Gestiona pedidos y actualiza estado operativo.</li>
              <li>Asigna domicilios por rider y orden de ruta.</li>
              <li>Exporta PDF Pro y valida reportes en la pestaña correspondiente.</li>
              <li>Genera backup JSON antes de cualquier demo o entrega.</li>
            `
            : `
              <li>Selecciona medicamento y crea pedido.</li>
              <li>Consulta el estado de tus pedidos y su progreso.</li>
              <li>Revisa cobertura por zona y ETA de entrega.</li>
              <li>Marca favoritos para recompra rapida.</li>
              <li>Usa “Repetir” para volver a pedir con un clic.</li>
            `
          }
        </ol>
      </article>
    </section>
    <section class="panel-grid">
      <article class="card">
        <h3>Checklist de entrega</h3>
        <ul class="alerts">
          <li>Prueba login admin y cliente.</li>
          <li>Crea un pedido y cambia estados.</li>
          <li>Comprueba margenes y utilidad en dashboard.</li>
          <li>Exporta CSV y PDF, luego valida reporte por codigo.</li>
          <li>Exporta e importa backup JSON sin errores.</li>
        </ul>
      </article>
      <article class="card">
        <h3>Notas operativas</h3>
        <ul class="alerts">
          <li>Si quieres reiniciar demo, usa “Restablecer demo”.</li>
          <li>Si cambias de equipo, importa el backup JSON.</li>
          <li>El sistema esta optimizado para desktop y movil.</li>
        </ul>
      </article>
    </section>
  `;
}

function refreshAll() {
  renderDashboard();
  renderInventory();
  renderClients();
  fillOrderSelectors();
  renderOrders();
  renderClientExtras();
  renderDelivery();
  renderUsers();
  renderReportRegistry();
  renderHelpSection();
}

function setTab(tabId) {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === tabId));
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === tabId));
}

function applyRoleUI() {
  const session = getSession();
  const isAdmin = isAdminSession(session);

  document.querySelectorAll(".admin-only").forEach((el) => el.classList.toggle("hidden", !isAdmin));
  $("export-pdf-btn").classList.toggle("hidden", !isAdmin);
  $("seed-btn").classList.toggle("hidden", !isAdmin);
  $("export-orders-btn").classList.toggle("hidden", !isAdmin);
  $("export-inv-btn").classList.toggle("hidden", !isAdmin);
  $("backup-export-btn").classList.toggle("hidden", !isAdmin);
  $("backup-import-btn").classList.toggle("hidden", !isAdmin);

  const allowedClientTabs = new Set(["orders", "help"]);
  document.querySelectorAll(".tab").forEach((tabBtn) => {
    if (isAdmin) {
      tabBtn.classList.remove("hidden");
      return;
    }
    tabBtn.classList.toggle("hidden", !allowedClientTabs.has(tabBtn.dataset.tab));
  });

  document.querySelectorAll(".tab-panel").forEach((panel) => {
    if (isAdmin) {
      panel.classList.remove("hidden");
      return;
    }
    panel.classList.toggle("hidden", !allowedClientTabs.has(panel.id));
  });

  setTab(isAdmin ? "dashboard" : "orders");
}

function login(email, password) {
  const db = requireDB();
  const emailNorm = normalizeText(email);
  const user = db.users.find((u) => normalizeText(u.email) === emailNorm);
  if (!user) return false;
  if (user.passwordHash !== hashPassword(password)) return false;

  setSession({ id: user.id, name: user.name, role: user.role, email: user.email });
  return true;
}

function showCRM() {
  const session = getSession();
  $("auth-section").classList.add("hidden");
  $("crm-section").classList.remove("hidden");
  $("welcome-text").textContent = `${session.name} (${roleLabel(session.role)})`;
  applyRoleUI();
  refreshAll();
}

function showAuth() {
  $("auth-section").classList.remove("hidden");
  $("crm-section").classList.add("hidden");
}

function resetForm(formId, idField) {
  const form = $(formId);
  form.reset();
  if (idField) $(idField).value = "";
}

function repeatOrder(orderId) {
  const db = requireDB();
  const session = getSession();
  const isAdmin = isAdminSession(session);
  const order = db.orders.find((o) => o.id === orderId);
  if (!order) return showToast("Pedido no encontrado", "error");

  if (!isAdmin) {
    const clientIds = getSessionClientIds(db, session);
    if (!clientIds.includes(order.clientId)) return showToast("No autorizado", "error");
  }

  const inv = db.inventory.find((i) => i.id === order.inventoryId);
  if (!inv) return showToast("Medicamento no disponible", "error");
  if (Number(inv.quantity) < Number(order.quantity)) return showToast("Stock insuficiente", "error");

  inv.quantity = Number(inv.quantity) - Number(order.quantity);

  const client = db.clients.find((c) => c.id === order.clientId);
  const eta = order.delivery ? computeETA(client?.zone, order.quantity) : 0;
  const createdAt = new Date().toISOString();

  const newOrder = {
    id: uid("ord"),
    clientId: order.clientId,
    inventoryId: order.inventoryId,
    quantity: Number(order.quantity),
    delivery: Boolean(order.delivery),
    status: "Pendiente",
    createdAt,
    updatedAt: createdAt,
    etaMinutes: eta,
    total: Number(order.quantity) * Number(inv.price),
    totalCost: Number(order.quantity) * Number(inv.cost || 0),
    profit: (Number(order.quantity) * Number(inv.price)) - (Number(order.quantity) * Number(inv.cost || 0))
  };

  db.orders.unshift(newOrder);

  if (newOrder.delivery) {
    const area = zoneMeta(client?.zone);
    db.deliveries.unshift({
      id: uid("del"),
      orderId: newOrder.id,
      zone: client?.zone || "Sin zona",
      coverageStatus: area.status,
      assignedAt: createdAt,
      rider: "Sin asignar",
      routeOrder: db.deliveries.length + 1
    });
  }

  saveDB(db);
  refreshAll();
  showToast("Pedido repetido", "ok");
}

function exportCSV(filename, rows) {
  const csv = rows.map((row) => row.map((cell) => {
    const value = String(cell ?? "").replace(/"/g, '""');
    return `"${value}"`;
  }).join(",")).join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

function getReportRegistry() {
  const raw = localStorage.getItem(REPORT_REGISTRY_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    localStorage.removeItem(REPORT_REGISTRY_KEY);
    return [];
  }
}

function saveReportRegistry(items) {
  localStorage.setItem(REPORT_REGISTRY_KEY, JSON.stringify(items.slice(0, 200)));
}

function registerReport(meta) {
  const registry = getReportRegistry();
  registry.unshift(meta);
  saveReportRegistry(registry);
}

function extractReportId(rawCode, rawQR = "") {
  const code = String(rawCode || "").trim();
  if (code) return code;
  const qr = String(rawQR || "").trim();
  if (!qr) return "";
  try {
    const parsed = JSON.parse(qr);
    return String(parsed.reportId || "").trim();
  } catch {
    return "";
  }
}

function findReportById(reportId) {
  const target = normalizeText(reportId);
  return getReportRegistry().find((r) => normalizeText(r.reportId) === target) || null;
}

function renderReportRegistry() {
  const box = $("report-registry-list");
  if (!box) return;
  const rows = getReportRegistry();
  box.innerHTML = rows.map((r) => `
    <article class="list-item">
      <h4>${r.reportId}</h4>
      <p>Fecha: ${new Date(r.generatedAt).toLocaleString("es-CO")}</p>
      <p>Generado por: ${r.generatedBy || "N/A"}</p>
      <p>Ventas mes: ${formatCOP(r.revenueMonth || 0)} | Utilidad mes: ${formatCOP(r.profitMonth || 0)}</p>
      <button class="secondary" data-check-report="${r.reportId}">Validar este</button>
    </article>
  `).join("") || "<p class='empty'>No hay reportes registrados aun.</p>";
}

function validateReportFromInputs(rawCode, rawQR = "") {
  const reportId = extractReportId(rawCode, rawQR);
  const result = $("report-validate-result");
  if (!result) return;
  if (!reportId) {
    result.innerHTML = "No se detecto un codigo de reporte valido.";
    return;
  }
  const match = findReportById(reportId);
  if (!match) {
    result.innerHTML = `Reporte <strong>${reportId}</strong> no encontrado en el registro local.`;
    return;
  }
  result.innerHTML = `
    <strong>Reporte valido:</strong> ${match.reportId}<br>
    Fecha: ${new Date(match.generatedAt).toLocaleString("es-CO")}<br>
    Generado por: ${match.generatedBy || "N/A"}<br>
    Ventas mes: ${formatCOP(match.revenueMonth || 0)}<br>
    Utilidad mes: ${formatCOP(match.profitMonth || 0)}<br>
    Pedidos incluidos: ${match.orderCount || 0}
  `;
}

function exportDatabaseBackup() {
  const db = requireDB();
  const payload = {
    exportedAt: new Date().toISOString(),
    dbVersion: DB_VERSION,
    db
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `backup_crm_tunja_${todayISO()}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast("Backup JSON exportado", "ok");
}

function importDatabaseBackupFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      const candidate = parsed?.db || parsed;
      if (!candidate || !Array.isArray(candidate.users) || !Array.isArray(candidate.inventory) || !Array.isArray(candidate.orders)) {
        showToast("Backup invalido", "error");
        return;
      }
      saveDB(candidate);
      requireDB();
      refreshAll();
      showToast("Backup importado correctamente", "ok");
    } catch {
      showToast("No se pudo importar el archivo", "error");
    }
  };
  reader.readAsText(file, "utf-8");
}

function qrDataURL(content) {
  if (!window.QRCode || typeof window.QRCode.toDataURL !== "function") return Promise.resolve(null);
  return new Promise((resolve) => {
    window.QRCode.toDataURL(content, { margin: 1, width: 180 }, (err, url) => resolve(err ? null : url));
  });
}

async function exportProfessionalPDF() {
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showToast("No se pudo cargar la libreria PDF", "error");
    return;
  }

  const db = requireDB();
  const today = new Date();
  const dateStamp = today.toLocaleString("es-CO");
  const todayISODate = todayISO();
  const monthKey = todayISODate.slice(0, 7);

  const ordersToday = db.orders.filter((o) => (o.createdAt || "").startsWith(todayISODate));
  const ordersMonth = db.orders.filter((o) => (o.createdAt || "").startsWith(monthKey));
  const revenueToday = ordersToday.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const revenueMonth = ordersMonth.reduce((acc, o) => acc + Number(o.total || 0), 0);
  const profitToday = ordersToday.reduce((acc, o) => acc + Number(o.profit || 0), 0);
  const profitMonth = ordersMonth.reduce((acc, o) => acc + Number(o.profit || 0), 0);
  const activeDeliveries = db.deliveries.length;
  const lowStock = db.inventory.filter((i) => Number(i.quantity) < 20);
  const expiringSoon = db.inventory.filter((i) => daysBetween(i.expiryDate) <= 30);

  const topDemandMap = db.orders.reduce((acc, o) => {
    acc[o.inventoryId] = (acc[o.inventoryId] || 0) + Number(o.quantity || 0);
    return acc;
  }, {});

  const topDemandRows = Object.entries(topDemandMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([medId, qty]) => {
      const med = db.inventory.find((i) => i.id === medId);
      return [med?.name || "Medicamento", `${qty} und`];
    });

  const salesByState = ORDER_STATES.map((state) => {
    const value = db.orders
      .filter((o) => o.status === state)
      .reduce((acc, o) => acc + Number(o.total || 0), 0);
    return { label: state, value };
  });

  const salesByZone = COVERAGE.map((zone) => {
    const value = db.orders
      .filter((o) => {
        const client = db.clients.find((c) => c.id === o.clientId);
        return client?.zone === zone.zone;
      })
      .reduce((acc, o) => acc + Number(o.total || 0), 0);
    return { label: zone.zone, value };
  });

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
  const width = doc.internal.pageSize.getWidth();
  const height = doc.internal.pageSize.getHeight();
  const margin = 44;
  const reportTitle = "Reporte Ejecutivo CRM Farmacia Tunja";
  const preparedBy = "Preparado por: Equipo Comercial y Operativo";
  const reportId = `RPT-${todayISODate.replace(/-/g, "")}-${Math.floor(Math.random() * 90000 + 10000)}`;
  const validatorPayload = JSON.stringify({
    reportId,
    generatedAt: today.toISOString(),
    version: db.version || DB_VERSION,
    totals: { revenueMonth, profitMonth, orders: db.orders.length }
  });
  const qrUrl = await qrDataURL(validatorPayload);

  const drawBrandHeader = () => {
    doc.setFillColor(26, 103, 74);
    doc.rect(0, 0, width, 126, "F");
    doc.setFillColor(255, 255, 255);
    doc.circle(width - 76, 62, 24, "F");
    doc.setDrawColor(26, 103, 74);
    doc.setLineWidth(3);
    doc.line(width - 76, 48, width - 76, 76);
    doc.line(width - 90, 62, width - 62, 62);
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(23);
    doc.text(reportTitle, margin, 54);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(`Generado: ${dateStamp}`, margin, 78);
    doc.text("Documento de gestion comercial, operativa y de inventario", margin, 96);
  };

  const drawBarChart = (title, series, startX, startY, chartWidth, chartHeight, color = [26, 103, 74]) => {
    const max = Math.max(1, ...series.map((s) => s.value));
    const rowHeight = chartHeight / Math.max(1, series.length);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(25, 33, 23);
    doc.text(title, startX, startY - 8);
    doc.setDrawColor(224, 235, 227);
    doc.rect(startX, startY, chartWidth, chartHeight);

    series.forEach((entry, idx) => {
      const y = startY + idx * rowHeight + 6;
      const label = entry.label.length > 15 ? `${entry.label.slice(0, 15)}...` : entry.label;
      const barMax = chartWidth - 130;
      const barW = Math.max(2, (entry.value / max) * barMax);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(70, 90, 78);
      doc.text(label, startX + 8, y + 8);
      doc.setFillColor(239, 245, 241);
      doc.roundedRect(startX + 92, y, barMax, 12, 4, 4, "F");
      doc.setFillColor(color[0], color[1], color[2]);
      doc.roundedRect(startX + 92, y, barW, 12, 4, 4, "F");
      doc.setTextColor(20, 41, 30);
      doc.text(formatCOP(entry.value), startX + 96 + barW, y + 9);
    });
  };

  drawBrandHeader();
  doc.setFillColor(26, 103, 74);
  doc.setTextColor(25, 33, 23);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Resumen de indicadores", margin, 152);

  const summary = [
    ["Ventas hoy", formatCOP(revenueToday), "Pedidos hoy", String(ordersToday.length)],
    ["Utilidad hoy", formatCOP(profitToday), "Margen hoy", `${revenueToday ? Math.round((profitToday / revenueToday) * 100) : 0}%`],
    ["Ventas mes", formatCOP(revenueMonth), "Pedidos mes", String(ordersMonth.length)],
    ["Utilidad mes", formatCOP(profitMonth), "Margen mes", `${revenueMonth ? Math.round((profitMonth / revenueMonth) * 100) : 0}%`],
    ["Inventario total", String(db.inventory.reduce((a, b) => a + Number(b.quantity || 0), 0)), "Domicilios activos", String(activeDeliveries)],
    ["Stock bajo", String(lowStock.length), "Vence <= 30 dias", String(expiringSoon.length)]
  ];

  doc.autoTable({
    startY: 164,
    margin: { left: margin, right: margin },
    head: [["Indicador", "Valor", "Indicador", "Valor"]],
    body: summary,
    theme: "grid",
    headStyles: { fillColor: [26, 103, 74] },
    styles: { fontSize: 10 }
  });

  let cursor = doc.lastAutoTable.finalY + 18;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Top demanda", margin, cursor);

  doc.autoTable({
    startY: cursor + 8,
    margin: { left: margin, right: margin },
    head: [["Medicamento", "Cantidad vendida"]],
    body: topDemandRows.length ? topDemandRows : [["Sin datos", "-"]],
    theme: "striped",
    headStyles: { fillColor: [40, 138, 97] },
    styles: { fontSize: 10 }
  });

  cursor = doc.lastAutoTable.finalY + 18;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Pedidos recientes", margin, cursor);

  const orderRows = db.orders.slice(0, 12).map((o) => {
    const client = db.clients.find((c) => c.id === o.clientId);
    const med = db.inventory.find((i) => i.id === o.inventoryId);
    return [
      new Date(o.createdAt).toLocaleDateString("es-CO"),
      client?.name || "N/A",
      med?.name || "N/A",
      String(o.quantity),
      o.status,
      formatCOP(o.total || 0),
      formatCOP(o.profit || 0)
    ];
  });

  doc.autoTable({
    startY: cursor + 8,
    margin: { left: margin, right: margin },
    head: [["Fecha", "Cliente", "Medicamento", "Cant.", "Estado", "Total", "Utilidad"]],
    body: orderRows.length ? orderRows : [["-", "-", "-", "-", "-", "-", "-"]],
    theme: "grid",
    headStyles: { fillColor: [26, 103, 74] },
    styles: { fontSize: 9 }
  });

  doc.addPage();
  drawBrandHeader();
  doc.setTextColor(230, 245, 238);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text(`ID reporte: ${reportId}`, width - 220, 106);
  drawBarChart("Ventas por estado de pedido", salesByState, margin, 154, width - margin * 2, 146, [26, 103, 74]);
  drawBarChart("Ventas por zona", salesByZone, margin, 334, width - margin * 2, 146, [40, 138, 97]);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(25, 33, 23);
  doc.text("Inventario critico y proximos vencimientos", margin, 522);

  cursor = doc.lastAutoTable.finalY + 18;

  const criticalRows = db.inventory
    .filter((i) => Number(i.quantity) < 20 || daysBetween(i.expiryDate) <= 30)
    .slice(0, 16)
    .map((i) => [i.name, String(i.quantity), i.expiryDate, inventoryStatus(i)]);

  doc.autoTable({
    startY: 532,
    margin: { left: margin, right: margin },
    head: [["Medicamento", "Stock", "Vence", "Estado"]],
    body: criticalRows.length ? criticalRows : [["Sin novedades", "-", "-", "-"]],
    theme: "striped",
    headStyles: { fillColor: [201, 114, 0] },
    styles: { fontSize: 9 }
  });

  const pages = doc.getNumberOfPages();
  for (let page = 1; page <= pages; page += 1) {
    doc.setPage(page);
    const footerY = height - 38;
    doc.setDrawColor(190, 210, 198);
    doc.line(margin, footerY - 14, width - margin, footerY - 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(92, 112, 98);
    doc.text("CRM Farmacia Tunja - Reporte profesional para presentacion y entrega", margin, footerY);
    doc.text(`Version DB: ${db.version || "-"}`, width - margin - 92, footerY);
    doc.text(`Pagina ${page} de ${pages}`, width / 2 - 24, footerY);
  }

  doc.setPage(pages);
  doc.setTextColor(60, 78, 67);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);
  doc.text(preparedBy, margin, height - 56);
  doc.text("Firma digital de control: CRM-TUNJA-OPS", width - margin - 190, height - 56);
  doc.text(`Codigo de validacion: ${reportId}`, margin, height - 70);

  if (qrUrl) {
    doc.addImage(qrUrl, "PNG", width - margin - 96, height - 128, 84, 84);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(78, 96, 85);
    doc.text("Escanear para validar metadatos del reporte", width - margin - 148, height - 36);
  }

  doc.save(`reporte_crm_tunja_${todayISODate}.pdf`);
  registerReport({
    reportId,
    generatedAt: today.toISOString(),
    generatedBy: getSession()?.email || "unknown",
    revenueMonth,
    profitMonth,
    orderCount: db.orders.length
  });
  renderReportRegistry();
  showToast("PDF profesional generado", "ok");
}

function bindEvents() {
  $("login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("email").value.trim();
    const password = $("password").value;
    if (!login(email, password)) return showToast("Credenciales invalidas", "error");
    e.target.reset();
    showCRM();
  });

  $("logout-btn").addEventListener("click", () => {
    clearSession();
    showAuth();
  });

  $("seed-btn").addEventListener("click", () => {
    if (!isAdminSession()) return showToast("No autorizado", "error");
    seedData(true);
    refreshAll();
    showToast("Datos demo restablecidos", "ok");
  });

  $("export-pdf-btn").addEventListener("click", () => {
    if (!isAdminSession()) return showToast("No autorizado", "error");
    exportProfessionalPDF().catch(() => showToast("No se pudo generar el PDF", "error"));
  });

  $("export-orders-btn").addEventListener("click", () => {
    const db = requireDB();
    const rows = [["id", "cliente", "medicamento", "cantidad", "estado", "domicilio", "fecha", "total", "costo_total", "utilidad"]];
    db.orders.forEach((o) => {
      const client = db.clients.find((c) => c.id === o.clientId);
      const med = db.inventory.find((i) => i.id === o.inventoryId);
      rows.push([o.id, client?.name || "", med?.name || "", o.quantity, o.status, o.delivery ? "si" : "no", o.createdAt, o.total, o.totalCost || 0, o.profit || 0]);
    });
    exportCSV("pedidos.csv", rows);
    showToast("CSV pedidos exportado", "ok");
  });

  $("export-inv-btn").addEventListener("click", () => {
    const db = requireDB();
    const rows = [["id", "nombre", "lote", "vence", "cantidad", "precio", "costo", "margen_pct", "categoria"]];
    db.inventory.forEach((i) => rows.push([i.id, i.name, i.batch, i.expiryDate, i.quantity, i.price, i.cost, marginPercent(i.price, i.cost).toFixed(2), i.category]));
    exportCSV("inventario.csv", rows);
    showToast("CSV inventario exportado", "ok");
  });

  $("backup-export-btn").addEventListener("click", () => {
    if (!isAdminSession()) return showToast("No autorizado", "error");
    exportDatabaseBackup();
  });

  $("backup-import-btn").addEventListener("click", () => {
    if (!isAdminSession()) return showToast("No autorizado", "error");
    $("backup-import-file").click();
  });

  $("backup-import-file").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    importDatabaseBackupFile(file);
    e.target.value = "";
  });

  $("report-validate-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminSession()) return showToast("No autorizado", "error");
    validateReportFromInputs($("report-code-input").value, $("report-qr-input").value);
  });

  $("report-registry-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-check-report]");
    if (!btn) return;
    $("report-code-input").value = btn.dataset.checkReport || "";
    $("report-qr-input").value = "";
    validateReportFromInputs($("report-code-input").value, "");
  });

  document.querySelector(".tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    setTab(btn.dataset.tab);
  });

  $("inventory-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminSession()) return showToast("No autorizado", "error");

    const f = new FormData(e.target);
    const db = requireDB();
    const id = $("inventory-id").value;

    const name = String(f.get("name") || "").trim();
    const quantity = Number(f.get("quantity"));
    const price = Number(f.get("price"));
    const cost = Number(f.get("cost"));

    if (!name || name.length < 3) return showToast("Nombre invalido", "error");
    if (!Number.isInteger(quantity) || quantity < 0) return showToast("Cantidad invalida", "error");
    if (!Number.isFinite(price) || price <= 0) return showToast("Precio invalido", "error");
    if (!Number.isFinite(cost) || cost <= 0 || cost >= price) return showToast("Costo invalido (debe ser menor al precio)", "error");

    const payload = {
      name,
      batch: String(f.get("batch") || "").trim(),
      expiryDate: String(f.get("expiryDate") || ""),
      quantity,
      category: String(f.get("category") || "").trim(),
      price,
      cost,
      imageUrl: String(f.get("imageUrl") || "").trim() || DEMO_IMAGES[0]
    };

    if (id) {
      const item = db.inventory.find((i) => i.id === id);
      if (!item) return showToast("Medicamento no encontrado", "error");
      Object.assign(item, payload);
      showToast("Medicamento actualizado", "ok");
    } else {
      db.inventory.unshift({ id: uid("med"), ...payload, favoriteBy: [] });
      showToast("Medicamento creado", "ok");
    }

    saveDB(db);
    resetForm("inventory-form", "inventory-id");
    refreshAll();
  });

  $("inventory-cancel").addEventListener("click", () => resetForm("inventory-form", "inventory-id"));

  $("inventory-body").addEventListener("click", (e) => {
    if (!isAdminSession()) return;
    const edit = e.target.closest("[data-edit-med]");
    if (edit) {
      const db = requireDB();
      const item = db.inventory.find((i) => i.id === edit.dataset.editMed);
      if (!item) return;
      $("inventory-id").value = item.id;
      $("inv-name").value = item.name;
      $("inv-batch").value = item.batch;
      $("inv-expiry").value = item.expiryDate;
      $("inv-qty").value = item.quantity;
      $("inv-price").value = item.price;
      $("inv-cost").value = item.cost;
      $("inv-category").value = item.category;
      $("inv-image").value = item.imageUrl;
      return;
    }

    const del = e.target.closest("[data-delete-med]");
    if (!del) return;
    const db = requireDB();
    db.inventory = db.inventory.filter((i) => i.id !== del.dataset.deleteMed);
    saveDB(db);
    refreshAll();
    showToast("Medicamento eliminado", "ok");
  });

  $("client-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminSession()) return showToast("No autorizado", "error");

    const f = new FormData(e.target);
    const db = requireDB();
    const id = $("client-id").value;

    const payload = {
      name: String(f.get("name") || "").trim(),
      phone: String(f.get("phone") || "").trim(),
      address: String(f.get("address") || "").trim(),
      zone: String(f.get("zone") || ""),
      notes: String(f.get("notes") || "").trim()
    };

    if (!payload.name || !payload.phone || !payload.zone) return showToast("Completa los campos del cliente", "error");

    if (id) {
      const client = db.clients.find((c) => c.id === id);
      if (!client) return showToast("Cliente no encontrado", "error");
      Object.assign(client, payload);
      showToast("Cliente actualizado", "ok");
    } else {
      db.clients.unshift({ id: uid("cli"), ...payload });
      showToast("Cliente creado", "ok");
    }

    saveDB(db);
    resetForm("client-form", "client-id");
    refreshAll();
  });

  $("client-cancel").addEventListener("click", () => resetForm("client-form", "client-id"));

  $("clients-list").addEventListener("click", (e) => {
    if (!isAdminSession()) return;

    const edit = e.target.closest("[data-edit-client]");
    if (edit) {
      const db = requireDB();
      const c = db.clients.find((x) => x.id === edit.dataset.editClient);
      if (!c) return;
      $("client-id").value = c.id;
      $("cli-name").value = c.name;
      $("cli-phone").value = c.phone;
      $("cli-address").value = c.address;
      $("cli-zone").value = c.zone;
      $("cli-notes").value = c.notes || "";
      return;
    }

    const del = e.target.closest("[data-delete-client]");
    if (!del) return;

    const db = requireDB();
    const id = del.dataset.deleteClient;
    db.clients = db.clients.filter((c) => c.id !== id);
    db.orders = db.orders.filter((o) => o.clientId !== id);
    db.deliveries = db.deliveries.filter((d) => db.orders.some((o) => o.id === d.orderId));
    saveDB(db);
    refreshAll();
    showToast("Cliente eliminado", "ok");
  });

  $("order-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const f = new FormData(e.target);
    const db = requireDB();
    const session = getSession();
    const isAdmin = isAdminSession(session);
    const clientIds = getSessionClientIds(db, session);
    const selectedClientId = isAdmin ? f.get("clientId") : clientIds[0];

    const inv = db.inventory.find((i) => i.id === f.get("inventoryId"));
    const qty = Number(f.get("quantity"));

    if (!selectedClientId) return showToast("No hay cliente disponible", "error");
    if (!isAdmin && !clientIds.includes(selectedClientId)) return showToast("No autorizado", "error");
    if (!inv) return showToast("Medicamento no encontrado", "error");
    if (!Number.isInteger(qty) || qty <= 0) return showToast("Cantidad invalida", "error");
    if (Number(inv.quantity) < qty) return showToast("Stock insuficiente", "error");

    inv.quantity = Number(inv.quantity) - qty;

    const delivery = f.get("delivery") === "on";
    const client = db.clients.find((c) => c.id === selectedClientId);
    const eta = delivery ? computeETA(client?.zone, qty) : 0;
    const now = new Date().toISOString();

    const order = {
      id: uid("ord"),
      clientId: selectedClientId,
      inventoryId: inv.id,
      quantity: qty,
      delivery,
      status: "Pendiente",
      createdAt: now,
      updatedAt: now,
      etaMinutes: eta,
      total: qty * Number(inv.price),
      totalCost: qty * Number(inv.cost || 0),
      profit: (qty * Number(inv.price)) - (qty * Number(inv.cost || 0))
    };

    db.orders.unshift(order);

    if (delivery) {
      const area = zoneMeta(client?.zone);
      db.deliveries.unshift({
        id: uid("del"),
        orderId: order.id,
        zone: client?.zone || "Sin zona",
        coverageStatus: area.status,
        assignedAt: now,
        rider: "Sin asignar",
        routeOrder: db.deliveries.length + 1
      });
    }

    saveDB(db);
    e.target.reset();
    fillOrderSelectors();
    refreshAll();
    showToast("Pedido creado", "ok");
  });

  $("orders-body").addEventListener("change", (e) => {
    const select = e.target.closest("[data-order-state]");
    if (!select) return;
    if (!isAdminSession()) return showToast("No autorizado", "error");

    const db = requireDB();
    const order = db.orders.find((o) => o.id === select.dataset.orderState);
    if (!order) return;
    order.status = select.value;
    order.updatedAt = new Date().toISOString();
    saveDB(db);
    refreshAll();
    showToast("Estado actualizado", "ok");
  });

  $("orders-body").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-reorder-order]");
    if (!btn) return;
    repeatOrder(btn.dataset.reorderOrder);
  });

  $("client-last-orders").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-reorder-order]");
    if (!btn) return;
    repeatOrder(btn.dataset.reorderOrder);
  });

  $("med-catalog").addEventListener("click", (e) => {
    const quick = e.target.closest("[data-quick-order]");
    if (quick) {
      const medId = quick.dataset.quickOrder;
      $("order-product").value = medId;
      $("order-qty").value = 1;
      $("order-form").scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const fav = e.target.closest("[data-toggle-fav]");
    if (!fav) return;

    const db = requireDB();
    const session = getSession();
    const med = db.inventory.find((i) => i.id === fav.dataset.toggleFav);
    if (!med) return;

    if (!Array.isArray(med.favoriteBy)) med.favoriteBy = [];
    if (med.favoriteBy.includes(session.id)) {
      med.favoriteBy = med.favoriteBy.filter((id) => id !== session.id);
      showToast("Favorito removido", "ok");
    } else {
      med.favoriteBy.push(session.id);
      showToast("Favorito agregado", "ok");
    }

    saveDB(db);
    renderClientExtras();
  });

  ["order-search", "order-status-filter", "order-date-from", "order-date-to"].forEach((id) => {
    $(id).addEventListener(id === "order-search" ? "input" : "change", () => renderOrders());
  });

  $("delivery-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminSession()) return showToast("No autorizado", "error");

    const f = new FormData(e.target);
    const orderId = String(f.get("orderId") || "");
    const rider = String(f.get("rider") || "").trim();
    const routeOrder = Number(f.get("routeOrder"));

    if (!orderId || !rider || !Number.isInteger(routeOrder) || routeOrder < 1) {
      return showToast("Datos de delivery invalidos", "error");
    }

    const db = requireDB();
    const order = db.orders.find((o) => o.id === orderId);
    if (!order) return showToast("Pedido no existe", "error");

    const client = db.clients.find((c) => c.id === order.clientId);
    const area = zoneMeta(client?.zone);

    const existing = db.deliveries.find((d) => d.orderId === orderId);
    if (existing) {
      existing.rider = rider;
      existing.routeOrder = routeOrder;
    } else {
      db.deliveries.unshift({
        id: uid("del"),
        orderId,
        zone: client?.zone || "Sin zona",
        coverageStatus: area.status,
        assignedAt: new Date().toISOString(),
        rider,
        routeOrder
      });
    }

    saveDB(db);
    e.target.reset();
    refreshAll();
    showToast("Domicilio asignado", "ok");
  });

  $("delivery-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-save-delivery]");
    if (!btn || !isAdminSession()) return;

    const db = requireDB();
    const delivery = db.deliveries.find((d) => d.id === btn.dataset.saveDelivery);
    if (!delivery) return;

    const riderInput = document.querySelector(`[data-delivery-rider='${delivery.id}']`);
    const routeInput = document.querySelector(`[data-delivery-route='${delivery.id}']`);
    const rider = String(riderInput?.value || "").trim();
    const routeOrder = Number(routeInput?.value || 0);

    if (!rider || !Number.isInteger(routeOrder) || routeOrder < 1) return showToast("Datos invalidos", "error");

    delivery.rider = rider;
    delivery.routeOrder = routeOrder;
    saveDB(db);
    refreshAll();
    showToast("Delivery actualizado", "ok");
  });

  $("user-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!isAdminSession()) return showToast("No autorizado", "error");

    const f = new FormData(e.target);
    const db = requireDB();
    const id = $("user-id").value;
    const email = String(f.get("email") || "").trim();
    const password = String(f.get("password") || "");

    if (!email.includes("@")) return showToast("Correo invalido", "error");

    if (id) {
      const user = db.users.find((u) => u.id === id);
      if (!user) return showToast("Usuario no encontrado", "error");
      user.name = String(f.get("name") || "").trim();
      user.email = email;
      user.role = String(f.get("role") || "client");
      if (password) {
        if (password.length < 8) return showToast("Password minimo 8 caracteres", "error");
        user.passwordHash = hashPassword(password);
      }
      showToast("Usuario actualizado", "ok");
    } else {
      if (password.length < 8) return showToast("Password minimo 8 caracteres", "error");
      if (db.users.some((u) => normalizeText(u.email) === normalizeText(email))) return showToast("Correo ya existe", "error");
      db.users.unshift({
        id: uid("u"),
        name: String(f.get("name") || "").trim(),
        email,
        passwordHash: hashPassword(password),
        role: String(f.get("role") || "client")
      });
      showToast("Usuario creado", "ok");
    }

    saveDB(db);
    resetForm("user-form", "user-id");
    refreshAll();
  });

  $("user-cancel").addEventListener("click", () => resetForm("user-form", "user-id"));

  $("users-list").addEventListener("click", (e) => {
    if (!isAdminSession()) return;

    const edit = e.target.closest("[data-edit-user]");
    if (edit) {
      const db = requireDB();
      const user = db.users.find((u) => u.id === edit.dataset.editUser);
      if (!user) return;
      $("user-id").value = user.id;
      $("usr-name").value = user.name;
      $("usr-email").value = user.email;
      $("usr-role").value = user.role;
      $("usr-password").value = "";
      return;
    }

    const del = e.target.closest("[data-delete-user]");
    if (!del) return;

    const db = requireDB();
    db.users = db.users.filter((u) => u.id !== del.dataset.deleteUser);
    saveDB(db);
    refreshAll();
    showToast("Usuario eliminado", "ok");
  });
}

function start() {
  seedData();
  bindEvents();
  if (getSession()) showCRM();
  else showAuth();
}

start();
