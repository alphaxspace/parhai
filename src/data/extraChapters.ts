import { ChapterData, ClassLevel, SubjectSlug } from '../types';
import { buildRichChapter } from './chapterBuilder';

interface ExtraChapterEntry {
  classLevel: ClassLevel;
  subjectSlug: SubjectSlug;
  chapter: ChapterData;
}

export const EXTRA_NCERT_CHAPTERS: ExtraChapterEntry[] = [
  // Class 6 — Ganita Prakash (More chapters)
  {
    classLevel: 6,
    subjectSlug: 'mathematics',
    chapter: buildRichChapter({
      id: 'c6-gp-3',
      number: 2,
      title: 'Lines and Angles',
      summary: 'Points, line segments, rays, measuring angles with a protractor, acute/right/obtuse/straight/reflex angles.',
      bookTitle: 'Ganita Prakash — Class VI (New NCERT)',
      diagramType: 'angles',
      readTimeMin: 11,
      videoDurationSec: 490,
      textbookPages: 'pp. 13–54',
      instructor: 'Dr. Meera Kulkarni',
      overview: 'Geometry begins by distinguishing exact locations (points), straight paths (segments, lines, rays), and the amount of turn between two rays (angles).',
      objectives: [
        'Differentiate clearly between a point, line segment, ray, and line.',
        'Classify angles by degree measure (acute, right, obtuse, straight, reflex).',
        'Measure and draw angles accurately using a protractor.',
      ],
      sections: [
        {
          heading: 'Points, Line Segments, Rays & Lines',
          noteParagraphs: [
            'A point marks an exact position with zero length or width. Joining two fixed points A and B creates a measurable line segment AB. Extending one endpoint endlessly gives a ray, while extending both endlessly forms a line.',
          ],
          bullets: [
            'Line segment AB has 2 fixed endpoints and finite length.',
            'Ray AB has 1 fixed starting point (A) and continues infinitely past B.',
            'Line AB has 0 endpoints and continues infinitely in both directions.',
          ],
          textbookParagraphs: [
            'Every geometric drawing—from a simple triangle to an architectural bridge—relies on these four building blocks. Naming rays carefully matters: ray AB starts at A and travels through B, which points in the opposite direction to ray BA.',
          ],
        },
        {
          heading: 'Types of Angles & Degree Measures',
          noteParagraphs: [
            'When two rays meet at a common vertex, they create an angle measured in degrees (°). One complete full turn around a point equals 360°.',
          ],
          table: {
            headers: ['Angle Type', 'Degree Measure', 'Everyday Example'],
            rows: [
              ['Acute Angle', '0° < θ < 90°', 'Slightly open scissors'],
              ['Right Angle', 'Exactly 90°', 'Corner of a textbook'],
              ['Obtuse Angle', '90° < θ < 180°', 'Open laptop screen tilted back'],
              ['Straight Angle', 'Exactly 180°', 'Clock hands at 6:00'],
              ['Reflex Angle', '180° < θ < 360°', 'Outer turn of an L-corner'],
            ],
          },
          bullets: [
            'Use the inner or outer protractor scale carefully starting from 0° on the baseline ray.',
          ],
          textbookParagraphs: [
            'Check your protractor reading with intuition first: if the angle looks narrower than a textbook corner, your answer MUST be less than 90°—never accidentally read 130° instead of 50°!',
          ],
          example: {
            title: 'Example 3.1 — Clock Hand Angle',
            problem: 'What angle do the hour and minute hands make at 3:00 and at 6:00?',
            solution: 'A clock face divides 360° into 12 hours, so each hour gap is 30°. At 3:00: 3 × 30° = 90° (right angle). At 6:00: 6 × 30° = 180° (straight angle).',
          },
        },
      ],
      examTips: [
        'Always write the vertex letter in the middle when naming an angle: ∠ABC has vertex B.',
        'Estimate acute vs obtuse visually before reading the protractor scale.',
      ],
      keyTerms: [
        { term: 'Vertex', definition: 'The common endpoint where two rays meet to form an angle.' },
        { term: 'Reflex Angle', definition: 'An angle strictly greater than 180° and less than 360°.' },
      ],
      exercises: [
        {
          question: 'Classify angles measuring: 35°, 90°, 128°, 180°, and 245°.',
          solution: '35° acute, 90° right, 128° obtuse, 180° straight, 245° reflex.',
        },
        {
          question: 'How many degrees separate the hour hand between 12:00 and 4:00?',
          solution: '4 hours × 30° per hour = 120° (obtuse angle).',
        },
      ],
      quiz: [
        {
          question: 'An angle measuring 145° is classified as:',
          options: ['Acute', 'Right', 'Obtuse', 'Reflex'],
          correctIndex: 2,
          explanation: 'Angles between 90° and 180° are obtuse angles.',
        },
        {
          question: 'How many endpoints does a ray possess?',
          options: ['0', '1', '2', 'Infinite'],
          correctIndex: 1,
          explanation: 'A ray originates at exactly one fixed endpoint.',
        },
      ],
    }),
  },
  // Class 6 — Curiosity (More chapters)
  {
    classLevel: 6,
    subjectSlug: 'science',
    chapter: buildRichChapter({
      id: 'c6-cur-2',
      number: 4,
      title: 'Exploring Magnets',
      summary: 'Magnetic vs non-magnetic materials, North and South poles, attraction/repulsion, magnetic compass, and Earth’s magnetism.',
      bookTitle: 'Curiosity — Class VI (New NCERT)',
      diagramType: 'motion',
      readTimeMin: 11,
      videoDurationSec: 470,
      textbookPages: 'pp. 61–78',
      instructor: 'Prof. Arjun Nair',
      overview: 'Magnets invisibly attract iron, nickel, and cobalt, always align along the north–south direction when freely suspended, and guide navigation across oceans and skies.',
      objectives: [
        'Classify objects as magnetic or non-magnetic.',
        'Demonstrate that like poles repel and unlike poles attract.',
        'Explain how a magnetic compass works using Earth’s magnetic field.',
      ],
      sections: [
        {
          heading: 'Magnetic Materials & Poles',
          noteParagraphs: [
            'Materials pulled toward a magnet—such as iron, steel, nickel, and cobalt—are magnetic. Wood, plastic, glass, aluminium, and copper are non-magnetic.',
            'Iron filings always cluster thickest at the two ends of a bar magnet, proving magnetic strength concentrates at its North (N) and South (S) poles. Poles ALWAYS occur in pairs—cutting a magnet in half creates two smaller complete magnets!',
          ],
          bullets: [
            'Like poles repel each other (N–N and S–S push apart).',
            'Unlike poles attract each other (N–S pulls together).',
            'Repulsion is the surest test for identifying a magnet (since an iron bar also attracts!).',
          ],
          textbookParagraphs: [
            'Never drop, hammer, or strongly heat a bar magnet, as rough shocks scramble internal magnetic alignment and weaken it permanently. Store bar magnets in pairs with opposite poles side-by-side separated by wood and soft-iron keepers.',
          ],
        },
        {
          heading: 'Magnetic Compass & Navigation',
          noteParagraphs: [
            'A freely suspended magnet always swings gently until it rests aligned North–South. A magnetic compass mounts a tiny lightweight magnetic needle on a low-friction pivot inside a glass dial marked with cardinal directions.',
          ],
          bullets: [
            'The painted/red tip of a compass needle points toward geographic North.',
            'Keep compasses away from mobile phones, speakers, and iron tables while reading bearings.',
          ],
          textbookParagraphs: [
            'Ancient sailors crossing open seas without GPS depended on simple floating magnetised needles—called Matsya Yantra in early Indian maritime accounts—to hold steady headings through fog and starless nights.',
          ],
        },
      ],
      examTips: [
        'Always write "Repulsion is the surest test of magnetism" in reasoning questions.',
        'Remember: magnetic poles CANNOT be isolated by breaking a magnet.',
      ],
      keyTerms: [
        { term: 'Magnetic Poles', definition: 'The two ends of a magnet where magnetic force is strongest (North and South).' },
        { term: 'Compass', definition: 'A navigational instrument using a freely pivoting magnetic needle to locate directions.' },
      ],
      exercises: [
        {
          question: 'You are given two identical steel bars, one magnetised and one unmagnetised. How can you identify which is the magnet without any extra tools?',
          solution: 'Touch the end of bar A to the middle of bar B. If it attracts strongly, bar A is the magnet (poles are strong at ends, weak at the middle).',
        },
      ],
      quiz: [
        {
          question: 'If a bar magnet breaks into two equal pieces, how many poles do the two pieces have in total?',
          options: ['2', '3', '4', '0'],
          correctIndex: 2,
          explanation: 'Each piece becomes a complete magnet possessing both a North and South pole (2 + 2 = 4).',
        },
        {
          question: 'Which metal is strongly magnetic?',
          options: ['Aluminium', 'Copper', 'Iron', 'Gold'],
          correctIndex: 2,
          explanation: 'Iron, nickel, and cobalt are classic magnetic metals.',
        },
      ],
    }),
  },
  // Class 7 — Curiosity (More chapters)
  {
    classLevel: 7,
    subjectSlug: 'science',
    chapter: buildRichChapter({
      id: 'c7-cur-2',
      number: 3,
      title: 'Electricity: Circuits and their Components',
      summary: 'Closed vs open circuits, standard circuit symbols, cells vs batteries, switches, LEDs, and conductors vs insulators.',
      bookTitle: 'Curiosity — Class VII (New NCERT)',
      diagramType: 'circuit',
      readTimeMin: 11,
      videoDurationSec: 480,
      textbookPages: 'pp. 33–54',
      instructor: 'Prof. Arjun Nair',
      overview: 'Understanding simple electric circuits explains how torches, fans, doorbells, and streetlamps work safely.',
      objectives: [
        'Recognise standard schematic symbols for cells, batteries, bulbs, switches, and wires.',
        'Trace a complete closed loop path needed for electric current to flow.',
        'Distinguish electrical conductors from insulators.',
      ],
      sections: [
        {
          heading: 'Cells, Batteries & Closed Circuits',
          noteParagraphs: [
            'An electric cell converts stored chemical energy into electrical energy with a positive (+) terminal and a negative (−) terminal. Connecting two or more cells correctly (positive to negative) forms a battery.',
            'Current flows ONLY when a continuous unbroken path connects the positive terminal through the lamp/switch back to the negative terminal—called a closed circuit.',
          ],
          bullets: [
            'Open switch = gap in path = NO current flows.',
            'Closed switch = continuous path = lamp glows.',
            'LEDs allow current in only ONE direction (longer leg connects to positive terminal).',
          ],
          textbookParagraphs: [
            'Drawing neat symbols replaces realistic sketches with clean lines understood by engineers globally. Remember: in the cell symbol, the LONG thin line marks the positive (+) terminal and the SHORT thick line marks the negative (−) terminal.',
          ],
        },
        {
          heading: 'Conductors vs Insulators',
          noteParagraphs: [
            'Conductors (copper, aluminium, silver, iron) let electric charge pass smoothly. Insulators (rubber, plastic, dry wood, glass) block current flow and protect us from electric shocks.',
          ],
          bullets: [
            'Wires carry a copper core for conduction wrapped in PVC plastic insulation for safety.',
          ],
          textbookParagraphs: [
            'Electricians wear thick rubber gloves and stand on dry wooden stools while servicing overhead lines precisely because rubber and dry wood are strong insulators.',
          ],
        },
      ],
      examTips: ['Always draw the longer thin line for (+) and shorter thick line for (−) in circuit diagrams.'],
      keyTerms: [
        { term: 'Battery', definition: 'A combination of two or more electric cells linked positive-to-negative.' },
        { term: 'Conductor', definition: 'Material permitting electric current to flow freely through it.' },
        { term: 'Insulator', definition: 'Material resisting electric current flow to ensure safety.' },
      ],
      exercises: [
        {
          question: 'Why does a torch fail to glow if one cell is inserted backwards?',
          solution: 'Reversing a cell places two identical terminals (+ to + or − to −) together, cancelling the voltage push and stopping current.',
        },
      ],
      quiz: [
        {
          question: 'Which leg of an LED connects to the positive (+) terminal of a cell?',
          options: ['Shorter leg', 'Longer leg', 'Either leg', 'Both legs'],
          correctIndex: 1,
          explanation: 'The longer LED lead is the anode (+) terminal.',
        },
      ],
    }),
  },
  // Class 8 — Ganita Prakash (More chapters)
  {
    classLevel: 8,
    subjectSlug: 'mathematics',
    chapter: buildRichChapter({
      id: 'c8-gp-2',
      number: 2,
      title: 'The Baudhayana–Pythagoras Theorem',
      summary: 'Ancient Sulba-sutra origins, right-triangle squares proof, finding unknown sides, and Pythagorean triples.',
      bookTitle: 'Ganita Prakash — Class VIII (New NCERT)',
      diagramType: 'trigonometry',
      readTimeMin: 12,
      videoDurationSec: 510,
      textbookPages: 'Part II · pp. 21–42',
      instructor: 'Dr. Meera Kulkarni',
      overview: 'Recorded around 800 BCE in India’s Baudhayana Sulba-sutra and famously proved by Pythagoras, this theorem links the three sides of every right-angled triangle forever.',
      objectives: [
        'State the Baudhayana–Pythagoras relation clearly: a² + b² = c².',
        'Compute an unknown hypotenuse or leg accurately.',
        'Verify whether three side lengths form a right triangle.',
      ],
      sections: [
        {
          heading: 'Geometric Meaning & Formula',
          noteParagraphs: [
            'The area of the square constructed on a right triangle’s diagonal (hypotenuse c) equals the exact sum of the areas of squares built on the other two perpendicular sides (a and b).',
          ],
          formula: {
            label: 'Baudhayana–Pythagoras Theorem',
            expression: 'a² + b² = c²   (c = longest side / hypotenuse)',
            meaning: 'Applies exclusively to right-angled triangles containing a 90° angle.',
          },
          bullets: [
            'Famous integer triples: (3, 4, 5), (5, 12, 13), (6, 8, 10), (8, 15, 17), (7, 24, 25).',
            'Multiplying any triple by a positive integer k generates another valid triple.',
          ],
          textbookParagraphs: [
            'Builders constructing rectangular altars and rooms used knotted ropes of lengths 3, 4, and 5 units to form guaranteed exact 90° square corners centuries before protractors existed.',
          ],
          example: {
            title: 'Example 2.1 — Finding Ladder Height',
            problem: 'A 13 m ladder leans against a wall with its foot 5 m away from the base. How high does it reach?',
            solution: 'c = 13, a = 5. b² = 13² − 5² = 169 − 25 = 144 ⇒ b = √144 = 12 m.',
          },
        },
      ],
      examTips: ['Always square the LONGEST side separately when testing whether a triangle is right-angled.'],
      keyTerms: [
        { term: 'Hypotenuse', definition: 'The longest side opposite the 90° angle in a right triangle.' },
        { term: 'Pythagorean Triple', definition: 'Three positive integers (a, b, c) satisfying a² + b² = c².' },
      ],
      exercises: [
        {
          question: 'Test whether sides 8 cm, 15 cm, and 17 cm form a right-angled triangle.',
          solution: '8² + 15² = 64 + 225 = 289 = 17². Yes, it is a right-angled triangle.',
        },
      ],
      quiz: [
        {
          question: 'If the two perpendicular sides of a right triangle are 6 cm and 8 cm, the hypotenuse is:',
          options: ['9 cm', '10 cm', '12 cm', '14 cm'],
          correctIndex: 1,
          explanation: '√(6² + 8²) = √(36 + 64) = √100 = 10 cm.',
        },
      ],
    }),
  },
  // Class 10 — Mathematics (More chapters)
  {
    classLevel: 10,
    subjectSlug: 'mathematics',
    chapter: buildRichChapter({
      id: 'c10-m-2',
      number: 8,
      title: 'Introduction to Trigonometry',
      summary: 'Six trigonometric ratios, exact standard angle values (0° to 90°), and fundamental Pythagorean identities.',
      bookTitle: 'Mathematics — Class X (NCERT)',
      diagramType: 'trigonometry',
      readTimeMin: 13,
      videoDurationSec: 540,
      textbookPages: 'pp. 113–134',
      instructor: 'Dr. Meera Kulkarni',
      overview: 'Trigonometry bridges right-triangle geometry to real heights and distances—measuring towers, mountains, and planetary orbits without climbing them.',
      objectives: [
        'Define sin, cos, tan, cosec, sec, and cot ratios cleanly.',
        'Recall exact standard values at 0°, 30°, 45°, 60°, and 90°.',
        'Prove standard board identities using sin²θ + cos²θ = 1.',
      ],
      sections: [
        {
          heading: 'Six Ratios & Standard Angles Table',
          noteParagraphs: [
            'Relative to an acute angle θ in a right triangle, label the side facing θ as Opposite (Perpendicular P), the side touching θ as Adjacent (Base B), and the longest side opposite 90° as Hypotenuse (H).',
          ],
          formula: {
            label: 'Three Fundamental Identities',
            expression: 'sin²θ + cos²θ = 1   |   1 + tan²θ = sec²θ   |   1 + cot²θ = cosec²θ',
            meaning: 'Dividing a² + b² = c² by c², b², and a² respectively derives all three identities instantly.',
          },
          table: {
            headers: ['Ratio', '0°', '30°', '45°', '60°', '90°'],
            rows: [
              ['sin θ', '0', '1/2', '1/√2', '√3/2', '1'],
              ['cos θ', '1', '√3/2', '1/√2', '1/2', '0'],
              ['tan θ', '0', '1/√3', '1', '√3', 'Not defined'],
            ],
          },
          bullets: [
            'sin θ and cos θ never exceed 1 for acute angles.',
            'Always convert complex proof questions into sin θ and cos θ when unsure.',
          ],
          textbookParagraphs: [
            'Notice the graceful symmetry across the table: reading sin from 0° to 90° gives √0/2, √1/2, √2/2, √3/2, √4/2—and cos simply reverses the row!',
          ],
          example: {
            title: 'Example 8.1 — Finding Remaining Ratios',
            problem: 'Given sin A = 3/5, compute cos A and tan A.',
            solution: 'Let P = 3k, H = 5k. By Pythagoras, B = √(25k² − 9k²) = 4k. Thus cos A = B/H = 4/5 and tan A = P/B = 3/4.',
          },
        },
      ],
      examTips: [
        'Write down the 0°–90° sin/cos/tan grid lightly on your rough margin right at exam start.',
        'Simplify LHS and RHS independently in identity proofs if direct steps look messy.',
      ],
      keyTerms: [
        { term: 'Trigonometric Ratio', definition: 'Ratio of two side lengths of a right triangle defined relative to an acute angle.' },
        { term: 'Identity', definition: 'An equation valid for every permissible angle value θ.' },
      ],
      exercises: [
        {
          question: 'Evaluate: 2tan²45° + cos²30° − sin²60°.',
          solution: '2(1)² + (√3/2)² − (√3/2)² = 2 + 3/4 − 3/4 = 2.',
        },
        {
          question: 'Find θ if sin(θ − 20°) = 1/2 (acute angle).',
          solution: 'Since sin 30° = 1/2, θ − 20° = 30° ⇒ θ = 50°.',
        },
      ],
      quiz: [
        {
          question: 'What is the exact value of tan 60°?',
          options: ['1/√3', '1', '√3', 'Not defined'],
          correctIndex: 2,
          explanation: 'tan 60° = sin 60° / cos 60° = (√3/2) / (1/2) = √3.',
        },
        {
          question: 'sec²θ − tan²θ equals:',
          options: ['0', '1', '−1', '2'],
          correctIndex: 1,
          explanation: 'Rearranging 1 + tan²θ = sec²θ gives sec²θ − tan²θ = 1.',
        },
      ],
    }),
  },
  // Class 10 — Science (More chapters)
  {
    classLevel: 10,
    subjectSlug: 'science',
    chapter: buildRichChapter({
      id: 'c10-s-2',
      number: 9,
      title: 'Light — Reflection and Refraction',
      summary: 'Spherical mirrors (concave/convex), ray diagrams, Snell’s law, lens formula, magnification, and optical power in dioptres.',
      bookTitle: 'Science — Class X (NCERT)',
      diagramType: 'prism',
      readTimeMin: 13,
      videoDurationSec: 540,
      textbookPages: 'pp. 134–160',
      instructor: 'Prof. Arjun Nair',
      overview: 'Spherical mirrors and thin lenses shape cameras, spectacles, car headlamps, telescopes, and human vision.',
      objectives: [
        'Apply Cartesian sign convention accurately for mirrors and lenses.',
        'Solve mirror formula, lens formula, and magnification numericals.',
        'Calculate refractive index and lens power in dioptres.',
      ],
      sections: [
        {
          heading: 'Mirror & Lens Formulas with Sign Convention',
          noteParagraphs: [
            'Light bends when entering a medium of different optical density (refraction), obeying Snell’s Law: sin i / sin r = n. Lenses converge or diverge rays to form real or virtual images.',
          ],
          formula: {
            label: 'Mirror, Lens & Power Equations',
            expression: 'Mirror: 1/f = 1/v + 1/u   |   Lens: 1/f = 1/v − 1/u   |   P = 1/f (m)',
            meaning: 'Object distance u is ALWAYS negative. Focal length f is positive for convex lens/mirror and negative for concave.',
          },
          bullets: [
            'Negative magnification (m < 0) means a REAL, INVERTED image.',
            'Positive magnification (m > 0) means a VIRTUAL, ERECT image.',
            'Power of convex lens is positive (+D); concave lens is negative (−D).',
          ],
          textbookParagraphs: [
            'Convex mirrors serve as vehicle rear-view mirrors because they consistently produce erect, smaller images granting drivers a far wider field of view than flat mirrors.',
          ],
          example: {
            title: 'Example 9.1 — Lens Power',
            problem: 'An optometrist prescribes a lens of power −2.5 D. Find its focal length and type.',
            solution: 'f = 1/P = 1/(−2.5) = −0.4 m = −40 cm. Negative sign indicates a diverging (concave) lens.',
          },
        },
      ],
      examTips: ['Draw arrowheads on every ray in mirror and lens diagrams for full board credit.'],
      keyTerms: [
        { term: 'Dioptre (D)', definition: 'SI unit of lens power equal to 1 metre⁻¹.' },
        { term: 'Refractive Index', definition: 'Ratio of speed of light in vacuum (c) to its speed inside a medium (v).' },
      ],
      exercises: [
        {
          question: 'A concave lens has focal length 20 cm. Calculate its power in dioptres.',
          solution: 'f = −0.20 m. P = 1 / (−0.20) = −5 D.',
        },
      ],
      quiz: [
        {
          question: 'Which mirror always forms a virtual, erect, and diminished image?',
          options: ['Plane mirror', 'Concave mirror', 'Convex mirror', 'Parabolic mirror'],
          correctIndex: 2,
          explanation: 'Convex mirrors diverge reflected rays and always form diminished erect virtual images.',
        },
      ],
    }),
  },
];
