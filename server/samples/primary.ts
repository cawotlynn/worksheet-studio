import type { Sample } from './types.js'

export const mathematics: Sample = {
  languages: ['en', 'zh'],
  grade: 'Primary 4',
  topic: 'Fractions',
  title: ['Working with Fractions', '分数练习'],
  learningObjectives: [
    ['Find equivalent fractions and write a fraction in its simplest form.', '找出等值分数，并把分数化为最简分数。'],
    ['Compare, add and subtract fractions.', '比较分数的大小，并进行分数加减法。'],
    ['Find a fraction of a quantity in everyday problems.', '在日常问题中求一个数量的几分之几。'],
  ],
  lessonSummary: [
    'A fraction shows equal parts of a whole. The denominator (bottom) tells you how many equal parts there are, and the numerator (top) tells you how many you have. Multiplying or dividing both numbers by the same amount gives an equivalent fraction, so 1/2 = 2/4. To add or subtract, first make the denominators the same: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
    '分数表示整体平均分成的若干份。分母（下面的数）表示一共分成几等份，分子（上面的数）表示取了几份。分子和分母同时乘以或除以相同的数，会得到等值分数，例如 1/2 = 2/4。做加减法时，要先把分母变成相同的数：1/2 + 1/4 = 2/4 + 1/4 = 3/4。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['A roti canai is cut into 4 equal pieces. Aina eats 1 piece. What fraction does she eat?', '一片印度煎饼平均切成 4 块。Aina 吃了 1 块。她吃了几分之几？'], options: ['1/2', '1/3', '1/4', '3/4'], answer: '1/4', hint: ['The number of equal pieces is the denominator.', '平均分成的块数就是分母。'], explanation: ['There are 4 equal pieces, so the denominator is 4. Aina eats 1 of them, so the fraction is 1/4.', '一共有 4 等份，所以分母是 4。Aina 吃了其中 1 份，所以是 1/4。'] },
    { type: 'true_false', prompt: ['2/4 is equal to 1/2.', '2/4 等于 1/2。'], answer: ['True', '对'], hint: ['Divide the top and bottom of 2/4 by the same number.', '把 2/4 的分子和分母除以同一个数。'], explanation: ['Divide the numerator and denominator of 2/4 by 2 to get 1/2.', '把 2/4 的分子和分母同时除以 2，得到 1/2。'] },
    { type: 'short_answer', prompt: ['Work out 2/7 + 3/7.', '计算 2/7 + 3/7。'], answer: '5/7', hint: ['The denominators are already the same. What do you add?', '分母已经相同了，应该把什么相加？'], explanation: ['The denominators are the same, so add only the numerators: 2 + 3 = 5. The answer is 5/7.', '分母相同，只需把分子相加：2 + 3 = 5，所以答案是 5/7。'] },
    { type: 'short_answer', prompt: ['Write 6/8 in its simplest form.', '把 6/8 化为最简分数。'], answer: '3/4', hint: ['Find a number that divides both 6 and 8.', '找出能同时整除 6 和 8 的数。'], explanation: ['The largest number that divides both 6 and 8 is 2. 6 ÷ 2 = 3 and 8 ÷ 2 = 4, so 6/8 = 3/4.', '能同时整除 6 和 8 的最大数是 2。6 ÷ 2 = 3，8 ÷ 2 = 4，所以 6/8 = 3/4。'] },
    { type: 'multiple_choice', prompt: ['Which fraction is the largest?', '哪一个分数最大？'], options: ['1/2', '3/8', '3/4', '5/8'], answer: '3/4', hint: ['Change every fraction into eighths first.', '先把每个分数的分母都化成 8。'], explanation: ['Write each fraction in eighths: 1/2 = 4/8, 3/8, 3/4 = 6/8 and 5/8. The largest is 6/8, which is 3/4.', '把分母都化成 8：1/2 = 4/8，3/8，3/4 = 6/8，5/8。最大的是 6/8，也就是 3/4。'] },
    { type: 'short_answer', prompt: ['Work out 1/2 + 3/8.', '计算 1/2 + 3/8。'], answer: '7/8', hint: ['Rewrite 1/2 with a denominator of 8.', '把 1/2 改写成分母是 8 的分数。'], explanation: ['Change 1/2 to 4/8 so the denominators match. Then 4/8 + 3/8 = 7/8.', '把 1/2 化成 4/8，使分母相同。然后 4/8 + 3/8 = 7/8。'] },
    { type: 'long_answer', prompt: ['Mei Ling has RM40. She spends 3/5 of it on books. How much does she spend? Show your working.', '美玲有 RM40。她用了其中的 3/5 买书。她花了多少钱？请写出计算过程。'], answer: 'RM24', hint: ['Find 1/5 of RM40 first.', '先求出 RM40 的 1/5。'], explanation: ['Find 1/5 of RM40: 40 ÷ 5 = 8. Then 3/5 is 3 × 8 = 24, so she spends RM24.', '先求 RM40 的 1/5：40 ÷ 5 = 8。3/5 就是 3 × 8 = 24，所以她花了 RM24。'] },
    { type: 'long_answer', prompt: ['A jug holds 9/10 litre of water. Ravi pours out 2/5 litre. How much water is left? Give your answer in its simplest form.', '水壶里有 9/10 升水。Ravi 倒出了 2/5 升。还剩多少升水？答案请化为最简分数。'], answer: ['1/2 litre', '1/2 升'], hint: ['Change 2/5 into tenths before you subtract.', '相减之前，先把 2/5 的分母化成 10。'], explanation: ['Change 2/5 to 4/10. Then 9/10 − 4/10 = 5/10, which simplifies to 1/2 litre.', '把 2/5 化成 4/10。9/10 − 4/10 = 5/10，约分后是 1/2 升。'] },
    { type: 'long_answer', prompt: ['There are 36 pupils in a class. 1/4 of them walk to school, 1/3 come by bus and the rest come by car. How many pupils come by car?', '一个班有 36 名学生。1/4 的学生走路上学，1/3 的学生乘巴士，其余的乘汽车。有多少名学生乘汽车上学？'], answer: ['15 pupils', '15 名学生'], hint: ['Work out how many walk and how many take the bus.', '先分别求出走路和乘巴士的人数。'], explanation: ['Walk: 36 ÷ 4 = 9. Bus: 36 ÷ 3 = 12. Car: 36 − 9 − 12 = 15 pupils.', '走路：36 ÷ 4 = 9。巴士：36 ÷ 3 = 12。汽车：36 − 9 − 12 = 15 名学生。'] },
    { type: 'long_answer', prompt: ['Farid reads 1/3 of a book on Saturday and 1/6 of the book on Sunday. He still has 60 pages left. How many pages does the book have?', 'Farid 星期六读了一本书的 1/3，星期日读了这本书的 1/6。他还剩 60 页没读。这本书一共有多少页？'], answer: ['120 pages', '120 页'], hint: ['What fraction has he read altogether? What fraction is left?', '他一共读了几分之几？还剩几分之几？'], explanation: ['He has read 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2 of the book. The other half is 60 pages, so the book has 60 × 2 = 120 pages.', '他已读 1/3 + 1/6 = 2/6 + 1/6 = 3/6 = 1/2。剩下的一半是 60 页，所以全书有 60 × 2 = 120 页。'] },
  ],
}

export const science: Sample = {
  languages: ['en', 'zh'],
  grade: 'Primary 4',
  topic: 'Photosynthesis',
  title: ['How Plants Make Food', '植物怎样制造食物'],
  learningObjectives: [
    ['Name what a plant needs for photosynthesis and what it produces.', '说出植物进行光合作用所需的条件和产物。'],
    ['Explain why photosynthesis matters to people and animals.', '解释光合作用对人类和动物的重要性。'],
    ['Plan a fair test about plants and light.', '设计一个关于植物与阳光的公平实验。'],
  ],
  lessonSummary: [
    'Green plants make their own food through photosynthesis. They use sunlight, water and carbon dioxide to make glucose, a type of sugar, and give out oxygen. This happens mostly in the leaves, where a green substance called chlorophyll absorbs light.',
    '绿色植物通过光合作用自己制造食物。它们利用阳光、水和二氧化碳制造葡萄糖（一种糖），并释放氧气。这个过程主要在叶子里进行，叶子中的绿色物质叫叶绿素，能吸收阳光。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['Which part of a plant makes most of its food?', '植物的哪个部分制造最多食物？'], options: [['Roots', '根'], ['Leaves', '叶子'], ['Flowers', '花'], ['Fruit', '果实']], answer: ['Leaves', '叶子'], hint: ['Look for the part that is usually flat, wide and green.', '想一想哪个部分通常又扁又宽，而且是绿色的。'], explanation: ['Leaves contain the most chlorophyll and are usually flat and wide, so they absorb plenty of light.', '叶子含有最多叶绿素，而且通常又扁又宽，能吸收充足的阳光。'] },
    { type: 'true_false', prompt: ['Plants need sunlight to carry out photosynthesis in nature.', '在大自然中，植物需要阳光才能进行光合作用。'], answer: ['True', '对'], hint: ['Where does a plant get its energy from?', '植物的能量从哪里来？'], explanation: ['Light provides the energy for photosynthesis. In nature, that light comes from the Sun.', '光为光合作用提供能量。在大自然中，光来自太阳。'] },
    { type: 'short_answer', prompt: ['Name the green substance in leaves that absorbs light.', '写出叶子中能吸收阳光的绿色物质。'], answer: ['Chlorophyll', '叶绿素'], hint: ['It gives leaves their colour.', '它使叶子呈现绿色。'], explanation: ['Chlorophyll absorbs light energy for photosynthesis. It also gives leaves their green colour.', '叶绿素吸收光能进行光合作用，也使叶子呈现绿色。'] },
    { type: 'multiple_choice', prompt: ['Which gas do plants take in from the air for photosynthesis?', '植物进行光合作用时，从空气中吸收哪种气体？'], options: [['Oxygen', '氧气'], ['Nitrogen', '氮气'], ['Carbon dioxide', '二氧化碳'], ['Water vapour', '水蒸气']], answer: ['Carbon dioxide', '二氧化碳'], hint: ['It is a gas that people breathe out.', '这是人类呼出的一种气体。'], explanation: ['Plants use carbon dioxide and water to make glucose. Oxygen is given out, not used up, in photosynthesis.', '植物利用二氧化碳和水制造葡萄糖。氧气是释放出来的，不是被消耗的。'] },
    { type: 'short_answer', prompt: ['Name the two substances produced by photosynthesis.', '写出光合作用产生的两种物质。'], answer: ['Glucose and oxygen', '葡萄糖和氧气'], hint: ['One is a sugar. The other is a gas.', '一种是糖，另一种是气体。'], explanation: ["Carbon dioxide and water are changed into glucose, which is the plant's food, and oxygen, which is released into the air.", '二氧化碳和水转变成葡萄糖（植物的食物）和氧气，氧气会释放到空气中。'] },
    { type: 'true_false', prompt: ['Plants get their food from the soil.', '植物从泥土中获得食物。'], answer: ['False', '错'], hint: ['What do roots really take in?', '根部吸收的到底是什么？'], explanation: ['Plants take in water and minerals from the soil, but they make their own food in their leaves by photosynthesis.', '植物从泥土中吸收水和矿物质，但食物是在叶子里通过光合作用自己制造的。'] },
    { type: 'long_answer', prompt: ['Explain two ways that people depend on photosynthesis.', '解释人类依赖光合作用的两个原因。'], answer: ['It produces the oxygen we breathe, and it produces the food we eat.', '它产生我们呼吸的氧气，也产生我们吃的食物。'], hint: ['Think about breathing and eating.', '想一想呼吸和饮食。'], explanation: ['Photosynthesis releases oxygen, which people need for breathing. We also eat plants, or animals that have eaten plants, so our food starts with photosynthesis.', '光合作用释放氧气供人类呼吸。我们吃植物，或吃以植物为食的动物，所以食物的来源始于光合作用。'] },
    { type: 'long_answer', prompt: ['Siti keeps one plant by a window and an identical plant in a dark cupboard. Both get the same amount of water. Predict what happens to each plant after two weeks, and explain why.', 'Siti 把一株植物放在窗边，把另一株相同的植物放在黑暗的橱柜里。两株植物得到的水一样多。预测两个星期后每株植物会怎样，并解释原因。'], answer: ['The plant by the window stays green and healthy. The plant in the cupboard turns pale and weak.', '窗边的植物保持翠绿健康，橱柜里的植物变黄变弱。'], hint: ['Which plant can still make food?', '哪一株植物还能制造食物？'], explanation: ['The plant by the window has light, so it can make food. The plant in the cupboard has no light, so it cannot carry out photosynthesis and uses up its stored food.', '窗边的植物有阳光，能制造食物。橱柜里的植物没有光，不能进行光合作用，储存的食物会用完。'] },
    { type: 'long_answer', prompt: ['A pupil tests whether plants need light by growing one plant in the light and one in the dark. Name the variable that is changed, one variable that is kept the same, and one thing to observe.', '一名学生把一株植物放在有光的地方，另一株放在黑暗中，以测试植物是否需要光。写出改变的变量、一个保持不变的变量，以及一个要观察的现象。'], answer: ['Changed: amount of light. Kept the same: amount of water. Observed: colour of the leaves.', '改变：光的多少。不变：水量。观察：叶子的颜色。'], hint: ['A fair test changes only one thing.', '公平的实验只改变一个因素。'], explanation: ['A fair test changes only one variable. Other correct answers include the type of plant or size of pot (kept the same), and height or number of leaves (observed).', '公平的实验只改变一个变量。其他正确答案包括植物种类或花盆大小（不变），以及高度或叶子数量（观察）。'] },
    { type: 'long_answer', prompt: ['A large forest is cleared for building. Explain how this could affect the amounts of oxygen and carbon dioxide in the air.', '一大片森林被砍伐用来建房屋。解释这会怎样影响空气中氧气和二氧化碳的含量。'], answer: ['Less carbon dioxide is absorbed and less oxygen is released, so carbon dioxide in the air can increase.', '被吸收的二氧化碳减少，释放的氧气也减少，所以空气中的二氧化碳可能增加。'], hint: ['What do trees take in, and what do they give out?', '树木吸收什么？释放什么？'], explanation: ['Trees take in carbon dioxide and release oxygen during photosynthesis. With fewer trees, less of this happens. Burning or rotting trees also release carbon dioxide.', '树木进行光合作用时吸收二氧化碳并释放氧气。树木减少，这个过程也减少。焚烧或腐烂的树木还会释放二氧化碳。'] },
  ],
}
