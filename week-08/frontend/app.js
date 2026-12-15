const API = "http://localhost:3001";
let token = localStorage.getItem("lf_token") || "";
let widgets = [];

const $ = (id) => document.getElementById(id);
const headers = () => ({
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {})
});

async function req(path, options = {}) {
  const response = await fetch(API + path, {
    ...options,
    headers: { ...headers(), ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || data.error || `HTTP ${response.status}`);
  return data;
}

function showMessage(id, message, isError = true) {
  const element = $(id);
  element.textContent = message;
  element.style.color = isError ? "#c43c36" : "#21865f";
}

function toggle() {
  $("auth").classList.toggle("hide", Boolean(token));
  $("app").classList.toggle("hide", !token);
  $("logout").classList.toggle("hide", !token);
  if (token) load();
}

async function auth(type) {
  showMessage("authmsg", "Connecting to your workspace", false);
  try {
    const body = {
      email: $("email").value.trim(),
      password: $("password").value
    };
    if (type === "register") body.name = $("name").value.trim() || "Workspace Owner";

    const result = await req(`/api/auth/${type}`, {
      method: "POST",
      body: JSON.stringify(body)
    });
    token = result.token || result.accessToken || result.data?.token;
    if (!token) throw new Error("Authentication response did not include a token.");
    localStorage.setItem("lf_token", token);
    showMessage("authmsg", "");
    toggle();
  } catch (error) {
    showMessage("authmsg", error.message);
  }
}

$("register").addEventListener("click", () => auth("register"));
$("login").addEventListener("click", () => auth("login"));
$("logout").addEventListener("click", () => {
  token = "";
  localStorage.removeItem("lf_token");
  toggle();
});
$("new").addEventListener("click", () => $("modal").showModal());
$("cancel").addEventListener("click", (event) => {
  event.preventDefault();
  $("modal").close();
});
$("cancel-action").addEventListener("click", () => $("modal").close());

$("save").addEventListener("click", async () => {
  try {
    const name = $("wname").value.trim();
    if (!name) throw new Error("Enter a widget name.");

    await req("/api/widgets", {
      method: "POST",
      body: JSON.stringify({
        name,
        type: 'contact',
        config: {
          description: 'Contact form powered by LeadFlow',
          title: name,
          buttonText: "Send message",
          successMessage: "Thanks! We will be in touch.",
          fields: [
            { name: "name", label: "Full name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "message", label: "Message", type: "textarea" }
          ]
        }
      })
    });

    $("modal").close();
    $("wname").value = "";
    await load();
  } catch (error) {
    showMessage("wmsg", error.message);
  }
});

async function load() {
  try {
    const [widgetResult, analytics] = await Promise.all([
      req("/api/widgets"),
      req("/api/analytics")
    ]);

    widgets = Array.isArray(widgetResult)
      ? widgetResult
      : (widgetResult.widgets || widgetResult.data || []);

    $("wc").textContent = widgets.length;
    $("ac").textContent = widgets.filter((widget) => widget.isActive !== false).length;
    $("lc").textContent =
      analytics.totalSubmissions ?? analytics.totalLeads ?? analytics.total ?? "";

    renderWidgets();
    renderLeads(analytics.submissions || analytics.recentSubmissions || []);
  } catch (error) {
    $("widgetlist").textContent = `${error.message}  check backend routes and CORS settings.`;
  }
}

function renderWidgets() {
  const container = $("widgetlist");
  if (!widgets.length) {
    container.className = "empty-state";
    container.textContent = "No widgets yet. Create your first widget to get started.";
    return;
  }

  container.className = "";
  container.innerHTML = widgets.map((widget) => `
    <div class="widget">
      <div>
        <b>${escapeHtml(widget.name)}</b>
        <code>${escapeHtml(widget.publicKey || "")}</code>
      </div>
      <button class="button button-secondary" data-key="${escapeHtml(widget.publicKey || "")}">Copy embed code</button>
    </div>
  `).join("");

  container.querySelectorAll("[data-key]").forEach((button) => {
    button.addEventListener("click", async () => {
      const code = `<script src="${API}/widget.js" data-widget-key="${button.dataset.key}" defer></script>`;
      try {
        await navigator.clipboard.writeText(code);
        button.textContent = "Copied!";
      } catch {
        window.prompt("Copy embed code:", code);
      }
    });
  });
}


function renderInsights(analytics) {
  const daily = analytics.dailyCounts || [];
  const widgetStats = analytics.perWidget || [];
  const locations = analytics.geoBreakdown || [];

  $('daily-insights').innerHTML = daily.length
    ? daily.slice(-7).map(item => `<div class="insight-row"><span>${escapeHtml(item.date)}</span><b>${item.count}</b></div>`).join('')
    : '<p class="muted-note">No submissions in the last 30 days.</p>';

  $('widget-insights').innerHTML = widgetStats.length
    ? widgetStats.map(item => `<div class="insight-row"><span>${escapeHtml(item.name)}</span><b>${item.submissions}</b></div>`).join('')
    : '<p class="muted-note">Create a widget to see its performance.</p>';

  $('geo-insights').innerHTML = locations.length
    ? locations.map(item => `<div class="insight-row"><span>${escapeHtml(item.country)}</span><b>${item.count}</b></div>`).join('')
    : '<p class="muted-note">Location data is not available yet.</p>';
}

function renderLeads(submissions) {
  const container = $("leadlist");
  if (!submissions.length) {
    container.className = "empty-state";
    container.textContent = "No leads yet. Your new submissions will appear here.";
    return;
  }

  container.className = "";
  container.innerHTML = `
    <table>
      <thead><tr><th>LEAD</th><th>DATE</th><th>STATUS</th></tr></thead>
      <tbody>
        ${submissions.map((submission) => `
          <tr>
            <td>${escapeHtml(submission.data?.name || submission.data?.email || "New lead")}</td>
            <td>${submission.createdAt ? new Date(submission.createdAt).toLocaleString() : ""}</td>
            <td>${submission.isSpam ? "Spam" : "New"}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

toggle();
