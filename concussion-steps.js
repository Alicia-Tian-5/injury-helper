// Return to sport after a concussion: the six steps of the international
// consensus, one step a day at most. Finishing a step with no worse symptoms
// opens the next one tomorrow; worse symptoms send the person back one step.
// Contact training (step 5) needs a doctor's clearance first. Progress stays
// on this device. Uses riskText from risk-check.js and DATE_PATTERN from
// rehab-plan.js.

var CONCUSSION_KEY = 'injury-helper-concussion';

var CONCUSSION_STEPS = [
  {
    name: riskText('Everyday activities', 'Actividades diarias', 'Activités quotidiennes', 'Обычные дела', 'الأنشطة اليومية', '日常活动'),
    text: riskText('Walking around the house, short reading and screen time, as long as symptoms do not get worse. No sport yet.',
      'Caminar por casa, leer y usar pantallas un rato, siempre que los síntomas no empeoren. Todavía nada de deporte.',
      'Marcher dans la maison, lire et regarder un écran un peu, tant que les symptômes n’empirent pas. Pas encore de sport.',
      'Ходить по дому, немного читать и смотреть в экран, если симптомы не усиливаются. Спорта пока нет.',
      'المشي في البيت، والقراءة واستخدام الشاشات قليلًا، ما دامت الأعراض لا تزداد. لا رياضة بعد.',
      '在家走动、看一会儿书和屏幕，只要症状不加重就行。先不运动。')
  },
  {
    name: riskText('Light exercise', 'Ejercicio ligero', 'Exercice léger', 'Лёгкая нагрузка', 'تمارين خفيفة', '轻度运动'),
    text: riskText('15–20 minutes of walking or an exercise bike at an easy pace, where you can still talk. No weights, no jumping.',
      '15–20 minutos de caminar o bicicleta estática a ritmo suave, pudiendo hablar. Sin pesas ni saltos.',
      '15 à 20 minutes de marche ou de vélo d’appartement à un rythme facile, en pouvant parler. Pas de poids ni de sauts.',
      '15–20 минут ходьбы или велотренажёра в лёгком темпе, чтобы можно было говорить. Без весов и прыжков.',
      '15–20 دقيقة من المشي أو الدراجة الثابتة بوتيرة سهلة تستطيع معها الكلام. بلا أوزان ولا قفز.',
      '散步或骑固定单车 15–20 分钟，强度以还能说话为准。不举重，不跳。')
  },
  {
    name: riskText('Sport drills on your own', 'Ejercicios de tu deporte, solo', 'Exercices de ton sport, seul', 'Упражнения своего спорта, одному', 'تمارين رياضتك وحدك', '自己练专项'),
    text: riskText('Running and ball drills on your own. Nothing that could hit your head: no heading, no contact.',
      'Correr y ejercicios con balón por tu cuenta. Nada que pueda golpear la cabeza: sin cabezazos ni contacto.',
      'Course et exercices avec ballon, seul. Rien qui puisse toucher la tête : pas de jeu de tête, pas de contact.',
      'Бег и упражнения с мячом в одиночку. Ничего, что может ударить по голове: без игры головой и контакта.',
      'الجري وتمارين الكرة وحدك. لا شيء قد يصيب رأسك: لا ضربات رأس ولا احتكاك.',
      '自己跑步、练球。不做任何可能碰到头的动作：不头球，不对抗。')
  },
  {
    name: riskText('Team practice without contact', 'Entrenamiento sin contacto', 'Entraînement sans contact', 'Тренировка без контакта', 'تدريب دون احتكاك', '不对抗的队内训练'),
    text: riskText('Harder drills and passing with the team, and you can add strength training. Still no contact.',
      'Ejercicios más intensos y pases con el equipo; puedes añadir ejercicios de fuerza. Todavía sin contacto.',
      'Exercices plus intenses et passes avec l’équipe ; tu peux ajouter du renforcement. Toujours sans contact.',
      'Более интенсивные упражнения и передачи с командой, можно добавить силовые. По-прежнему без контакта.',
      'تمارين أصعب وتمريرات مع الفريق، ويمكنك إضافة تمارين القوة. ما زال دون احتكاك.',
      '跟队做强度更大的练习和传球，可以加力量训练。仍然不对抗。')
  },
  {
    name: riskText('Full practice with contact', 'Entrenamiento completo con contacto', 'Entraînement complet avec contact', 'Полная тренировка с контактом', 'تدريب كامل مع الاحتكاك', '有对抗的训练'),
    text: riskText('Normal team practice, including contact. Only after a doctor has said you are ready.',
      'Entrenamiento normal con el equipo, con contacto. Solo cuando un médico diga que estás listo.',
      'Entraînement normal avec l’équipe, contact compris. Seulement après l’accord d’un médecin.',
      'Обычная тренировка с командой, включая контакт. Только после разрешения врача.',
      'تدريب عادي مع الفريق، بما فيه الاحتكاك. فقط بعد أن يقول الطبيب إنك جاهز.',
      '正常的队内训练，包括对抗。只有医生同意后才能做。')
  },
  {
    name: riskText('Games', 'Partidos', 'Matchs', 'Матчи', 'المباريات', '比赛'),
    text: riskText('Back to games. Stop and see a doctor if any symptoms come back.',
      'Vuelta a los partidos. Para y ve al médico si vuelve algún síntoma.',
      'Retour aux matchs. Arrête-toi et consulte un médecin si un symptôme revient.',
      'Возвращение к матчам. Если симптомы вернутся, остановись и обратись к врачу.',
      'العودة إلى المباريات. توقف وراجع الطبيب إذا عاد أي عرض.',
      '回到比赛。只要症状又出现，就停下来去看医生。')
  }
];

// Step 5 (counted from 0) is the first with contact.
var CONCUSSION_CLEARANCE_STEP = 4;

// `step` is the step to do next, counted from 0; CONCUSSION_STEPS.length
// means all are done. `history` has one {date, step, result} a day.
function concussionEmpty() {
  return {step: 0, cleared: false, history: []};
}

// Today's record, or null when there is none yet.
function concussionToday(state, today) {
  return state.history.filter(function (record) { return record.date === today; })[0] || null;
}

// Whether the current step can be done today: one step a day, all six not
// done yet, and the contact step only after a doctor's clearance.
function concussionCanRecord(state, today) {
  if (concussionToday(state, today) || state.step >= CONCUSSION_STEPS.length) return false;
  return state.step !== CONCUSSION_CLEARANCE_STEP || state.cleared;
}

// The state after today's step: 'done' moves on a step, 'worse' goes back one.
function concussionRecord(state, result, today) {
  if (!concussionCanRecord(state, today)) return state;
  var step = result === 'done' ? state.step + 1 : Math.max(state.step - 1, 0);
  return {
    step: step,
    cleared: state.cleared,
    history: state.history.concat([{date: today, step: state.step, result: result}])
  };
}

// The last day each step was finished, as {step: date}.
function concussionDoneDates(state) {
  var dates = {};
  state.history.forEach(function (record) {
    if (record.result === 'done') dates[record.step] = record.date;
  });
  return dates;
}

function isConcussionState(state) {
  return state !== null && typeof state === 'object' && typeof state.cleared === 'boolean' &&
    Number.isInteger(state.step) && state.step >= 0 && state.step <= CONCUSSION_STEPS.length &&
    Array.isArray(state.history) && state.history.every(function (record) {
      return record && DATE_PATTERN.test(record.date) && (record.result === 'done' || record.result === 'worse') &&
        Number.isInteger(record.step) && record.step >= 0 && record.step < CONCUSSION_STEPS.length;
    });
}

function loadConcussion() {
  try {
    var saved = JSON.parse(localStorage.getItem(CONCUSSION_KEY));
    return isConcussionState(saved) ? saved : concussionEmpty();
  } catch (e) {
    return concussionEmpty();
  }
}

// Returns false when the browser blocks storage.
function saveConcussion(state) {
  try {
    localStorage.setItem(CONCUSSION_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    return false;
  }
}
