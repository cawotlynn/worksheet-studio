import type { Sample } from './types.js'

export const additionalMathematics: Sample = {
  languages: ['en', 'zh'],
  grade: 'Form 4',
  topic: 'Quadratic Functions',
  title: ['Quadratic Functions', '二次函数'],
  learningObjectives: [
    ['Use the discriminant to describe the roots of a quadratic equation.', '用判别式判断二次方程根的性质。'],
    ['Solve quadratic equations and inequalities.', '解二次方程和二次不等式。'],
    ['Complete the square to find a maximum or minimum point.', '用配方法求最大值点或最小值点。'],
  ],
  lessonSummary: [
    'For ax² + bx + c = 0, the discriminant is b² − 4ac. If it is positive there are two different real roots, if it is zero there are two equal real roots, and if it is negative there are no real roots. Writing f(x) as a(x − h)² + k shows the turning point (h, k), which is a minimum when a > 0 and a maximum when a < 0.',
    '对于 ax² + bx + c = 0，判别式是 b² − 4ac。判别式大于零时有两个不同的实根，等于零时有两个相等的实根，小于零时没有实根。把 f(x) 写成 a(x − h)² + k，就能看出转折点 (h, k)：a > 0 时是最小值点，a < 0 时是最大值点。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['Find the discriminant of x² − 5x + 6 = 0.', '求 x² − 5x + 6 = 0 的判别式。'], options: ['−1', '1', '25', '49'], answer: '1', hint: ['Use b² − 4ac with a = 1, b = −5 and c = 6.', '用 b² − 4ac，其中 a = 1，b = −5，c = 6。'], explanation: ['b² − 4ac = (−5)² − 4(1)(6) = 25 − 24 = 1.', 'b² − 4ac = (−5)² − 4(1)(6) = 25 − 24 = 1。'] },
    { type: 'true_false', prompt: ['The equation x² + 4x + 4 = 0 has two equal real roots.', '方程 x² + 4x + 4 = 0 有两个相等的实根。'], answer: ['True', '对'], hint: ['What is the discriminant?', '判别式是多少？'], explanation: ['b² − 4ac = 16 − 16 = 0, so the roots are equal. Both are x = −2.', 'b² − 4ac = 16 − 16 = 0，所以两根相等，都是 x = −2。'] },
    { type: 'short_answer', prompt: ['Solve x² − 6x + 4 = 0. Give your answers in surd form.', '解 x² − 6x + 4 = 0，答案以根式表示。'], answer: 'x = 3 + √5, x = 3 − √5', hint: ['Use the quadratic formula, then simplify √20.', '用求根公式，再化简 √20。'], explanation: ['x = (6 ± √(36 − 16)) / 2 = (6 ± √20) / 2. Since √20 = 2√5, x = 3 ± √5.', 'x = (6 ± √(36 − 16)) / 2 = (6 ± √20) / 2。因为 √20 = 2√5，所以 x = 3 ± √5。'] },
    { type: 'long_answer', prompt: ['The equation x² + kx + 9 = 0 has two equal real roots. Find the possible values of k.', '方程 x² + kx + 9 = 0 有两个相等的实根。求 k 的可能值。'], answer: 'k = 6, k = −6', hint: ['Set the discriminant equal to zero.', '令判别式等于零。'], explanation: ['For equal roots, k² − 4(1)(9) = 0. So k² = 36 and k = ±6.', '两根相等时，k² − 4(1)(9) = 0，所以 k² = 36，k = ±6。'] },
    { type: 'long_answer', prompt: ['Express f(x) = x² − 6x + 11 in the form (x − h)² + k. State the minimum point.', '把 f(x) = x² − 6x + 11 写成 (x − h)² + k 的形式，并写出最小值点。'], answer: ['f(x) = (x − 3)² + 2, minimum point (3, 2)', 'f(x) = (x − 3)² + 2，最小值点是 (3, 2)'], hint: ['Halve the coefficient of x, then square it.', '把 x 的系数除以 2，再平方。'], explanation: ['x² − 6x + 11 = (x − 3)² − 9 + 11 = (x − 3)² + 2. Since a > 0, the minimum point is (3, 2).', 'x² − 6x + 11 = (x − 3)² − 9 + 11 = (x − 3)² + 2。因为 a > 0，最小值点是 (3, 2)。'] },
    { type: 'long_answer', prompt: ['Find the range of values of x for which 2x² − 5x − 3 < 0.', '求满足 2x² − 5x − 3 < 0 的 x 值范围。'], answer: '−1/2 < x < 3', hint: ['Factorise first, then sketch the graph.', '先因式分解，再画草图。'], explanation: ['2x² − 5x − 3 = (2x + 1)(x − 3), so the graph meets the x-axis at x = −1/2 and x = 3. The curve opens upwards, so it is below the axis between these values.', '2x² − 5x − 3 = (2x + 1)(x − 3)，图像与 x 轴相交于 x = −1/2 和 x = 3。曲线开口向上，所以在这两个值之间位于 x 轴下方。'] },
    { type: 'long_answer', prompt: ['One root of x² − px + 12 = 0 is three times the other root, and p > 0. Find the value of p.', '方程 x² − px + 12 = 0 的一个根是另一个根的三倍，且 p > 0。求 p 的值。'], answer: 'p = 8', hint: ['Call the roots α and 3α. Use their sum and product.', '设两根为 α 和 3α，利用两根之和与两根之积。'], explanation: ['Product of roots: 3α² = 12, so α = ±2. Sum of roots: p = 4α. Since p > 0, α = 2 and p = 8.', '两根之积：3α² = 12，所以 α = ±2。两根之和：p = 4α。因为 p > 0，α = 2，p = 8。'] },
    { type: 'long_answer', prompt: ['A ball is thrown upwards. Its height in metres after t seconds is h = −5t² + 20t + 1. Find its maximum height and the time it takes to reach it.', '一个球向上抛出，t 秒后的高度（米）是 h = −5t² + 20t + 1。求球的最大高度和到达该高度所需的时间。'], answer: ['Maximum height 21 m, after 2 s', '最大高度 21 m，需时 2 s'], hint: ['Complete the square after taking out −5.', '先提出 −5，再配方。'], explanation: ['h = −5(t² − 4t) + 1 = −5(t − 2)² + 20 + 1 = −5(t − 2)² + 21. The maximum is 21 m when t = 2 s.', 'h = −5(t² − 4t) + 1 = −5(t − 2)² + 20 + 1 = −5(t − 2)² + 21。当 t = 2 s 时，最大高度是 21 m。'] },
  ],
}

export const physics: Sample = {
  languages: ['en', 'zh'],
  grade: 'Form 4',
  topic: 'Force and Motion I',
  title: ['Force and Motion', '力与运动'],
  learningObjectives: [
    ['Tell the difference between scalar and vector quantities.', '区分标量与矢量。'],
    ["Use equations of motion and Newton's second law.", '运用运动方程和牛顿第二定律。'],
    ['Apply conservation of momentum and explain impulsive force.', '应用动量守恒定律，并解释冲力。'],
  ],
  lessonSummary: [
    'Acceleration is the rate of change of velocity: a = (v − u) / t. A net force makes an object accelerate: F = ma. Momentum is mass × velocity, and the total momentum stays the same in a collision if no external force acts.',
    '加速度是速度的变化率：a = (v − u) / t。净力使物体产生加速度：F = ma。动量等于质量 × 速度。如果没有外力作用，碰撞前后的总动量不变。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['Which of these is a vector quantity?', '以下哪一个是矢量？'], options: [['Distance', '路程'], ['Speed', '速率'], ['Displacement', '位移'], ['Time', '时间']], answer: ['Displacement', '位移'], hint: ['A vector has a direction.', '矢量具有方向。'], explanation: ['Displacement has both size and direction. The others have size only.', '位移有大小和方向，其他的只有大小。'] },
    { type: 'true_false', prompt: ['An object moving at constant velocity has zero acceleration.', '以恒定速度运动的物体，加速度为零。'], answer: ['True', '对'], hint: ['Acceleration is the rate of change of velocity.', '加速度是速度的变化率。'], explanation: ['The velocity does not change, so v − u = 0 and the acceleration is zero.', '速度没有改变，v − u = 0，所以加速度为零。'] },
    { type: 'short_answer', prompt: ['A car starts from rest and reaches 20 m/s in 8 s. Calculate its acceleration.', '一辆汽车从静止开始，8 s 内达到 20 m/s。计算它的加速度。'], answer: '2.5 m/s²', hint: ['"From rest" means u = 0.', '“从静止开始”表示 u = 0。'], explanation: ['a = (v − u) / t = (20 − 0) / 8 = 2.5 m/s².', 'a = (v − u) / t = (20 − 0) / 8 = 2.5 m/s²。'] },
    { type: 'long_answer', prompt: ['A 2 kg trolley is pulled with a force of 10 N. The friction is 4 N. Calculate its acceleration.', '用 10 N 的力拉一辆 2 kg 的小车，摩擦力是 4 N。计算小车的加速度。'], answer: '3 m/s²', hint: ['Find the net force first.', '先求净力。'], explanation: ['Net force = 10 − 4 = 6 N. a = F / m = 6 / 2 = 3 m/s².', '净力 = 10 − 4 = 6 N。a = F / m = 6 / 2 = 3 m/s²。'] },
    { type: 'long_answer', prompt: ['A 0.5 kg trolley moving at 4 m/s hits a 1.5 kg trolley at rest. They stick together. Calculate their common velocity.', '一辆 0.5 kg 的小车以 4 m/s 撞上静止的 1.5 kg 小车，碰撞后两车连在一起。计算它们的共同速度。'], answer: '1 m/s', hint: ['Total momentum before equals total momentum after.', '碰撞前的总动量等于碰撞后的总动量。'], explanation: ['Before: 0.5 × 4 + 1.5 × 0 = 2 kg m/s. After: (0.5 + 1.5)v = 2v. So 2v = 2 and v = 1 m/s.', '碰撞前：0.5 × 4 + 1.5 × 0 = 2 kg m/s。碰撞后：(0.5 + 1.5)v = 2v。所以 2v = 2，v = 1 m/s。'] },
    { type: 'long_answer', prompt: ['Explain, using impulsive force, how a car airbag reduces injury in a crash.', '用冲力的概念解释汽车安全气囊怎样减轻车祸中的伤害。'], answer: ['It lengthens the time taken to stop, so the impulsive force on the person is smaller.', '它延长了停下来的时间，因此人受到的冲力较小。'], hint: ['F = (mv − mu) / t. Which quantity does the airbag change?', 'F = (mv − mu) / t。气囊改变了哪一个量？'], explanation: ['The change in momentum is the same with or without an airbag. Because F = (mv − mu) / t, a longer time gives a smaller force.', '有没有气囊，动量的变化都一样。根据 F = (mv − mu) / t，时间越长，力就越小。'] },
  ],
}

export const chemistry: Sample = {
  languages: ['en', 'zh'],
  grade: 'Form 4',
  topic: 'The Mole Concept, Chemical Formula and Equation',
  title: ['The Mole Concept', '摩尔概念'],
  learningObjectives: [
    ['Relate the mole to number of particles, mass and gas volume.', '把摩尔与粒子数、质量和气体体积联系起来。'],
    ['Work out an empirical formula from masses.', '根据质量求实验式。'],
    ['Use a balanced equation to calculate amounts.', '用平衡的化学方程式计算数量。'],
  ],
  lessonSummary: [
    'One mole contains 6.02 × 10²³ particles. Number of moles = mass ÷ molar mass. For a gas at room conditions, number of moles = volume ÷ 24 dm³. In a balanced equation, the numbers in front show the ratio of moles.',
    '1 摩尔含有 6.02 × 10²³ 个粒子。摩尔数 = 质量 ÷ 摩尔质量。在室温条件下，气体的摩尔数 = 体积 ÷ 24 dm³。平衡方程式前面的数字表示摩尔比。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['How many particles are there in 1 mole of a substance?', '1 摩尔的物质含有多少个粒子？'], options: ['6.02 × 10²²', '6.02 × 10²³', '3.01 × 10²³', '24 × 10²³'], answer: '6.02 × 10²³', hint: ['This is the Avogadro constant.', '这是阿伏加德罗常数。'], explanation: ['The Avogadro constant is 6.02 × 10²³ particles per mole.', '阿伏加德罗常数是每摩尔 6.02 × 10²³ 个粒子。'] },
    { type: 'true_false', prompt: ['At room conditions, 1 mole of any gas has a volume of about 24 dm³.', '在室温条件下，1 摩尔任何气体的体积约为 24 dm³。'], answer: ['True', '对'], hint: ['Does the type of gas matter?', '气体的种类有影响吗？'], explanation: ['The molar volume of a gas at room conditions is 24 dm³ per mole, whatever the gas.', '在室温条件下，任何气体的摩尔体积都是每摩尔 24 dm³。'] },
    { type: 'short_answer', prompt: ['Calculate the molar mass of calcium carbonate, CaCO₃. [Relative atomic mass: Ca = 40, C = 12, O = 16]', '计算碳酸钙 CaCO₃ 的摩尔质量。[相对原子质量：Ca = 40，C = 12，O = 16]'], answer: '100 g/mol', hint: ['There are three oxygen atoms.', '有三个氧原子。'], explanation: ['40 + 12 + 3 × 16 = 100, so the molar mass is 100 g/mol.', '40 + 12 + 3 × 16 = 100，所以摩尔质量是 100 g/mol。'] },
    { type: 'short_answer', prompt: ['How many moles are there in 4.4 g of carbon dioxide, CO₂? [Molar mass = 44 g/mol]', '4.4 g 二氧化碳 CO₂ 含有多少摩尔？[摩尔质量 = 44 g/mol]'], answer: '0.1 mol', hint: ['Divide the mass by the molar mass.', '用质量除以摩尔质量。'], explanation: ['Number of moles = 4.4 ÷ 44 = 0.1 mol.', '摩尔数 = 4.4 ÷ 44 = 0.1 mol。'] },
    { type: 'long_answer', prompt: ['2.4 g of magnesium combines with 1.6 g of oxygen. Find the empirical formula of the oxide. [Relative atomic mass: Mg = 24, O = 16]', '2.4 g 镁与 1.6 g 氧化合。求该氧化物的实验式。[相对原子质量：Mg = 24，O = 16]'], answer: 'MgO', hint: ['Change each mass into moles.', '把每个质量换算成摩尔数。'], explanation: ['Mg: 2.4 ÷ 24 = 0.1 mol. O: 1.6 ÷ 16 = 0.1 mol. The ratio is 1 : 1, so the formula is MgO.', 'Mg：2.4 ÷ 24 = 0.1 mol。O：1.6 ÷ 16 = 0.1 mol。比例是 1 : 1，所以实验式是 MgO。'] },
    { type: 'long_answer', prompt: ['Mg + 2HCl → MgCl₂ + H₂. Calculate the volume of hydrogen produced at room conditions when 2.4 g of magnesium reacts with excess acid. [Mg = 24, molar volume = 24 dm³/mol]', 'Mg + 2HCl → MgCl₂ + H₂。2.4 g 镁与过量的酸反应，计算在室温条件下产生的氢气体积。[Mg = 24，摩尔体积 = 24 dm³/mol]'], answer: '2.4 dm³', hint: ['1 mole of Mg gives 1 mole of H₂.', '1 摩尔 Mg 产生 1 摩尔 H₂。'], explanation: ['Mg: 2.4 ÷ 24 = 0.1 mol. The ratio Mg : H₂ is 1 : 1, so 0.1 mol of H₂ forms. Volume = 0.1 × 24 = 2.4 dm³.', 'Mg：2.4 ÷ 24 = 0.1 mol。Mg : H₂ = 1 : 1，所以产生 0.1 mol H₂。体积 = 0.1 × 24 = 2.4 dm³。'] },
  ],
}

export const biology: Sample = {
  languages: ['en', 'zh'],
  grade: 'Form 4',
  topic: 'Cell Biology and Organisation',
  title: ['Cell Structure and Organisation', '细胞的结构与组织'],
  learningObjectives: [
    ['Compare the structures of animal and plant cells.', '比较动物细胞和植物细胞的结构。'],
    ['Relate the number of organelles to what a cell does.', '把细胞器的数量与细胞的功能联系起来。'],
    ['Describe the levels of organisation in living things.', '描述生物体的结构层次。'],
  ],
  lessonSummary: [
    'Cells contain organelles, and each has its own job. For example, mitochondria release energy and ribosomes make proteins. Plant cells also have a cell wall and chloroplasts. Similar cells form tissues, tissues form organs, and organs form systems.',
    '细胞含有各种细胞器，每种都有自己的功能。例如线粒体释放能量，核糖体合成蛋白质。植物细胞还有细胞壁和叶绿体。相似的细胞组成组织，组织组成器官，器官组成系统。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['Which organelle is the main site of aerobic respiration?', '哪一种细胞器是进行有氧呼吸的主要场所？'], options: [['Ribosome', '核糖体'], ['Mitochondrion', '线粒体'], ['Golgi apparatus', '高尔基体'], ['Chloroplast', '叶绿体']], answer: ['Mitochondrion', '线粒体'], hint: ['It releases energy for the cell.', '它为细胞释放能量。'], explanation: ['Most of the energy from glucose is released in the mitochondria during aerobic respiration.', '有氧呼吸时，葡萄糖的大部分能量在线粒体中释放。'] },
    { type: 'true_false', prompt: ['Animal cells have a cell wall.', '动物细胞有细胞壁。'], answer: ['False', '错'], hint: ['What gives a plant cell its fixed shape?', '是什么使植物细胞有固定的形状？'], explanation: ['Animal cells have only a plasma membrane. Plant cells have a cellulose cell wall outside the membrane.', '动物细胞只有质膜。植物细胞的质膜外还有纤维素细胞壁。'] },
    { type: 'short_answer', prompt: ['Name two structures found in a leaf cell but not in an animal cell.', '写出叶细胞有而动物细胞没有的两种结构。'], answer: ['Cell wall and chloroplast', '细胞壁和叶绿体'], hint: ['One gives shape. The other traps light.', '一种维持形状，另一种吸收光。'], explanation: ['The cell wall supports the cell and chloroplasts carry out photosynthesis. A large central vacuole is also accepted.', '细胞壁支撑细胞，叶绿体进行光合作用。答“大液泡”也可接受。'] },
    { type: 'long_answer', prompt: ['Explain why muscle cells contain many mitochondria.', '解释为什么肌肉细胞含有许多线粒体。'], answer: ['Muscle cells need a lot of energy to contract, and mitochondria release that energy.', '肌肉细胞收缩时需要大量能量，而线粒体能释放这些能量。'], hint: ['What do muscles do all day?', '肌肉经常做什么？'], explanation: ['Contraction uses a lot of ATP. ATP is produced by aerobic respiration in mitochondria, so more mitochondria can supply more energy.', '肌肉收缩消耗大量 ATP。ATP 由线粒体进行有氧呼吸产生，所以线粒体越多，供应的能量越多。'] },
    { type: 'short_answer', prompt: ['Arrange from smallest to largest: organ, cell, system, tissue, organism.', '由小到大排列：器官、细胞、系统、组织、生物体。'], answer: ['Cell, tissue, organ, system, organism', '细胞、组织、器官、系统、生物体'], hint: ['Start with the basic unit of life.', '从生命的基本单位开始。'], explanation: ['Cells form tissues, tissues form organs, organs form systems, and systems make up an organism.', '细胞组成组织，组织组成器官，器官组成系统，系统组成生物体。'] },
    { type: 'long_answer', prompt: ['A pancreas cell makes and releases enzymes. Describe the path of an enzyme from where it is made to the outside of the cell.', '胰腺细胞制造并释放酶。描述酶从合成处到细胞外的路径。'], answer: ['Ribosome, rough endoplasmic reticulum, transport vesicle, Golgi apparatus, secretory vesicle, plasma membrane.', '核糖体、粗面内质网、运输囊泡、高尔基体、分泌囊泡、质膜。'], hint: ['Enzymes are proteins. Where are proteins made?', '酶是蛋白质。蛋白质在哪里合成？'], explanation: ['Ribosomes make the protein, which enters the rough endoplasmic reticulum. A vesicle carries it to the Golgi apparatus to be modified and packed. A secretory vesicle then fuses with the plasma membrane and releases it.', '核糖体合成蛋白质，蛋白质进入粗面内质网，由囊泡运到高尔基体加工和包装。分泌囊泡再与质膜融合，把酶释放出去。'] },
  ],
}

export const geography: Sample = {
  languages: ['en', 'zh'],
  grade: 'Form 2',
  topic: 'Cuaca dan Iklim di Malaysia',
  title: ['Weather and Climate in Malaysia', '马来西亚的天气与气候'],
  learningObjectives: [
    ['Tell the difference between weather and climate.', '区分天气与气候。'],
    ["Describe Malaysia's climate and its monsoon seasons.", '描述马来西亚的气候和季候风。'],
    ['Explain how height above sea level affects temperature.', '解释海拔高度怎样影响气温。'],
  ],
  lessonSummary: [
    'Weather is the condition of the air at one place over a short time. Climate is the usual weather pattern over many years. Malaysia is close to the Equator, so it is hot and humid all year. The Northeast Monsoon brings heavy rain to the east coast of Peninsular Malaysia, usually from November to March.',
    '天气是某个地方短时间内的大气状况。气候是多年来通常的天气规律。马来西亚靠近赤道，所以全年炎热潮湿。东北季候风通常在十一月至三月为马来半岛东海岸带来大雨。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ["Which word best describes Malaysia's climate?", '哪一项最能描述马来西亚的气候？'], options: [['Hot and humid all year', '全年炎热潮湿'], ['Hot and dry all year', '全年炎热干燥'], ['Four seasons', '四季分明'], ['Cold and wet', '寒冷多雨']], answer: ['Hot and humid all year', '全年炎热潮湿'], hint: ['Malaysia is close to the Equator.', '马来西亚靠近赤道。'], explanation: ['Malaysia has an equatorial climate, with high temperatures and plenty of rain throughout the year.', '马来西亚属于赤道气候，全年气温高、雨量多。'] },
    { type: 'true_false', prompt: ['Weather and climate mean the same thing.', '天气和气候的意思相同。'], answer: ['False', '错'], hint: ['Think about how long each one covers.', '想一想两者所指的时间长短。'], explanation: ['Weather describes a short time, such as today. Climate describes the usual pattern over many years.', '天气指短时间的状况，例如今天。气候指多年来的通常规律。'] },
    { type: 'short_answer', prompt: ['Which monsoon brings heavy rain to Kelantan and Terengganu around the end of the year?', '哪一种季候风在年底前后为吉兰丹和登嘉楼带来大雨？'], answer: ['Northeast Monsoon', '东北季候风'], hint: ['Winds are named after the direction they come from.', '风以它吹来的方向命名。'], explanation: ['The Northeast Monsoon blows across the South China Sea, picks up moisture and brings heavy rain to the east coast.', '东北季候风吹过南中国海，带来大量水汽，使东海岸下大雨。'] },
    { type: 'short_answer', prompt: ['Name the instrument used to measure rainfall.', '写出测量雨量的仪器。'], answer: ['Rain gauge', '雨量计'], hint: ['It collects rain in a container.', '它用容器收集雨水。'], explanation: ['A rain gauge collects rain, which is then measured in millimetres.', '雨量计收集雨水，再以毫米为单位测量。'] },
    { type: 'long_answer', prompt: ['Explain why Cameron Highlands is cooler than Ipoh, although the two places are close to each other.', '金马仑高原和怡保相距不远，解释为什么金马仑高原比较凉爽。'], answer: ['Cameron Highlands is much higher above sea level, and temperature falls as height increases.', '金马仑高原的海拔高得多，而气温随高度增加而下降。'], hint: ['Compare their heights above sea level.', '比较两地的海拔高度。'], explanation: ['Temperature drops by about 6.5°C for every 1,000 m. Cameron Highlands is more than 1,000 m above sea level, while Ipoh is on low land.', '每升高 1,000 米，气温约下降 6.5°C。金马仑高原海拔超过 1,000 米，而怡保位于低地。'] },
    { type: 'long_answer', prompt: ['Describe two effects of the Northeast Monsoon on people living on the east coast.', '描述东北季候风对东海岸居民的两个影响。'], answer: ['Floods can damage homes and roads, and fishermen cannot go to sea safely.', '水灾会破坏房屋和道路，渔民也不能安全出海。'], hint: ['Think about homes, travel and work.', '想一想住家、交通和工作。'], explanation: ['Heavy rain causes floods, and strong winds make the sea rough. Other correct answers include closed schools, fewer tourists and damaged crops.', '大雨造成水灾，强风使海浪汹涌。其他正确答案包括学校关闭、游客减少和农作物受损。'] },
  ],
}

export const history: Sample = {
  languages: ['en', 'zh'],
  grade: 'Form 2',
  topic: 'Kesultanan Melayu Melaka',
  title: ['The Malay Sultanate of Melaka', '马六甲马来苏丹王朝'],
  learningObjectives: [
    ['Describe how Melaka was founded.', '描述马六甲的建立。'],
    ['Explain why Melaka became an important port.', '解释马六甲成为重要港口的原因。'],
    ['Describe how Melaka fell in 1511.', '描述马六甲在 1511 年沦陷的经过。'],
  ],
  lessonSummary: [
    'Melaka was founded by Parameswara around 1400. Its position on the Strait of Melaka, its calm harbour and its fair laws attracted traders from many lands. It grew into a leading port and a centre for spreading Islam, until the Portuguese captured it in 1511.',
    '马六甲约在 1400 年由拜里米苏拉建立。它位于马六甲海峡，港口平静，法律公正，吸引了各地商人。它发展成重要的港口和传播伊斯兰教的中心，直到 1511 年被葡萄牙人攻占。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['Who founded Melaka?', '谁建立了马六甲？'], options: [['Parameswara', '拜里米苏拉'], ['Tun Perak', '敦霹雳'], ['Hang Tuah', '汉都亚'], ['Sultan Mansur Shah', '苏丹曼速沙']], answer: ['Parameswara', '拜里米苏拉'], hint: ['He was a prince from Palembang.', '他是来自巨港的王子。'], explanation: ['Parameswara, a prince from Palembang, founded Melaka around 1400.', '来自巨港的王子拜里米苏拉约在 1400 年建立马六甲。'] },
    { type: 'true_false', prompt: ['The Dutch captured Melaka in 1511.', '荷兰人在 1511 年攻占马六甲。'], answer: ['False', '错'], hint: ['The attack was led by Afonso de Albuquerque.', '领导进攻的是阿尔布开克。'], explanation: ['The Portuguese, led by Afonso de Albuquerque, captured Melaka in 1511. The Dutch took it from the Portuguese in 1641.', '1511 年攻占马六甲的是阿尔布开克率领的葡萄牙人。荷兰人在 1641 年才从葡萄牙人手中夺取马六甲。'] },
    { type: 'short_answer', prompt: ['What was the title of the official who managed trade and foreign traders at the port of Melaka?', '在马六甲港口管理贸易和外国商人的官员叫什么？'], answer: 'Syahbandar', hint: ['Melaka had four of these officials.', '马六甲有四名这样的官员。'], explanation: ['Melaka had four Syahbandar. Each looked after traders from different regions.', '马六甲有四名 Syahbandar（港务官），各自管理来自不同地区的商人。'] },
    { type: 'short_answer', prompt: ['Name the strait on which Melaka was located.', '写出马六甲所在的海峡。'], answer: ['Strait of Melaka', '马六甲海峡'], hint: ['It lies between the Malay Peninsula and Sumatra.', '它位于马来半岛和苏门答腊之间。'], explanation: ['The Strait of Melaka was on the main sea route between China and India.', '马六甲海峡位于中国与印度之间的主要海上航线。'] },
    { type: 'long_answer', prompt: ['Explain two reasons why Melaka became an important trading port.', '解释马六甲成为重要贸易港口的两个原因。'], answer: ['It was on the sea route between China and India, and its laws and officials made trade safe and fair.', '它位于中国与印度之间的海上航线，而且法律和官员使贸易安全公平。'], hint: ['Think about its location and how it was run.', '想一想它的位置和管理方式。'], explanation: ['Ships passing through the strait could stop there while waiting for the monsoon winds to change. Other correct answers include its sheltered harbour and good storage facilities.', '经过海峡的船只可以在那里停留，等待季候风转向。其他正确答案包括港口能避风和仓库设备完善。'] },
    { type: 'long_answer', prompt: ['Describe two factors that weakened Melaka before the Portuguese attack.', '描述葡萄牙人进攻前削弱马六甲的两个因素。'], answer: ['There was rivalry among its leaders, and some officials were corrupt.', '领导层之间互相争斗，而且一些官员贪污。'], hint: ['Look at problems inside the government.', '看看政府内部的问题。'], explanation: ['Disputes and slander at court divided the leaders, and corruption reduced the trust of traders. The Portuguese also had stronger weapons.', '宫廷中的争斗和诽谤使领导层分裂，贪污使商人失去信任。葡萄牙人的武器也比较强大。'] },
  ],
}
