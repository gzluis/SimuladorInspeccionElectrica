const SCENARIOS = [
  {
    "id": 1,
    "title": "Estación con regletas saturadas",
    "image": "assets/escenario_1.jpg",
    "mission": "Inspecciona la parte inferior de los escritorios. Identifica conexiones excesivas, cables enredados y riesgos de sobrecarga.",
    "hotspots": [
      {
        "id": "h1",
        "x": 49,
        "y": 67,
        "label": "Regletas saturadas",
        "type": "Falla/Riesgo",
        "severity": "Alta",
        "explanation": "Demasiados adaptadores y regletas pueden superar la capacidad del circuito o de la regleta.",
        "action": "Distribuir la carga, eliminar conexiones innecesarias y usar tomas adecuadas."
      },
      {
        "id": "h2",
        "x": 34,
        "y": 78,
        "label": "Cableado enredado",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "El desorden facilita jalones, falsos contactos, tropiezos y deterioro del aislamiento.",
        "action": "Ordenar cables con canaletas, amarres adecuados y rutas fuera del paso."
      },
      {
        "id": "h3",
        "x": 19,
        "y": 84,
        "label": "Conector en zona de paso",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "La conexión queda expuesta a pisadas o jalones accidentales.",
        "action": "Reubicar la conexión y despejar el área de circulación."
      }
    ],
    "requiredFinds": 3
  },
  {
    "id": 2,
    "title": "Cable con aislamiento dañado",
    "image": "assets/escenario_2.jpg",
    "mission": "Revisa el cable de alimentación visible en el piso. Determina el riesgo y qué acción debería tomarse.",
    "hotspots": [
      {
        "id": "h1",
        "x": 54,
        "y": 75,
        "label": "Aislamiento dañado",
        "type": "Falla",
        "severity": "Alta",
        "explanation": "El conductor expuesto puede provocar descarga eléctrica, cortocircuito o daño al equipo.",
        "action": "Retirar el cable de servicio y reportarlo para reemplazo."
      },
      {
        "id": "h2",
        "x": 55,
        "y": 84,
        "label": "Cable en el piso",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "Un cable tendido en zona baja puede ser aplastado, jalado o deteriorado.",
        "action": "Usar canaleta o ruta segura de cableado."
      }
    ],
    "requiredFinds": 2
  },
  {
    "id": 3,
    "title": "Equipo con ventilación obstruida",
    "image": "assets/escenario_3.jpg",
    "mission": "Observa el área bajo el escritorio. Verifica si el equipo puede ventilar correctamente.",
    "hotspots": [
      {
        "id": "h1",
        "x": 52,
        "y": 54,
        "label": "CPU rodeada por papeles",
        "type": "Riesgo",
        "severity": "Media",
        "explanation": "Los papeles y carpetas cerca de rejillas pueden limitar el flujo de aire y acumular calor.",
        "action": "Retirar objetos alrededor del equipo y dejar espacio libre para ventilación."
      },
      {
        "id": "h2",
        "x": 48,
        "y": 68,
        "label": "Material combustible cerca",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "Papel y cartón cerca de equipos calientes aumenta el riesgo ante una falla eléctrica.",
        "action": "Mantener el área libre de papel, polvo y objetos."
      }
    ],
    "requiredFinds": 2
  },
  {
    "id": 4,
    "title": "Tomacorriente expuesto",
    "image": "assets/escenario_4.jpg",
    "mission": "Evalúa el punto eléctrico de la pared. Identifica el problema y la acción inmediata.",
    "hotspots": [
      {
        "id": "h1",
        "x": 17,
        "y": 45,
        "label": "Tomacorriente sin tapa",
        "type": "Falla",
        "severity": "Alta",
        "explanation": "Un tomacorriente expuesto deja partes internas accesibles y aumenta riesgo de descarga.",
        "action": "Suspender uso del punto, señalizar y reportar a mantenimiento."
      },
      {
        "id": "h2",
        "x": 21,
        "y": 42,
        "label": "Conductores visibles",
        "type": "Riesgo",
        "severity": "Alta",
        "explanation": "Los conductores visibles o mal protegidos pueden generar contacto accidental o cortocircuito.",
        "action": "Debe intervenir personal competente antes de volver a usarlo."
      }
    ],
    "requiredFinds": 2
  },
  {
    "id": 5,
    "title": "Conexión sin tierra adecuada",
    "image": "assets/escenario_5.jpg",
    "mission": "Revisa la alimentación del equipo de escritorio y valora la seguridad de la conexión.",
    "hotspots": [
      {
        "id": "h1",
        "x": 16,
        "y": 41,
        "label": "Adaptador sospechoso",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "Los adaptadores pueden eliminar o debilitar la continuidad de tierra si no son adecuados.",
        "action": "Usar toma con tierra verificada y cable correcto."
      },
      {
        "id": "h2",
        "x": 34,
        "y": 59,
        "label": "Cable sin gestión",
        "type": "Condición insegura",
        "severity": "Baja",
        "explanation": "El cable suelto puede ser jalado o doblado, generando daño gradual.",
        "action": "Ordenar y fijar el cable sin tensionarlo."
      }
    ],
    "requiredFinds": 2
  },
  {
    "id": 6,
    "title": "Equipo de red con cableado desordenado",
    "image": "assets/escenario_6.jpg",
    "mission": "Inspecciona la zona de red. Busca problemas de orden, alimentación y mantenimiento.",
    "hotspots": [
      {
        "id": "h1",
        "x": 70,
        "y": 48,
        "label": "Cableado de red desordenado",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "El desorden dificulta mantenimiento, favorece desconexiones accidentales y errores de diagnóstico.",
        "action": "Ordenar, etiquetar y separar cableado."
      },
      {
        "id": "h2",
        "x": 45,
        "y": 66,
        "label": "Regleta alimentando equipo crítico",
        "type": "Riesgo",
        "severity": "Media",
        "explanation": "Equipos de red críticos requieren alimentación estable, protección y respaldo según criticidad.",
        "action": "Evaluar UPS, supresor y circuito adecuado."
      },
      {
        "id": "h3",
        "x": 22,
        "y": 35,
        "label": "Router mal ubicado",
        "type": "Condición insegura",
        "severity": "Baja",
        "explanation": "Equipo sin organización ni rotulación puede complicar mantenimiento y ventilación.",
        "action": "Ubicar equipos en rack o bandeja segura con ventilación."
      }
    ],
    "requiredFinds": 3
  },
  {
    "id": 7,
    "title": "Cables atravesando el pasillo",
    "image": "assets/escenario_7.jpg",
    "mission": "Evalúa la circulación del laboratorio. Identifica condiciones inseguras para estudiantes y equipos.",
    "hotspots": [
      {
        "id": "h1",
        "x": 48,
        "y": 62,
        "label": "Cables en zona de paso",
        "type": "Condición insegura",
        "severity": "Alta",
        "explanation": "Los cables atravesando el pasillo pueden causar tropiezos, caídas y desconexiones accidentales.",
        "action": "Retirar cables del paso y usar canaletas o rutas seguras."
      },
      {
        "id": "h2",
        "x": 26,
        "y": 81,
        "label": "Conexión baja expuesta",
        "type": "Riesgo",
        "severity": "Media",
        "explanation": "La conexión cerca del piso puede ser golpeada, pisada o mojada durante limpieza.",
        "action": "Reubicar y proteger la conexión."
      },
      {
        "id": "h3",
        "x": 69,
        "y": 67,
        "label": "Cruce de cables sin gestión",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "El cableado mezclado dificulta identificar fallas y aumenta deterioro.",
        "action": "Organizar por rutas, tipo de cable y destino."
      }
    ],
    "requiredFinds": 3
  },
  {
    "id": 8,
    "title": "Extensión enrollada en uso",
    "image": "assets/escenario_8.jpg",
    "mission": "Analiza la extensión bajo el escritorio. Determina si la instalación temporal es segura.",
    "hotspots": [
      {
        "id": "h1",
        "x": 41,
        "y": 61,
        "label": "Extensión enrollada con carga",
        "type": "Riesgo",
        "severity": "Alta",
        "explanation": "Una extensión enrollada puede acumular calor, especialmente si alimenta varios equipos.",
        "action": "Desenrollar completamente o instalar una solución permanente adecuada."
      },
      {
        "id": "h2",
        "x": 54,
        "y": 69,
        "label": "Cable cerca de silla",
        "type": "Condición insegura",
        "severity": "Media",
        "explanation": "La silla puede aplastar o jalar el cable al moverse.",
        "action": "Retirar cables de la zona de movimiento."
      }
    ],
    "requiredFinds": 2
  },
  {
    "id": 9,
    "title": "Impresora conectada a UPS",
    "image": "assets/escenario_9.jpg",
    "mission": "Revisa la selección de carga conectada a la UPS. Determina si el equipo conectado es apropiado.",
    "hotspots": [
      {
        "id": "h1",
        "x": 70,
        "y": 57,
        "label": "Impresora conectada a UPS",
        "type": "Riesgo",
        "severity": "Media",
        "explanation": "Una impresora láser puede tener alto consumo de arranque y sobrecargar la UPS.",
        "action": "Conectar a toma adecuada o circuito protegido, no a la UPS de equipos críticos."
      },
      {
        "id": "h2",
        "x": 37,
        "y": 54,
        "label": "UPS usada para carga no prioritaria",
        "type": "Falla de criterio",
        "severity": "Media",
        "explanation": "La UPS debe reservarse para equipos críticos: servidor, router, switch o PC esencial.",
        "action": "Redefinir cargas críticas y dimensionar la UPS."
      }
    ],
    "requiredFinds": 2
  },
  {
    "id": 10,
    "title": "Líquido cerca de energía eléctrica",
    "image": "assets/escenario_10.jpg",
    "mission": "Observa la superficie del escritorio. Identifica riesgos por líquidos cerca de equipos y conexiones.",
    "hotspots": [
      {
        "id": "h1",
        "x": 40,
        "y": 43,
        "label": "Líquido derramado",
        "type": "Riesgo",
        "severity": "Alta",
        "explanation": "Los líquidos pueden provocar cortocircuito, descarga eléctrica y daño en equipos.",
        "action": "Alejar líquidos, desconectar de forma segura si aplica y limpiar antes de usar."
      },
      {
        "id": "h2",
        "x": 47,
        "y": 74,
        "label": "Regleta bajo el derrame",
        "type": "Riesgo",
        "severity": "Alta",
        "explanation": "El líquido cae directamente hacia conexiones energizadas.",
        "action": "No tocar conexiones mojadas; cortar energía y reportar."
      }
    ],
    "requiredFinds": 2
  }
];

const state = {
  player: "",
  group: "",
  scenarioIndex: 0,
  selectedHotspot: null,
  selectedType: "",
  records: []
};

const $ = (id) => document.getElementById(id);

const screens = {
  start: $("screenStart"),
  practice: $("screenPractice"),
  results: $("screenResults")
};

function showScreen(name){
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function currentScenario(){
  return SCENARIOS[state.scenarioIndex];
}

function renderScenario(){
  const scenario = currentScenario();

  $("currentScenario").textContent = state.scenarioIndex + 1;
  $("scenarioTitle").textContent = scenario.title;
  $("scenarioMission").textContent = scenario.mission;
  $("sceneImage").src = scenario.image;
  $("dialogImage").src = scenario.image;
  $("progressBar").style.width = `${(state.scenarioIndex / SCENARIOS.length) * 100}%`;

  state.selectedHotspot = null;
  state.selectedType = "";

  clearInspectorForm();
  renderHotspots();
  renderScenarioLog();
  updateCounts();

  $("btnPrev").disabled = state.scenarioIndex === 0;
  $("btnNext").textContent = state.scenarioIndex === SCENARIOS.length - 1
    ? "Finalizar inspección"
    : "Siguiente escenario";
}

function renderHotspots(){
  const layer = $("hotspotLayer");
  layer.innerHTML = "";

  const scenario = currentScenario();
  const recordsForScenario = getRecordsForScenario(scenario.id);

  scenario.hotspots.forEach((h, index) => {
    const btn = document.createElement("button");
    btn.className = "hotspot";
    btn.type = "button";
    btn.style.left = `${h.x}%`;
    btn.style.top = `${h.y}%`;
    btn.textContent = index + 1;
    btn.title = "Haz clic para revisar este posible hallazgo";

    if(recordsForScenario.some(r => r.hotspotId === h.id)){
      btn.classList.add("found");
    }

    if(state.selectedHotspot?.id === h.id){
      btn.classList.add("selected");
    }

    btn.addEventListener("click", () => selectHotspot(h));
    layer.appendChild(btn);
  });
}

function selectHotspot(hotspot){
  state.selectedHotspot = hotspot;
  state.selectedType = "";
  document.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("active"));

  $("selectedFinding").className = "selected-finding";
  $("selectedFinding").innerHTML = `
    <strong>${hotspot.label}</strong><br>
    <span>Analiza este punto y clasifícalo. Luego escribe una acción correctiva.</span>
  `;

  $("severityInput").value = hotspot.severity;
  $("actionInput").value = "";
  renderHotspots();
}

function clearInspectorForm(){
  $("selectedFinding").className = "selected-finding empty";
  $("selectedFinding").textContent = "Selecciona un hallazgo en la imagen.";
  $("severityInput").value = "";
  $("actionInput").value = "";
  document.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("active"));
}

function getRecordsForScenario(scenarioId){
  return state.records.filter(r => r.scenarioId === scenarioId);
}

function registerFinding(){
  const scenario = currentScenario();
  const hotspot = state.selectedHotspot;
  const severity = $("severityInput").value;
  const action = $("actionInput").value.trim();

  if(!hotspot){
    alert("Primero selecciona un hallazgo en la imagen.");
    return;
  }

  if(!state.selectedType){
    alert("Clasifica el hallazgo como falla, riesgo o condición insegura.");
    return;
  }

  if(!severity){
    alert("Selecciona la prioridad.");
    return;
  }

  if(action.length < 12){
    alert("Escribe una acción correctiva más específica.");
    return;
  }

  const existingIndex = state.records.findIndex(r => r.scenarioId === scenario.id && r.hotspotId === hotspot.id);
  const record = {
    scenarioId: scenario.id,
    scenarioTitle: scenario.title,
    hotspotId: hotspot.id,
    finding: hotspot.label,
    expectedType: hotspot.type,
    selectedType: state.selectedType,
    expectedSeverity: hotspot.severity,
    severity,
    action,
    explanation: hotspot.explanation,
    suggestedAction: hotspot.action
  };

  if(existingIndex >= 0){
    state.records[existingIndex] = record;
  }else{
    state.records.push(record);
  }

  clearInspectorForm();
  state.selectedHotspot = null;
  renderHotspots();
  renderScenarioLog();
  updateCounts();
}

function renderScenarioLog(){
  const scenario = currentScenario();
  const log = $("scenarioLog");
  const records = getRecordsForScenario(scenario.id);

  if(records.length === 0){
    log.innerHTML = `<div class="selected-finding empty">Aún no hay hallazgos registrados en este escenario.</div>`;
    return;
  }

  log.innerHTML = records.map(r => `
    <div class="log-item ${severityClass(r.severity)}">
      <strong>${r.finding}</strong>
      <span>${r.selectedType} · Prioridad ${r.severity}</span><br>
      <span><strong>Acción:</strong> ${escapeHTML(r.action)}</span>
    </div>
  `).join("");
}

function severityClass(severity){
  if(severity === "Alta") return "high";
  if(severity === "Media") return "medium";
  return "low";
}

function updateCounts(){
  $("findingsCount").textContent = state.records.length;
}

function nextScenario(){
  if(state.scenarioIndex === SCENARIOS.length - 1){
    finishInspection();
    return;
  }

  state.scenarioIndex++;
  renderScenario();
}

function prevScenario(){
  if(state.scenarioIndex > 0){
    state.scenarioIndex--;
    renderScenario();
  }
}

function finishInspection(){
  $("progressBar").style.width = "100%";

  const total = state.records.length;
  const high = state.records.filter(r => r.severity === "Alta").length;

  $("totalFindings").textContent = total;
  $("highFindings").textContent = high;
  $("resultSummary").textContent = `${state.player}, completaste la inspección simulada. Revisa tu bitácora y descarga el reporte como evidencia de la práctica.`;

  renderFinalReport();
  showScreen("results");
}

function renderFinalReport(){
  const container = $("finalReport");
  const grouped = SCENARIOS.map(s => {
    return {
      scenario: s,
      records: getRecordsForScenario(s.id)
    };
  });

  container.innerHTML = grouped.map(group => {
    const rows = group.records.length === 0
      ? `<tr><td colspan="5">Sin hallazgos registrados.</td></tr>`
      : group.records.map(r => `
          <tr>
            <td>${escapeHTML(r.finding)}</td>
            <td>${escapeHTML(r.selectedType)}</td>
            <td>${escapeHTML(r.severity)}</td>
            <td>${escapeHTML(r.action)}</td>
            <td>${escapeHTML(r.suggestedAction)}</td>
          </tr>
        `).join("");

    return `
      <div class="report-card">
        <h3>${group.scenario.id}. ${escapeHTML(group.scenario.title)}</h3>
        <table>
          <thead>
            <tr>
              <th>Hallazgo</th>
              <th>Clasificación</th>
              <th>Prioridad</th>
              <th>Acción propuesta por estudiante</th>
              <th>Acción técnica sugerida</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }).join("");
}

function downloadCSV(){
  const rows = [
    ["Estudiante","Grupo","Escenario","Hallazgo","Clasificación","Prioridad","Acción propuesta","Acción técnica sugerida"],
    ...state.records.map(r => [
      state.player,
      state.group,
      r.scenarioTitle,
      r.finding,
      r.selectedType,
      r.severity,
      r.action,
      r.suggestedAction
    ])
  ];

  const csv = rows.map(row => row.map(cell => `"${String(cell).replaceAll('"','""')}"`).join(",")).join("\n");
  downloadBlob("\ufeff" + csv, `reporte_inspeccion_${slug(state.player)}.csv`, "text/csv;charset=utf-8;");
}

function downloadHTML(){
  const html = `
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Reporte de inspección eléctrica</title>
<style>
body{font-family:Arial,sans-serif;line-height:1.45;margin:32px;color:#172033}
h1{color:#0b3558}
table{border-collapse:collapse;width:100%;margin-bottom:24px}
th,td{border:1px solid #d6dce5;padding:8px;text-align:left;vertical-align:top}
th{background:#e9f4ff}
.card{margin-bottom:24px}
</style>
</head>
<body>
<h1>Reporte de inspección eléctrica simulada</h1>
<p><strong>Estudiante:</strong> ${escapeHTML(state.player)}<br>
<strong>Grupo:</strong> ${escapeHTML(state.group || "No especificado")}<br>
<strong>Total de hallazgos:</strong> ${state.records.length}</p>
${$("finalReport").innerHTML}
</body>
</html>`;
  downloadBlob(html, `reporte_inspeccion_${slug(state.player)}.html`, "text/html;charset=utf-8;");
}

function downloadBlob(content, filename, type){
  const blob = new Blob([content], {type});
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function escapeHTML(value){
  return String(value || "")
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}

function slug(value){
  return String(value || "estudiante").trim().toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_|_$/g, "") || "estudiante";
}

$("startForm").addEventListener("submit", (e) => {
  e.preventDefault();
  state.player = $("studentName").value.trim();
  state.group = $("studentGroup").value.trim();
  state.scenarioIndex = 0;
  state.records = [];
  $("playerLabel").textContent = state.group ? `${state.player} · ${state.group}` : state.player;
  showScreen("practice");
  renderScenario();
});

document.querySelectorAll(".chip-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    state.selectedType = btn.dataset.type;
    document.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

$("btnRegister").addEventListener("click", registerFinding);
$("btnNext").addEventListener("click", nextScenario);
$("btnPrev").addEventListener("click", prevScenario);

$("btnDownloadCSV").addEventListener("click", downloadCSV);
$("btnDownloadHTML").addEventListener("click", downloadHTML);
$("btnAgain").addEventListener("click", () => showScreen("start"));

$("btnReset").addEventListener("click", () => {
  if(confirm("¿Deseas reiniciar la práctica?")) {
    showScreen("start");
  }
});

$("btnZoom").addEventListener("click", () => $("imageDialog").showModal());
$("btnCloseDialog").addEventListener("click", () => $("imageDialog").close());
$("btnTeacher").addEventListener("click", () => $("teacherDialog").showModal());
$("btnCloseTeacher").addEventListener("click", () => $("teacherDialog").close());
