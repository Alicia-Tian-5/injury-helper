// Body map: tap where it hurts to see the injuries common there. A simple
// figure drawn here, seen from the front or the back; left and right are
// alike, so each pair of shapes is one region. Uses riskText from
// risk-check.js; injury ids are from triage.js and `part` ids from
// doctor-visit.js (to fill in "where does it hurt").

var BODY_REGIONS = {
  head: {part: 'head', name: riskText('Head', 'Cabeza', 'Tête', 'Голова', 'الرأس', '头'), injuries: ['concussion', 'wound', 'bruise', 'heat']},
  backOfHead: {part: 'head', name: riskText('Back of the head', 'Nuca', 'Arrière de la tête', 'Затылок', 'مؤخرة الرأس', '后脑勺'), injuries: ['concussion', 'wound', 'bruise']},
  neck: {part: 'neck', name: riskText('Neck', 'Cuello', 'Cou', 'Шея', 'الرقبة', '脖子'), injuries: ['strain', 'bruise', 'fracture']},
  shoulder: {part: 'shoulder', name: riskText('Shoulder', 'Hombro', 'Épaule', 'Плечо', 'الكتف', '肩膀'), injuries: ['dislocation', 'strain', 'bruise', 'fracture', 'overuse']},
  ribs: {part: 'ribs', name: riskText('Chest or ribs', 'Pecho o costillas', 'Poitrine ou côtes', 'Грудь или рёбра', 'الصدر أو الأضلاع', '胸口和肋骨'), injuries: ['bruise', 'fracture', 'strain']},
  lowerBack: {part: 'lowerBack', name: riskText('Lower back', 'Zona lumbar', 'Bas du dos', 'Поясница', 'أسفل الظهر', '腰'), injuries: ['strain', 'overuse', 'bruise']},
  hip: {part: 'hip', name: riskText('Hip or groin', 'Cadera o ingle', 'Hanche ou aine', 'Бедро или пах', 'الورك أو أعلى الفخذ من الداخل', '胯部'), injuries: ['strain', 'bruise', 'overuse']},
  elbow: {part: 'elbow', name: riskText('Elbow', 'Codo', 'Coude', 'Локоть', 'المرفق', '手肘'), injuries: ['dislocation', 'sprain', 'bruise', 'overuse', 'fracture', 'wound']},
  hand: {part: 'wrist', name: riskText('Wrist or hand', 'Muñeca o mano', 'Poignet ou main', 'Запястье или кисть', 'الرسغ أو اليد', '手腕和手'), injuries: ['sprain', 'fracture', 'dislocation', 'wound', 'bruise']},
  thighFront: {part: 'thighFront', name: riskText('Front of the thigh', 'Parte delantera del muslo', 'Avant de la cuisse', 'Передняя часть бедра', 'مقدمة الفخذ', '大腿前侧'), injuries: ['strain', 'bruise', 'cramp']},
  thighBack: {part: 'thighBack', name: riskText('Back of the thigh', 'Parte trasera del muslo', 'Arrière de la cuisse', 'Задняя часть бедра', 'خلف الفخذ', '大腿后侧'), injuries: ['strain', 'cramp', 'bruise']},
  knee: {part: 'knee', name: riskText('Knee', 'Rodilla', 'Genou', 'Колено', 'الركبة', '膝盖'), injuries: ['patella', 'sprain', 'bruise', 'fracture', 'overuse', 'wound']},
  shin: {part: 'shin', name: riskText('Shin', 'Espinilla', 'Tibia', 'Голень', 'مقدمة الساق', '小腿前侧'), injuries: ['bruise', 'overuse', 'fracture', 'wound']},
  calf: {part: 'calf', name: riskText('Calf', 'Pantorrilla', 'Mollet', 'Икра', 'ربلة الساق', '小腿肚'), injuries: ['cramp', 'strain', 'bruise']},
  ankle: {part: 'ankle', name: riskText('Ankle', 'Tobillo', 'Cheville', 'Голеностоп', 'الكاحل', '脚踝'), injuries: ['ankle', 'fracture', 'bruise']},
  foot: {part: 'foot', name: riskText('Foot or toes', 'Pie o dedos', 'Pied ou orteils', 'Стопа или пальцы', 'القدم أو أصابعها', '脚和脚趾'), injuries: ['fracture', 'bruise', 'wound', 'overuse']},
  heel: {part: 'foot', name: riskText('Heel', 'Talón', 'Talon', 'Пятка', 'الكعب', '脚跟'), injuries: ['overuse', 'bruise', 'fracture']}
};

// The figure, in a 200 × 430 box. Each shape belongs to a region from the
// front and from the back (null: drawn but not tappable). A pair is the
// same shape on both sides of the body.
var BODY_SHAPES = [
  {tag: 'ellipse', at: [{cx: 100, cy: 38, rx: 22, ry: 27}], front: 'head', back: 'backOfHead'},
  {tag: 'rect', at: [{x: 90, y: 62, width: 20, height: 18, rx: 5}], front: 'neck', back: 'neck'},
  {tag: 'rect', at: [{x: 44, y: 98, width: 16, height: 58, rx: 8}, {x: 140, y: 98, width: 16, height: 58, rx: 8}], front: null, back: null},
  {tag: 'rect', at: [{x: 42, y: 172, width: 14, height: 54, rx: 7}, {x: 144, y: 172, width: 14, height: 54, rx: 7}], front: null, back: null},
  {tag: 'rect', at: [{x: 72, y: 78, width: 56, height: 72, rx: 14}], front: 'ribs', back: null},
  {tag: 'rect', at: [{x: 75, y: 146, width: 50, height: 42, rx: 10}], front: null, back: 'lowerBack'},
  {tag: 'rect', at: [{x: 73, y: 184, width: 54, height: 32, rx: 12}], front: 'hip', back: null},
  {tag: 'ellipse', at: [{cx: 62, cy: 92, rx: 17, ry: 13}, {cx: 138, cy: 92, rx: 17, ry: 13}], front: 'shoulder', back: 'shoulder'},
  {tag: 'circle', at: [{cx: 52, cy: 164, r: 11}, {cx: 148, cy: 164, r: 11}], front: 'elbow', back: 'elbow'},
  {tag: 'ellipse', at: [{cx: 49, cy: 240, rx: 11, ry: 15}, {cx: 151, cy: 240, rx: 11, ry: 15}], front: 'hand', back: 'hand'},
  {tag: 'rect', at: [{x: 75, y: 212, width: 23, height: 80, rx: 10}, {x: 102, y: 212, width: 23, height: 80, rx: 10}], front: 'thighFront', back: 'thighBack'},
  {tag: 'circle', at: [{cx: 87, cy: 302, r: 13}, {cx: 113, cy: 302, r: 13}], front: 'knee', back: 'knee'},
  {tag: 'rect', at: [{x: 78, y: 314, width: 18, height: 70, rx: 8}, {x: 104, y: 314, width: 18, height: 70, rx: 8}], front: 'shin', back: 'calf'},
  {tag: 'ellipse', at: [{cx: 87, cy: 392, rx: 10, ry: 9}, {cx: 113, cy: 392, rx: 10, ry: 9}], front: 'ankle', back: 'ankle'},
  {tag: 'ellipse', at: [{cx: 83, cy: 412, rx: 14, ry: 8}, {cx: 117, cy: 412, rx: 14, ry: 8}], front: 'foot', back: 'heel'}
];

// The regions that can be tapped from one side, in drawing order.
function bodyRegionsOn(side) {
  return BODY_SHAPES.map(function (shape) { return shape[side]; }).filter(function (id, i, all) { return id && all.indexOf(id) === i; });
}
