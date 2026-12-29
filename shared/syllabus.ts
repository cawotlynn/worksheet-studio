/**
 * Malaysian syllabus topics: KSSR (2017 revision) for Primary, KSSM for Form 1-5.
 * Chapter subjects follow the textbook order. Language subjects are organised by
 * skill, because their textbooks are arranged around themes instead of chapters.
 * History and Geography keep the Malay chapter titles used in the textbooks.
 */

export const GRADES = [
  'Primary 1', 'Primary 2', 'Primary 3', 'Primary 4', 'Primary 5', 'Primary 6',
  'Form 1', 'Form 2', 'Form 3', 'Form 4', 'Form 5',
] as const
export type Grade = (typeof GRADES)[number]

export const SUBJECTS = [
  'Mathematics', 'Additional Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology',
  'English', 'Bahasa Melayu', 'Mandarin', 'Geography', 'History',
] as const
export type Subject = (typeof SUBJECTS)[number]

const PRIMARY: Subject[] = ['Mathematics', 'Science', 'English', 'Bahasa Melayu', 'Mandarin']
const LOWER_FORM: Subject[] = ['Mathematics', 'Science', 'English', 'Bahasa Melayu', 'Geography', 'History']
const UPPER_FORM: Subject[] = [
  'Mathematics', 'Additional Mathematics', 'Physics', 'Chemistry', 'Biology',
  'English', 'Bahasa Melayu', 'Geography', 'History',
]

const LANGUAGE_TOPICS = {
  englishPrimaryLower: ['Phonics and spelling', 'Vocabulary', 'Nouns and pronouns', 'Verbs and simple present tense', 'Adjectives', 'Prepositions', 'Sentence building', 'Reading comprehension'],
  englishPrimaryUpper: ['Vocabulary', 'Nouns and pronouns', 'Adjectives and adverbs', 'Simple present tense', 'Simple past tense', 'Future tense', 'Prepositions', 'Conjunctions', 'Punctuation', 'Reading comprehension', 'Guided writing'],
  englishForm: ['Vocabulary and idioms', 'Tenses', 'Subject-verb agreement', 'Modals', 'Active and passive voice', 'Reported speech', 'Conditionals', 'Relative clauses', 'Connectors', 'Reading comprehension', 'Essay writing', 'Literature'],
  malayPrimaryLower: ['Suku kata dan perkataan', 'Kata nama', 'Kata kerja', 'Kata adjektif', 'Penjodoh bilangan', 'Kata hubung', 'Tanda baca', 'Bina ayat', 'Pemahaman'],
  malayPrimaryUpper: ['Kata nama', 'Kata kerja', 'Kata adjektif', 'Penjodoh bilangan', 'Kata hubung dan kata sendi nama', 'Imbuhan', 'Ayat aktif dan ayat pasif', 'Peribahasa', 'Pemahaman', 'Penulisan karangan'],
  malayForm: ['Golongan kata', 'Imbuhan', 'Ayat aktif dan ayat pasif', 'Ayat majmuk', 'Kesalahan tatabahasa', 'Peribahasa', 'Pemahaman', 'Rumusan', 'Penulisan karangan', 'Komsas'],
  mandarinLower: ['汉语拼音 (Pinyin)', '识字与笔画 (Characters and strokes)', '词语 (Vocabulary)', '量词 (Measure words)', '反义词与近义词 (Antonyms and synonyms)', '造句 (Sentence building)', '标点符号 (Punctuation)', '看图写话 (Picture writing)', '阅读理解 (Reading comprehension)'],
  mandarinUpper: ['词语运用 (Vocabulary in use)', '量词 (Measure words)', '成语 (Idioms)', '关联词 (Connectives)', '修辞手法 (Figures of speech)', '病句修改 (Correcting sentences)', '标点符号 (Punctuation)', '阅读理解 (Reading comprehension)', '古诗 (Classical poems)', '作文 (Composition)'],
}

function spread(grades: Grade[], topics: string[]): Partial<Record<Grade, string[]>> {
  return Object.fromEntries(grades.map((grade) => [grade, topics]))
}
const FORMS: Grade[] = ['Form 1', 'Form 2', 'Form 3', 'Form 4', 'Form 5']

const TOPICS: Record<Subject, Partial<Record<Grade, string[]>>> = {
  Mathematics: {
    'Primary 1': ['Whole numbers up to 100', 'Addition and subtraction', 'Fractions', 'Money', 'Time', 'Length, mass and volume', 'Shapes and space', 'Data handling'],
    'Primary 2': ['Whole numbers up to 1,000', 'Addition and subtraction', 'Multiplication and division', 'Fractions', 'Decimals', 'Money', 'Time', 'Length, mass and volume', 'Shapes and space', 'Data handling'],
    'Primary 3': ['Whole numbers up to 10,000', 'Addition and subtraction', 'Multiplication and division', 'Fractions', 'Decimals', 'Percentages', 'Money', 'Time', 'Length, mass and volume', 'Shapes and space', 'Data handling'],
    'Primary 4': ['Whole numbers up to 100,000', 'Basic operations', 'Fractions', 'Decimals', 'Percentages', 'Money', 'Time', 'Length, mass and volume', 'Shapes and space', 'Coordinates, ratio and proportion', 'Data handling'],
    'Primary 5': ['Whole numbers up to 1,000,000', 'Basic operations', 'Fractions', 'Decimals', 'Percentages', 'Money', 'Time', 'Length, mass and volume', 'Shapes and space', 'Coordinates, ratio and proportion', 'Data handling'],
    'Primary 6': ['Whole numbers up to 10 million', 'Basic operations', 'Fractions', 'Decimals', 'Percentages', 'Money', 'Time', 'Length, mass and volume', 'Shapes and space', 'Coordinates, ratio and proportion', 'Data handling and likelihood'],
    'Form 1': ['Rational Numbers', 'Factors and Multiples', 'Squares, Square Roots, Cubes and Cube Roots', 'Ratios, Rates and Proportions', 'Algebraic Expressions', 'Linear Equations', 'Linear Inequalities', 'Lines and Angles', 'Basic Polygons', 'Perimeter and Area', 'Introduction to Set', 'Data Handling', "The Pythagoras' Theorem"],
    'Form 2': ['Patterns and Sequences', 'Factorisation and Algebraic Fractions', 'Algebraic Formulae', 'Polygons', 'Circles', 'Three-Dimensional Geometrical Shapes', 'Coordinates', 'Graphs of Functions', 'Speed and Acceleration', 'Gradient of a Straight Line', 'Isometric Transformations', 'Measures of Central Tendencies', 'Simple Probability'],
    'Form 3': ['Indices', 'Standard Form', 'Savings, Investments, Credit and Debt', 'Scale Drawings', 'Trigonometric Ratios', 'Angles and Tangents of Circles', 'Plans and Elevations', 'Loci in Two Dimensions', 'Straight Lines'],
    'Form 4': ['Quadratic Functions and Equations in One Variable', 'Number Bases', 'Logical Reasoning', 'Operations on Sets', 'Network in Graph Theory', 'Linear Inequalities in Two Variables', 'Graphs of Motion', 'Measures of Dispersion for Ungrouped Data', 'Probability of Combined Events', 'Financial Management'],
    'Form 5': ['Variation', 'Matrices', 'Insurance', 'Taxation', 'Congruency, Enlargement and Combined Transformations', 'Ratios and Graphs of Trigonometric Functions', 'Measures of Dispersion for Grouped Data', 'Mathematical Modeling'],
  },
  'Additional Mathematics': {
    'Form 4': ['Functions', 'Quadratic Functions', 'Systems of Equations', 'Indices, Surds and Logarithms', 'Progressions', 'Linear Law', 'Coordinate Geometry', 'Vectors', 'Solution of Triangles', 'Index Numbers'],
    'Form 5': ['Circular Measure', 'Differentiation', 'Integration', 'Permutation and Combination', 'Probability Distribution', 'Trigonometric Functions', 'Linear Programming', 'Kinematics of Linear Motion'],
  },
  Science: {
    'Primary 1': ['Scientific skills', 'Science room rules', 'Living and non-living things', 'Humans', 'Animals', 'Plants', 'Magnets', 'Absorption', 'Earth'],
    'Primary 2': ['Scientific skills', 'Humans', 'Animals', 'Plants', 'Light and dark', 'Electricity', 'Mixtures', 'Earth', 'Technology'],
    'Primary 3': ['Scientific skills', 'Humans', 'Animals', 'Plants', 'Measurement', 'Density', 'Acid and alkali', 'Solar System', 'Machines'],
    'Primary 4': ['Scientific skills', 'Humans', 'Animals', 'Plants', 'Photosynthesis', 'Properties of light', 'Sound', 'Energy', 'Materials', 'Earth', 'Machines'],
    'Primary 5': ['Scientific skills', 'Humans', 'Animals', 'Plants', 'Electricity', 'Heat', 'Rusting', 'Matter', 'Phases of the Moon and constellations', 'Machines'],
    'Primary 6': ['Scientific skills', 'Humans', 'Microorganisms', 'Interaction among living things', 'Preservation and conservation', 'Force', 'Speed', 'Food preservation', 'Waste materials', 'Eclipses', 'Galaxies', 'Stability and strength', 'Technology'],
    'Form 1': ['Introduction to Scientific Investigation', 'Cell as the Basic Unit of Life', 'Coordination and Response', 'Reproduction', 'Matter', 'The Periodic Table', 'Air', 'Light and Optics', 'Earth'],
    'Form 2': ['Biodiversity', 'Ecosystem', 'Nutrition', 'Human Health', 'Water and Solution', 'Acid and Alkali', 'Electricity and Magnetism', 'Force and Motion', 'Heat', 'Sound Waves', 'Stars and Galaxies in the Universe', 'The Solar System', 'Meteoroid, Asteroid and Comet'],
    'Form 3': ['Stimuli and Responses', 'Respiration', 'Transportation', 'Reactivity of Metals', 'Thermochemistry', 'Electricity and Magnetism', 'Energy and Power', 'Radioactivity', 'Space Weather', 'Space Exploration'],
  },
  Physics: {
    'Form 4': ['Measurement', 'Force and Motion I', 'Gravitation', 'Heat', 'Waves', 'Light and Optics'],
    'Form 5': ['Force and Motion II', 'Pressure', 'Electricity', 'Electromagnetism', 'Electronics', 'Nuclear Physics', 'Quantum Physics'],
  },
  Chemistry: {
    'Form 4': ['Introduction to Chemistry', 'Matter and the Atomic Structure', 'The Mole Concept, Chemical Formula and Equation', 'The Periodic Table of Elements', 'Chemical Bond', 'Acid, Base and Salt', 'Rate of Reaction', 'Manufactured Substances in Industry'],
    'Form 5': ['Redox Equilibrium', 'Carbon Compound', 'Thermochemistry', 'Polymer', 'Consumer and Industrial Chemistry'],
  },
  Biology: {
    'Form 4': ['Introduction to Biology and Laboratory Rules', 'Cell Biology and Organisation', 'Movement of Substances across a Plasma Membrane', 'Chemical Composition in a Cell', 'Metabolism and Enzymes', 'Cell Division', 'Cellular Respiration', 'Respiratory Systems in Humans and Animals', 'Nutrition and the Human Digestive System', 'Transport in Humans and Animals', 'Immunity in Humans', 'Coordination and Response in Humans', 'Homeostasis and the Human Urinary System', 'Support and Movement in Humans and Animals', 'Reproduction, Development and Growth'],
    'Form 5': ['Organisation of Plant Tissues and Growth', 'Leaf Structure and Function', 'Nutrition in Plants', 'Transport in Plants', 'Response in Plants', 'Sexual Reproduction in Flowering Plants', 'Adaptations of Plants in Different Habitats', 'Biodiversity', 'Ecosystem', 'Environmental Sustainability', 'Inheritance', 'Variation', 'Genetic Technology'],
  },
  English: {
    ...spread(['Primary 1', 'Primary 2', 'Primary 3'], LANGUAGE_TOPICS.englishPrimaryLower),
    ...spread(['Primary 4', 'Primary 5', 'Primary 6'], LANGUAGE_TOPICS.englishPrimaryUpper),
    ...spread(FORMS, LANGUAGE_TOPICS.englishForm),
  },
  'Bahasa Melayu': {
    ...spread(['Primary 1', 'Primary 2', 'Primary 3'], LANGUAGE_TOPICS.malayPrimaryLower),
    ...spread(['Primary 4', 'Primary 5', 'Primary 6'], LANGUAGE_TOPICS.malayPrimaryUpper),
    ...spread(FORMS, LANGUAGE_TOPICS.malayForm),
  },
  Mandarin: {
    ...spread(['Primary 1', 'Primary 2', 'Primary 3'], LANGUAGE_TOPICS.mandarinLower),
    ...spread(['Primary 4', 'Primary 5', 'Primary 6'], LANGUAGE_TOPICS.mandarinUpper),
  },
  Geography: {
    'Form 1': ['Arah', 'Kedudukan', 'Peta Lakar', 'Lakaran Peta Malaysia', 'Bumi', 'Bentuk Muka Bumi', 'Saliran', 'Penduduk di Malaysia', 'Petempatan di Malaysia', 'Bentuk Muka Bumi dan Saliran di Asia Tenggara', 'Penduduk dan Petempatan di Asia Tenggara', 'Sumber Air', 'Sisa Domestik'],
    'Form 2': ['Skala dan Jarak', 'Peta Topografi', 'Pengaruh Pergerakan Bumi terhadap Cuaca dan Iklim', 'Cuaca dan Iklim di Malaysia', 'Pengangkutan di Malaysia', 'Telekomunikasi di Malaysia', 'Kepelbagaian Iklim di Asia', 'Pengangkutan di Asia', 'Pemanasan Global', 'Teknologi Hijau'],
    'Form 3': ['Jadual dan Graf', 'Carta Pai', 'Persekitaran Fizikal, Tumbuh-tumbuhan dan Hidupan Liar', 'Tumbuh-tumbuhan Semula Jadi di Malaysia', 'Hidupan Liar di Malaysia', 'Sumber Semula Jadi di Malaysia', 'Kegiatan Ekonomi di Malaysia', 'Tumbuh-tumbuhan dan Hidupan Liar di Dunia', 'Sumber Semula Jadi dan Kerjasama Ekonomi di Dunia', 'Sumber Hutan', 'Kitar Semula'],
    'Form 4': ['Arah dan Kedudukan dalam Peta Topografi', 'Skala, Jarak dan Luas dalam Peta Topografi', 'Ketinggian dan Keratan Rentas', 'Pandang Darat dalam Peta Topografi', 'Pergerakan Plat Tektonik', 'Pembentukan dan Kepentingan Batuan', 'Luluh Hawa', 'Gerakan Jisim', 'Pembentukan dan Kelestarian Sungai', 'Tindakan Ombak di Pinggir Pantai', 'Taburan Penduduk Dunia', 'Pertambahan Penduduk di Dunia', 'Migrasi Penduduk', 'Petempatan', 'Urbanisasi'],
    'Form 5': ['Fenomena Cuaca dan Iklim', 'Cuaca dan Iklim serta Pengaruhnya', 'Tumbuh-tumbuhan Semula Jadi dan Hidupan Liar', 'Pemeliharaan dan Pemuliharaan', 'Sumber Tenaga', 'Kesan Penerokaan dan Pengurusan Sumber Tenaga', 'Kegiatan Ekonomi Utama', 'Kesan Kegiatan Ekonomi terhadap Alam Sekitar'],
  },
  History: {
    'Form 1': ['Mengenali Sejarah', 'Zaman Air Batu', 'Zaman Prasejarah', 'Mengenali Tamadun', 'Tamadun Awal Dunia', 'Tamadun Yunani dan Rom', 'Tamadun India dan China', 'Tamadun Islam dan Sumbangannya'],
    'Form 2': ['Kerajaan Alam Melayu', 'Pemerintahan dan Ekonomi Kerajaan Alam Melayu', 'Sosiobudaya Kerajaan Alam Melayu', 'Agama, Kepercayaan dan Warisan', 'Kesultanan Melayu Melaka', 'Kesultanan Johor Riau', 'Kesultanan Pahang, Perak, Terengganu dan Selangor', 'Kerajaan Kedah, Kelantan, Negeri Sembilan dan Perlis', 'Warisan Kedah, Kelantan, Negeri Sembilan dan Perlis', 'Sarawak dan Sabah'],
    'Form 3': ['Kedatangan Kuasa Barat', 'Negeri-negeri Selat', 'Negeri-negeri Melayu Bersekutu', 'Negeri-negeri Melayu Tidak Bersekutu', 'Pentadbiran Barat di Sarawak dan Sabah', 'Kesan Pentadbiran Barat', 'Penentangan Masyarakat Tempatan', 'Raja dan Pembesar Melayu Menangani Cabaran Barat'],
    'Form 4': ['Warisan Negara Bangsa', 'Kebangkitan Nasionalisme', 'Konflik Dunia dan Pendudukan Jepun', 'Era Peralihan Kuasa British', 'Persekutuan Tanah Melayu 1948', 'Ancaman Komunis dan Darurat', 'Usaha ke Arah Kemerdekaan', 'Pilihan Raya', 'Perlembagaan Persekutuan Tanah Melayu 1957', 'Pemasyhuran Kemerdekaan'],
    'Form 5': ['Kedaulatan Negara', 'Perlembagaan Persekutuan', 'Raja Berperlembagaan dan Demokrasi Berparlimen', 'Sistem Persekutuan', 'Pembentukan Malaysia', 'Cabaran Selepas Pembentukan Malaysia', 'Membina Kesejahteraan Negara', 'Membina Kemakmuran Negara', 'Dasar Luar Malaysia', 'Kecemerlangan Malaysia di Persada Dunia'],
  },
}

export function subjectsFor(grade: Grade): Subject[] {
  if (grade.startsWith('Primary')) return PRIMARY
  return grade === 'Form 4' || grade === 'Form 5' ? UPPER_FORM : LOWER_FORM
}

export function topicsFor(grade: Grade, subject: Subject): string[] {
  return TOPICS[subject][grade] ?? []
}
