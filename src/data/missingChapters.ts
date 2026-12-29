import { ChapterData, ClassLevel, DiagramType, SubjectSlug } from '../types';
import { buildRichChapter } from './chapterBuilder';

interface MissingBlueprint {
  num: number;
  title: string;
  focus: string;
  keyRule: string;
  conceptNote: string;
  application: string;
  formula?: { label: string; expression: string; meaning: string };
  question: string;
  answer: string;
  quizQ: string;
  quizOptions: string[];
  correctIdx: number;
}

interface MissingBookCatalog {
  classLevel: ClassLevel;
  subjectSlug: SubjectSlug;
  bookTitle: string;
  instructor: string;
  diagram: DiagramType;
  topics: MissingBlueprint[];
}

const MISSING_CATALOG: MissingBookCatalog[] = [
  // ===================== CLASS 7 — GANITA PRAKASH (Missing Ch 4) =====================
  {
    classLevel: 7,
    subjectSlug: 'mathematics',
    bookTitle: 'Ganita Prakash — Class VII (New NCERT)',
    instructor: 'Dr. Meera Kulkarni',
    diagram: 'statistics',
    topics: [
      {
        num: 4,
        title: 'Expressions using Letter-Numbers',
        focus: 'Algebraic variables, terms, coefficients, like/unlike terms, and simplifying linear expressions.',
        keyRule: 'Only like terms (matching exact variable parts) may be added or subtracted directly.',
        conceptNote: 'Letter-numbers represent unknown or changing quantities cleanly, letting one compact formula describe infinitely many cases.',
        application: 'Pattern rules, perimeter formulas, billing totals, and coding variables.',
        formula: { label: 'Combining Like Terms', expression: '3a + 5b + 2a − b = 5a + 4b', meaning: 'Group coefficients of matching variables separately.' },
        question: 'Simplify: 7x + 4y − 3x + 2y − 5.',
        answer: '(7x − 3x) + (4y + 2y) − 5 = 4x + 6y − 5.',
        quizQ: 'Which pair consists of LIKE terms?',
        quizOptions: ['3x and 3y', '4a and 7a', '5x and 5x²', '2ab and 2a'],
        correctIdx: 1,
      },
    ],
  },
  // ===================== CLASS 7 — CURIOSITY (Missing Ch 11–12) =====================
  {
    classLevel: 7,
    subjectSlug: 'science',
    bookTitle: 'Curiosity — Class VII (New NCERT)',
    instructor: 'Prof. Arjun Nair',
    diagram: 'water-cycle',
    topics: [
      {
        num: 11,
        title: 'Wastewater Story',
        focus: 'Sewage composition, wastewater treatment plant (WWTP) stages, sanitation, and clean water recovery.',
        keyRule: 'Never pour cooking oils, paints, or medicines down drains—they clog pipes and kill helpful microbes.',
        conceptNote: 'Screening removes rags/plastics, grit tanks settle sand, clarifiers drop sludge, and aeration tanks let bacteria digest organic waste.',
        application: 'Municipal water safety and hygiene.',
        question: 'List the three physical/biological stages inside a wastewater treatment plant.',
        answer: '1. Bar screens remove large solids, 2. Grit/sand settling tank and clarifier remove sludge, 3. Aeration tank allows aerobic bacteria to break down waste.',
        quizQ: 'Which organisms break down human waste inside aeration tanks?',
        quizOptions: ['Fishes', 'Aerobic bacteria', 'Algae only', 'Insects'],
        correctIdx: 1,
      },
      {
        num: 12,
        title: 'Forests: Our Lifeline',
        focus: 'Forest canopy layers, food webs, decomposers, humus, oxygen balance, and flood prevention.',
        keyRule: 'Forests act as dynamic green lungs that purify air, anchor soil, and recharge groundwater.',
        conceptNote: 'Decomposers (fungi, bacteria) convert fallen leaves into nutrient-rich humus so soil stays fertile naturally.',
        application: 'Climate stability, watershed protection, and biodiversity conservation.',
        question: 'How do forests help prevent sudden floods during heavy monsoons?',
        answer: 'Tree roots hold soil firmly and canopy leaves slow raindrops, letting rainwater seep gently into the ground instead of rushing off.',
        quizQ: 'Dead plant and animal matter turns into dark nutrient-rich soil called:',
        quizOptions: ['Gravel', 'Humus', 'Sand', 'Clay'],
        correctIdx: 1,
      },
    ],
  },
  // ===================== CLASS 7 — EXPLORING SOCIETY (Missing Ch 6–9) =====================
  {
    classLevel: 7,
    subjectSlug: 'social-science',
    bookTitle: 'Exploring Society: India and Beyond — Class VII',
    instructor: 'Mr. Rohan Verma',
    diagram: 'timeline',
    topics: [
      {
        num: 6,
        title: 'The Age of Reorganisation',
        focus: 'Post-Mauryan kingdoms: Shungas, Satavahanas, Indo-Greeks, Kushanas, and South Indian Sangam dynasties.',
        keyRule: 'Maritime ports and the Silk Route linked Indian spices, textiles, and philosophies with Rome and Central Asia.',
        conceptNote: 'Cheras, Cholas, and Pandyas flourished in southern India, patronising vibrant Sangam Tamil literature and coastal trade.',
        application: 'Connecting ancient trade corridors to cultural exchange.',
        question: 'Name the three celebrated Sangam kingdoms of early South India.',
        answer: 'The Cheras, Cholas, and Pandyas.',
        quizQ: 'Which poetic anthology preserves the history of early South Indian society?',
        quizOptions: ['Arthashastra', 'Sangam literature', 'Indica', 'Panchatantra'],
        correctIdx: 1,
      },
      {
        num: 7,
        title: 'The Gupta Era: An Age of Tireless Creativity',
        focus: 'Samudragupta, Chandragupta II, Aryabhata, Kalidasa, Nalanda University, and metallurgy.',
        keyRule: 'Advances in zero, decimal place value, astronomy, medicine, and literature flourished together.',
        conceptNote: 'The rust-resistant Iron Pillar of Mehrauli reflects extraordinary ancient Indian metallurgy.',
        application: 'Science heritage and classical arts.',
        question: 'Name two landmark contributions of Aryabhata.',
        answer: 'Explaining Earth’s rotation on its axis (causing day/night) and calculating an accurate approximation of pi (π) and eclipses.',
        quizQ: 'Which famous ancient residential university thrived in Bihar during the Gupta era?',
        quizOptions: ['Taxila', 'Nalanda', 'Oxford', 'Alexandria'],
        correctIdx: 1,
      },
      {
        num: 8,
        title: 'How the Land Becomes Sacred',
        focus: 'Rivers, mountains, sacred groves, pilgrimage circuits, and ecological respect across traditions.',
        keyRule: 'Cultural reverence for rivers and forests helped communities conserve fragile ecosystems for centuries.',
        conceptNote: 'Sacred groves (devarai/kavu) preserve rare medicinal plants and wildlife inside living heritage sites.',
        application: 'Cultural geography and environmental ethics.',
        question: 'How do sacred groves support local biodiversity?',
        answer: 'Customary taboos protect trees and animals inside groves from logging and hunting, creating safe wildlife sanctuaries.',
        quizQ: 'What is a community-protected forest patch conserved for spiritual reasons called?',
        quizOptions: ['Plantation', 'Sacred grove', 'Quarry', 'Pasture'],
        correctIdx: 1,
      },
      {
        num: 9,
        title: 'From the Rulers to the Ruled: Types of Governments',
        focus: 'Democracy, monarchy, theocracy, dictatorship, and why accountability matters.',
        keyRule: 'In a democracy, leaders derive authority from citizens through free, periodic elections.',
        conceptNote: 'Dictatorships concentrate unchecked power, whereas democracies protect rights via courts and free expression.',
        application: 'Comparative civics and global awareness.',
        question: 'State the key difference between a monarchy and a representative democracy.',
        answer: 'In a monarchy power passes hereditarily to a king/queen; in a democracy citizens elect accountable representatives for fixed terms.',
        quizQ: 'Which form of government places ultimate power in the hands of its citizens?',
        quizOptions: ['Dictatorship', 'Democracy', 'Autocracy', 'Oligarchy'],
        correctIdx: 1,
      },
    ],
  },
  // ===================== CLASS 8 — SCIENCE CURIOSITY (Missing Ch 1, 7, 8, 9, 11, 12, 13) =====================
  {
    classLevel: 8,
    subjectSlug: 'science',
    bookTitle: 'Curiosity — Class VIII (New NCERT)',
    instructor: 'Prof. Arjun Nair',
    diagram: 'atom',
    topics: [
      {
        num: 1,
        title: 'Exploring the Investigative World of Science',
        focus: 'Controlled variables, fair testing, hypothesis design, recording observations, and peer review.',
        keyRule: 'Change ONLY one independent variable at a time to identify true cause-and-effect reliably.',
        conceptNote: 'Keeping constants fixed prevents confusing extra influences with the variable under study.',
        application: 'Designing science fair experiments and analysing claims.',
        question: 'Why do experiments require a control setup?',
        answer: 'A control provides a baseline comparison showing what happens without the experimental change.',
        quizQ: 'In a fair test, how many independent variables should you change at once?',
        quizOptions: ['Zero', 'Exactly one', 'All of them', 'Five'],
        correctIdx: 1,
      },
      {
        num: 7,
        title: 'Particulate Nature of Matter',
        focus: 'Particle spacing, interparticle attraction, diffusion, compressibility, and solid–liquid–gas states.',
        keyRule: 'Particles of matter are in constant random motion—fastest in gases and tightest in solids.',
        conceptNote: 'Heating speeds up particle motion, letting solids melt into liquids and liquids evaporate into gases.',
        application: 'Aroma diffusion, LPG gas compression, and cooling systems.',
        question: 'Why can gases be compressed easily into cylinders while liquids cannot?',
        answer: 'Gas particles sit far apart with vast empty space between them, whereas liquid particles are already packed closely.',
        quizQ: 'In which state of matter is interparticle attraction strongest?',
        quizOptions: ['Gas', 'Liquid', 'Solid', 'Steam'],
        correctIdx: 2,
      },
      {
        num: 8,
        title: 'Nature of Matter: Elements, Compounds, and Mixtures',
        focus: 'Pure substances vs mixtures, fixed chemical ratios, symbols, and alloys.',
        keyRule: 'Compounds have fixed ratios and brand-new properties; mixtures retain their components’ individual properties.',
        conceptNote: 'Hydrogen (flammable) and oxygen (supports burning) combine chemically to form water (extinguishes fire!).',
        application: 'Chemistry labs, metallurgy, and air quality analysis.',
        question: 'Give one clear difference between air and pure water.',
        answer: 'Air is a variable physical mixture of gases; water (H₂O) is a pure compound with a fixed 2:1 hydrogen-to-oxygen ratio.',
        quizQ: 'Which of these is a chemical compound?',
        quizOptions: ['Air', 'Saltwater', 'Carbon dioxide', 'Soil'],
        correctIdx: 2,
      },
      {
        num: 9,
        title: 'The Amazing World of Solutes, Solvents, and Solutions',
        focus: 'Soluble vs insoluble, concentration, saturated solutions, effect of temperature, and solubility.',
        keyRule: 'Solute + Solvent = Solution; warming usually increases solid solubility in water.',
        conceptNote: 'A saturated solution cannot dissolve additional solute at that given temperature.',
        application: 'Cooking syrups, ORS hydration drinks, and pharmacy preparations.',
        question: 'How can you dissolve extra sugar into an already saturated sugar-water beaker?',
        answer: 'Gently heat the solution or add more water (solvent).',
        quizQ: 'In saltwater, what role does water play?',
        quizOptions: ['Solute', 'Solvent', 'Residue', 'Precipitate'],
        correctIdx: 1,
      },
      {
        num: 11,
        title: 'Keeping Time with the Skies',
        focus: 'Lunar phases, waxing/waning crescents, solar day vs lunar month, and Indian lunisolar calendars.',
        keyRule: 'Moon phases change because we view varying sunlit fractions as the Moon orbits Earth every ~29.5 days.',
        conceptNote: 'Festivals like Diwali and Eid trace lunar rhythms, while Makar Sankranti follows the solar position.',
        application: 'Astronomy, tide tracking, and cultural calendars.',
        question: 'Explain why we always see nearly the same face of the Moon from Earth.',
        answer: 'The Moon takes the same time (~27.3 days) to spin once on its axis as it takes to orbit Earth once.',
        quizQ: 'Approximately how many days separate two consecutive Full Moons?',
        quizOptions: ['7 days', '14 days', '29.5 days', '365 days'],
        correctIdx: 2,
      },
      {
        num: 12,
        title: 'How Nature Works in Harmony',
        focus: 'Ecosystems, producers, consumers, decomposers, food chains/webs, and ecological balance.',
        keyRule: 'Removing one keystone species ripples across the entire food web.',
        conceptNote: 'Energy flows one-way from Sun → plants → herbivores → carnivores, while nutrients recycle continuously via decomposers.',
        application: 'Wetland conservation and sustainable farming.',
        question: 'State the difference between a food chain and a food web.',
        answer: 'A food chain traces one linear feeding pathway; a food web links many overlapping food chains across an ecosystem.',
        quizQ: 'Which group produces food directly using sunlight in an ecosystem?',
        quizOptions: ['Producers (green plants)', 'Carnivores', 'Decomposers', 'Scavengers'],
        correctIdx: 0,
      },
      {
        num: 13,
        title: 'Our Home: Earth, a Unique Life Sustaining Planet',
        focus: 'Goldilocks habitable zone, liquid water, oxygen-rich atmosphere, magnetic shield, and ozone protection.',
        keyRule: 'Earth sustains life thanks to liquid water, balanced greenhouse warmth, oxygen, and a protective magnetosphere.',
        conceptNote: 'Human greenhouse gas surges disrupt Earth’s delicate temperature equilibrium, requiring clean-energy transitions.',
        application: 'Climate action and astrobiology.',
        question: 'Name two reasons Earth sustains liquid water while Mars and Venus do not.',
        answer: 'Earth orbits at the ideal distance from the Sun and holds a balanced atmosphere providing comfortable pressure and moderate greenhouse warmth.',
        quizQ: 'What shields Earth’s atmosphere from being stripped by solar wind particles?',
        quizOptions: ['Clouds', 'Earth’s magnetic field', 'Mountains', 'Ocean tides'],
        correctIdx: 1,
      },
    ],
  },
  // ===================== CLASS 8 — POORVI (Complete Units 1–5 Chapters) =====================
  {
    classLevel: 8,
    subjectSlug: 'english',
    bookTitle: 'Poorvi — Class VIII (New NCERT)',
    instructor: 'Ms. Ananya Sen',
    diagram: 'poem',
    topics: [
      { num: 2, title: 'A Concrete Example', focus: 'Unit 1 Poetry: Humorous poem exploring Mrs. Jones’s unusual stone garden.', keyRule: 'Gentle irony contrasts literal expectations with playful reality.', conceptNote: 'Poets use puns like "concrete example" to surprise readers with double meanings.', application: 'Identifying puns and playful rhyme.', question: 'What pun lies inside the title "A Concrete Example"?', answer: 'It plays on "concrete" meaning both a clear real example and actual stone/cement.', quizQ: 'Which literary device gives a phrase two playful meanings?', quizOptions: ['Pun', 'Simile', 'Metaphor', 'Alliteration'], correctIdx: 0 },
      { num: 3, title: 'Wisdom Paves the Way', focus: 'Unit 1 Play: Four observant youths deduce a lost camel’s traits from tiny clues.', keyRule: 'Sharp observation and calm reasoning uncover hidden truths.', conceptNote: 'Noticing footprints, chewed leaves on one side, and ants around honey reveals details without seeing the camel.', application: 'Deductive thinking and dialogue writing.', question: 'How did the youths know the camel was blind in one eye?', answer: 'It had grazed leaves only on one side of the narrow path, leaving the opposite side untouched.', quizQ: 'What skill guided the travellers’ clever deductions?', quizOptions: ['Guessing', 'Keen observation', 'Superstition', 'Loud arguing'], correctIdx: 1 },
      { num: 4, title: 'A Tale of Valour: Major Somnath Sharma', focus: 'Unit 2 (Values & Dispositions): India’s first Param Vir Chakra recipient defending Badgam in 1947.', keyRule: 'Courage under overwhelming odds rests on duty, teamwork, and selfless resolve.', conceptNote: 'Even with a fractured arm in plaster, Major Somnath Sharma led D Company to halt a massive advance on Srinagar airfield.', application: 'Biographical writing and civic gratitude.', question: 'Why was Major Somnath Sharma awarded the Param Vir Chakra?', answer: 'For supreme gallantry and leadership defending Badgam and Srinagar airfield despite heavy casualties and being vastly outnumbered.', quizQ: 'Major Somnath Sharma received India’s first:', quizOptions: ['Bharat Ratna', 'Param Vir Chakra', 'Arjuna Award', 'Padma Shri'], correctIdx: 1 },
      { num: 5, title: 'Somebody’s Mother', focus: 'Unit 2 Poetry: A compassionate schoolboy helps an elderly woman cross a snowy street.', keyRule: 'Small acts of kindness echo far beyond the moment.', conceptNote: 'While bustling crowds hurried past, one boy paused hoping someone would someday extend the same care to his own mother.', application: 'Empathy essays and poetic theme.', question: 'What motivated the schoolboy to help the elderly woman?', answer: 'He thought she was somebody’s mother and wished a kind stranger would help his own mother if she grew old and weak.', quizQ: 'What weather setting emphasises the woman’s vulnerability?', quizOptions: ['Hot desert', 'Winter snow and ice', 'Spring rain', 'Autumn breeze'], correctIdx: 1 },
      { num: 6, title: 'Verghese Kurien — I Too Had a Dream', focus: 'Unit 2 Prose: Architect of India’s White Revolution and the Amul dairy cooperative.', keyRule: 'Farmer-owned cooperatives empower rural producers through fair pricing and collective scale.', conceptNote: 'Operation Flood transformed India from milk scarcity to the world’s largest milk producer.', application: 'Inspirational letter writing and economic awareness.', question: 'What was Operation Flood?', answer: 'The cooperative movement led by Dr. Verghese Kurien that dramatically boosted India’s milk production and farmer incomes.', quizQ: 'Dr. Verghese Kurien is celebrated as the Father of India’s:', quizOptions: ['Green Revolution', 'White Revolution', 'Blue Revolution', 'Digital Revolution'], correctIdx: 1 },
      { num: 7, title: 'The Case of the Fifth Word', focus: 'Unit 3 (Mystery & Magic): Detective Leroy Brown solves a clever code left in a dictionary.', keyRule: 'Noticing what is OUT OF PLACE solves most mysteries.', conceptNote: 'Careful reading of subtle clues and punctuation exposes a hidden clue about stolen jewellery.', application: 'Comprehension inference and mystery storytelling.', question: 'How did the detective decode the suspect’s seemingly ordinary note?', answer: 'By spotting the unusual alphabetical word pattern that pointed directly to the hidden location.', quizQ: 'What quality defines a strong detective story reader?', quizOptions: ['Skimming quickly', 'Paying close attention to details', 'Ignoring dialogue', 'Reading only the last page'], correctIdx: 1 },
      { num: 8, title: 'The Magic Brush of Dreams', focus: 'Unit 3 Poetry: Retelling the folktale of Gopi whose painted gifts come alive for the poor.', keyRule: 'Gifts used with generosity heal communities; greed destroys them.', conceptNote: 'Gopi refuses to paint riches for a greedy landlord and instead draws rain, tools, and food for villagers.', application: 'Moral comparison and ballad rhythm.', question: 'Why did Gopi refuse to paint gold for the greedy Zamindar?', answer: 'She pledged to use her magical brush solely to help hardworking people in real need.', quizQ: 'What happens to Gopi’s paintings of food and water?',
        quizOptions: ['They fade', 'They become real', 'They melt', 'They turn to stone'], correctIdx: 1 },
      { num: 9, title: 'Spectacular Wonders', focus: 'Unit 3 Prose: Natural marvels including living root bridges of Meghalaya and Lonar Crater.', keyRule: 'Nature and patient human stewardship create extraordinary living architecture.', conceptNote: 'Khasi and Jaintia communities weave rubber-tree roots across rivers for decades to grow flood-proof living bridges.', application: 'Descriptive report writing.', question: 'Why are Meghalaya’s living root bridges suited to heavy monsoon terrain?', answer: 'Unlike wood or iron bridges that rot or rust, living roots grow stronger and thicker every decade.', quizQ: 'Living root bridges are famously found in which Indian state?', quizOptions: ['Rajasthan', 'Meghalaya', 'Gujarat', 'Punjab'], correctIdx: 1 },
      { num: 10, title: 'The Cherry Tree', focus: 'Unit 4 (Environment): Ruskin Bond’s beloved tale of Rakesh nurturing a tiny cherry seed.', keyRule: 'Patient care over years turns tiny beginnings into lasting shelter.', conceptNote: 'Despite goats, monsoons, and a careless scythe, the resilient sapling survives to bloom outside Rakesh’s window.', application: 'Nature journaling and character growth.', question: 'What hardships did Rakesh’s young cherry tree survive?', answer: 'A wandering goat ate its leaves, a grass-cutter clipped its stem, and harsh winters slowed growth.', quizQ: 'Who wrote "The Cherry Tree"?', quizOptions: ['Ruskin Bond', 'R.K. Narayan', 'Sudha Murty', 'Rabindranath Tagore'], correctIdx: 0 },
    ],
  },
  // ===================== CLASS 8 — EXPLORING SOCIETY (Missing Ch 3, 4, 7) =====================
  {
    classLevel: 8,
    subjectSlug: 'social-science',
    bookTitle: 'Exploring Society: India and Beyond — Class VIII',
    instructor: 'Mr. Rohan Verma',
    diagram: 'globe',
    topics: [
      { num: 3, title: 'Reshaping India’s Political Map', focus: 'Regional empires, Mughal administration, Maratha expansion, and Sikh confederacy (13th–18th c.).', keyRule: 'Trade networks, artillery, and adaptive regional alliances reshaped control over the subcontinent.', conceptNote: 'Strong local governance, forts, and agrarian taxes sustained competing dynasties across Deccan and northern plains.', application: 'Historical map interpretation.', question: 'Explain one administrative innovation of Chhatrapati Shivaji Maharaj’s Maratha state.', answer: 'The Ashtapradhan council of eight specialised ministers and direct revenue assessment minimising exploitative middlemen.', quizQ: 'Who organised the Maratha cabinet known as the Ashtapradhan?', quizOptions: ['Akbar', 'Chhatrapati Shivaji Maharaj', 'Babur', 'Tipu Sultan'], correctIdx: 1 },
      { num: 4, title: 'The Rise of the Marathas', focus: 'Swarajya ideal, hill-fort strategy, maritime navy under Kanhoji Angre, and cultural revival.', keyRule: 'Terrain mastery and mobile cavalry outmanoeuvred larger conventional armies.', conceptNote: 'Chhatrapati Shivaji Maharaj championed religious tolerance, local Marathi administration, and coastal naval defence.', application: 'Strategic geography in history.', question: 'Why did the Marathas invest heavily in a coastal navy?', answer: 'To protect Konkan ports and trade ships from European trading powers and rival coastal rulers.', quizQ: 'What did the Maratha vision of "Swarajya" signify?', quizOptions: ['Foreign conquest', 'Self-rule and dignified local governance', 'Isolation', 'Tax abolition'], correctIdx: 1 },
      { num: 7, title: 'Factors of Production', focus: 'Land (natural resources), Labour (human effort), Capital (tools/funds), and Entrepreneurship.', keyRule: 'Combining all four factors efficiently creates goods, services, and jobs.', conceptNote: 'Investing in education and health builds human capital—making labour far more productive and innovative.', application: 'Startup basics and career literacy.', question: 'Name the four classic factors of production with one example each.', answer: 'Land (farmland), Labour (farm worker), Capital (tractor), Entrepreneurship (cooperative founder).', quizQ: 'Which factor organises land, labour, and capital while taking business risk?', quizOptions: ['Land', 'Labour', 'Capital', 'Entrepreneurship'], correctIdx: 3 },
    ],
  },
  // ===================== CLASS 9 — KAVERI (Complete Remaining Chapters) =====================
  {
    classLevel: 9,
    subjectSlug: 'english',
    bookTitle: 'Kaveri — Class IX (New NCERT)',
    instructor: 'Ms. Ananya Sen',
    diagram: 'grammar',
    topics: [
      { num: 2, title: 'The Sound of Music', focus: 'Biographical sketches of percussionist Evelyn Glennie and shehnai maestro Ustad Bismillah Khan.', keyRule: 'True passion overcomes physical barriers and bridges cultural traditions.', conceptNote: 'Evelyn senses musical vibrations through her feet and body; Bismillah Khan elevated the humble shehnai to classical concert halls.', application: 'Biographical essays and inspiring quotes.', question: 'How did Evelyn Glennie continue mastering percussion despite hearing loss?', answer: 'She trained herself to feel distinct pitch vibrations through her skin, bones, and bare feet on wooden stages.', quizQ: 'Ustad Bismillah Khan earned the Bharat Ratna for mastering the:', quizOptions: ['Sitar', 'Tabla', 'Shehnai', 'Flute'], correctIdx: 2 },
      { num: 3, title: 'The Little Girl', focus: 'Kezia learns her stern father’s quiet tenderness beneath his busy exterior.', keyRule: 'Empathy helps us look past surface harshness to understand love expressed silently.', conceptNote: 'After a nightmare brings her father to comfort her gently, Kezia realizes he works tirelessly for the family.', application: 'Character transformation essays.', question: 'Why did Kezia fear her father at the start of the story?', answer: 'His towering size, booming voice, and exhaustion after work seemed intimidating compared to friendly neighbour Mr. Macdonald.', quizQ: 'What event transforms Kezia’s feelings toward her father?', quizOptions: ['A birthday gift', 'Being comforted during a scary nightmare', 'A picnic', 'A school award'], correctIdx: 1 },
      { num: 4, title: 'A Truly Beautiful Mind', focus: 'Albert Einstein’s curiosity, relativity theory, Nobel Prize, and lifelong advocacy for peace.', keyRule: 'Scientific brilliance carries deep ethical responsibility toward humanity.', conceptNote: 'Beyond E = mc², Einstein spoke firmly against nuclear weapons and championed world peace.', application: 'Analytical essays on science and ethics.', question: 'Why is Einstein remembered as both a scientist and a world citizen?', answer: 'He used his fame to campaign actively for global peace, democracy, and disarmament after witnessing war’s devastation.', quizQ: 'For which discovery did Einstein win the 1921 Nobel Prize in Physics?', quizOptions: ['Relativity', 'Photoelectric effect', 'Gravity', 'Penicillin'], correctIdx: 1 },
      { num: 5, title: 'The Snake and the Mirror', focus: 'Vaikom Muhammad Basheer’s witty tale of a vain young doctor humbled by a cobra.', keyRule: 'Humility arrives swiftly when real danger punctures vanity.', conceptNote: 'Admiring himself in a mirror, the doctor freezes as a cobra coils around his arm—only escaping when the snake admires itself instead!', application: 'Humour, irony, and first-person narration.', question: 'What ironic twist saves the terrified young doctor?', answer: 'The cobra turns its gaze toward the mirror, apparently captivated by its own reflection, allowing the doctor to slip away.', quizQ: 'Who authored "The Snake and the Mirror"?', quizOptions: ['Vaikom Muhammad Basheer', 'R.K. Narayan', 'Ruskin Bond', 'Premchand'], correctIdx: 0 },
      { num: 6, title: 'My Childhood', focus: 'Excerpt from Dr. A.P.J. Abdul Kalam’s autobiography "Wings of Fire".', keyRule: 'Harmony, curiosity, and encouraging mentors shape extraordinary lives regardless of modest means.', conceptNote: 'Growing up in Rameswaram among supportive friends and teachers, young Kalam learned tolerance and scientific wonder.', application: 'Autobiographical writing and values.', question: 'How did science teacher Sivasubramania Iyer challenge social prejudice?', answer: 'He invited Kalam home for dinner himself to demonstrate that talent and kindness transcend social divisions.', quizQ: '"My Childhood" is excerpted from which autobiography?', quizOptions: ['Discovery of India', 'Wings of Fire', 'My Experiments with Truth', 'Ignited Minds'], correctIdx: 1 },
      { num: 7, title: 'Reach for the Top', focus: 'Profiles of mountaineer Santosh Yadav and tennis champion Maria Sharapova.', keyRule: 'Focused discipline and willingness to make tough sacrifices fuel peak mastery.', conceptNote: 'Santosh Yadav became the first woman to climb Mt. Everest twice; Sharapova turned early loneliness into fierce focus.', application: 'Compare-and-contrast essays.', question: 'State one quality shared by both Santosh Yadav and Maria Sharapova.', answer: 'Unwavering mental toughness and refusal to quit despite scepticism or early hardship.', quizQ: 'Santosh Yadav became the first woman in the world to:', quizOptions: ['Win Wimbledon', 'Climb Mt. Everest twice', 'Swim the English Channel', 'Fly a jet'], correctIdx: 1 },
      { num: 8, title: 'If I Were You', focus: 'One-act suspense play: Playwright Gerrard outwits an armed intruder using calm wit.', keyRule: 'Cool intelligence defeats reckless force.', conceptNote: 'Gerrard invents a clever fake criminal identity to trap the intruder inside a cupboard before calling the police.', application: 'Drama script conventions and dialogue.', question: 'How did Gerrard stop the intruder from shooting him?', answer: 'He calmly fabricated a dramatic story claiming police were arriving any second and tricked the intruder into stepping inside a cupboard.', quizQ: 'What literary genre is "If I Were You"?', quizOptions: ['Lyric poem', 'One-act play', 'Travelogue', 'Diary entry'], correctIdx: 1 },
    ],
  },
  // ===================== CLASS 9 — UNDERSTANDING SOCIETY (Missing Ch 1–5, 7–9) =====================
  {
    classLevel: 9,
    subjectSlug: 'social-science',
    bookTitle: 'Understanding Society: India and Beyond — Class IX',
    instructor: 'Mr. Rohan Verma',
    diagram: 'globe',
    topics: [
      { num: 1, title: 'India: Size, Location, and Neighbours', focus: 'Tropic of Cancer, 82°30′E IST meridian, coastline, land neighbours, and Indian Ocean position.', keyRule: 'India’s central position across the Indian Ocean connects Europe, Africa, East Asia, and Southeast Asia.', conceptNote: 'Standard Meridian 82°30′E passes near Mirzapur, setting a uniform Indian Standard Time across a ~30° east–west span.', application: 'Map skills and strategic geography.', question: 'Why is there a two-hour sunrise gap between Arunachal Pradesh and Gujarat yet clocks read the same?', answer: 'India spans nearly 30° of longitude (30 × 4 min = 120 min), so a single central IST meridian keeps national schedules aligned.', quizQ: 'Which latitude divides India into nearly two equal halves?', quizOptions: ['Equator', 'Tropic of Cancer (23°30′N)', 'Arctic Circle', 'Tropic of Capricorn'], correctIdx: 1 },
      { num: 2, title: 'Physical Features of India', focus: 'Himalayas, Northern Plains, Peninsular Plateau, Indian Desert, Coastal Plains, and Islands.', keyRule: 'India displays virtually every major landform formed by tectonic plates and river deposition.', conceptNote: 'The young fold Himalayas feed perennial rivers that deposited the fertile alluvial Northern Plains.', application: 'Understanding soils, crops, and natural hazards.', question: 'Compare the Eastern Ghats and Western Ghats.', answer: 'Western Ghats are higher, continuous, and catch heavy monsoon rain; Eastern Ghats are lower and broken by eastward-flowing rivers.', quizQ: 'Which is the oldest landmass among India’s physical divisions?', quizOptions: ['Himalayas', 'Northern Plains', 'Peninsular Plateau', 'Thar Desert'], correctIdx: 2 },
      { num: 3, title: 'Drainage Systems & Rivers', focus: 'Himalayan perennial rivers (Indus, Ganga, Brahmaputra) vs Peninsular seasonal rivers.', keyRule: 'Himalayan rivers flow year-round from glaciers and rain; Peninsular rivers depend primarily on monsoons.', conceptNote: 'Deltas like the Sundarbans form where silt-heavy rivers meet the sea gently.', application: 'Water conservation and river pollution control.', question: 'Give two differences between Himalayan and Peninsular rivers.', answer: 'Himalayan rivers are perennial, longer, and snow-fed; Peninsular rivers are mostly seasonal, shorter, and rain-fed.', quizQ: 'Which river forms the world’s largest delta alongside the Brahmaputra?', quizOptions: ['Narmada', 'Ganga', 'Tapi', 'Luni'], correctIdx: 1 },
      { num: 4, title: 'The French Revolution & Rise of Rights', focus: 'Three Estates, storming of the Bastille (1789), Declaration of Rights, and democratic ideals.', keyRule: 'Liberty, Equality, and Fraternity inspired constitutional democracies worldwide.', conceptNote: 'Severe taxes on the Third Estate, food shortages, and Enlightenment thinkers sparked the overthrow of absolute monarchy.', application: 'Tracing roots of modern human rights.', question: 'Which three core ideals emerged from the French Revolution?', answer: 'Liberty, Equality, and Fraternity.', quizQ: 'In which year did the French Revolution begin?', quizOptions: ['1776', '1789', '1857', '1914'], correctIdx: 1 },
      { num: 5, title: 'Electoral Politics & Representative Democracy', focus: 'Reserved constituencies, voter rolls, campaigning rules, Model Code of Conduct, and free counting.', keyRule: 'Real democratic choice demands universal voting, open competition, and an independent Election Commission.', conceptNote: 'Regular elections let citizens reward effective leaders and peacefully replace underperforming ones.', application: 'Informed civic participation.', question: 'State one key safeguard ensuring free and fair elections in India.', answer: 'The autonomous Election Commission enforces the Model Code of Conduct and oversees impartial voting and counting.', quizQ: 'What prevents ruling parties from misusing government vehicles/funds during campaigns?', quizOptions: ['Model Code of Conduct', 'Budget speech', 'Census', 'Curfew'], correctIdx: 0 },
      { num: 7, title: 'People as Resource', focus: 'Human capital, education, healthcare, disguised vs seasonal unemployment, and economic sectors.', keyRule: 'Investing in education and health transforms a large population from a burden into a productive asset.', conceptNote: 'Disguised unemployment occurs when more workers occupy a farm plot than actually needed to maintain output.', application: 'Career skills and national development economics.', question: 'Explain disguised unemployment with a rural example.', answer: 'When 8 family members work a small plot where only 5 are needed, the extra 3 contribute zero extra harvest.', quizQ: 'Which two investments turn people into valuable human capital?', quizOptions: ['Gold and land', 'Education and healthcare', 'Cars and clothes', 'Fairs and games'], correctIdx: 1 },
      { num: 8, title: 'Poverty as a Challenge', focus: 'Multidimensional poverty, poverty line indicators, vulnerable groups, and anti-poverty programmes.', keyRule: 'Modern poverty measurement examines health, schooling, sanitation, and housing alongside income.', conceptNote: 'Targeted employment guarantees, mid-day meals, and rural schooling steadily lower deprivation.', application: 'Social justice awareness.', question: 'Why is measuring poverty only by income considered incomplete?', answer: 'People also need clean drinking water, healthcare, education, and safe housing to live with dignity.', quizQ: 'Which scheme guarantees rural wage employment days to needy households?', quizOptions: ['MGNREGA', 'RBI Act', 'UPI', 'ISRO'], correctIdx: 0 },
    ],
  },
  // ===================== CLASS 10 — MATHEMATICS (Missing Ch 11–12) =====================
  {
    classLevel: 10,
    subjectSlug: 'mathematics',
    bookTitle: 'Mathematics — Class X (NCERT)',
    instructor: 'Dr. Meera Kulkarni',
    diagram: 'angles',
    topics: [
      { num: 9, title: 'Some Applications of Trigonometry', focus: 'Line of sight, angle of elevation, angle of depression, and heights & distances problems.', keyRule: 'Angle of elevation and angle of depression between two parallel horizontals are equal (alternate angles).', conceptNote: 'Use tan θ = Opposite / Adjacent whenever linking tower height with horizontal shadow or ground distance.', application: 'Surveying towers, lighthouses, buildings, and bridges.', formula: { label: 'Height-Distance Ratio', expression: 'tan θ = Height (P) / Distance (B)', meaning: 'Always sketch a clear right triangle before solving.' }, question: 'From a point 20 m away from a tower base, the angle of elevation to the top is 45°. Find the tower height.', answer: 'tan 45° = h / 20 ⇒ 1 = h / 20 ⇒ h = 20 m.', quizQ: 'Looking DOWN from a balcony at a parked car forms an angle of:', quizOptions: ['Elevation', 'Depression', 'Reflection', 'Normal'], correctIdx: 1 },
      { num: 11, title: 'Areas Related to Circles', focus: 'Length of arc, area of sector (θ/360 × πr²), and area of segment (sector − triangle).', keyRule: 'Minor segment area = Area of sector − Area of corresponding triangle.', conceptNote: 'Always double-check whether the problem specifies π = 22/7 or π = 3.14.', application: 'Clock hand sweeps, pizza slices, and windshield wipers.', formula: { label: 'Sector & Arc', expression: 'Arc = (θ/360) × 2πr   |   Sector Area = (θ/360) × πr²', meaning: 'Scale full circumference/area by fraction θ/360.' }, question: 'Find the area of a quadrant (θ = 90°) of a circle of radius 7 cm.', answer: '(90/360) × (22/7) × 49 = ¼ × 154 = 38.5 cm².', quizQ: 'Fraction of a full circle swept by a 60° sector is:', quizOptions: ['1/4', '1/6', '1/3', '1/8'], correctIdx: 1 },
      { num: 12, title: 'Surface Areas and Volumes', focus: 'Combination solids (cylinder + hemisphere, cone + hemisphere) — TSA and total volume.', keyRule: 'For painted outer surfaces, add ONLY visible curved/flat areas—never hidden joined faces.', conceptNote: 'Volume always adds directly when joining two solids (no hidden subtraction needed for capacity!).', application: 'Capsules, storage silos, tents, and water tanks.', formula: { label: 'Core Solid Volumes', expression: 'Cylinder: πr²h  |  Cone: ⅓πr²h  |  Hemisphere: ⅔πr³', meaning: 'Keep radius and height in identical units before multiplying.' }, question: 'A solid consists of a cone (r = 3, h = 4) mounted on a hemisphere (r = 3). Find its total volume in terms of π.', answer: '⅓π(9)(4) + ⅔π(27) = 12π + 18π = 30π cubic units.', quizQ: 'Total surface area of a solid hemisphere of radius r is:', quizOptions: ['2πr²', '3πr²', '4πr²', 'πr²'], correctIdx: 1 },
    ],
  },
  // ===================== CLASS 10 — SCIENCE (Missing Ch 3, 6, 7) =====================
  {
    classLevel: 10,
    subjectSlug: 'science',
    bookTitle: 'Science — Class X (NCERT)',
    instructor: 'Prof. Arjun Nair',
    diagram: 'atom',
    topics: [
      { num: 3, title: 'Metals and Non-metals', focus: 'Reactivity series, ionic bonding, ore extraction (roasting/calcination), refining, and corrosion.', keyRule: 'More reactive metals displace less reactive ones; ionic solids conduct electricity only when molten or dissolved.', conceptNote: 'Electrolysis extracts highly reactive metals (Na, K, Al), whereas carbon reduction extracts moderately reactive ones (Fe, Zn).', application: 'Alloy engineering, thermite rail welding, and galvanisation.', question: 'Why do ionic compounds have high melting points?', answer: 'Strong electrostatic attraction holds oppositely charged ions tightly inside a rigid crystal lattice.', quizQ: 'Which method coats iron sheets with zinc to prevent rusting?', quizOptions: ['Roasting', 'Galvanisation', 'Calcination', 'Distillation'], correctIdx: 1 },
      { num: 6, title: 'Control and Coordination', focus: 'Neurons, synapse, reflex arc, human brain regions, plant tropisms, and endocrine hormones.', keyRule: 'Reflex arcs bypass conscious brain delays via the spinal cord for instant safety responses.', conceptNote: 'Auxin drives phototropism toward light; insulin regulates blood sugar levels.', application: 'Neurology, diabetes care, and plant growth.', question: 'Name the three main parts of the human brain and one function each.', answer: 'Forebrain (thinking/memory), Midbrain (reflex vision/hearing), Hindbrain (cerebellum balance + medulla involuntary heartbeat/breathing).', quizQ: 'Which hormone lowers high blood glucose levels?', quizOptions: ['Adrenaline', 'Insulin', 'Thyroxine', 'Auxin'], correctIdx: 1 },
      { num: 7, title: 'How Do Organisms Reproduce?', focus: 'Asexual modes (fission, budding, spore, vegetative), flower reproduction, and human reproductive health.', keyRule: 'Sexual reproduction introduces genetic variation aiding species survival across changing environments.', conceptNote: 'Cross-pollination transfers pollen to stigma; fertilisation forms a zygote inside the ovule.', application: 'Crop propagation and adolescent health.', question: 'Give two advantages of vegetative propagation in farming.', answer: 'Faster maturity and exact genetic preservation of desirable fruit/flower traits (e.g., bananas, roses).', quizQ: 'Which organism reproduces famously by budding?', quizOptions: ['Amoeba', 'Hydra & Yeast', 'Spirogyra', 'Plasmodium'], correctIdx: 1 },
    ],
  },
  // ===================== CLASS 10 — FIRST FLIGHT (Missing Ch 2–9) =====================
  {
    classLevel: 10,
    subjectSlug: 'english',
    bookTitle: 'First Flight — Class X (NCERT)',
    instructor: 'Ms. Ananya Sen',
    diagram: 'poem',
    topics: [
      { num: 2, title: 'Nelson Mandela: Long Walk to Freedom', focus: 'Inauguration speech, twin obligations, courage as triumph over fear, and ending apartheid.', keyRule: 'True courage is NOT the absence of fear, but the triumph over it.', conceptNote: 'Mandela emphasises that both oppressor and oppressed lose humanity until mutual dignity is restored.', application: 'Civic leadership essays and speech analysis.', question: 'What "twin obligations" does Mandela describe every individual carrying?', answer: 'Obligations to one’s family (parents, spouse, children) and obligations to one’s community and nation.', quizQ: 'Mandela defines freedom as:', quizOptions: ['Wealth', 'Indivisible for all citizens', 'Privilege of leaders', 'Living alone'], correctIdx: 1 },
      { num: 3, title: 'Two Stories about Flying', focus: 'Part I: His First Flight (young seagull) & Part II: Black Aeroplane (mysterious rescue in storm).', keyRule: 'Confidence arrives the moment you leap past fear.', conceptNote: 'Hunger compels the hesitant seagull to dive—immediately discovering the thrill of soaring.', application: 'Overcoming anxiety narratives.', question: 'Why did the young seagull hesitate to fly while his siblings soared easily?', answer: 'He feared his small wings would fail to support him above the vast sea far below.', quizQ: 'What finally motivates the seagull to leap from the ledge?', quizOptions: ['A gust of wind', 'Maddening hunger seeing fish in his mother’s beak', 'Thunder', 'A dream'], correctIdx: 1 },
      { num: 4, title: 'From the Diary of Anne Frank', focus: 'Candid teenage diary voice, "Paper has more patience than people", and Mr. Keesing’s essay.', keyRule: 'Honest journaling clarifies feelings and preserves human resilience.', conceptNote: 'Anne responds to Mr. Keesing’s chatterbox punishment with witty essays and a poem that win him over completely.', application: 'Diary entry writing and humour.', question: 'Why did Anne trust her diary "Kitty" more than casual acquaintances?', answer: 'She felt she lacked a true confidante and believed paper listens patiently without interrupting or judging.', quizQ: 'What nickname did Anne give her diary?', quizOptions: ['Maggie', 'Kitty', 'Penny', 'Lola'], correctIdx: 1 },
      { num: 5, title: 'Glimpses of India', focus: 'Three regional snapshots: A Baker from Goa, Coorg, and Tea from Assam.', keyRule: 'Regional food, crafts, and landscapes knit India’s rich cultural mosaic.', conceptNote: 'Highlights Goa’s traditional pader bakers, Coorg’s lush coffee estates & Kodagu bravery, and Assam’s sprawling tea gardens.', application: 'Travelogue writing.', question: 'What distinctive bamboo sound announced the traditional Goan baker’s morning visit?', answer: 'The musical "jhang, jhang" thud of his specially crafted bamboo staff.', quizQ: 'Coorg (Kodagu) is famous for which major plantation crop?', quizOptions: ['Wheat', 'Coffee and spices', 'Apples', 'Jute'], correctIdx: 1 },
      { num: 6, title: 'Mijbil the Otter', focus: 'Gavin Maxwell’s heartwarming bond with a playful Iraqi otter adapting to London life.', keyRule: 'Deep animal companionship thrives on patience, curiosity, and respect for wild instincts.', conceptNote: 'Mijbil turns every bathtub, ping-pong ball, and staircase into exuberant inventive play.', application: 'Narrative tone and animal care.', question: 'How did Mijbil quickly discover fun with a suitcase and a ping-pong ball?', answer: 'He noticed the ball rolled down the sloping damaged lid and repeatedly dashed to catch it at the bottom.', quizQ: 'Where did Gavin Maxwell originally acquire Mijbil?', quizOptions: ['Kenya', 'Southern Iraq (Tigris marshes)', 'Scotland', 'Assam'], correctIdx: 1 },
      { num: 7, title: 'Madam Rides the Bus', focus: 'Eight-year-old Valli’s carefully planned solo town bus ride and brush with mortality.', keyRule: 'Independence blossoms alongside empathy when stepping into the wider world.', conceptNote: 'Delighted by scenery on the outward trip, Valli sobers quietly upon seeing the playful cow lying dead on her return.', application: 'Coming-of-age themes.', question: 'How did Valli save enough money for her 60-paise round-trip bus fare?', answer: 'She resisted every temptation to buy peppermints, toys, balloons, and merry-go-round rides for months.', quizQ: 'What emotion replaces Valli’s joy on her return journey?', quizOptions: ['Anger', 'Quiet sadness seeing the dead cow', 'Pride', 'Boredom'], correctIdx: 1 },
      { num: 8, title: 'The Sermon at Benares', focus: 'Gautama Buddha comforts grieving mother Kisa Gotami with a mustard seed lesson.', keyRule: 'Accepting life’s impermanence frees the heart from endless grief.', conceptNote: 'Searching for a house untouched by death teaches Kisa Gotami that loss is universal to every living family.', application: 'Philosophical comprehension.', question: 'Why could Kisa Gotami never find the handful of mustard seeds Buddha asked for?', answer: 'Because every household she visited had lost a beloved family member at some point.', quizQ: 'Where did Gautama Buddha deliver his very first sermon?', quizOptions: ['Bodh Gaya', 'Benares (Sarnath)', 'Kapilavastu', 'Lumbini'], correctIdx: 1 },
      { num: 9, title: 'The Proposal', focus: 'Anton Chekhov’s comedic one-act farce satirising petty pride in property and dogs.', keyRule: 'Stubborn ego turns trivial disputes into exhausting arguments.', conceptNote: 'Lomov arrives to propose to Natalya yet nearly collapses arguing over Oxen Meadows and whose hunting dog is faster.', application: 'Satire and character humour.', question: 'What two absurd topics derail Lomov’s marriage proposal repeatedly?', answer: 'Ownership of the tiny Oxen Meadows strip and whether his dog Guess beats Squeezer.', quizQ: 'Who wrote the comic play "The Proposal"?', quizOptions: ['Anton Chekhov', 'William Shakespeare', 'George Orwell', 'Oscar Wilde'], correctIdx: 0 },
    ],
  },
  // ===================== CLASS 10 — DEMOCRATIC POLITICS II (Missing Ch 2–5) =====================
  {
    classLevel: 10,
    subjectSlug: 'social-science',
    bookTitle: 'Democratic Politics II — Class X (NCERT)',
    instructor: 'Mr. Rohan Verma',
    diagram: 'constitution',
    topics: [
      { num: 2, title: 'Federalism', focus: 'Union, State, Concurrent Lists, linguistic states, language policy, and Panchayati Raj decentralisation.', keyRule: 'Federalism constitutionally shares power between a central authority and regional state units.', conceptNote: 'India uses "holding together" federalism with an independent judiciary settling Union–State disputes.', application: 'Understanding Centre–State budgets and municipal rights.', question: 'Distinguish between the Union List, State List, and Concurrent List.', answer: 'Union (defence, currency): Centre only. State (police, agriculture): States only. Concurrent (education, forests): Both; Centre prevails on conflict.', quizQ: 'Subjects like defence, banking, and foreign affairs belong to the:', quizOptions: ['State List', 'Union List', 'Concurrent List', 'Residuary'], correctIdx: 1 },
      { num: 3, title: 'Gender, Religion and Caste', focus: 'Equal representation, secular constitutional neutrality, social reform, and inclusive democracy.', keyRule: 'India’s secular state has NO official religion and guarantees equal freedom of conscience to all.', conceptNote: 'Expanding women’s political participation (including Panchayati Raj & legislative reservations) strengthens representative fairness.', application: 'Constitutional equality and respectful dialogue.', question: 'State one way India’s Constitution prevents religious discrimination.', answer: 'Article 15 forbids discrimination on grounds of religion, and Article 25 grants every person freedom of religion.', quizQ: 'What fraction of seats are reserved for women in Indian Panchayati Raj local bodies?', quizOptions: ['One-tenth', 'One-third', 'Half in all states', 'None'], correctIdx: 1 },
      { num: 4, title: 'Political Parties', focus: 'Party functions, national vs regional parties, multi-party coalitions, and democratic reforms.', keyRule: 'Parties aggregate citizen demands, contest elections, shape public laws, and hold governments accountable.', conceptNote: 'Reforms include anti-defection laws, mandatory candidate affidavits, and internal party democracy.', application: 'Evaluating election manifestos critically.', question: 'Why is a multi-party system well suited to a diverse country like India?', answer: 'Regional and social diversity ensures broad representation across languages, states, and communities.', quizQ: 'Which body grants official recognition to national and state political parties?', quizOptions: ['Supreme Court', 'Election Commission of India', 'Parliament', 'RBI'], correctIdx: 1 },
      { num: 5, title: 'Outcomes of Democracy', focus: 'Accountability, legitimacy, transparent decision-making, economic equity, and citizen dignity.', keyRule: 'Democracies may deliberate more slowly, yet produce more legitimate, transparent, and self-correcting outcomes.', conceptNote: 'Free presses, independent courts, and Right to Information empower citizens to inspect public decisions.', application: 'Evaluating civic performance beyond headlines.', question: 'Why is a democratic government considered legitimate even when imperfect?', answer: 'Because it is chosen by citizens themselves through regular free elections and remains accountable to them.', quizQ: 'Which law helps Indian citizens inspect official government records transparently?', quizOptions: ['Right to Information (RTI)', 'Arms Act', 'Forest Act', 'Trade Act'], correctIdx: 0 },
    ],
  },
  // ===================== COMPUTER SCIENCE / ICT (Classes 6–10 Additional Chapters) =====================
  {
    classLevel: 6,
    subjectSlug: 'computer-science',
    bookTitle: 'ICT & Computing — Class VI (NCERT)',
    instructor: 'Er. Vikram Desai',
    diagram: 'algorithm',
    topics: [
      { num: 2, title: 'Hardware, Software & Operating Systems', focus: 'Input/output devices, CPU, RAM vs storage, system vs application software.', keyRule: 'Hardware provides the physical machine; software provides step-by-step instructions.', conceptNote: 'RAM holds active apps temporarily; SSDs and hard drives store files permanently even when switched off.', application: 'Safe troubleshooting and smart computer care.', question: 'Give one difference between RAM and permanent storage (SSD).', answer: 'RAM is fast temporary memory cleared on shutdown; SSD retains saved files permanently.', quizQ: 'Which component performs arithmetic and logical decisions inside a computer?', quizOptions: ['Monitor', 'CPU', 'Speaker', 'Mouse'], correctIdx: 1 },
      { num: 3, title: 'Creating Digital Documents & Presentations', focus: 'Text formatting, tables, slide hierarchy, readability, and ethical image citation.', keyRule: 'Keep slides uncluttered—one key idea per slide with crisp contrast.', conceptNote: 'Structured headings, bullet lists, and clear alignment make reports effortless to read.', application: 'School projects and clear visual communication.', question: 'State two rules for designing a readable presentation slide.', answer: 'Use large high-contrast fonts and concise bullet points instead of dense paragraphs.', quizQ: 'Which feature arranges tabular rows and columns cleanly inside a document?', quizOptions: ['Audio track', 'Table', 'Filter', 'Crop'], correctIdx: 1 },
      { num: 4, title: 'Internet Safety & Digital Citizenship', focus: 'Strong passwords, phishing awareness, privacy settings, and respectful online conduct.', keyRule: 'Never share OTPs, passwords, or home addresses with unknown contacts online.', conceptNote: 'Check website URLs carefully before clicking links or downloading attachments.', application: 'Daily cyber hygiene.', question: 'What makes a password strong against guessing?', answer: 'Length (12+ characters) mixing uppercase, lowercase, digits, and symbols—never your name or birthday.', quizQ: 'Deceptive emails pretending to be banks to steal passwords are called:', quizOptions: ['Cookies', 'Phishing', 'Updates', 'Backups'], correctIdx: 1 },
    ],
  },
  {
    classLevel: 7,
    subjectSlug: 'computer-science',
    bookTitle: 'ICT & Computing — Class VII (NCERT)',
    instructor: 'Er. Vikram Desai',
    diagram: 'binary',
    topics: [
      { num: 2, title: 'Spreadsheets & Data Visualisation', focus: 'Cells, rows, columns, SUM/AVERAGE/MIN/MAX formulas, and bar/pie charts.', keyRule: 'Always begin spreadsheet formulas with an equals sign (=).', conceptNote: 'Cell references like =SUM(B2:B10) update totals automatically whenever values change.', application: 'Marksheets, household budgets, and survey graphs.', question: 'Write the spreadsheet formula to average marks stored in cells C2 through C6.', answer: '=AVERAGE(C2:C6).', quizQ: 'Every formula in a spreadsheet starts with which symbol?', quizOptions: ['#', '=', '@', '$'], correctIdx: 1 },
      { num: 3, title: 'Visual Programming & Loops', focus: 'Event blocks, conditionals (if–else), repeat loops, and simple interactive animations.', keyRule: 'Loops eliminate repetitive code blocks by repeating an action until a condition finishes.', conceptNote: 'Breaking games into small sprite scripts simplifies debugging.', application: 'Creative coding and logic games.', question: 'Why is a repeat loop better than pasting the same move block 20 times?', answer: 'Loops keep code concise, readable, and effortless to adjust in one place.', quizQ: 'Which block chooses between two paths based on a condition?', quizOptions: ['If–Else', 'Wait', 'Sound', 'Stamp'], correctIdx: 0 },
      { num: 4, title: 'Understanding Cyberbullying & Privacy', focus: 'Digital footprint, reporting unsafe content, copyright basics, and respectful comments.', keyRule: 'Posts and screenshots can remain online permanently—pause and think before sharing.', conceptNote: 'Respecting creative licenses gives fair credit to original artists and writers.', application: 'Healthy digital habits.', question: 'What is meant by a person’s "digital footprint"?', answer: 'The trail of posts, comments, searches, and shared photos left behind online.', quizQ: 'What is the smartest step when encountering online bullying?', quizOptions: ['Retaliate angrily', 'Block, screenshot evidence, and inform a trusted adult', 'Share your password', 'Delete your device'], correctIdx: 1 },
    ],
  },
  {
    classLevel: 8,
    subjectSlug: 'computer-science',
    bookTitle: 'ICT & Computing — Class VIII (NCERT)',
    instructor: 'Er. Vikram Desai',
    diagram: 'network',
    topics: [
      { num: 2, title: 'HTML Basics & Web Structure', focus: 'Semantic tags, headings, paragraphs, links, images with alt text, and lists.', keyRule: 'Always close paired HTML tags properly and supply descriptive alt text on images.', conceptNote: 'HTML defines a web page’s structure while CSS controls visual layout and colour.', application: 'Building personal study pages and portfolios.', question: 'Which HTML attribute supplies fallback description text for an image?', answer: 'The alt attribute (alt="...").', quizQ: 'Which HTML tag defines the largest top-level heading?', quizOptions: ['<h6>', '<p>', '<h1>', '<br>'], correctIdx: 2 },
      { num: 3, title: 'Introduction to Python Variables & Input', focus: 'Data types (int, float, str, bool), print(), input(), and simple arithmetic.', keyRule: 'Python input() always returns text (string)—convert using int() or float() before maths.', conceptNote: 'Clear descriptive variable names make programs easy for humans to read.', application: 'Simple calculators and unit converters.', question: 'What error happens if you add "5" + 3 directly in Python?', answer: 'TypeError—you cannot concatenate a string and an integer without converting types first.', quizQ: 'Which function converts numeric text "42" into an integer in Python?', quizOptions: ['str()', 'int()', 'len()', 'list()'], correctIdx: 1 },
      { num: 4, title: 'Cybersecurity & Encryption Basics', focus: 'HTTPS padlock, Caesar cipher concept, two-factor authentication, and software updates.', keyRule: 'Updates patch security vulnerabilities promptly; 2FA adds a second safety lock.', conceptNote: 'Encryption scrambles readable messages so eavesdroppers see only unreadable ciphertext.', application: 'Safe banking and accounts.', question: 'Why should you keep operating systems and browsers updated?', answer: 'Updates close newly discovered security holes that attackers could otherwise exploit.', quizQ: 'Which protocol indicates encrypted browser-to-website communication?', quizOptions: ['HTTP', 'HTTPS', 'FTP', 'SMS'], correctIdx: 1 },
    ],
  },
  {
    classLevel: 9,
    subjectSlug: 'computer-science',
    bookTitle: 'ICT & Computing — Class IX (NCERT)',
    instructor: 'Er. Vikram Desai',
    diagram: 'algorithm',
    topics: [
      { num: 2, title: 'Python Lists, Tuples & Strings', focus: 'Indexing (0-based), slicing, mutability vs immutability, and looping through collections.', keyRule: 'Lists are mutable (editable); strings and tuples are immutable.', conceptNote: 'Negative indices count backwards from the end of a sequence (index −1 is the final element).', application: 'Storing student scores and text processing.', question: 'Given marks = [78, 85, 92], what does marks[-1] return?', answer: '92.', quizQ: 'Which Python collection type is immutable after creation?', quizOptions: ['List', 'Tuple', 'Dictionary', 'Set'], correctIdx: 1 },
      { num: 3, title: 'Functions & Modular Code', focus: 'def keyword, parameters, return values, scope, and reusable functions.', keyRule: 'Break large problems into small single-purpose functions to avoid repetition.', conceptNote: 'return passes a value back to the caller, whereas print() only displays text on screen.', application: 'Clean maintainable software design.', question: 'State the key difference between print() and return inside a Python function.', answer: 'print() displays output visually; return hands a usable value back to the calling expression.', quizQ: 'Which keyword defines a new function in Python?', quizOptions: ['func', 'define', 'def', 'fn'], correctIdx: 2 },
      { num: 4, title: 'Digital Ethics, Licensing & Open Source', focus: 'Creative Commons, GPL/MIT open-source software, plagiarism, and responsible sharing.', keyRule: 'Always cite sources honestly and obey software/media usage licenses.', conceptNote: 'Open-source tools invite collaborative improvement and transparent security review.', application: 'Academic integrity and projects.', question: 'What is plagiarism?', answer: 'Presenting another person’s words, code, or ideas as your own without proper credit.', quizQ: 'Software whose source code is openly viewable and improvable is called:', quizOptions: ['Spyware', 'Open-source software', 'Malware', 'Adware'], correctIdx: 1 },
    ],
  },
  {
    classLevel: 10,
    subjectSlug: 'computer-science',
    bookTitle: 'Computer Applications — Class X (NCERT)',
    instructor: 'Er. Vikram Desai',
    diagram: 'network',
    topics: [
      { num: 2, title: 'Web Development: CSS & Responsive Layout', focus: 'Selectors, box model (margin, border, padding), flexbox, and mobile-friendly sizing.', keyRule: 'Content + Padding + Border + Margin defines every element’s layout space.', conceptNote: 'Responsive designs adapt gracefully across phones, tablets, and desktop monitors.', application: 'Building clean web interfaces.', question: 'List the four layers of the CSS box model from innermost to outermost.', answer: 'Content, Padding, Border, Margin.', quizQ: 'Which CSS property creates space INSIDE an element’s border?', quizOptions: ['margin', 'padding', 'float', 'z-index'], correctIdx: 1 },
      { num: 3, title: 'Internet Protocols & Cloud Services', focus: 'IP addresses, DNS, HTTP/HTTPS, email protocols (SMTP/IMAP), and cloud backups.', keyRule: 'DNS translates human-friendly domain names into numeric IP addresses.', conceptNote: 'Cloud storage synchronises files across devices with remote redundancy.', application: 'Understanding how everyday websites load.', question: 'What role does DNS perform when you type a web address?', answer: 'It acts like a phonebook translating the domain name into the server’s IP address.', quizQ: 'Which system maps domain names like example.org to IP addresses?', quizOptions: ['DNS', 'RAM', 'BIOS', 'CSS'], correctIdx: 0 },
      { num: 4, title: 'Cyber Ethics, Privacy & E-Commerce Safety', focus: 'Digital signatures, SSL/TLS, data minimisation, phishing prevention, and IT Act awareness.', keyRule: 'Verify secure HTTPS origins and review app permissions regularly.', conceptNote: 'Strong authentication and minimal data collection protect personal privacy.', application: 'Safe online payments and academic integrity.', question: 'Why should students avoid public Wi-Fi for sensitive logins or payments?', answer: 'Unencrypted or spoofed public networks expose traffic to interception by nearby attackers.', quizQ: 'What verifies that a digital document truly came from the claimed sender without tampering?', quizOptions: ['Screenshot', 'Digital signature', 'Font style', 'Wallpaper'], correctIdx: 1 },
    ],
  },
];

export const EXTRA_MISSING_CHAPTERS: {
  classLevel: ClassLevel;
  subjectSlug: SubjectSlug;
  chapter: ChapterData;
}[] = MISSING_CATALOG.flatMap((book) =>
  book.topics.map((t) => ({
    classLevel: book.classLevel,
    subjectSlug: book.subjectSlug,
    chapter: buildRichChapter({
      id: `miss-c${book.classLevel}-${book.subjectSlug}-${t.num}`,
      number: t.num,
      title: t.title,
      summary: t.focus,
      bookTitle: book.bookTitle,
      diagramType: book.diagram,
      readTimeMin: 10,
      videoDurationSec: 460,
      textbookPages: `Ch. ${t.num}`,
      instructor: book.instructor,
      overview: t.focus,
      objectives: [
        `Explain the core concepts of ${t.title}.`,
        t.keyRule,
        `Solve NCERT textbook exercises confidently using ${t.title.toLowerCase()} principles.`,
      ],
      sections: [
        {
          heading: `Core Concepts of ${t.title}`,
          noteParagraphs: [t.focus, t.conceptNote],
          bullets: [t.keyRule, `Practical connection: ${t.application}`],
          formula: t.formula,
          textbookParagraphs: [
            `${t.title} forms an essential chapter in ${book.bookTitle}. Understanding the central idea carefully helps you solve reasoning, application, and competency questions without relying on rote memorisation.`,
            t.conceptNote,
          ],
        },
        {
          heading: 'Key Principle, Worked Problem & Application',
          noteParagraphs: [
            `Real-world relevance: ${t.application}`,
            'Review the worked problem below carefully and practise explaining every step in your own words before checking the exercises.',
          ],
          bullets: [
            'Write definitions clearly using exact NCERT terminology.',
            'Always include units, diagrams, or textual evidence where applicable.',
          ],
          textbookParagraphs: [
            `In everyday life, ${t.application.toLowerCase()} Connect every classroom definition back to concrete examples you can observe around you so recall stays sharp during exams.`,
          ],
          example: {
            title: `Worked Example — ${t.title}`,
            problem: t.question,
            solution: t.answer,
          },
        },
      ],
      examTips: [
        t.keyRule,
        `Revisit the core worked example for ${t.title} before chapter tests.`,
      ],
      keyTerms: [
        { term: t.title, definition: t.focus },
        { term: 'Key Principle', definition: t.keyRule },
      ],
      exercises: [
        { question: t.question, solution: t.answer },
        {
          question: `State one real-life application of ${t.title.toLowerCase()} and explain briefly.`,
          solution: t.application,
        },
      ],
      quiz: [
        {
          question: t.quizQ,
          options: t.quizOptions,
          correctIndex: t.correctIdx,
          explanation: t.keyRule,
        },
        {
          question: `Which statement best describes the core idea of ${t.title}?`,
          options: [
            t.keyRule,
            'It only applies outside textbooks.',
            'It has no practical use.',
            'It replaces every other chapter.',
          ],
          correctIndex: 0,
          explanation: t.conceptNote,
        },
      ],
    }),
  }))
);
