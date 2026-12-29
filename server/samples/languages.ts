import type { Sample } from './types.js'

export const english: Sample = {
  languages: ['en', 'zh'],
  grade: 'Primary 5',
  topic: 'Simple past tense',
  title: ['Using the Simple Past Tense', '一般过去时练习'],
  learningObjectives: [
    ['Form the simple past tense of regular and irregular verbs.', '写出规则动词和不规则动词的过去式。'],
    ['Write negative sentences and questions with "did".', '用 "did" 写否定句和疑问句。'],
    ['Use the simple past tense to describe finished events.', '用一般过去时描述已经结束的事情。'],
  ],
  lessonSummary: [
    'Use the simple past tense for actions that are finished. Many verbs add -ed, such as "walk" and "walked". Irregular verbs change in their own way, such as "go" and "went". After "did" or "did not", use the base form of the verb: "She did not go."',
    '一般过去时用来表示已经结束的动作。许多动词加 -ed，例如 "walk" 变成 "walked"。不规则动词有自己的变化，例如 "go" 变成 "went"。在 "did" 或 "did not" 后面，要用动词原形："She did not go."',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['Choose the correct verb: Yesterday, we ______ football after school.', '选出正确的动词，完成句子（昨天放学后，我们踢足球）。'], options: ['play', 'plays', 'played', 'playing'], answer: 'played', hint: ['Look at the time word "Yesterday".', '注意时间词 "Yesterday"。'], explanation: ['"Yesterday" tells us the action is finished. "Play" is a regular verb, so add -ed.', '"Yesterday" 表示动作已经结束。"Play" 是规则动词，所以加 -ed。'] },
    { type: 'true_false', prompt: ['The simple past tense of "eat" is "eated".', '"eat" 的过去式是 "eated"。'], answer: ['False', '错'], hint: ['Is "eat" a regular verb?', '"eat" 是规则动词吗？'], explanation: ['"Eat" is an irregular verb. Its simple past tense is "ate".', '"Eat" 是不规则动词，过去式是 "ate"。'] },
    { type: 'short_answer', prompt: ['Write the simple past tense of these verbs: carry, stop, buy.', '写出这些动词的过去式：carry、stop、buy。'], answer: 'carried, stopped, bought', hint: ['Each verb follows a different spelling rule.', '每个动词的拼写规则都不同。'], explanation: ['For "carry", change y to i and add -ed. For "stop", double the p and add -ed. "Buy" is irregular and becomes "bought".', '"carry" 把 y 改成 i 再加 -ed；"stop" 双写 p 再加 -ed；"buy" 是不规则动词，变成 "bought"。'] },
    { type: 'multiple_choice', prompt: ['Which sentence is correct?', '哪一个句子是正确的？'], options: ['He did not went home.', 'He did not go home.', 'He not go home.', 'He did not goes home.'], answer: 'He did not go home.', hint: ['Check the verb that comes after "did not".', '检查 "did not" 后面的动词。'], explanation: ['After "did not", use the base form of the verb, which is "go".', '在 "did not" 后面要用动词原形 "go"。'] },
    { type: 'short_answer', prompt: ['Fill in the blank with the correct form of "write": Devi ______ a letter to her grandmother last week.', '用 "write" 的正确形式填空（Devi 上星期写了一封信给祖母）。'], answer: 'wrote', hint: ['"Write" is an irregular verb.', '"Write" 是不规则动词。'], explanation: ['"Last week" shows a finished action. "Write" is irregular and becomes "wrote".', '"Last week" 表示动作已经结束。"Write" 是不规则动词，变成 "wrote"。'] },
    { type: 'short_answer', prompt: ['Change this sentence into a question: They visited the museum.', '把这个句子改成疑问句：They visited the museum.'], answer: 'Did they visit the museum?', hint: ['Start with "Did".', '以 "Did" 开头。'], explanation: ['Begin with "Did" and change "visited" back to its base form, "visit".', '以 "Did" 开头，并把 "visited" 改回原形 "visit"。'] },
    { type: 'short_answer', prompt: ['Make this sentence negative: Hakim brought his umbrella.', '把这个句子改成否定句：Hakim brought his umbrella.'], answer: 'Hakim did not bring his umbrella.', hint: ['You need "did not" and the base form of "brought".', '需要用 "did not" 和 "brought" 的原形。'], explanation: ['Add "did not" before the verb and change "brought" back to its base form, "bring".', '在动词前加 "did not"，并把 "brought" 改回原形 "bring"。'] },
    { type: 'long_answer', prompt: ['Find and correct the three mistakes: "Last Saturday, my family go to Penang. We eated laksa and taked many photos."', '找出并改正三个错误："Last Saturday, my family go to Penang. We eated laksa and taked many photos."'], answer: 'Last Saturday, my family went to Penang. We ate laksa and took many photos.', hint: ['All three mistakes are verbs.', '三个错误都是动词。'], explanation: ['All three verbs are irregular: "go" becomes "went", "eat" becomes "ate" and "take" becomes "took".', '三个动词都是不规则动词："go" 变 "went"，"eat" 变 "ate"，"take" 变 "took"。'] },
    { type: 'long_answer', prompt: ['Rewrite in the simple past tense: "Every morning, Mr Lim wakes up early, makes coffee and reads the newspaper."', '用一般过去时改写："Every morning, Mr Lim wakes up early, makes coffee and reads the newspaper."'], answer: 'Every morning, Mr Lim woke up early, made coffee and read the newspaper.', hint: ['One of the verbs keeps the same spelling.', '其中一个动词的拼写不变。'], explanation: ['"Wake" becomes "woke" and "make" becomes "made". "Read" keeps the same spelling but is pronounced "red".', '"Wake" 变 "woke"，"make" 变 "made"。"Read" 拼写不变，但读作 "red"。'] },
    { type: 'long_answer', prompt: ['Write four or five sentences about something kind you did for another person. Use at least five verbs in the simple past tense, and include one negative sentence.', '写四到五个英文句子，描述你为别人做过的一件好事。至少用五个过去式动词，并包括一个否定句。'], answer: 'Last Friday, I saw an old man at the bus stop. He carried two heavy bags. I helped him and held one bag. He did not know the way to the clinic, so I showed him. He smiled and thanked me.', hint: ['Start with when and where it happened.', '先写时间和地点。'], explanation: ['This is a sample answer, so answers will vary. Check for at least five correct past tense verbs, one sentence with "did not" or "was not", and events in a clear order.', '这是参考答案，学生的答案会不同。检查是否有至少五个正确的过去式动词、一个含 "did not" 或 "was not" 的句子，以及清楚的先后顺序。'] },
  ],
}

export const malay: Sample = {
  languages: ['ms', 'zh'],
  grade: 'Primary 4',
  topic: 'Penjodoh bilangan',
  title: ['Penjodoh Bilangan', '马来文量词练习'],
  learningObjectives: [
    ['Mengenal pasti penjodoh bilangan yang sesuai dengan sesuatu benda.', '辨认适合各种事物的量词。'],
    ['Melengkapkan ayat dengan penjodoh bilangan yang betul.', '用正确的量词完成句子。'],
    ['Membina ayat yang menggunakan penjodoh bilangan.', '用量词造句。'],
  ],
  lessonSummary: [
    'Penjodoh bilangan ialah perkataan yang digunakan antara bilangan dengan kata nama. Pilihannya bergantung pada jenis atau bentuk benda itu. Contohnya, "ekor" untuk haiwan, "buah" untuk kenderaan dan "batang" untuk benda yang panjang. Bagi bilangan satu, gunakan "se-", seperti "seekor kucing".',
    '量词（penjodoh bilangan）放在数字和名词之间，要根据事物的种类或形状选择。例如 "ekor" 用于动物，"buah" 用于车辆，"batang" 用于长形的物品。数量是一时，用 "se-"，例如 "seekor kucing"（一只猫）。',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['Pak Abu membela tiga ______ kambing.', '选出正确的量词（Pak Abu 养了三只羊）。'], options: ['ekor', 'orang', 'buah', 'batang'], answer: 'ekor', hint: ['Kambing ialah haiwan.', '羊是动物。'], explanation: ['Penjodoh bilangan "ekor" digunakan untuk haiwan.', '量词 "ekor" 用于动物。'] },
    { type: 'true_false', prompt: ['Frasa "sebuah kereta" adalah betul.', '词组 "sebuah kereta"（一辆汽车）是正确的。'], answer: ['Betul', '对'], hint: ['Kereta ialah kenderaan.', '汽车是交通工具。'], explanation: ['Penjodoh bilangan "buah" digunakan untuk kenderaan seperti kereta.', '量词 "buah" 用于汽车等交通工具。'] },
    { type: 'short_answer', prompt: ['Isi tempat kosong: Ibu membeli dua ______ baju untuk adik.', '填空（妈妈买了两件衣服给弟弟）。'], answer: 'helai', hint: ['Baju ialah benda yang nipis.', '衣服是薄的物品。'], explanation: ['Penjodoh bilangan "helai" digunakan untuk benda yang nipis seperti baju, kain dan kertas.', '量词 "helai" 用于薄的物品，例如衣服、布和纸。'] },
    { type: 'multiple_choice', prompt: ['Kakak memakai ______ cincin emas.', '选出正确的量词（姐姐戴着一枚金戒指）。'], options: ['sebatang', 'sebentuk', 'seekor', 'sehelai'], answer: 'sebentuk', hint: ['Fikirkan benda yang melengkung.', '想一想弯曲的物品用什么量词。'], explanation: ['Penjodoh bilangan "bentuk" digunakan untuk benda seperti cincin dan mata kail.', '量词 "bentuk" 用于戒指和鱼钩等物品。'] },
    { type: 'true_false', prompt: ['Frasa "sebuah pensel" adalah betul.', '词组 "sebuah pensel"（一支铅笔）是正确的。'], answer: ['Salah', '错'], hint: ['Apakah bentuk pensel?', '铅笔是什么形状的？'], explanation: ['Pensel berbentuk panjang, jadi frasa yang betul ialah "sebatang pensel".', '铅笔是长形的，所以正确的说法是 "sebatang pensel"。'] },
    { type: 'short_answer', prompt: ['Tulis penjodoh bilangan yang sesuai untuk bunga dan surat.', '写出适合花和信的量词。'], answer: 'Bunga: kuntum. Surat: pucuk.', hint: ['Kedua-duanya mempunyai penjodoh bilangan yang berlainan.', '两者的量词不同。'], explanation: ['Contohnya, "sekuntum bunga" dan "sepucuk surat".', '例如 "sekuntum bunga"（一朵花）和 "sepucuk surat"（一封信）。'] },
    { type: 'short_answer', prompt: ['Isi tempat kosong: Lima ______ murid sedang membaca di perpustakaan.', '填空（五名学生正在图书馆阅读）。'], answer: 'orang', hint: ['Murid ialah manusia.', '学生是人。'], explanation: ['Penjodoh bilangan "orang" digunakan untuk manusia.', '量词 "orang" 用于人。'] },
    { type: 'long_answer', prompt: ['Betulkan dua kesalahan dalam ayat ini: "Ayah membeli sebatang basikal dan dua buah ikan."', '改正句子中的两个错误："Ayah membeli sebatang basikal dan dua buah ikan."'], answer: 'Ayah membeli sebuah basikal dan dua ekor ikan.', hint: ['Semak penjodoh bilangan bagi kenderaan dan haiwan.', '检查交通工具和动物的量词。'], explanation: ['Basikal ialah kenderaan, jadi gunakan "buah". Ikan ialah haiwan, jadi gunakan "ekor".', '脚踏车是交通工具，用 "buah"。鱼是动物，用 "ekor"。'] },
    { type: 'long_answer', prompt: ['Bina satu ayat bagi setiap penjodoh bilangan ini: "batang", "helai" dan "biji".', '用以下每个量词各造一个马来文句子："batang"、"helai"、"biji"。'], answer: 'Abang menanam sebatang pokok. Emak menjemur tiga helai kain. Adik makan sebiji telur.', hint: ['Pilih satu benda bagi setiap penjodoh bilangan dahulu.', '先为每个量词选一个物品。'], explanation: ['Ini contoh jawapan. "Batang" untuk benda panjang, "helai" untuk benda nipis dan "biji" untuk benda seperti telur atau buah-buahan.', '这是参考答案。"Batang" 用于长形物品，"helai" 用于薄的物品，"biji" 用于鸡蛋或水果等。'] },
    { type: 'long_answer', prompt: ['Tulis satu perenggan pendek tentang lawatan ke pasar. Gunakan sekurang-kurangnya empat penjodoh bilangan yang berlainan.', '用马来文写一小段关于去巴刹的短文，至少用四个不同的量词。'], answer: 'Pada hari Ahad, saya dan ibu pergi ke pasar dengan sebuah kereta. Ibu membeli dua ekor ikan dan sepuluh biji telur. Seorang penjual memberi saya sekuntum bunga.', hint: ['Senaraikan benda yang dijual di pasar dahulu.', '先列出巴刹里卖的东西。'], explanation: ['Ini contoh jawapan. Contoh ini menggunakan "buah", "ekor", "biji", "orang" dan "kuntum". Pastikan setiap penjodoh bilangan sesuai dengan kata namanya.', '这是参考答案，用了 "buah"、"ekor"、"biji"、"orang" 和 "kuntum"。检查每个量词是否配合名词。'] },
  ],
}

export const mandarin: Sample = {
  languages: ['zh', 'en'],
  grade: 'Primary 3',
  topic: '量词 (Measure words)',
  title: ['量词小练习', 'Measure Words Practice'],
  learningObjectives: [
    ['认识常用的量词。', 'Recognise common measure words.'],
    ['为名词选择合适的量词。', 'Choose the right measure word for a noun.'],
    ['用量词写出通顺的句子。', 'Write clear sentences with measure words.'],
  ],
  lessonSummary: [
    '量词是用在数字和名词之间的词。不同的事物要用不同的量词，例如：一本书、两只猫、三条鱼。选择量词时，可以想一想事物的种类和形状。',
    'A measure word goes between a number and a noun. Different things need different measure words, for example 一本书 (a book), 两只猫 (two cats) and 三条鱼 (three fish). Think about what kind of thing it is and what shape it has.',
  ],
  questions: [
    { type: 'multiple_choice', prompt: ['选出正确的量词：一（　　）书', 'Choose the right measure word for a book: 一（　　）书'], options: ['本', '只', '条', '朵'], answer: '本', hint: ['这个量词也用于簿子和字典。', 'It is also used for exercise books and dictionaries.'], explanation: ['书、簿子和字典都用“本”。', '本 is used for books, exercise books and dictionaries.'] },
    { type: 'short_answer', prompt: ['填上量词：花园里开了一（　　）红花。', 'Fill in the measure word for a flower: 花园里开了一（　　）红花。'], answer: '朵', hint: ['云也可以用这个量词。', 'Clouds can use this measure word too.'], explanation: ['花和云都可以用“朵”，如“一朵花”“一朵云”。', '朵 is used for flowers and clouds, as in 一朵花 and 一朵云.'] },
    { type: 'true_false', prompt: ['“一只马”的说法是正确的。', 'The phrase 一只马 is correct.'], answer: ['错', 'False'], hint: ['马有自己专用的量词。', 'Horses have their own measure word.'], explanation: ['马的量词是“匹”，应该说“一匹马”。', 'The measure word for horses is 匹, so it should be 一匹马.'] },
    { type: 'short_answer', prompt: ['填上量词：妈妈送我一（　　）新衣服和一（　　）鞋子。', 'Fill in the measure words for clothes and a pair of shoes: 妈妈送我一（　　）新衣服和一（　　）鞋子。'], answer: '件、双', hint: ['鞋子通常有左右两只。', 'Shoes usually come as a left and a right.'], explanation: ['衣服用“件”。鞋子成对出现，所以用“双”。', '件 is used for clothes. Shoes come in pairs, so use 双.'] },
    { type: 'long_answer', prompt: ['改正句子中的两个错误：“爸爸买了一条鸡和两本鱼。”', 'Correct the two mistakes in this sentence: “爸爸买了一条鸡和两本鱼。”'], answer: '爸爸买了一只鸡和两条鱼。', hint: ['鱼的身体是长长的。', 'A fish has a long body.'], explanation: ['鸡用“只”，鱼用“条”。', '只 is used for chickens and 条 is used for fish.'] },
    { type: 'long_answer', prompt: ['用“把”“张”“辆”各写一个句子。', 'Write one Chinese sentence for each measure word: 把, 张 and 辆.'], answer: '我带了一把雨伞。桌上有一张纸。门口停着一辆车。', hint: ['先为每个量词想一个名词。', 'Think of a noun for each measure word first.'], explanation: ['这是参考答案。“把”用于有柄的物品，“张”用于平而薄的物品，“辆”用于车。', 'This is a sample answer. 把 is for things with a handle, 张 is for flat things and 辆 is for vehicles.'] },
  ],
}
