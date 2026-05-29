const careers = {
  tecnologia: {
    name: "Tecnologia e Dados",
    skill: "Conhecimento técnico",
    track: [
      "Aprendiz de informática",
      "Suporte técnico",
      "Desenvolvedor júnior",
      "Desenvolvedor pleno",
      "Especialista em sistemas",
      "Arquiteto de software",
      "Líder técnico",
      "Diretor de tecnologia",
      "Fundador de startup",
      "Referência global em tecnologia"
    ]
  },
  saude: {
    name: "Saúde e Cuidado",
    skill: "Conhecimento técnico",
    track: [
      "Cuidador",
      "Técnico em enfermagem",
      "Enfermeiro júnior",
      "Enfermeiro especialista",
      "Coordenador de equipe",
      "Gestor hospitalar",
      "Consultor em saúde",
      "Diretor de hospital",
      "Dono de clínica",
      "Autoridade nacional em saúde"
    ]
  },
  negocios: {
    name: "Negócios, Gestão e Finanças",
    skill: "Visão de negócio",
    track: [
      "Vendedor",
      "Auxiliar administrativo",
      "Analista júnior",
      "Coordenador",
      "Gerente",
      "Diretor",
      "Consultor empresarial",
      "Sócio de empresa",
      "CEO",
      "Megaempresário"
    ]
  },
  educacao: {
    name: "Educação, Comunicação e Conhecimento",
    skill: "Comunicação",
    track: [
      "Monitor informal",
      "Tutor",
      "Professor iniciante",
      "Professor experiente",
      "Coordenador pedagógico",
      "Diretor escolar",
      "Criador de cursos",
      "Palestrante",
      "Dono de rede educacional",
      "Referência nacional em educação"
    ]
  },
  direito: {
    name: "Direito, Governo e Liderança Pública",
    skill: "Influência",
    track: [
      "Assistente comunitário",
      "Estagiário jurídico",
      "Bacharel em Direito",
      "Advogado iniciante",
      "Especialista jurídico",
      "Gestor público",
      "Secretário",
      "Deputado ou prefeito",
      "Ministro ou governador",
      "Presidente ou estadista"
    ]
  }
};

const vehicles = [
  { id: "publico", name: "Transporte público", icon: "🚌", price: 0, classNeed: 0 },
  { id: "bicicleta", name: "Bicicleta", icon: "🚲", price: 400, classNeed: 0 },
  { id: "moto_usada", name: "Moto usada", icon: "🏍️", price: 4500, classNeed: 1 },
  { id: "carro_popular", name: "Carro popular usado", icon: "🚗", price: 18000, classNeed: 2 },
  { id: "sedan", name: "Sedan confortável", icon: "🚘", price: 65000, classNeed: 3 },
  { id: "suv", name: "SUV premium", icon: "🚙", price: 180000, classNeed: 4 },
  { id: "esportivo", name: "Carro esportivo", icon: "🏎️", price: 500000, classNeed: 5 },
  { id: "ferrari", name: "Ferrari", icon: "🏎️✨", price: 2500000, classNeed: 6 }
];

const educationLevels = [
  "Ensino Fundamental",
  "Ensino Médio",
  "Curso Técnico",
  "Tecnólogo",
  "Faculdade",
  "Pós-graduação",
  "Mestrado",
  "Doutorado",
  "Autoridade máxima"
];

const actions = [
  {
    id: "bico",
    title: "Fazer bico",
    description: "Ganha dinheiro rápido, mas consome muita energia.",
    energy: 30,
    effect(game) {
      const gain = rand(300, 900);
      game.money += gain;
      game.experience += 2;
      game.discipline += 1;
      log(game, `Você fez bicos e ganhou ${formatMoney(gain)}. Experiência +2.`);
    }
  },
  {
    id: "estudar",
    title: "Estudar",
    description: "Aumenta progresso escolar e disciplina.",
    energy: 25,
    effect(game) {
      game.educationProgress += 25 + Math.floor(game.discipline / 25);
      game.discipline += 2;
      game.knowledge += 2;

      if (game.educationProgress >= 100 && game.educationLevel < educationLevels.length - 1) {
        game.educationProgress = 0;
        game.educationLevel += 1;
        log(game, `Você avançou sua escolaridade para ${educationLevels[game.educationLevel]}.`);
      } else {
        log(game, "Você estudou com foco. Progresso escolar aumentado.");
      }
    }
  },
  {
    id: "curso",
    title: "Curso gratuito",
    description: "Aumenta habilidade técnica e pode contar como curso no currículo.",
    energy: 20,
    effect(game) {
      const courseNames = [
        "Informática básica",
        "Comunicação profissional",
        "Excel e organização",
        "Introdução à programação",
        "Atendimento ao cliente",
        "Noções de finanças pessoais",
        "Redação e interpretação",
        "Primeiros socorros",
        "Vendas e negociação"
      ];
      const course = courseNames[rand(0, courseNames.length - 1)];

      if (!game.courses.includes(course)) {
        game.courses.push(course);
      }

      game.knowledge += 5;
      game.discipline += 1;
      game.reputation += 1;
      log(game, `Você concluiu um curso: ${course}. Conhecimento técnico +5.`);
    }
  },
  {
    id: "emprego",
    title: "Procurar emprego",
    description: "Tenta conseguir uma vaga formal ou melhorar o cargo atual.",
    energy: 20,
    effect(game) {
      const chance = game.communication + game.discipline + game.networking + rand(1, 40);

      if (chance >= 70) {
        if (game.jobLevel === 0) {
          game.jobLevel = 1;
          game.monthlyIncome = rand(900, 1600);
          log(game, `Você conseguiu seu primeiro emprego. Renda mensal: ${formatMoney(game.monthlyIncome)}.`);
        } else {
          promote(game, "Você foi bem em uma seleção interna e subiu de cargo.");
        }
      } else if (chance >= 45) {
        const gain = rand(150, 450);
        game.money += gain;
        game.experience += 1;
        log(game, `Você não conseguiu vaga formal, mas achou um trabalho temporário e ganhou ${formatMoney(gain)}.`);
      } else {
        game.resilience += 2;
        log(game, "Você recebeu vários nãos procurando emprego. Foi duro, mas sua resiliência aumentou.");
      }
    }
  },
  {
    id: "networking",
    title: "Fazer networking",
    description: "Cria contatos que desbloqueiam vagas, clientes e indicações.",
    energy: 15,
    effect(game) {
      game.networking += 5;
      game.communication += 2;

      if (rand(1, 100) <= 25) {
        game.opportunities += 1;
        log(game, "Um contato gostou da sua postura e abriu uma oportunidade futura.");
      } else {
        log(game, "Você conversou com pessoas novas e aumentou seu networking.");
      }
    }
  },
  {
    id: "saude",
    title: "Cuidar da saúde",
    description: "Recupera saúde e aumenta energia máxima.",
    energy: 10,
    effect(game) {
      game.health += 8;
      game.maxEnergy += 2;
      game.resilience += 1;
      log(game, "Você cuidou da saúde. Isso parece pequeno agora, mas evita colapsos no futuro.");
    }
  },
  {
    id: "ingles",
    title: "Aprender inglês",
    description: "Abre portas para tecnologia, pesquisa, consultoria e carreira internacional.",
    energy: 20,
    effect(game) {
      game.english += 5;
      game.knowledge += 1;
      log(game, "Você estudou inglês. Aos poucos, o mundo começa a ficar maior.");
    }
  },
  {
    id: "projeto",
    title: "Projeto próprio",
    description: "Cria portfólio, reputação e chance de renda extra.",
    energy: 25,
    effect(game) {
      const quality = game.knowledge + game.discipline + rand(1, 50);

      game.experience += 4;
      game.reputation += 2;

      if (quality >= 85) {
        const gain = rand(700, 2200);
        game.money += gain;
        game.vision += 4;
        log(game, `Seu projeto chamou atenção e gerou ${formatMoney(gain)}. Reputação +2.`);
      } else {
        game.vision += 2;
        log(game, "Você criou um projeto simples. Ainda não deu dinheiro, mas virou experiência real.");
      }
    }
  },
  {
    id: "empreender",
    title: "Vender serviço",
    description: "Tenta transformar habilidade em renda. Bom para virar consultor ou empresário.",
    energy: 25,
    effect(game) {
      const chance = game.communication + game.vision + game.reputation + rand(1, 45);

      if (chance >= 80) {
        const gain = rand(1200, 4000);
        game.money += gain;
        game.monthlyIncome += rand(100, 500);
        game.vision += 4;
        game.reputation += 3;
        log(game, `Você vendeu um serviço importante e ganhou ${formatMoney(gain)}. Sua renda recorrente também subiu.`);
      } else {
        game.vision += 2;
        game.communication += 1;
        log(game, "Você tentou vender um serviço. Não fechou grande contrato, mas aprendeu sobre mercado.");
      }
    }
  }
];

const initialGame = {
  name: "Seu personagem",
  age: 16,
  round: 1,
  money: 150,
  monthlyIncome: 0,
  maxEnergy: 70,
  energy: 70,
  health: 70,
  discipline: 20,
  communication: 20,
  knowledge: 0,
  networking: 0,
  english: 0,
  reputation: 0,
  influence: 0,
  resilience: 10,
  vision: 0,
  experience: 0,
  educationLevel: 0,
  educationProgress: 0,
  jobLevel: 0,
  career: "tecnologia",
  vehicle: "publico",
  courses: [],
  opportunities: 0,
  logs: [
    "Você começou com Ensino Fundamental, sem emprego, pouco dinheiro e muita coisa para construir."
  ],
  selectedActions: []
};

let game = loadGame() || structuredClone(initialGame);

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  populateSelects();
  bindEvents();
  render();
});

function cacheElements() {
  [
    "charNameTitle",
    "charSubtitle",
    "lifeStageBadge",
    "avatar",
    "homeVisual",
    "homeLabel",
    "vehicleVisual",
    "vehicleIcon",
    "vehicleName",
    "nameInput",
    "careerSelect",
    "vehicleSelect",
    "applyProfileBtn",
    "ageValue",
    "roundValue",
    "moneyValue",
    "incomeValue",
    "bars",
    "educationValue",
    "jobValue",
    "classValue",
    "languagesValue",
    "coursesValue",
    "missionList",
    "actionsList",
    "selectedActionsText",
    "finishRoundBtn",
    "careerTrack",
    "logBox",
    "saveBtn",
    "resetBtn"
  ].forEach(id => {
    els[id] = document.getElementById(id);
  });
}

function populateSelects() {
  Object.entries(careers).forEach(([id, career]) => {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = career.name;
    els.careerSelect.appendChild(option);
  });

  vehicles.forEach(vehicle => {
    const option = document.createElement("option");
    option.value = vehicle.id;
    option.textContent = `${vehicle.icon} ${vehicle.name} — ${vehicle.price === 0 ? "grátis" : formatMoney(vehicle.price)}`;
    els.vehicleSelect.appendChild(option);
  });
}

function bindEvents() {
  els.applyProfileBtn.addEventListener("click", applyProfile);
  els.finishRoundBtn.addEventListener("click", finishRound);
  els.saveBtn.addEventListener("click", () => {
    saveGame();
    log(game, "Jogo salvo no navegador.");
    render();
  });

  els.resetBtn.addEventListener("click", () => {
    const ok = confirm("Tem certeza que deseja reiniciar o jogo?");
    if (!ok) return;
    localStorage.removeItem("vidaEmAscensaoSave");
    game = structuredClone(initialGame);
    render();
  });
}

function applyProfile() {
  const typedName = els.nameInput.value.trim();

  if (typedName) {
    game.name = typedName;
  }

  game.career = els.careerSelect.value;

  const desiredVehicle = vehicles.find(v => v.id === els.vehicleSelect.value);
  const currentVehicle = vehicles.find(v => v.id === game.vehicle);
  const socialStage = getSocialStage();

  if (desiredVehicle.id === game.vehicle) {
    log(game, "Perfil atualizado.");
    render();
    return;
  }

  if (desiredVehicle.classNeed > socialStage) {
    log(game, `Você ainda não tem padrão de vida para manter ${desiredVehicle.name}. Evolua renda e patrimônio primeiro.`);
    render();
    return;
  }

  if (desiredVehicle.price > game.money) {
    log(game, `Você ainda não tem dinheiro para comprar ${desiredVehicle.name}. Custa ${formatMoney(desiredVehicle.price)}.`);
    render();
    return;
  }

  if (desiredVehicle.price > currentVehicle.price) {
    game.money -= desiredVehicle.price;
    log(game, `Você comprou ${desiredVehicle.name}. Seu visual de vida melhorou.`);
  } else {
    log(game, `Você trocou seu veículo para ${desiredVehicle.name}.`);
  }

  game.vehicle = desiredVehicle.id;
  render();
}

function render() {
  clampGame();

  els.nameInput.value = game.name === "Seu personagem" ? "" : game.name;
  els.careerSelect.value = game.career;
  els.vehicleSelect.value = game.vehicle;

  const career = careers[game.career];
  const vehicle = vehicles.find(v => v.id === game.vehicle);
  const socialClass = getSocialClass();
  const jobTitle = getJobTitle();

  els.charNameTitle.textContent = game.name;
  els.charSubtitle.textContent = `${educationLevels[game.educationLevel]} • ${jobTitle} • ${socialClass}`;
  els.lifeStageBadge.textContent = getLifeStageName();

  els.ageValue.textContent = game.age;
  els.roundValue.textContent = game.round;
  els.moneyValue.textContent = formatMoney(game.money);
  els.incomeValue.textContent = formatMoney(game.monthlyIncome);

  els.educationValue.textContent = `${educationLevels[game.educationLevel]} (${game.educationProgress}% para o próximo nível)`;
  els.jobValue.textContent = jobTitle;
  els.classValue.textContent = socialClass;
  els.languagesValue.textContent = `Português • Inglês ${game.english}/100`;
  els.coursesValue.textContent = game.courses.length ? game.courses.join(", ") : "Nenhum";

  els.vehicleIcon.textContent = vehicle.icon;
  els.vehicleName.textContent = vehicle.name;

  renderVisualProgress();
  renderBars();
  renderMission();
  renderActions();
  renderCareerTrack();
  renderLogs();

  saveGame();
}

function renderVisualProgress() {
  const stage = getSocialStage();

  els.avatar.className = `avatar stage-${stage}`;
  els.homeVisual.className = `home stage-${stage}`;
  els.homeLabel.textContent = [
    "casa simples",
    "quarto melhor",
    "casa estável",
    "apto bom",
    "casa premium",
    "mansão",
    "império"
  ][stage] || "império";

  const scene = document.getElementById("avatarScene");
  scene.style.background = getSceneBackground(stage);
}

function getSceneBackground(stage) {
  const backgrounds = [
    "linear-gradient(180deg, #94a3b8 0%, #64748b 52%, #334155 52%, #1e293b 100%)",
    "linear-gradient(180deg, #93c5fd 0%, #60a5fa 52%, #475569 52%, #1e293b 100%)",
    "linear-gradient(180deg, #7dd3fc 0%, #38bdf8 52%, #4b5563 52%, #1f2937 100%)",
    "linear-gradient(180deg, #bfdbfe 0%, #60a5fa 52%, #64748b 52%, #111827 100%)",
    "linear-gradient(180deg, #ddd6fe 0%, #a78bfa 52%, #475569 52%, #0f172a 100%)",
    "linear-gradient(180deg, #fde68a 0%, #f59e0b 52%, #64748b 52%, #0f172a 100%)",
    "linear-gradient(180deg, #fef3c7 0%, #38bdf8 52%, #475569 52%, #020617 100%)"
  ];

  return backgrounds[stage] || backgrounds[backgrounds.length - 1];
}

function renderBars() {
  const stats = [
    ["Energia", game.energy, game.maxEnergy],
    ["Saúde", game.health, 100],
    ["Disciplina", game.discipline, 100],
    ["Comunicação", game.communication, 100],
    ["Conhecimento", game.knowledge, 100],
    ["Networking", game.networking, 100],
    ["Inglês", game.english, 100],
    ["Reputação", game.reputation, 100],
    ["Influência", game.influence, 100],
    ["Visão de negócio", game.vision, 100]
  ];

  els.bars.innerHTML = "";

  stats.forEach(([label, value, max]) => {
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML = `
      <div class="bar-label">${label}</div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${Math.min(100, (value / max) * 100)}%"></div>
      </div>
      <div class="bar-value">${value}</div>
    `;
    els.bars.appendChild(row);
  });
}

function renderMission() {
  const mission = getMissionStatus();
  els.missionList.innerHTML = "";

  mission.forEach(item => {
    const li = document.createElement("li");
    li.className = item.done ? "done" : "";
    li.textContent = `${item.done ? "✅" : "⬜"} ${item.text}`;
    els.missionList.appendChild(li);
  });

  const complete = mission.filter(i => i.done).length;
  if (game.round > 4 && complete >= 4) {
    els.lifeStageBadge.textContent = "Missão 01 vencida";
  } else if (game.round > 4 && complete < 4) {
    els.lifeStageBadge.textContent = "Modo dificuldade alta";
  }
}

function renderActions() {
  els.actionsList.innerHTML = "";

  actions.forEach(action => {
    const selected = game.selectedActions.includes(action.id);

    const card = document.createElement("div");
    card.className = `action-card ${selected ? "selected" : ""}`;
    card.innerHTML = `
      <h3>${action.title}</h3>
      <p>${action.description}</p>
      <p><strong>Custo:</strong> ${action.energy} energia</p>
    `;

    const btn = document.createElement("button");
    btn.textContent = selected ? "Remover" : "Escolher";
    btn.addEventListener("click", () => toggleAction(action.id));

    card.appendChild(btn);
    els.actionsList.appendChild(card);
  });

  const selectedNames = game.selectedActions.map(id => actions.find(a => a.id === id)?.title).filter(Boolean);
  els.selectedActionsText.textContent = selectedNames.length ? selectedNames.join(", ") : "nenhuma";
}

function renderCareerTrack() {
  const career = careers[game.career];
  els.careerTrack.innerHTML = "";

  career.track.forEach((step, index) => {
    const div = document.createElement("div");
    div.className = `career-step ${index === Math.min(game.jobLevel, career.track.length - 1) ? "current" : ""}`;
    div.innerHTML = `<span class="step-number">${index + 1}</span><span>${step}</span>`;
    els.careerTrack.appendChild(div);
  });
}

function renderLogs() {
  els.logBox.innerHTML = "";
  game.logs.slice(-14).reverse().forEach(entry => {
    const div = document.createElement("div");
    div.className = "log-entry";
    div.innerHTML = entry;
    els.logBox.appendChild(div);
  });
}

function toggleAction(actionId) {
  if (game.selectedActions.includes(actionId)) {
    game.selectedActions = game.selectedActions.filter(id => id !== actionId);
  } else {
    if (game.selectedActions.length >= 3) {
      log(game, "Você só pode escolher até 3 ações por rodada.");
    } else {
      game.selectedActions.push(actionId);
    }
  }

  render();
}

function finishRound() {
  if (game.selectedActions.length === 0) {
    log(game, "Escolha pelo menos uma ação antes de finalizar a rodada.");
    render();
    return;
  }

  const totalEnergy = game.selectedActions
    .map(id => actions.find(a => a.id === id)?.energy || 0)
    .reduce((sum, value) => sum + value, 0);

  if (totalEnergy > game.energy) {
    log(game, `Você não tem energia suficiente. Ações escolhidas custam ${totalEnergy}, mas você tem ${game.energy}.`);
    render();
    return;
  }

  game.energy -= totalEnergy;

  log(game, `<strong>Rodada ${game.round}</strong>: você iniciou um novo ciclo de 6 meses.`);

  game.selectedActions.forEach(id => {
    const action = actions.find(a => a.id === id);
    if (action) action.effect(game);
  });

  applyMonthlyIncome();
  applyCareerGrowth();
  applyLifeEvent();
  recoverEnergy();

  game.round += 1;
  if (game.round % 2 === 1) {
    game.age += 1;
  }

  game.selectedActions = [];
  render();
}

function applyMonthlyIncome() {
  if (game.monthlyIncome > 0) {
    const savings = Math.floor(game.monthlyIncome * 3);
    game.money += savings;
    game.experience += 2;
    log(game, `Sua renda dos últimos meses gerou economia de ${formatMoney(savings)}.`);
  }
}

function applyCareerGrowth() {
  const careerPower =
    game.knowledge +
    game.experience +
    game.reputation +
    game.networking +
    game.discipline +
    game.communication +
    game.vision +
    game.influence;

  const needed = 80 + game.jobLevel * 45;

  if (game.jobLevel > 0 && careerPower >= needed && game.jobLevel < careers[game.career].track.length - 1) {
    promote(game, "Sua evolução acumulada chamou atenção no mercado.");
  }
}

function promote(game, message) {
  game.jobLevel += 1;
  const incomeBoost = rand(300, 1800) + game.jobLevel * 250;
  game.monthlyIncome += incomeBoost;
  game.reputation += 2;
  game.influence += game.jobLevel >= 6 ? 2 : 0;

  log(game, `${message} Novo cargo: ${getJobTitle()}. Renda mensal +${formatMoney(incomeBoost)}.`);
}

function applyLifeEvent() {
  const events = [
    {
      text: "Um familiar precisou de ajuda financeira.",
      condition: () => game.money > 250,
      effect: () => {
        const cost = rand(100, 400);
        game.money -= cost;
        game.resilience += 1;
        return `Você ajudou com ${formatMoney(cost)}. Doeu no bolso, mas fortaleceu sua responsabilidade.`;
      }
    },
    {
      text: "Apareceu uma bolsa para curso.",
      condition: () => true,
      effect: () => {
        game.knowledge += 3;
        game.courses.pushUnique("Bolsa de curso livre");
        return "Você conseguiu uma bolsa de curso. Conhecimento +3.";
      }
    },
    {
      text: "Um mentor viu potencial em você.",
      condition: () => game.networking >= 10,
      effect: () => {
        game.discipline += 3;
        game.reputation += 2;
        return "Um mentor deu orientação valiosa. Disciplina +3 e reputação +2.";
      }
    },
    {
      text: "Você teve uma fase de cansaço.",
      condition: () => game.health < 45 || game.energy < 20,
      effect: () => {
        game.health -= 8;
        game.resilience += 2;
        return "O cansaço bateu forte. Saúde -8, resiliência +2.";
      }
    },
    {
      text: "Um amigo indicou uma vaga.",
      condition: () => game.networking >= 8,
      effect: () => {
        game.opportunities += 1;
        return "Um amigo indicou uma vaga. Oportunidade +1.";
      }
    },
    {
      text: "Você encontrou conteúdo gratuito de qualidade.",
      condition: () => true,
      effect: () => {
        game.english += 2;
        game.knowledge += 2;
        return "Você estudou por conteúdo gratuito. Inglês +2 e conhecimento +2.";
      }
    },
    {
      text: "Nada especial aconteceu.",
      condition: () => true,
      effect: () => "A vida seguiu. Às vezes vencer é apenas continuar."
    }
  ];

  const possible = events.filter(e => e.condition());
  const chosen = possible[rand(0, possible.length - 1)];
  const result = chosen.effect();

  log(game, `<strong>Evento:</strong> ${chosen.text} ${result}`);
}

function recoverEnergy() {
  const recovery = 35 + Math.floor(game.health / 10);
  game.energy = Math.min(game.maxEnergy, game.energy + recovery);
}

function getMissionStatus() {
  return [
    { text: "Concluir o Ensino Médio", done: game.educationLevel >= 1 },
    { text: "Ter renda mensal acima de R$ 1.000", done: game.monthlyIncome >= 1000 },
    { text: "Fazer pelo menos 2 cursos", done: game.courses.length >= 2 },
    { text: "Escolher uma área de carreira", done: Boolean(game.career) },
    { text: "Aumentar Disciplina para 35", done: game.discipline >= 35 },
    { text: "Aumentar Comunicação para 30", done: game.communication >= 30 },
    { text: "Juntar pelo menos R$ 1.000", done: game.money >= 1000 },
    { text: "Conseguir primeiro emprego formal", done: game.jobLevel >= 1 },
    { text: "Iniciar curso técnico, tecnólogo ou faculdade", done: game.educationLevel >= 2 }
  ];
}

function getJobTitle() {
  if (game.jobLevel === 0) return "Desempregado";
  return careers[game.career].track[Math.min(game.jobLevel - 1, careers[game.career].track.length - 1)];
}

function getSocialStage() {
  const score =
    (game.money >= 1000 ? 1 : 0) +
    (game.money >= 10000 ? 1 : 0) +
    (game.money >= 60000 ? 1 : 0) +
    (game.money >= 200000 ? 1 : 0) +
    (game.money >= 1000000 ? 1 : 0) +
    (game.monthlyIncome >= 3000 ? 1 : 0) +
    (game.monthlyIncome >= 10000 ? 1 : 0) +
    (game.monthlyIncome >= 50000 ? 1 : 0);

  return Math.min(6, score);
}

function getSocialClass() {
  const stage = getSocialStage();

  return [
    "Pobre",
    "Baixa renda em evolução",
    "Classe trabalhadora estável",
    "Classe média",
    "Classe média alta",
    "Rico",
    "Elite"
  ][stage];
}

function getLifeStageName() {
  const stage = getSocialStage();

  return [
    "Começo do zero",
    "Primeiros avanços",
    "Vida mais estável",
    "Subindo de nível",
    "Conforto real",
    "Alto padrão",
    "Topo da pirâmide"
  ][stage];
}

function clampGame() {
  [
    "energy",
    "health",
    "discipline",
    "communication",
    "knowledge",
    "networking",
    "english",
    "reputation",
    "influence",
    "resilience",
    "vision"
  ].forEach(key => {
    const max = key === "energy" ? game.maxEnergy : 100;
    game[key] = Math.max(0, Math.min(max, Math.floor(game[key])));
  });

  game.money = Math.max(0, Math.floor(game.money));
  game.monthlyIncome = Math.max(0, Math.floor(game.monthlyIncome));
  game.educationProgress = Math.max(0, Math.min(100, Math.floor(game.educationProgress)));
}

function log(game, text) {
  game.logs.push(text);
  if (game.logs.length > 80) {
    game.logs = game.logs.slice(-80);
  }
}

function saveGame() {
  localStorage.setItem("vidaEmAscensaoSave", JSON.stringify(game));
}

function loadGame() {
  try {
    const raw = localStorage.getItem("vidaEmAscensaoSave");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function formatMoney(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0
  });
}

function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

Array.prototype.pushUnique = function (item) {
  if (!this.includes(item)) this.push(item);
};
