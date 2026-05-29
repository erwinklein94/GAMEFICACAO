const careerAreas = {
  tecnologia: {
    name: "Tecnologia e Dados",
    track: [
      "Sem base técnica",
      "Aprendiz / iniciante",
      "Suporte ou estudante técnico",
      "Júnior",
      "Pleno",
      "Sênior",
      "Especialista",
      "Líder técnico",
      "Diretor de tecnologia",
      "Fundador / consultor de alto nível",
      "Referência nacional",
      "Referência mundial"
    ]
  },
  saude: {
    name: "Saúde e Cuidado",
    track: [
      "Sem formação na área",
      "Cuidador / curso inicial",
      "Técnico / auxiliar",
      "Profissional júnior",
      "Profissional pleno",
      "Especialista",
      "Coordenador",
      "Gestor de unidade",
      "Diretor / consultor",
      "Dono de clínica",
      "Autoridade nacional",
      "Referência mundial em saúde"
    ]
  },
  negocios: {
    name: "Negócios, Gestão e Finanças",
    track: [
      "Sem experiência formal",
      "Vendas / auxiliar",
      "Assistente administrativo",
      "Analista júnior",
      "Analista pleno",
      "Coordenador",
      "Gerente",
      "Diretor",
      "Consultor estratégico",
      "Sócio / CEO",
      "Megaempresário",
      "Lenda do mercado"
    ]
  },
  educacao: {
    name: "Educação, Comunicação e Conhecimento",
    track: [
      "Sem atuação formal",
      "Monitor / tutor informal",
      "Estudante de licenciatura",
      "Professor iniciante",
      "Professor pleno",
      "Professor especialista",
      "Coordenador pedagógico",
      "Diretor / criador de cursos",
      "Autor / palestrante",
      "Dono de plataforma",
      "Referência nacional",
      "Intelectual público global"
    ]
  },
  direito: {
    name: "Direito, Governo e Liderança Pública",
    track: [
      "Sem atuação formal",
      "Atuação comunitária",
      "Estudante / assistente jurídico",
      "Bacharel / servidor inicial",
      "Advogado ou servidor júnior",
      "Especialista jurídico",
      "Gestor público",
      "Secretário / liderança local",
      "Deputado / prefeito",
      "Ministro / governador",
      "Presidente / estadista",
      "Líder histórico"
    ]
  }
};

const educationOptions = [
  "Ensino Fundamental incompleto",
  "Ensino Fundamental completo",
  "Ensino Médio incompleto",
  "Ensino Médio completo",
  "Curso técnico em andamento",
  "Curso técnico completo",
  "Tecnólogo em andamento",
  "Tecnólogo completo",
  "Faculdade em andamento",
  "Faculdade completa",
  "Pós-graduação / MBA",
  "Mestrado",
  "Doutorado",
  "Pós-doutorado / autoridade acadêmica"
];

const workStatusOptions = [
  "Sem emprego",
  "Bicos / informal",
  "Estágio / jovem aprendiz",
  "Emprego formal",
  "Autônomo",
  "Freelancer",
  "Consultor",
  "Servidor público",
  "Empresário",
  "Investidor",
  "Líder público"
];

const housingOptions = [
  { id: "favor", name: "Mora de favor / com família", stage: 1 },
  { id: "simples", name: "Casa simples", stage: 1 },
  { id: "quarto", name: "Quarto alugado", stage: 2 },
  { id: "aluguel", name: "Apartamento ou casa alugada", stage: 3 },
  { id: "proprio", name: "Imóvel próprio simples", stage: 4 },
  { id: "confortavel", name: "Casa ou apartamento confortável", stage: 5 },
  { id: "luxo", name: "Imóvel de alto padrão", stage: 6 },
  { id: "mansao", name: "Mansão / propriedades", stage: 6 }
];

const vehicleOptions = [
  { id: "publico", name: "Transporte público / ônibus", icon: "🚌", stage: 1 },
  { id: "nenhum", name: "Nenhum veículo", icon: "🚶", stage: 1 },
  { id: "bicicleta", name: "Bicicleta", icon: "🚲", stage: 2 },
  { id: "patinete", name: "Patinete / mobilidade simples", icon: "🛴", stage: 2 },
  { id: "moto", name: "Moto usada", icon: "🏍️", stage: 3 },
  { id: "carro-popular", name: "Carro popular usado", icon: "🚗", stage: 3 },
  { id: "carro-bom", name: "Carro confortável", icon: "🚘", stage: 4 },
  { id: "suv", name: "SUV / carro premium", icon: "🚙", stage: 5 },
  { id: "esportivo", name: "Carro esportivo", icon: "🏎️", stage: 6 },
  { id: "ferrari", name: "Ferrari", icon: "🏎️✨", stage: 6 },
  { id: "custom", name: "Personalizado", icon: "🚘", stage: 3 }
];

const goalOptions = [
  "Sair do zero",
  "Conseguir primeiro emprego",
  "Concluir formação",
  "Virar especialista",
  "Virar consultor",
  "Virar gestor",
  "Abrir empresa",
  "Virar megaempresário",
  "Virar autoridade pública",
  "Virar presidente",
  "Virar referência mundial"
];

const attributes = [
  { key: "health", label: "Saúde" },
  { key: "discipline", label: "Disciplina" },
  { key: "communication", label: "Comunicação" },
  { key: "technical", label: "Conhecimento técnico" },
  { key: "networking", label: "Networking" },
  { key: "english", label: "Inglês" },
  { key: "leadership", label: "Liderança" },
  { key: "reputation", label: "Reputação" },
  { key: "influence", label: "Influência" },
  { key: "businessVision", label: "Visão de negócio" },
  { key: "resilience", label: "Resiliência" },
  { key: "satisfaction", label: "Satisfação com a vida" }
];

const defaultState = {
  name: "Seu personagem",
  age: 16,
  location: "",
  careerArea: "tecnologia",
  bigGoal: "Sair do zero",
  careerLevel: 0,
  education: "Ensino Fundamental completo",
  workStatus: "Sem emprego",
  currentRole: "Sem emprego",
  organization: "",
  income: 0,
  monthlyCost: 0,
  cash: 150,
  assets: 150,
  debt: 0,
  housing: "simples",
  vehicle: "publico",
  customVehicle: "",
  courses: "",
  degrees: "",
  languages: "Português",
  targetIncome: 3000,
  targetAssets: 10000,
  targetAge: 20,
  nextMilestone: "Concluir o Ensino Médio",
  lifeVision: "Quero evoluir com consciência, entendendo onde estou e quais escolhas aproximam minha vida do próximo nível.",
  timeline: [
    {
      date: new Date().toISOString().slice(0, 10),
      title: "Começo do mapa de vida",
      note: "Primeiro registro da jornada."
    }
  ],
  attrs: {
    health: 70,
    discipline: 20,
    communication: 20,
    technical: 0,
    networking: 0,
    english: 0,
    leadership: 0,
    reputation: 0,
    influence: 0,
    businessVision: 0,
    resilience: 20,
    satisfaction: 50
  }
};

let state = loadState() || structuredClone(defaultState);
const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  populateStaticInputs();
  buildAttributes();
  bindEvents();
  hydrateForm();
  renderAll();
});

function cacheElements() {
  document.querySelectorAll("[id]").forEach(el => {
    els[el.id] = el;
  });
}

function populateStaticInputs() {
  fillSelect(els.careerArea, Object.entries(careerAreas).map(([value, item]) => ({ value, label: item.name })));
  fillSelect(els.bigGoal, goalOptions.map(value => ({ value, label: value })));
  fillSelect(els.education, educationOptions.map(value => ({ value, label: value })));
  fillSelect(els.workStatus, workStatusOptions.map(value => ({ value, label: value })));
  fillSelect(els.housing, housingOptions.map(item => ({ value: item.id, label: item.name })));
  fillSelect(els.vehicle, vehicleOptions.map(item => ({ value: item.id, label: `${item.icon} ${item.name}` })));

  const levels = Array.from({ length: 12 }, (_, index) => ({
    value: String(index),
    label: `Nível ${index} — ${careerAreas[state.careerArea].track[index]}`
  }));
  fillSelect(els.careerLevel, levels);
}

function refreshCareerLevelOptions() {
  const current = String(state.careerLevel);
  const levels = careerAreas[state.careerArea].track.map((label, index) => ({
    value: String(index),
    label: `Nível ${index} — ${label}`
  }));
  fillSelect(els.careerLevel, levels);
  els.careerLevel.value = current;
}

function fillSelect(select, options) {
  select.innerHTML = "";
  options.forEach(option => {
    const el = document.createElement("option");
    el.value = option.value;
    el.textContent = option.label;
    select.appendChild(el);
  });
}

function buildAttributes() {
  els.attributesGrid.innerHTML = "";

  attributes.forEach(attr => {
    const card = document.createElement("div");
    card.className = "attribute-card";
    card.innerHTML = `
      <div class="attribute-head">
        <span>${attr.label}</span>
        <strong id="${attr.key}Value">0</strong>
      </div>
      <input id="${attr.key}" type="range" min="0" max="100" step="1" />
    `;
    els.attributesGrid.appendChild(card);
  });
}

function bindEvents() {
  const inputIds = [
    "name",
    "age",
    "location",
    "careerArea",
    "bigGoal",
    "careerLevel",
    "education",
    "workStatus",
    "currentRole",
    "organization",
    "income",
    "monthlyCost",
    "cash",
    "assets",
    "debt",
    "housing",
    "vehicle",
    "customVehicle",
    "courses",
    "degrees",
    "languages",
    "targetIncome",
    "targetAssets",
    "targetAge",
    "nextMilestone",
    "lifeVision"
  ];

  inputIds.forEach(id => {
    els[id].addEventListener("input", updateStateFromForm);
    els[id].addEventListener("change", updateStateFromForm);
  });

  attributes.forEach(attr => {
    els[attr.key].addEventListener("input", updateStateFromForm);
  });

  els.saveBtn.addEventListener("click", () => {
    saveState();
    pulseBadge("Salvo");
  });

  els.exportBtn.addEventListener("click", exportJson);
  els.importFile.addEventListener("change", importJson);

  els.resetBtn.addEventListener("click", () => {
    const ok = confirm("Tem certeza que deseja reiniciar todo o painel?");
    if (!ok) return;
    localStorage.removeItem("vidaEmAscensaoManual");
    state = structuredClone(defaultState);
    hydrateForm();
    renderAll();
  });

  els.addEventBtn.addEventListener("click", addTimelineEvent);
}

function hydrateForm() {
  els.name.value = state.name === "Seu personagem" ? "" : state.name;
  els.age.value = state.age;
  els.location.value = state.location;
  els.careerArea.value = state.careerArea;
  refreshCareerLevelOptions();
  els.bigGoal.value = state.bigGoal;
  els.careerLevel.value = String(state.careerLevel);
  els.education.value = state.education;
  els.workStatus.value = state.workStatus;
  els.currentRole.value = state.currentRole;
  els.organization.value = state.organization;
  els.income.value = state.income;
  els.monthlyCost.value = state.monthlyCost;
  els.cash.value = state.cash;
  els.assets.value = state.assets;
  els.debt.value = state.debt;
  els.housing.value = state.housing;
  els.vehicle.value = state.vehicle;
  els.customVehicle.value = state.customVehicle;
  els.courses.value = state.courses;
  els.degrees.value = state.degrees;
  els.languages.value = state.languages;
  els.targetIncome.value = state.targetIncome;
  els.targetAssets.value = state.targetAssets;
  els.targetAge.value = state.targetAge;
  els.nextMilestone.value = state.nextMilestone;
  els.lifeVision.value = state.lifeVision;

  attributes.forEach(attr => {
    els[attr.key].value = state.attrs[attr.key] ?? 0;
  });
}

function updateStateFromForm() {
  const previousCareer = state.careerArea;

  state.name = els.name.value.trim() || "Seu personagem";
  state.age = toNumber(els.age.value);
  state.location = els.location.value.trim();
  state.careerArea = els.careerArea.value;
  state.bigGoal = els.bigGoal.value;
  state.careerLevel = toNumber(els.careerLevel.value);
  state.education = els.education.value;
  state.workStatus = els.workStatus.value;
  state.currentRole = els.currentRole.value.trim();
  state.organization = els.organization.value.trim();
  state.income = toNumber(els.income.value);
  state.monthlyCost = toNumber(els.monthlyCost.value);
  state.cash = toNumber(els.cash.value);
  state.assets = toNumber(els.assets.value);
  state.debt = toNumber(els.debt.value);
  state.housing = els.housing.value;
  state.vehicle = els.vehicle.value;
  state.customVehicle = els.customVehicle.value.trim();
  state.courses = els.courses.value;
  state.degrees = els.degrees.value;
  state.languages = els.languages.value;
  state.targetIncome = toNumber(els.targetIncome.value);
  state.targetAssets = toNumber(els.targetAssets.value);
  state.targetAge = toNumber(els.targetAge.value);
  state.nextMilestone = els.nextMilestone.value.trim();
  state.lifeVision = els.lifeVision.value.trim();

  attributes.forEach(attr => {
    state.attrs[attr.key] = toNumber(els[attr.key].value);
  });

  if (previousCareer !== state.careerArea) {
    state.careerLevel = Math.min(state.careerLevel, careerAreas[state.careerArea].track.length - 1);
    refreshCareerLevelOptions();
  }

  saveState();
  renderAll();
}

function renderAll() {
  normalizeState();
  renderHero();
  renderInsights();
  renderCareerTrack();
  renderInventory();
  renderTimeline();
  renderAttributeValues();
}

function normalizeState() {
  state.age = clamp(state.age, 0, 120);
  state.careerLevel = clamp(state.careerLevel, 0, 11);
  ["income", "monthlyCost", "cash", "assets", "debt", "targetIncome", "targetAssets"].forEach(key => {
    state[key] = Math.max(0, Number(state[key]) || 0);
  });

  attributes.forEach(attr => {
    state.attrs[attr.key] = clamp(Number(state.attrs[attr.key]) || 0, 0, 100);
  });
}

function renderHero() {
  const netWorth = getNetWorth();
  const lifeStage = getLifeStage();
  const careerName = careerAreas[state.careerArea].name;
  const vehicle = getVehicle();
  const housing = getHousing();

  els.profileName.textContent = state.name;
  els.profileSubtitle.textContent = `${state.education} • ${state.currentRole || state.workStatus} • ${careerName}`;
  els.lifeBadge.textContent = lifeStage.name;

  els.summaryAge.textContent = state.age;
  els.summaryIncome.textContent = formatMoney(state.income);
  els.summaryNetWorth.textContent = formatMoney(netWorth);
  els.summaryLifeLevel.textContent = lifeStage.name;

  els.vehicleIcon.textContent = vehicle.icon;
  els.vehicleName.textContent = state.vehicle === "custom" && state.customVehicle ? state.customVehicle : vehicle.name;
  els.homeLabel.textContent = housing.name;

  els.avatarVisual.className = `avatar stage-${lifeStage.stage}`;
  els.homeVisual.className = `home stage-${lifeStage.stage}`;
  els.avatarAccessory.textContent = getAccessory();

  els.avatarScene.style.background = getSceneBackground(lifeStage.stage);
}

function renderInsights() {
  const career = careerAreas[state.careerArea];
  const currentCareerLevel = career.track[state.careerLevel];
  const nextCareerLevel = career.track[Math.min(state.careerLevel + 1, career.track.length - 1)];
  const netWorth = getNetWorth();
  const surplus = state.income - state.monthlyCost;
  const runway = state.monthlyCost > 0 ? Math.floor(state.cash / state.monthlyCost) : null;
  const courseCount = parseLines(state.courses).length;
  const degreeCount = parseLines(state.degrees).length;
  const languageCount = parseLines(state.languages).length;

  els.whereNow.innerHTML = `
    <p>
      Você está com <strong>${state.age} anos</strong>, em <strong>${career.name}</strong>, no ponto:
      <strong>${currentCareerLevel}</strong>.
    </p>
    <p>
      Sua renda mensal declarada é <strong>${formatMoney(state.income)}</strong>,
      seu patrimônio líquido é <strong>${formatMoney(netWorth)}</strong> e seu veículo atual é
      <strong>${getVehicleDisplayName()}</strong>.
    </p>
    <p>
      Inventário atual: <strong>${courseCount}</strong> curso(s),
      <strong>${degreeCount}</strong> formação(ões) e <strong>${languageCount}</strong> idioma(s) registrado(s).
    </p>
  `;

  els.whereGoing.innerHTML = `
    <p>
      Seu objetivo grande é <strong>${state.bigGoal}</strong>.
      O próximo nível da trilha é <strong>${nextCareerLevel}</strong>.
    </p>
    <p>
      Próximo marco declarado: <strong>${state.nextMilestone || "ainda não definido"}</strong>.
    </p>
    <p>
      Visão: ${escapeHtml(state.lifeVision || "Sem visão escrita ainda.")}
    </p>
  `;

  const incomeGap = Math.max(0, state.targetIncome - state.income);
  const assetGap = Math.max(0, state.targetAssets - netWorth);
  const yearsLeft = Math.max(0, state.targetAge - state.age);

  const gaps = [
    {
      title: "Renda",
      body: incomeGap === 0
        ? `Você já atingiu ou passou a renda alvo de ${formatMoney(state.targetIncome)}.`
        : `Faltam ${formatMoney(incomeGap)} por mês para chegar à renda alvo de ${formatMoney(state.targetIncome)}.`
    },
    {
      title: "Patrimônio",
      body: assetGap === 0
        ? `Você já atingiu ou passou o patrimônio alvo de ${formatMoney(state.targetAssets)}.`
        : `Faltam ${formatMoney(assetGap)} de patrimônio líquido para chegar ao alvo.`
    },
    {
      title: "Tempo",
      body: yearsLeft > 0
        ? `Você definiu ${yearsLeft} ano(s) até a idade alvo de ${state.targetAge}.`
        : `Sua idade alvo já chegou ou não foi definida acima da idade atual. Ajuste a meta ou revise o plano.`
    },
    {
      title: "Fluxo mensal",
      body: surplus >= 0
        ? `Sobra aproximada de ${formatMoney(surplus)} por mês antes de investimentos e imprevistos.`
        : `Falta aproximada de ${formatMoney(Math.abs(surplus))} por mês. Esse é um alerta vermelho.`
    },
    {
      title: "Reserva",
      body: runway === null
        ? `Defina seu custo mensal para calcular sua reserva em meses.`
        : `Sua reserva cobre aproximadamente ${runway} mês(es) de custo de vida.`
    }
  ];

  els.gapList.innerHTML = gaps.map(gap => `
    <div class="gap-item">
      <strong>${gap.title}</strong>
      <span>${gap.body}</span>
    </div>
  `).join("");
}

function renderCareerTrack() {
  const track = careerAreas[state.careerArea].track;
  els.careerTrack.innerHTML = "";

  track.forEach((step, index) => {
    const div = document.createElement("div");
    const status = index < state.careerLevel ? "past" : index === state.careerLevel ? "current" : "";
    div.className = `career-step ${status}`;
    div.innerHTML = `
      <span class="step-number">${index}</span>
      <span>${step}</span>
      <span class="step-tag">${index === state.careerLevel ? "atual" : index < state.careerLevel ? "construído" : "futuro"}</span>
    `;
    els.careerTrack.appendChild(div);
  });
}

function renderInventory() {
  renderList(els.coursesList, parseLines(state.courses), "Nenhum curso registrado.");
  renderList(els.degreesList, parseLines(state.degrees), "Nenhuma formação registrada.");
  renderList(els.languagesList, parseLines(state.languages), "Nenhum idioma registrado.");
}

function renderList(container, items, emptyText) {
  container.innerHTML = "";

  if (!items.length) {
    const li = document.createElement("li");
    li.textContent = emptyText;
    container.appendChild(li);
    return;
  }

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    container.appendChild(li);
  });
}

function renderTimeline() {
  const items = [...state.timeline].sort((a, b) => String(b.date).localeCompare(String(a.date)));
  els.timeline.innerHTML = "";

  if (!items.length) {
    els.timeline.innerHTML = `<div class="timeline-item"><div class="timeline-note">Nenhum evento registrado ainda.</div></div>`;
    return;
  }

  items.forEach((item, index) => {
    const div = document.createElement("div");
    div.className = "timeline-item";
    div.innerHTML = `
      <div class="timeline-date">${formatDate(item.date)}</div>
      <div>
        <div class="timeline-title">${escapeHtml(item.title)}</div>
        <div class="timeline-note">${escapeHtml(item.note || "")}</div>
      </div>
      <button class="delete-event" data-index="${index}">Remover</button>
    `;
    els.timeline.appendChild(div);
  });

  document.querySelectorAll(".delete-event").forEach(button => {
    button.addEventListener("click", () => {
      const sortedIndex = Number(button.dataset.index);
      const sortedItems = [...state.timeline].sort((a, b) => String(b.date).localeCompare(String(a.date)));
      const itemToRemove = sortedItems[sortedIndex];
      state.timeline = state.timeline.filter(item => item !== itemToRemove);
      saveState();
      renderTimeline();
    });
  });
}

function renderAttributeValues() {
  attributes.forEach(attr => {
    els[`${attr.key}Value`].textContent = state.attrs[attr.key] ?? 0;
  });
}

function addTimelineEvent() {
  const date = els.eventDate.value || new Date().toISOString().slice(0, 10);
  const title = els.eventTitle.value.trim();
  const note = els.eventNote.value.trim();

  if (!title) {
    pulseBadge("Falta título");
    return;
  }

  state.timeline.push({ date, title, note });
  els.eventDate.value = "";
  els.eventTitle.value = "";
  els.eventNote.value = "";

  saveState();
  renderTimeline();
  pulseBadge("Evento adicionado");
}

function getNetWorth() {
  return state.assets + state.cash - state.debt;
}

function getLifeStage() {
  const netWorth = getNetWorth();
  const income = state.income;
  const vehicleStage = getVehicle().stage;
  const housingStage = getHousing().stage;
  const educationScore = educationOptions.indexOf(state.education);

  let points = 1;

  if (income >= 1200 || netWorth >= 1000) points++;
  if (income >= 3000 || netWorth >= 10000 || educationScore >= 3) points++;
  if (income >= 8000 || netWorth >= 60000 || educationScore >= 7) points++;
  if (income >= 20000 || netWorth >= 250000 || state.careerLevel >= 7) points++;
  if (income >= 60000 || netWorth >= 1000000 || state.careerLevel >= 10) points++;

  points = Math.max(points, vehicleStage, housingStage);
  points = clamp(points, 1, 6);

  const names = {
    1: "Começo difícil",
    2: "Primeiros avanços",
    3: "Vida estável",
    4: "Classe média em ascensão",
    5: "Alto padrão",
    6: "Elite / topo"
  };

  return { stage: points, name: names[points] };
}

function getHousing() {
  return housingOptions.find(item => item.id === state.housing) || housingOptions[0];
}

function getVehicle() {
  return vehicleOptions.find(item => item.id === state.vehicle) || vehicleOptions[0];
}

function getVehicleDisplayName() {
  if (state.vehicle === "custom" && state.customVehicle) return state.customVehicle;
  return getVehicle().name;
}

function getAccessory() {
  const goal = state.bigGoal.toLowerCase();

  if (goal.includes("presidente") || goal.includes("pública")) return "🏛️";
  if (goal.includes("empresário") || goal.includes("empresa")) return "💼";
  if (goal.includes("consultor")) return "📊";
  if (goal.includes("especialista")) return "🎓";
  if (goal.includes("mundial")) return "🌎";
  if (state.education.includes("Faculdade") || state.education.includes("Mestrado") || state.education.includes("Doutorado")) return "📚";
  return "🎒";
}

function getSceneBackground(stage) {
  const backgrounds = {
    1: "linear-gradient(180deg, #94a3b8 0%, #64748b 52%, #334155 52%, #111827 100%)",
    2: "linear-gradient(180deg, #93c5fd 0%, #60a5fa 52%, #475569 52%, #1e293b 100%)",
    3: "linear-gradient(180deg, #7dd3fc 0%, #38bdf8 52%, #4b5563 52%, #1f2937 100%)",
    4: "linear-gradient(180deg, #bfdbfe 0%, #60a5fa 52%, #64748b 52%, #111827 100%)",
    5: "linear-gradient(180deg, #ddd6fe 0%, #a78bfa 52%, #475569 52%, #0f172a 100%)",
    6: "linear-gradient(180deg, #fef3c7 0%, #f59e0b 52%, #64748b 52%, #020617 100%)"
  };

  return backgrounds[stage] || backgrounds[1];
}

function parseLines(value) {
  return String(value || "")
    .split("\n")
    .map(item => item.trim())
    .filter(Boolean);
}

function toNumber(value) {
  return Number(value) || 0;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatMoney(value) {
  return Number(value || 0).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  });
}

function formatDate(value) {
  if (!value) return "Sem data";
  const [year, month, day] = String(value).split("-");
  if (!year || !month || !day) return value;
  return `${day}/${month}/${year}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function saveState() {
  localStorage.setItem("vidaEmAscensaoManual", JSON.stringify(state));
}

function loadState() {
  try {
    const raw = localStorage.getItem("vidaEmAscensaoManual");
    return raw ? mergeState(structuredClone(defaultState), JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

function mergeState(base, saved) {
  const output = { ...base, ...saved };
  output.attrs = { ...base.attrs, ...(saved.attrs || {}) };
  output.timeline = Array.isArray(saved.timeline) ? saved.timeline : base.timeline;
  return output;
}

function exportJson() {
  saveState();
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `vida-em-ascensao-${state.name.replace(/\s+/g, "-").toLowerCase() || "perfil"}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  pulseBadge("Exportado");
}

function importJson(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      state = mergeState(structuredClone(defaultState), imported);
      hydrateForm();
      renderAll();
      saveState();
      pulseBadge("Importado");
    } catch {
      alert("Não foi possível importar esse JSON.");
    }
  };
  reader.readAsText(file);
  event.target.value = "";
}

function pulseBadge(text) {
  const previous = els.lifeBadge.textContent;
  els.lifeBadge.textContent = text;
  setTimeout(() => {
    els.lifeBadge.textContent = getLifeStage().name;
  }, 1200);
}
