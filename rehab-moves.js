// Rehab exercises with a picture, how to do them and a follow-along: a cue
// for each part of a rep ("Lift", "Hold", "Lower slowly"), counted reps and
// sets, and a rest between sets. Rehab moves in triage.js point here with
// `ex`. Like the warm-up, the timer is a plain state object that moves on one
// second per tick, so it can be tested without waiting. Uses riskText from
// risk-check.js.

// The words shown, large, for each part of a rep.
var EXERCISE_CUES = {
  flex: riskText('Pull your toes up', 'Sube los dedos del pie', 'Remonte les orteils', 'Тяни носок на себя', 'اسحب أصابع قدمك للأعلى', '勾脚'),
  point: riskText('Point your toes', 'Estira la punta del pie', 'Pointe le pied', 'Тяни носок от себя', 'مُدّ أصابع قدمك', '绷脚'),
  draw: riskText('Write A to Z with your toes', 'Escribe de la A a la Z con los dedos del pie', 'Écris de A à Z avec tes orteils', 'Пиши пальцами ноги буквы от A до Z', 'اكتب الحروف من A إلى Z بأصابع قدمك', '用脚趾写 A 到 Z'),
  push: riskText('Push against the band', 'Empuja contra la banda', 'Pousse contre l’élastique', 'Тяни против резинки', 'ادفع عكس الشريط', '对着弹力带用力'),
  back: riskText('Slowly back', 'Vuelve despacio', 'Reviens lentement', 'Медленно назад', 'ارجع ببطء', '慢慢回来'),
  stand: riskText('Stand on the injured leg', 'De pie sobre la pierna lesionada', 'Tiens-toi sur la jambe blessée', 'Стой на травмированной ноге', 'قف على الساق المصابة', '受伤的腿单脚站'),
  up: riskText('Lift', 'Sube', 'Monte', 'Поднимай', 'ارفع', '抬起'),
  hold: riskText('Hold', 'Mantén', 'Tiens', 'Держи', 'اثبت', '保持'),
  down: riskText('Lower slowly', 'Baja despacio', 'Redescends lentement', 'Медленно опускай', 'أنزل ببطء', '慢慢放下'),
  tighten: riskText('Tighten your thigh', 'Aprieta el muslo', 'Contracte la cuisse', 'Напряги бедро', 'شُدّ عضلة فخذك', '绷紧大腿'),
  relax: riskText('Relax', 'Relaja', 'Relâche', 'Расслабь', 'استرخِ', '放松'),
  sit: riskText('Hold the sit', 'Mantén la posición', 'Tiens la position', 'Держи положение', 'اثبت في الجلسة', '保持蹲住'),
  stepUp: riskText('Step up', 'Sube al escalón', 'Monte sur la marche', 'Шагни вверх', 'اصعد', '踩上去'),
  stepDown: riskText('Step down slowly', 'Baja despacio', 'Redescends lentement', 'Медленно шагни вниз', 'انزل ببطء', '慢慢下来')
};

// Each exercise: its name, 2–3 steps, one thing to be careful about, words
// for search, a picture (see exercisePicture), and the follow-along:
// `rhythm` is the parts of one rep as [cue, seconds], done `reps` times per
// set, for `sets` sets with `rest` seconds between them. `setNames` names
// each set when the sets differ (the four band directions).
var REHAB_EXERCISES = {
  anklePumps: {
    name: riskText('Ankle pumps', 'Bombeo de tobillo', 'Pompes de cheville', 'Сгибание стопы', 'ضخ الكاحل', '勾脚绷脚'),
    steps: [
      riskText('Lie or sit with your leg straight, the heel resting on the bed.', 'Túmbate o siéntate con la pierna estirada y el talón apoyado en la cama.', 'Allonge-toi ou assieds-toi jambe tendue, le talon posé sur le lit.', 'Ляг или сядь, нога прямая, пятка лежит на кровати.', 'استلقِ أو اجلس وساقك مستقيمة، والكعب على السرير.', '躺着或坐着，腿伸直，脚跟放在床上。'),
      riskText('Pull your toes towards you as far as is comfortable.', 'Lleva los dedos del pie hacia ti hasta donde estés cómodo.', 'Ramène les orteils vers toi aussi loin que c’est confortable.', 'Тяни носок на себя, насколько комфортно.', 'اسحب أصابع قدمك نحوك بقدر ما يريحك.', '脚尖尽量往回勾，到舒服的位置。'),
      riskText('Then point them away. Keep it smooth, like pressing a pedal.', 'Luego estíralos hacia delante. Hazlo suave, como si pisaras un pedal.', 'Puis pointe-les vers l’avant. Reste fluide, comme sur une pédale.', 'Потом тяни носок от себя. Плавно, как будто жмёшь на педаль.', 'ثم مدّها بعيدًا. حرّكها بسلاسة، كأنك تضغط على دواسة.', '再往前绷直。动作要连贯，像踩油门一样。')
    ],
    careful: riskText('Only move where it does not hurt.', 'Muévete solo hasta donde no duela.', 'Ne bouge que là où ça ne fait pas mal.', 'Двигай только в пределах, где не больно.', 'حرّك قدمك فقط في المدى الذي لا يؤلم.', '只在不疼的范围内动。'),
    words: ['勾脚', '绷脚', '踝泵', 'ankle pump', 'ankle pumps', 'foot pumps'],
    rhythm: [['flex', 2], ['point', 2]], reps: 20, sets: 1, rest: 0
  },
  ankleAlphabet: {
    name: riskText('Ankle alphabet', 'Abecedario con el tobillo', 'Alphabet avec la cheville', 'Алфавит стопой', 'كتابة الحروف بالكاحل', '脚趾写字母'),
    steps: [
      riskText('Sit on a chair and lift the injured foot off the floor.', 'Siéntate en una silla y levanta el pie lesionado del suelo.', 'Assieds-toi sur une chaise et soulève le pied blessé du sol.', 'Сядь на стул и подними травмированную ногу над полом.', 'اجلس على كرسي وارفع القدم المصابة عن الأرض.', '坐在椅子上，受伤的脚离开地面。'),
      riskText('Using your big toe as a pen, write the letters A to Z in the air.', 'Usa el dedo gordo como un lápiz y escribe en el aire de la A a la Z.', 'Avec le gros orteil comme stylo, écris les lettres de A à Z dans l’air.', 'Большим пальцем, как ручкой, напиши в воздухе буквы от A до Z.', 'استخدم إصبع قدمك الكبير كقلم، واكتب الحروف من A إلى Z في الهواء.', '把大脚趾当笔，在空中写 A 到 Z。'),
      riskText('Move only the ankle, not the whole leg.', 'Mueve solo el tobillo, no toda la pierna.', 'Bouge seulement la cheville, pas toute la jambe.', 'Двигай только стопой, не всей ногой.', 'حرّك الكاحل فقط، لا الساق كلها.', '只动脚踝，整条腿不要跟着动。')
    ],
    careful: riskText('Make the letters smaller if a direction hurts.', 'Haz las letras más pequeñas si alguna dirección duele.', 'Fais des lettres plus petites si une direction fait mal.', 'Если в какую-то сторону больно, пиши буквы меньше.', 'اجعل الحروف أصغر إذا كان أحد الاتجاهات يؤلم.', '哪个方向疼，字母就写小一点。'),
    words: ['写字母', '脚趾写字', 'alphabet', 'ankle alphabet', 'abecedario'],
    rhythm: [['draw', 90]], reps: 1, sets: 1, rest: 0
  },
  bandAnkle: {
    name: riskText('Resistance band for the ankle', 'Banda elástica para el tobillo', 'Élastique pour la cheville', 'Резинка для голеностопа', 'شريط المقاومة للكاحل', '弹力带练脚踝'),
    steps: [
      riskText('Sit with your leg straight. Loop a band around the front of your foot.', 'Siéntate con la pierna estirada. Pasa una banda por la parte delantera del pie.', 'Assieds-toi jambe tendue. Passe un élastique autour de l’avant du pied.', 'Сядь, нога прямая. Накинь резинку на переднюю часть стопы.', 'اجلس وساقك مستقيمة. لُفّ الشريط حول مقدمة قدمك.', '坐着把腿伸直，弹力带套在前脚掌上。'),
      riskText('Push the foot down against the band, then back. Then up, in and out: one set for each direction.', 'Empuja el pie hacia abajo contra la banda y vuelve. Luego hacia arriba, adentro y afuera: una serie por dirección.', 'Pousse le pied vers le bas contre l’élastique, puis reviens. Ensuite vers le haut, l’intérieur et l’extérieur : une série par direction.', 'Дави стопой вниз против резинки и возвращайся. Потом вверх, внутрь и наружу: по подходу в каждую сторону.', 'ادفع القدم للأسفل عكس الشريط ثم ارجع. ثم للأعلى وللداخل وللخارج: مجموعة لكل اتجاه.', '脚往下推，再慢慢回来。然后往上、往里、往外，每个方向一组。'),
      riskText('For up, in and out, tie the band to a table leg or ask someone to hold it.', 'Para arriba, adentro y afuera, ata la banda a la pata de una mesa o pide a alguien que la sujete.', 'Pour le haut, l’intérieur et l’extérieur, attache l’élastique à un pied de table ou demande à quelqu’un de le tenir.', 'Для движений вверх, внутрь и наружу привяжи резинку к ножке стола или попроси кого-нибудь подержать.', 'لاتجاهات الأعلى والداخل والخارج، اربط الشريط بساق طاولة أو اطلب من أحد أن يمسكه.', '往上、往里、往外时，把弹力带绑在桌腿上，或者请人帮你拉着。')
    ],
    careful: riskText('Move slowly on the way back, too.', 'Vuelve despacio también.', 'Reviens lentement, toi aussi.', 'Возвращай стопу тоже медленно.', 'ارجع ببطء أيضًا.', '回来的时候也要慢。'),
    words: ['弹力带', '阻力带', 'band', 'resistance band', 'theraband', 'banda elástica', 'élastique', 'резинка'],
    rhythm: [['push', 2], ['back', 2]], reps: 15, sets: 4, rest: 15,
    setNames: [
      riskText('down', 'hacia abajo', 'vers le bas', 'вниз', 'للأسفل', '往下'),
      riskText('up', 'hacia arriba', 'vers le haut', 'вверх', 'للأعلى', '往上'),
      riskText('in', 'hacia adentro', 'vers l’intérieur', 'внутрь', 'للداخل', '往里'),
      riskText('out', 'hacia afuera', 'vers l’extérieur', 'наружу', 'للخارج', '往外')
    ]
  },
  singleLegStand: {
    name: riskText('Single-leg stand', 'Equilibrio sobre una pierna', 'Équilibre sur une jambe', 'Стойка на одной ноге', 'الوقوف على ساق واحدة', '单脚站'),
    steps: [
      riskText('Stand next to a wall or a chair, in case you need to hold on.', 'Ponte junto a una pared o una silla, por si necesitas agarrarte.', 'Mets-toi près d’un mur ou d’une chaise, au cas où tu aurais besoin de te tenir.', 'Встань рядом со стеной или стулом, чтобы было за что держаться.', 'قف بجانب حائط أو كرسي، تحسّبًا إذا احتجت إلى الإمساك به.', '站在墙或椅子旁边，需要时可以扶一下。'),
      riskText('Lift the other foot and stand on the injured leg, knee soft.', 'Levanta el otro pie y apóyate en la pierna lesionada, con la rodilla un poco flexionada.', 'Lève l’autre pied et tiens-toi sur la jambe blessée, genou légèrement fléchi.', 'Подними другую ногу и стой на травмированной, колено чуть согнуто.', 'ارفع القدم الأخرى وقف على الساق المصابة، مع ثني الركبة قليلًا.', '抬起另一只脚，用受伤的腿站着，膝盖微微弯。'),
      riskText('When it gets easy, close your eyes or stand on a pillow.', 'Cuando sea fácil, cierra los ojos o ponte sobre un cojín.', 'Quand c’est facile, ferme les yeux ou tiens-toi sur un coussin.', 'Когда станет легко, закрой глаза или встань на подушку.', 'عندما يصبح الأمر سهلًا، أغمض عينيك أو قف على وسادة.', '觉得容易了，就闭上眼睛，或者站在枕头上。')
    ],
    careful: riskText('Hold on as soon as you wobble; falling is the risk here.', 'Agárrate en cuanto te tambalees; el riesgo aquí es caerte.', 'Tiens-toi dès que tu vacilles : le risque, c’est de tomber.', 'Держись, как только начнёшь шататься: главное здесь — не упасть.', 'أمسك بشيء فور أن تهتز؛ الخطر هنا هو السقوط.', '一晃就扶住，这个动作最怕摔倒。'),
    words: ['单脚站', '单腿站', '平衡', 'balance', 'single leg', 'one leg', 'equilibrio', 'équilibre', 'равновесие'],
    rhythm: [['stand', 30]], reps: 1, sets: 3, rest: 15
  },
  heelRaises: {
    name: riskText('Heel raises', 'Elevaciones de talones', 'Montées sur la pointe des pieds', 'Подъёмы на носки', 'رفع الكعبين', '提踵'),
    steps: [
      riskText('Stand with your feet hip-width apart, holding a chair or a wall.', 'De pie con los pies separados al ancho de la cadera, sujetándote a una silla o pared.', 'Debout, pieds écartés de la largeur des hanches, en te tenant à une chaise ou au mur.', 'Встань, стопы на ширине таза, держись за стул или стену.', 'قف وقدماك بعرض الوركين، وأمسك بكرسي أو حائط.', '双脚与髋同宽站好，手扶椅子或墙。'),
      riskText('Rise onto your toes as high as you can.', 'Sube sobre las puntas de los pies lo más alto que puedas.', 'Monte sur la pointe des pieds aussi haut que possible.', 'Поднимись на носки как можно выше.', 'ارتفع على أطراف أصابعك قدر ما تستطيع.', '踮起脚尖，尽量抬高。'),
      riskText('Lower your heels slowly, counting to two.', 'Baja los talones despacio, contando hasta dos.', 'Redescends les talons lentement, en comptant jusqu’à deux.', 'Медленно опусти пятки на счёт два.', 'أنزل كعبيك ببطء وأنت تعد إلى اثنين.', '数两下，慢慢放下脚跟。')
    ],
    careful: riskText('Keep your weight over the big toe, not rolling out.', 'Mantén el peso sobre el dedo gordo, sin que el pie se vaya hacia fuera.', 'Garde le poids sur le gros orteil, sans rouler vers l’extérieur.', 'Держи вес над большим пальцем, не заваливай стопу наружу.', 'أبقِ وزنك فوق الإصبع الكبير، ولا تَمِل للخارج.', '重心放在大脚趾上，脚不要往外翻。'),
    words: ['提踵', '踮脚', '踮脚尖', '小腿', 'calf raise', 'calf raises', 'heel raise', 'heel raises', 'talones', 'pointe des pieds', 'носки'],
    rhythm: [['up', 2], ['hold', 1], ['down', 2]], reps: 15, sets: 3, rest: 30
  },
  quadSets: {
    name: riskText('Quad sets', 'Contracciones del cuádriceps', 'Contractions du quadriceps', 'Напряжение квадрицепса', 'شدّ عضلة الفخذ', '股四头肌收缩'),
    steps: [
      riskText('Lie or sit with the injured leg straight. A rolled towel under the knee helps.', 'Túmbate o siéntate con la pierna lesionada estirada. Ayuda poner una toalla enrollada bajo la rodilla.', 'Allonge-toi ou assieds-toi, jambe blessée tendue. Une serviette roulée sous le genou aide.', 'Ляг или сядь, травмированная нога прямая. Под колено можно положить свёрнутое полотенце.', 'استلقِ أو اجلس والساق المصابة مستقيمة. منشفة ملفوفة تحت الركبة تساعد.', '躺着或坐着，受伤的腿伸直。膝盖下面可以垫一条卷起来的毛巾。'),
      riskText('Tighten the front of your thigh and press the back of the knee down into the towel.', 'Aprieta la parte delantera del muslo y empuja la parte de atrás de la rodilla contra la toalla.', 'Contracte l’avant de la cuisse et appuie l’arrière du genou contre la serviette.', 'Напряги переднюю поверхность бедра и прижми заднюю часть колена к полотенцу.', 'شُدّ مقدمة فخذك واضغط خلف الركبة نحو المنشفة.', '绷紧大腿前侧，膝盖后面往下压毛巾。'),
      riskText('Hold for 5 seconds, then relax.', 'Mantén 5 segundos y relaja.', 'Tiens 5 secondes, puis relâche.', 'Держи 5 секунд, потом расслабь.', 'اثبت 5 ثوانٍ ثم استرخِ.', '保持 5 秒，然后放松。')
    ],
    careful: riskText('Breathe normally; do not hold your breath.', 'Respira con normalidad; no aguantes la respiración.', 'Respire normalement, ne bloque pas ta respiration.', 'Дыши спокойно, не задерживай дыхание.', 'تنفّس بشكل طبيعي؛ لا تحبس أنفاسك.', '正常呼吸，不要憋气。'),
    words: ['股四头肌', '绷紧大腿', '大腿前侧', 'quad', 'quads', 'quad set', 'quad sets', 'thigh', 'cuádriceps', 'quadriceps', 'квадрицепс'],
    rhythm: [['tighten', 5], ['relax', 3]], reps: 20, sets: 1, rest: 0
  },
  straightLegRaise: {
    name: riskText('Straight leg raise', 'Elevación de pierna estirada', 'Élévation jambe tendue', 'Подъём прямой ноги', 'رفع الساق المستقيمة', '直腿抬高'),
    steps: [
      riskText('Lie on your back. Bend the good knee with the foot flat on the floor.', 'Túmbate boca arriba. Dobla la rodilla sana con el pie apoyado en el suelo.', 'Allonge-toi sur le dos. Plie le genou valide, pied à plat au sol.', 'Ляг на спину. Согни здоровую ногу, стопа стоит на полу.', 'استلقِ على ظهرك. اثنِ الركبة السليمة والقدم مسطحة على الأرض.', '平躺，没受伤的腿弯曲，脚踩在地上。'),
      riskText('Tighten the injured thigh so the knee is fully straight.', 'Aprieta el muslo lesionado para que la rodilla quede totalmente estirada.', 'Contracte la cuisse blessée pour que le genou soit bien tendu.', 'Напряги бедро травмированной ноги, чтобы колено было полностью прямым.', 'شُدّ فخذ الساق المصابة حتى تستقيم الركبة تمامًا.', '受伤的腿绷紧大腿，膝盖完全伸直。'),
      riskText('Lift it to the height of the other knee, hold for 2 seconds, lower slowly.', 'Súbela hasta la altura de la otra rodilla, mantén 2 segundos y baja despacio.', 'Monte-la jusqu’à la hauteur de l’autre genou, tiens 2 secondes, redescends lentement.', 'Подними её до уровня другого колена, задержи на 2 секунды, медленно опусти.', 'ارفعها إلى ارتفاع الركبة الأخرى، اثبت ثانيتين، ثم أنزلها ببطء.', '抬到另一侧膝盖的高度，停 2 秒，慢慢放下。')
    ],
    careful: riskText('If the knee bends as you lift, tighten the thigh first and lift less high.', 'Si la rodilla se dobla al subir, aprieta primero el muslo y sube menos.', 'Si le genou se plie en montant, contracte d’abord la cuisse et monte moins haut.', 'Если колено сгибается при подъёме, сначала напряги бедро и поднимай ниже.', 'إذا انثنت الركبة أثناء الرفع، فشُدّ الفخذ أولًا وارفع أقل.', '抬的时候膝盖弯了，就先绷紧大腿，抬低一点。'),
    words: ['直腿抬高', '抬腿', 'straight leg raise', 'leg raise', 'slr', 'elevación de pierna', 'подъём ноги'],
    rhythm: [['up', 2], ['hold', 2], ['down', 2]], reps: 10, sets: 3, rest: 30
  },
  gluteBridge: {
    name: riskText('Glute bridge', 'Puente de glúteo', 'Pont fessier', 'Ягодичный мостик', 'جسر الأرداف', '臀桥'),
    steps: [
      riskText('Lie on your back, knees bent, feet flat and hip-width apart.', 'Túmbate boca arriba, rodillas dobladas, pies apoyados y separados al ancho de la cadera.', 'Allonge-toi sur le dos, genoux pliés, pieds à plat écartés de la largeur des hanches.', 'Ляг на спину, колени согнуты, стопы на полу на ширине таза.', 'استلقِ على ظهرك، الركبتان مثنيتان، والقدمان مسطحتان بعرض الوركين.', '平躺，膝盖弯曲，双脚踩地，与髋同宽。'),
      riskText('Squeeze your bottom and lift your hips until your body is a straight line from shoulders to knees.', 'Aprieta los glúteos y sube la cadera hasta que el cuerpo forme una línea recta de los hombros a las rodillas.', 'Serre les fessiers et monte le bassin jusqu’à former une ligne droite des épaules aux genoux.', 'Сожми ягодицы и подними таз, чтобы тело стало прямой линией от плеч до колен.', 'اشدد أردافك وارفع وركيك حتى يصبح جسمك خطًا مستقيمًا من الكتفين إلى الركبتين.', '夹紧臀部，把屁股抬起来，让肩膀到膝盖成一条直线。'),
      riskText('Hold for 2 seconds and lower slowly.', 'Mantén 2 segundos y baja despacio.', 'Tiens 2 secondes et redescends lentement.', 'Задержись на 2 секунды и медленно опустись.', 'اثبت ثانيتين ثم انزل ببطء.', '停 2 秒，慢慢放下。')
    ],
    careful: riskText('Push through your heels and keep your lower back from arching.', 'Empuja con los talones y no arquees la zona lumbar.', 'Pousse dans les talons et ne creuse pas le bas du dos.', 'Упирайся пятками и не прогибай поясницу.', 'ادفع بكعبيك ولا تقوّس أسفل ظهرك.', '用脚跟发力，腰不要往上拱。'),
    words: ['臀桥', '桥式', '屁股', 'bridge', 'glute bridge', 'hip lift', 'puente', 'pont', 'мостик'],
    rhythm: [['up', 2], ['hold', 2], ['down', 2]], reps: 10, sets: 3, rest: 30
  },
  sideLegRaise: {
    name: riskText('Side-lying leg raise', 'Elevación lateral de pierna', 'Élévation latérale de la jambe', 'Подъём ноги лёжа на боку', 'رفع الساق على الجنب', '侧躺抬腿'),
    steps: [
      riskText('Lie on your good side, the injured leg on top. Bend the bottom knee for balance.', 'Túmbate sobre el lado sano, con la pierna lesionada encima. Dobla la rodilla de abajo para estabilizarte.', 'Allonge-toi sur le côté valide, jambe blessée au-dessus. Plie le genou du dessous pour l’équilibre.', 'Ляг на здоровый бок, травмированная нога сверху. Нижнюю ногу согни для устойчивости.', 'استلقِ على جانبك السليم والساق المصابة في الأعلى. اثنِ الركبة السفلى للتوازن.', '向没受伤的一侧躺，受伤的腿在上面。下面的腿弯一点，帮助稳住。'),
      riskText('Keep the top leg straight, toes facing forward, and lift it about a hand’s width above your hip.', 'Mantén la pierna de arriba estirada, con los dedos hacia delante, y súbela un palmo por encima de la cadera.', 'Garde la jambe du dessus tendue, orteils vers l’avant, et monte-la d’environ une main au-dessus de la hanche.', 'Верхнюю ногу держи прямой, носок вперёд, и подними её примерно на ладонь выше бедра.', 'أبقِ الساق العليا مستقيمة وأصابع القدم للأمام، وارفعها نحو شبر فوق الورك.', '上面的腿伸直，脚尖朝前，抬到比髋部高一个手掌左右。'),
      riskText('Lower slowly.', 'Baja despacio.', 'Redescends lentement.', 'Медленно опусти.', 'أنزلها ببطء.', '慢慢放下。')
    ],
    careful: riskText('Do not roll backwards; the leg goes up beside you, not in front.', 'No te inclines hacia atrás; la pierna sube a tu lado, no por delante.', 'Ne bascule pas en arrière : la jambe monte sur le côté, pas devant.', 'Не заваливайся назад: нога поднимается сбоку, а не вперёд.', 'لا تَمِل للخلف؛ ترتفع الساق بجانبك وليس أمامك.', '身体不要往后倒，腿往侧面抬，不是往前抬。'),
    words: ['侧躺抬腿', '侧抬腿', '髋', 'side leg raise', 'side-lying', 'hip abduction', 'elevación lateral', 'élévation latérale'],
    rhythm: [['up', 2], ['hold', 1], ['down', 2]], reps: 10, sets: 3, rest: 30
  },
  wallSit: {
    name: riskText('Wall sit', 'Sentadilla en la pared', 'Chaise contre le mur', 'Стульчик у стены', 'الجلوس على الحائط', '靠墙静蹲'),
    steps: [
      riskText('Stand with your back against a wall, feet a step forward.', 'Apoya la espalda en una pared, con los pies un paso por delante.', 'Dos contre un mur, pieds un pas en avant.', 'Встань спиной к стене, стопы на шаг вперёд.', 'قف وظهرك على الحائط، وقدماك متقدمتان خطوة.', '背靠墙站好，脚往前迈一步。'),
      riskText('Slide down until your knees are bent about halfway; go lower as it gets easier.', 'Deslízate hacia abajo hasta doblar las rodillas a medias; baja más cuando sea más fácil.', 'Glisse vers le bas jusqu’à plier les genoux à moitié ; descends plus bas quand ça devient facile.', 'Сползи вниз, чтобы колени согнулись примерно наполовину; когда станет легче, опускайся ниже.', 'انزلق للأسفل حتى تنثني ركبتاك إلى النصف تقريبًا؛ انزل أكثر كلما أصبح أسهل.', '沿着墙往下滑，膝盖弯到一半左右。越来越轻松了再蹲低一点。'),
      riskText('Hold, keeping your knees over your toes.', 'Mantén la posición, con las rodillas encima de los pies.', 'Tiens, genoux au-dessus des orteils.', 'Держи положение, колени над стопами.', 'اثبت، وركبتاك فوق أصابع قدميك.', '保持住，膝盖对着脚尖的方向。')
    ],
    careful: riskText('Stop if the kneecap hurts; do not go lower than is comfortable.', 'Para si duele la rótula; no bajes más de lo cómodo.', 'Arrête si la rotule fait mal ; ne descends pas plus bas que ce qui est confortable.', 'Остановись, если болит надколенник; не опускайся ниже, чем комфортно.', 'توقف إذا آلمتك الرضفة؛ لا تنزل أكثر مما يريحك.', '髌骨疼就停下，不要蹲得比舒服的位置更低。'),
    words: ['靠墙静蹲', '静蹲', '靠墙蹲', 'wall sit', 'wall squat', 'sentadilla', 'chaise', 'стульчик'],
    rhythm: [['sit', 20]], reps: 1, sets: 3, rest: 30
  },
  stepUps: {
    name: riskText('Step-ups', 'Subir al escalón', 'Montées de marche', 'Шаги на ступеньку', 'الصعود على الدرجة', '上台阶'),
    steps: [
      riskText('Stand facing a low step, holding a rail or a wall.', 'Ponte frente a un escalón bajo, sujetándote a una barandilla o pared.', 'Mets-toi face à une marche basse, en te tenant à une rampe ou au mur.', 'Встань лицом к невысокой ступеньке, держись за перила или стену.', 'قف أمام درجة منخفضة، وأمسك بالدرابزين أو الحائط.', '面对一级低台阶站好，扶着扶手或墙。'),
      riskText('Put the injured foot on the step and push up through that heel until the leg is straight.', 'Pon el pie lesionado en el escalón y empuja con ese talón hasta estirar la pierna.', 'Pose le pied blessé sur la marche et pousse dans ce talon jusqu’à tendre la jambe.', 'Поставь травмированную ногу на ступеньку и поднимись, упираясь пяткой, пока нога не выпрямится.', 'ضع القدم المصابة على الدرجة وادفع بكعبها حتى تستقيم الساق.', '受伤的脚踩上台阶，用这只脚的脚跟发力，站到腿伸直。'),
      riskText('Step down slowly with the other foot.', 'Baja despacio con el otro pie.', 'Redescends lentement avec l’autre pied.', 'Медленно опустись другой ногой.', 'انزل ببطء بالقدم الأخرى.', '另一只脚慢慢下来。')
    ],
    careful: riskText('Keep the knee in line with your toes; do not let it cave in.', 'Mantén la rodilla alineada con los dedos del pie; que no se vaya hacia dentro.', 'Garde le genou aligné avec les orteils ; ne le laisse pas rentrer vers l’intérieur.', 'Держи колено над пальцами стопы, не заваливай его внутрь.', 'أبقِ الركبة على خط أصابع القدم؛ لا تدعها تميل للداخل.', '膝盖对着脚尖，不要往里扣。'),
    words: ['上台阶', '台阶', '踏步', 'step up', 'step-up', 'step-ups', 'stairs', 'escalón', 'marche', 'ступенька'],
    rhythm: [['stepUp', 2], ['stepDown', 2]], reps: 10, sets: 3, rest: 30
  }
};

function rehabExercise(id) {
  return REHAB_EXERCISES[id] || null;
}

// The exercises a rehab move or stage points to, without repeats.
function exercisesOfMove(move) {
  return (move.ex || []).filter(rehabExercise);
}

function exercisesOfStage(stage) {
  var ids = [];
  stage.moves.forEach(function (move) {
    exercisesOfMove(move).forEach(function (id) { if (ids.indexOf(id) < 0) ids.push(id); });
  });
  return ids;
}

// "Hold" exercises have one part per rep and one rep per set.
function isHoldExercise(exercise) {
  return exercise.rhythm.length === 1 && exercise.reps === 1;
}

// ---- Follow-along timer ----
// {ex, set, rep, part, left, resting, paused, done}. set and rep count from 1;
// part is the index in the rhythm.

function exerciseStart(id) {
  var exercise = rehabExercise(id);
  return {ex: id, set: 1, rep: 1, part: 0, left: exercise.rhythm[0][1], resting: false, paused: false, done: false};
}

function exerciseState(timer, changes) {
  return Object.assign({}, timer, changes);
}

// The start of set `set`, or done after the last.
function exerciseSetStart(timer, set) {
  var exercise = rehabExercise(timer.ex);
  if (set > exercise.sets) return exerciseState(timer, {left: 0, resting: false, done: true});
  return exerciseState(timer, {set: set, rep: 1, part: 0, left: exercise.rhythm[0][1], resting: false});
}

// After the last rep of a set: a rest, or straight on when there is none.
function exerciseSetEnd(timer) {
  var exercise = rehabExercise(timer.ex);
  if (timer.set < exercise.sets && exercise.rest > 0) return exerciseState(timer, {left: exercise.rest, resting: true});
  return exerciseSetStart(timer, timer.set + 1);
}

// The next part of the rep, the next rep, or the end of the set.
function exerciseNext(timer) {
  var exercise = rehabExercise(timer.ex);
  if (timer.resting) return exerciseSetStart(timer, timer.set + 1);
  if (timer.part + 1 < exercise.rhythm.length) {
    return exerciseState(timer, {part: timer.part + 1, left: exercise.rhythm[timer.part + 1][1]});
  }
  if (timer.rep < exercise.reps) return exerciseState(timer, {rep: timer.rep + 1, part: 0, left: exercise.rhythm[0][1]});
  return exerciseSetEnd(timer);
}

// One second passes. A paused or finished timer stays as it is.
function exerciseTick(timer) {
  if (timer.paused || timer.done) return timer;
  if (timer.left > 1) return exerciseState(timer, {left: timer.left - 1});
  return exerciseNext(timer);
}

// Skipping ends a rest early, or the rest of the set.
function exerciseSkip(timer) {
  if (timer.done) return timer;
  if (timer.resting) return exerciseSetStart(timer, timer.set + 1);
  return exerciseSetEnd(timer);
}

function exerciseTogglePause(timer) {
  if (timer.done) return timer;
  return exerciseState(timer, {paused: !timer.paused});
}

// The cue on screen: the part of the rep, or null while resting.
function exerciseCue(timer) {
  if (timer.resting || timer.done) return null;
  return EXERCISE_CUES[rehabExercise(timer.ex).rhythm[timer.part][0]];
}

// ---- Pictures ----
// Simple line drawings, 160 × 100 (some cropped, see below), floor at
// y = 92. Each shape is [kind, ...]: 'head' [cx, cy], 'body' and 'prop'
// (floor, wall, chair, band) a path, 'ghost' a path for where the moving part
// starts, 'trace' a path the toes follow, and 'arrow' [path, tip x, tip y,
// from x, from y] where "from" sets the direction of the arrowhead.
var EXERCISE_PICTURES = {
  anklePumps: [['head', 16, 80], ['body', 'M23 84L76 86M36 85L62 88M76 86L128 86M128 86L132 74'],
    ['ghost', 'M128 86L140 90'], ['arrow', 'M143 84Q145 74 137 70', 137, 70, 145, 74]],
  ankleAlphabet: [['prop', 'M30 92V48M30 68H70M66 68V92'], ['head', 46, 22], ['body', 'M46 29V66M46 38L60 56M46 66H82M82 66L118 72M118 72L122 62'],
    ['trace', 'M126 48c3-10 8 10 12 0s7-10 10 0 7 10 10 0']],
  bandAnkle: [['head', 22, 44], ['body', 'M24 51L36 86M28 60L70 76M36 86H120M120 86L124 74'], ['prop', 'M70 76Q98 64 125 72'],
    ['ghost', 'M120 86L131 90'], ['arrow', 'M140 78V62', 140, 62, 140, 78]],
  singleLegStand: [['head', 80, 14], ['body', 'M80 21V54M80 30L64 44M80 30L96 44M80 54V90M80 90H90M80 54L88 72L102 66']],
  heelRaises: [['prop', 'M106 36V92M106 60H128M128 60V92'], ['head', 70, 10], ['body', 'M70 17V50M70 26L106 38M70 26L64 46M70 50V80M70 80L80 90'],
    ['ghost', 'M64 90H82'], ['arrow', 'M46 68V48', 46, 48, 46, 68]],
  quadSets: [['head', 16, 80], ['body', 'M23 84L76 86M36 85L62 88M76 86L130 86M130 86L133 76'], ['prop', 'M96 90H116'],
    ['arrow', 'M106 66V80', 106, 80, 106, 66]],
  straightLegRaise: [['head', 16, 80], ['body', 'M23 84L72 86M34 85L58 88M72 86L94 68L106 90M106 90H114M72 86L124 64M124 64L120 55'],
    ['ghost', 'M72 86L128 88'], ['arrow', 'M136 84Q142 72 132 62', 132, 62, 142, 72]],
  gluteBridge: [['head', 16, 82], ['body', 'M23 86L70 64M30 88L58 90M70 64L98 58M98 58L104 90M104 90H114'],
    ['ghost', 'M23 86L66 88M66 88L98 58'], ['arrow', 'M54 86V72', 54, 72, 54, 86]],
  sideLegRaise: [['head', 16, 72], ['body', 'M23 78L76 82M24 80L14 90M76 82L130 86M130 86L134 80M76 82L126 58'],
    ['ghost', 'M76 82L130 81'], ['arrow', 'M138 76Q144 64 134 56', 134, 56, 144, 64]],
  wallSit: [['prop', 'M36 6V92'], ['head', 47, 24], ['body', 'M44 31V64M44 40L62 54M44 64H80M80 64V90M80 90H90']],
  stepUps: [['prop', 'M84 92V72H134V92'], ['head', 70, 10], ['body', 'M70 17L72 50M70 26L62 44M70 26L80 42M72 50L96 56L96 72M96 72H106M72 50L66 70L62 90M62 90H72'],
    ['arrow', 'M122 62V42', 122, 42, 122, 62]]
};

// Pictures of someone lying down leave out the empty top, so they draw larger.
var EXERCISE_PICTURE_TOPS = {anklePumps: 44, quadSets: 44, straightLegRaise: 44, gluteBridge: 44, sideLegRaise: 44, bandAnkle: 32};

// The arrowhead: two short lines back from the tip.
function arrowHead(tipX, tipY, fromX, fromY) {
  var dx = tipX - fromX;
  var dy = tipY - fromY;
  var length = Math.sqrt(dx * dx + dy * dy) || 1;
  var ux = dx / length;
  var uy = dy / length;
  function point(side) {
    return Math.round(tipX - 7 * ux + side * 4 * uy) + ' ' + Math.round(tipY - 7 * uy - side * 4 * ux);
  }
  return 'M' + point(1) + 'L' + tipX + ' ' + tipY + 'L' + point(-1);
}

// SVG markup for an exercise, styled by the page (classes b, p, g, t, a).
function exercisePicture(id) {
  var shapes = (EXERCISE_PICTURES[id] || []).map(function (shape) {
    if (shape[0] === 'head') return '<circle class="b" cx="' + shape[1] + '" cy="' + shape[2] + '" r="6"/>';
    if (shape[0] === 'arrow') return '<path class="a" d="' + shape[1] + arrowHead(shape[2], shape[3], shape[4], shape[5]) + '"/>';
    var kind = {body: 'b', prop: 'p', ghost: 'g', trace: 't'}[shape[0]];
    return '<path class="' + kind + '" d="' + shape[1] + '"/>';
  });
  var top = EXERCISE_PICTURE_TOPS[id] || 0;
  return '<svg viewBox="0 ' + top + ' 160 ' + (100 - top) + '" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path class="p" d="M4 92H156"/>' + shapes.join('') + '</svg>';
}
