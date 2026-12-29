import { ClassData } from '../types';
import { buildRichChapter } from './chapterBuilder';

export const CLASSES_9_TO_10: ClassData[] = [
  {
    level: 9,
    label: 'Class 9',
    subtitle: 'NCF-SE 2023 New NCERT editions: Ganita Manjari, Exploration, Kaveri, and Understanding Society.',
    subjects: [
      {
        slug: 'mathematics',
        name: 'Mathematics',
        bookName: 'Ganita Manjari — Class 9',
        description: 'New NCERT Class IX Ganita Manjari (Parts 1 & 2): Coordinates, Linear Polynomials, World of Numbers, Algebraic Identities, Probability, and Sequences.',
        chapters: [
          buildRichChapter({
            id: 'c9-gm-1',
            number: 1,
            title: 'Orienting Yourself: The Use of Coordinates',
            summary: 'Cartesian coordinate plane, quadrants, ordered pairs (x, y), distance between points, and mapping spatial positions.',
            bookTitle: 'Ganita Manjari — Class IX (New NCERT)',
            diagramType: 'parabola',
            readTimeMin: 13,
            videoDurationSec: 560,
            textbookPages: 'pp. 1–28',
            instructor: 'Dr. Meera Kulkarni',
            overview: 'Chapter 1 of Ganita Manjari opens secondary mathematics by merging geometry and algebra on the Cartesian plane—the exact foundation used by GPS navigation, computer graphics, and physics graphs.',
            objectives: [
              'Construct the Cartesian plane with origin O(0,0), x-axis, y-axis, and four numbered quadrants.',
              'Plot and read ordered pairs (x, y) accurately and interpret signs in each quadrant.',
              'Distinguish abscissa (x-coordinate) from ordinate (y-coordinate) and identify points lying on axes.',
              'Calculate perpendicular distances of any point from both axes and simple distances along axes.',
            ],
            sections: [
              {
                heading: 'Why Coordinates Transform Problem Solving',
                noteParagraphs: [
                  'Describing a seat inside a classroom requires two independent pieces of information: which column you sit in and which row. On a flat sheet of paper, the mathematician René Descartes formalised this insight by placing two perpendicular number lines meeting at the origin O(0, 0).',
                  'Every point on the entire infinite plane receives a unique address written as an ordered pair (x, y). Changing the order matters dramatically: (3, 5) and (5, 3) describe completely different locations!',
                ],
                bullets: [
                  'Horizontal line: x-axis (positive to the right, negative to the left).',
                  'Vertical line: y-axis (positive upward, negative downward).',
                  'Abscissa = x-coordinate (signed distance from the y-axis).',
                  'Ordinate = y-coordinate (signed distance from the x-axis).',
                ],
                textbookParagraphs: [
                  'Long before Cartesian graphs appeared on screens, astronomers, city planners, and mariners pinned positions using two perpendicular references—just like latitude and longitude on a globe. In Ganita Manjari, coordinates unlock the ability to convert geometric shapes like lines, triangles, and circles into crisp algebraic statements.',
                  'Watch the classic trap: the x-coordinate measures distance FROM the y-axis (sideways motion), whereas the y-coordinate measures distance FROM the x-axis (up-and-down motion). Thinking "walk along the corridor first (x), then take the elevator (y)" keeps every plot spotless.',
                ],
                example: {
                  title: 'Example 1.1 — Distance from Axes',
                  problem: 'Find the perpendicular distance of point P(−6, 4) from the x-axis and from the y-axis.',
                  solution: 'Distance is always non-negative. Distance from x-axis = |y| = |4| = 4 units. Distance from y-axis = |x| = |−6| = 6 units.',
                },
              },
              {
                heading: 'The Four Quadrants & Sign Conventions',
                noteParagraphs: [
                  'The two intersecting axes divide the plane into four regions called Quadrants I, II, III, and IV, numbered anticlockwise starting from the top-right corner.',
                ],
                table: {
                  headers: ['Quadrant / Axis', 'Sign of x', 'Sign of y', 'Example Point'],
                  rows: [
                    ['Quadrant I', '+', '+', '(4, 5)'],
                    ['Quadrant II', '−', '+', '(−3, 6)'],
                    ['Quadrant III', '−', '−', '(−5, −2)'],
                    ['Quadrant IV', '+', '−', '(7, −4)'],
                    ['On x-axis', 'any', '0', '(5, 0)'],
                    ['On y-axis', '0', 'any', '(0, −3)'],
                  ],
                },
                bullets: [
                  'Points lying ON either axis do NOT belong to any quadrant.',
                  'The origin O has coordinates (0, 0).',
                ],
                textbookParagraphs: [
                  'Checking just the signs lets you locate any point instantly. If a ship moves 4 km west and 3 km south from a lighthouse origin, its coordinates become (−4, −3), placing it cleanly inside Quadrant III.',
                ],
              },
              {
                heading: 'Horizontal, Vertical Distances & Midpoints',
                noteParagraphs: [
                  'When two points share the same y-coordinate—say A(2, 5) and B(8, 5)—they sit on one horizontal line separated by |8 − 2| = 6 units. Similarly, vertical separation equals |y₂ − y₁|.',
                ],
                formula: {
                  label: 'Axis-Aligned & General Distance',
                  expression: 'd = √[(x₂ − x₁)² + (y₂ − y₁)²]   |   Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)',
                  meaning: 'Follows directly from the Baudhayana–Pythagoras theorem applied to the right triangle formed by horizontal and vertical differences.',
                },
                bullets: [
                  'Horizontal distance between (x₁, k) and (x₂, k) is |x₂ − x₁|.',
                  'Vertical distance between (k, y₁) and (k, y₂) is |y₂ − y₁|.',
                  'Distance from origin to (x, y) equals √(x² + y²).',
                ],
                textbookParagraphs: [
                  'Connecting two points A(0, 0) and B(3, 4) creates a neat right triangle with base 3 and height 4. By the right-triangle hypotenuse law, the straight-line distance is √(3² + 4²) = √25 = 5 units—exactly matching a ruler measurement on graph paper!',
                ],
                example: {
                  title: 'Example 1.2 — Midpoint of a Segment',
                  problem: 'Find the midpoint joining A(2, −4) and B(6, 8).',
                  solution: 'Midpoint = ((2+6)/2, (−4+8)/2) = (8/2, 4/2) = (4, 2).',
                },
              },
              {
                heading: 'Real-World Applications of Coordinates',
                noteParagraphs: [
                  'Every pixel glowing on your phone display owns an exact (x, y) address from the top-left corner. Game engines move characters by updating coordinates sixty times a second, while architects lay building blueprints on strict Cartesian grids.',
                ],
                bullets: [
                  'Mapping rainfall stations, earthquake epicentres, and flight corridors.',
                  'Plotting linear relationships (speed vs time, cost vs quantity).',
                ],
                textbookParagraphs: [
                  'As you progress into Chapter 2 (Linear Polynomials) and higher grades, this exact grid becomes the canvas where equations draw lines, parabolas, and geometric transformations.',
                ],
              },
            ],
            examTips: [
              'Always label x-axis, y-axis, origin O, arrows on all four ends, and chosen scale on graph sheets.',
              'Remember: distance is ALWAYS positive, even if coordinates are negative.',
              'Points with a 0 coordinate (e.g., (0, 5)) lie ON an axis, never inside a quadrant.',
            ],
            keyTerms: [
              { term: 'Cartesian Plane', definition: 'A two-dimensional flat surface defined by perpendicular x- and y-axes meeting at the origin.' },
              { term: 'Abscissa', definition: 'The horizontal x-coordinate of a point representing its signed distance from the y-axis.' },
              { term: 'Ordinate', definition: 'The vertical y-coordinate of a point representing its signed distance from the x-axis.' },
              { term: 'Ordered Pair', definition: 'A pair (x, y) in which order matters strictly to specify one exact position.' },
              { term: 'Quadrant', definition: 'One of the four regions created by the intersecting coordinate axes.' },
            ],
            exercises: [
              {
                question: 'State the quadrant or axis for: (a) (−4, 7), (b) (0, −5), (c) (−2, −9), (d) (6, 0).',
                solution: '(a) Quadrant II, (b) Negative y-axis, (c) Quadrant III, (d) Positive x-axis.',
              },
              {
                question: 'Calculate the distance between A(1, 2) and B(4, 6).',
                solution: 'd = √[(4−1)² + (6−2)²] = √[9 + 16] = √25 = 5 units.',
              },
              {
                question: 'What is the perpendicular distance of (−7, −3) from the x-axis?',
                solution: 'The distance from the x-axis is |y| = |−3| = 3 units.',
              },
            ],
            quiz: [
              {
                question: 'Which point lies on the y-axis?',
                options: ['(4, 0)', '(0, −7)', '(4, 4)', '(−4, 2)'],
                correctIndex: 1,
                explanation: 'Every point on the y-axis has abscissa (x-coordinate) equal to 0.',
              },
              {
                question: 'In which quadrant does (−5, −8) lie?',
                options: ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'],
                correctIndex: 2,
                explanation: 'Both x and y are negative in Quadrant III.',
              },
              {
                question: 'What is the distance of point (5, 12) from the origin (0, 0)?',
                options: ['7', '12', '13', '17'],
                correctIndex: 2,
                explanation: '√(5² + 12²) = √(25 + 144) = √169 = 13 units.',
              },
            ],
          }),
          buildRichChapter({
            id: 'c9-gm-2',
            number: 2,
            title: 'Exploring Algebraic Identities & Linear Polynomials',
            summary: 'Linear polynomials, zeroes, standard quadratic and cubic identities, factorisation by splitting the middle term.',
            bookTitle: 'Ganita Manjari — Class IX (New NCERT)',
            diagramType: 'parabola',
            readTimeMin: 12,
            videoDurationSec: 530,
            textbookPages: 'pp. 29–72',
            instructor: 'Dr. Meera Kulkarni',
            overview: 'Algebraic identities compress long multiplications into reusable patterns that power factorisation, proofs, and graphing straight lines.',
            objectives: [
              'Identify the degree, coefficients, and zeroes of linear and quadratic polynomials.',
              'Apply quadratic and cubic algebraic identities accurately.',
              'Factorise expressions using common factors, identities, and splitting the middle term.',
            ],
            sections: [
              {
                heading: 'Linear Polynomials & Zeroes',
                noteParagraphs: [
                  'A polynomial p(x) = ax + b (a ≠ 0) has degree 1 and graphs as a straight line on the Cartesian plane. Its zero is the unique value x = −b/a where the line crosses the x-axis (y = 0).',
                ],
                formula: {
                  label: 'Zero of a Linear Polynomial',
                  expression: 'ax + b = 0  ⇒  x = −b / a   (a ≠ 0)',
                  meaning: 'Setting p(x) = 0 locates the exact x-intercept on the coordinate plane.',
                },
                bullets: [
                  'A constant non-zero polynomial (e.g., 7) has degree 0 and no zero.',
                  'The slope a controls how steeply the straight line climbs or falls.',
                ],
                textbookParagraphs: [
                  'Connect this directly to Chapter 1: plotting y = 2x + 4 gives points (−2, 0), (0, 4), and (2, 8). Notice how all points line up cleanly along one straight edge crossing the x-axis right at the zero x = −2.',
                ],
              },
              {
                heading: 'Essential Algebraic Identities',
                noteParagraphs: [
                  'Unlike conditional equations, identities remain true for every numerical value substituted into their variables.',
                ],
                table: {
                  headers: ['Identity', 'Expanded Form'],
                  rows: [
                    ['(a + b)²', 'a² + 2ab + b²'],
                    ['(a − b)²', 'a² − 2ab + b²'],
                    ['a² − b²', '(a + b)(a − b)'],
                    ['(x + a)(x + b)', 'x² + (a + b)x + ab'],
                    ['(a + b)³', 'a³ + b³ + 3ab(a + b)'],
                    ['(a − b)³', 'a³ − b³ − 3ab(a − b)'],
                  ],
                },
                bullets: [
                  'Shortcut: If a + b + c = 0, then a³ + b³ + c³ = 3abc.',
                ],
                textbookParagraphs: [
                  'Factorising simply runs expansion in reverse—converting a sum like x² + 7x + 12 back into a compact product (x + 3)(x + 4).',
                ],
                example: {
                  title: 'Example 2.1 — Splitting the Middle Term',
                  problem: 'Factorise x² + 9x + 20.',
                  solution: 'Look for two integers whose sum is 9 and product is 20: 4 and 5. Rewrite: x² + 4x + 5x + 20 = x(x+4) + 5(x+4) = (x + 4)(x + 5).',
                },
              },
            ],
            examTips: ['Always verify factorisations by multiplying the factors back together mentally.'],
            keyTerms: [
              { term: 'Polynomial', definition: 'An algebraic expression containing variables raised strictly to non-negative integer powers.' },
              { term: 'Zero of p(x)', definition: 'A real number c satisfying p(c) = 0.' },
              { term: 'Factorisation', definition: 'Expressing a polynomial as a product of lower-degree polynomials.' },
            ],
            exercises: [
              {
                question: 'Find the zero of p(x) = 5x − 15.',
                solution: '5x − 15 = 0 ⇒ 5x = 15 ⇒ x = 3.',
              },
              {
                question: 'Evaluate 104 × 96 using an identity.',
                solution: '(100 + 4)(100 − 4) = 100² − 4² = 10000 − 16 = 9984.',
              },
            ],
            quiz: [
              {
                question: 'What is the zero of p(x) = 3x + 9?',
                options: ['3', '−3', '9', '−9'],
                correctIndex: 1,
                explanation: 'Setting 3x + 9 = 0 gives x = −3.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'science',
        name: 'Science',
        bookName: 'Exploration — Class 9',
        description: 'New NCERT Class IX Exploration textbook (integrated 13 chapters): Cell, Tissues in Action, Describing Motion, Mixtures, and How Forces Affect Motion.',
        chapters: [
          buildRichChapter({
            id: 'c9-exp-1',
            number: 4,
            title: 'Describing Motion Around Us',
            summary: 'Integrated Physics unit of Exploration: distance vs displacement, speed vs velocity, acceleration, graphical analysis, and equations of motion.',
            bookTitle: 'Exploration — Class IX (New NCERT)',
            diagramType: 'motion',
            readTimeMin: 13,
            videoDurationSec: 560,
            textbookPages: 'pp. 65–92',
            instructor: 'Prof. Arjun Nair',
            overview: 'Chapter 4 of Class 9 Exploration introduces quantitative kinematics—teaching how to measure, graph, and predict straight-line and circular motion cleanly.',
            objectives: [
              'Contrast scalar distance/speed with vector displacement/velocity.',
              'Interpret distance–time and velocity–time graphs quantitatively.',
              'Derive and apply the three equations of uniformly accelerated motion.',
            ],
            sections: [
              {
                heading: 'Distance vs Displacement & Speed vs Velocity',
                noteParagraphs: [
                  'If you walk around a 400 m circular track and return to your starting marker, your distance travelled is 400 m, yet your displacement (shortest directed line from start to end) is zero!',
                  'Distance and speed are scalar quantities (magnitude only); displacement, velocity, and acceleration are vector quantities carrying both magnitude and direction.',
                ],
                table: {
                  headers: ['Quantity', 'Type', 'SI Unit', 'Formula'],
                  rows: [
                    ['Distance', 'Scalar', 'metre (m)', 'Total path length'],
                    ['Displacement', 'Vector', 'metre (m)', 'Final pos − Initial pos'],
                    ['Average Speed', 'Scalar', 'm/s', 'Total distance / Total time'],
                    ['Average Velocity', 'Vector', 'm/s', 'Total displacement / Total time'],
                    ['Acceleration', 'Vector', 'm/s²', '(v − u) / t'],
                  ],
                },
                bullets: [
                  'Convert km/h to m/s by multiplying by 5/18 (and m/s to km/h by 18/5).',
                  'Uniform motion covers equal displacements in equal time intervals.',
                ],
                textbookParagraphs: [
                  'Imagine two trains passing each other at 60 km/h heading in opposite directions. They share the exact same speed, yet their velocities carry opposite signs (+60 km/h and −60 km/h) because direction matters fundamentally in physics.',
                ],
              },
              {
                heading: 'Graphical Representation of Motion',
                noteParagraphs: [
                  'Graphs turn columns of stopwatch readings into instant visual intuition. The slope (steepness) and shaded area underneath convey physical laws directly.',
                ],
                bullets: [
                  'Slope of distance–time (s–t) graph = Speed.',
                  'Horizontal line on s–t graph = Object at rest.',
                  'Slope of velocity–time (v–t) graph = Acceleration.',
                  'Area enclosed under v–t graph = Total displacement.',
                ],
                textbookParagraphs: [
                  'For a vehicle accelerating steadily from rest, the v–t graph forms a crisp right triangle rising from the origin. Computing the area of that triangle (½ × base × height = ½ × t × at = ½at²) produces the displacement equation effortlessly without abstract calculus!',
                ],
              },
              {
                heading: 'Three Equations of Uniformly Accelerated Motion',
                noteParagraphs: [
                  'Whenever acceleration a stays constant along a straight line, three compact equations govern the motion completely:',
                ],
                formula: {
                  label: 'Kinematic Equations',
                  expression: 'v = u + at   |   s = ut + ½at²   |   v² − u² = 2as',
                  meaning: 'u = initial velocity, v = final velocity, a = constant acceleration, t = time elapsed, s = displacement.',
                },
                bullets: [
                  'Starting from rest means u = 0.',
                  'Coming to a stop means v = 0 (braking gives negative acceleration / retardation).',
                  'Pick the equation missing the variable you neither know nor need.',
                ],
                textbookParagraphs: [
                  'Consistent units prevent nearly every numerical error. Before substituting values into v = u + at, verify that speeds are in m/s, time in seconds, and distance in metres.',
                ],
                example: {
                  title: 'Example 4.1 — Braking Distance',
                  problem: 'A train moving at 20 m/s brakes uniformly at −2 m/s² until it stops. Find the stopping distance.',
                  solution: 'Given u = 20 m/s, v = 0, a = −2 m/s². Use v² − u² = 2as: 0 − 400 = 2(−2)s ⇒ −400 = −4s ⇒ s = 100 m.',
                },
              },
              {
                heading: 'Uniform Circular Motion',
                noteParagraphs: [
                  'An object orbiting a circle at constant speed continuously shifts direction along the tangent—meaning its velocity changes every instant, so circular motion is ALWAYS accelerated motion!',
                ],
                bullets: [
                  'Speed around a circle of radius r in period T: v = 2πr / T.',
                ],
                textbookParagraphs: [
                  'Satellites orbiting Earth and a stone whirled at the end of a string demonstrate uniform circular motion held inward by a continuous centripetal pull.',
                ],
              },
            ],
            examTips: [
              'Always list Given (u, v, a, s, t) with SI units before choosing a motion equation.',
              'Convert km/h to m/s first: 36 km/h = 10 m/s, 72 km/h = 20 m/s.',
              'Remember braking implies NEGATIVE acceleration (a < 0).',
            ],
            keyTerms: [
              { term: 'Displacement', definition: 'Shortest straight-line directed distance from starting position to final position.' },
              { term: 'Acceleration', definition: 'Rate of change of velocity per unit time (SI unit: m/s²).' },
              { term: 'Retardation', definition: 'Negative acceleration occurring when an object slows down.' },
            ],
            exercises: [
              {
                question: 'A scooter accelerates uniformly from rest to 15 m/s in 5 s. Find its acceleration and distance covered.',
                solution: 'a = (v − u)/t = (15 − 0)/5 = 3 m/s². s = ut + ½at² = 0 + ½(3)(25) = 37.5 m.',
              },
              {
                question: 'Why is uniform circular motion classified as accelerated motion?',
                solution: 'Because although speed stays constant, the direction of velocity changes continuously along the circular path.',
              },
            ],
            quiz: [
              {
                question: 'What is 72 km/h expressed in m/s?',
                options: ['10 m/s', '15 m/s', '20 m/s', '25 m/s'],
                correctIndex: 2,
                explanation: '72 × (5/18) = 20 m/s.',
              },
              {
                question: 'The slope of a velocity–time graph represents:',
                options: ['Displacement', 'Distance', 'Acceleration', 'Speed'],
                correctIndex: 2,
                explanation: 'Slope = Δv / Δt = acceleration.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'english',
        name: 'English',
        bookName: 'Kaveri — Class 9',
        description: 'New NCERT Class IX Kaveri textbook (8 integrated prose & poetry units): How I Taught My Grandmother to Read, Bharat Our Land, The Pot Maker, and Nine Gold Medals.',
        chapters: [
          buildRichChapter({
            id: 'c9-kav-1',
            number: 1,
            title: 'How I Taught My Grandmother to Read',
            summary: 'Unit 1 of Kaveri (Prose): Sudha Murty’s moving account of her 62-year-old grandmother’s determination to achieve literacy and independence.',
            bookTitle: 'Kaveri — Class IX (New NCERT)',
            diagramType: 'poem',
            readTimeMin: 11,
            videoDurationSec: 470,
            textbookPages: 'pp. 1–16',
            instructor: 'Ms. Ananya Sen',
            overview: 'Kaveri opens Class 9 English with a deeply human autobiographical story celebrating lifelong learning, mutual respect across generations, and the dignity of literacy.',
            objectives: [
              'Explain why Krishtakka resolved to learn the Kannada alphabet at age 62.',
              'Trace the role reversal where granddaughter becomes guru.',
              'Reflect on themes of self-reliance and gratitude toward elders.',
            ],
            sections: [
              {
                heading: 'Summary & Emotional Turning Point',
                noteParagraphs: [
                  'In a quiet north Karnataka village, 62-year-old Krishtakka eagerly listened every Wednesday as her young granddaughter read aloud the latest instalment of the serialised novel Kashi Yatre from the weekly magazine Karmaveera.',
                  'One week, while the narrator travelled away to a wedding, the magazine arrived as usual—yet Krishtakka felt helplessly unable to read a single syllable on her own. Embarrassed and humbled, she resolved to master the Kannada script before the upcoming Saraswati Puja festival.',
                ],
                bullets: [
                  'Narrator: Sudha Murty (at age 12), patient and proud teacher.',
                  'Avva (Krishtakka): Curious, humble, extraordinarily disciplined learner.',
                  'Deadline: Saraswati Puja (Dussehra) — achieved right on schedule.',
                ],
                textbookParagraphs: [
                  'Every afternoon after household tasks, Avva practised reading, writing, and repeating letters faithfully without missing a single day. When Dussehra arrived, she read the full title "Kashi Yatre" fluently aloud—and then touched her twelve-year-old granddaughter’s feet in the traditional gesture of honouring a guru, proving learning knows no barrier of age.',
                ],
              },
              {
                heading: 'Theme & Poetic Connection: Bharat Our Land',
                noteParagraphs: [
                  'Unit 1 pairs this prose memoir with Subramania Bharati’s inspiring poem "Bharat Our Land", highlighting India’s timeless reverence for knowledge, heritage, and unity.',
                ],
                bullets: [
                  'Education transforms helplessness into dignity and independent judgement.',
                  'Respecting a teacher means valuing knowledge itself—not merely age or status.',
                ],
                textbookParagraphs: [
                  'Notice the warmth of Sudha Murty’s simple, unpretentious prose: short crisp sentences carry strong emotion without melodrama, making the scene where Avva holds her notebook unforgettable.',
                ],
              },
            ],
            examTips: [
              'Explain clearly WHY Avva touched her granddaughter’s feet—it honoured the guru who granted literacy.',
            ],
            keyTerms: [
              { term: 'Autobiographical Memoir', definition: 'A truthful narrative written from the author’s own personal life experience.' },
              { term: 'Independence', definition: 'The ability to read, decide, and act without helplessly relying on others.' },
            ],
            exercises: [
              {
                question: 'Why did Avva decide to learn reading at the age of sixty-two?',
                solution: 'When her granddaughter travelled away, Avva felt helpless staring at the unread issue of Karmaveera and realised literacy gives personal freedom and dignity.',
              },
            ],
            quiz: [
              {
                question: 'Which weekly magazine carried the serialised novel "Kashi Yatre"?',
                options: ['Karmaveera', 'Kaveri', 'Prabhat', 'Tarang'],
                correctIndex: 0,
                explanation: 'The village eagerly waited for the Wednesday issue of Karmaveera.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'social-science',
        name: 'Social Science',
        bookName: 'Understanding Society — Class 9',
        description: 'New NCERT Class IX Understanding Society: Earth Surface, Atmosphere, Early Civilisations, Democracy, Elections, and Economics Problem of Choice.',
        chapters: [
          buildRichChapter({
            id: 'c9-us-1',
            number: 6,
            title: 'Democracy & Constitutional Institutions',
            summary: 'Core pillars of modern democracy: political equality, free elections, rule of law, rights, and citizen accountability.',
            bookTitle: 'Understanding Society: India and Beyond — Class IX',
            diagramType: 'constitution',
            readTimeMin: 12,
            videoDurationSec: 510,
            textbookPages: 'pp. 108–132',
            instructor: 'Mr. Rohan Verma',
            overview: 'Unit 6 of Class 9 Understanding Society examines why democratic governance rests on free choice, institutional checks, and active citizenship rather than mere majority rule.',
            objectives: [
              'Define democracy beyond simple voting and list its five defining features.',
              'Contrast democratic accountability with authoritarian regimes.',
              'Explain how independent courts and free media safeguard rule of law.',
            ],
            sections: [
              {
                heading: 'Defining Features of Democracy',
                noteParagraphs: [
                  'Democracy derives from Greek roots meaning "rule by the people". In a functioning democracy, final decision-making authority rests exclusively with representatives freely chosen by citizens through regular, fair elections.',
                ],
                bullets: [
                  'Universal Adult Franchise: One person, one vote, one equal value.',
                  'Free & Fair Elections: Genuine choice where rulers can peacefully lose power.',
                  'Rule of Law & Rights: Even elected leaders stay bound by the Constitution.',
                  'Independent Judiciary & Free Press: Checks abuse of executive authority.',
                ],
                textbookParagraphs: [
                  'Merely holding an election does not make a country democratic—if opposition candidates are silenced or ballots manipulated, real choice vanishes. Genuine democracy pairs majority decision-making with firm protection of minority rights.',
                ],
              },
              {
                heading: 'Arguments For Democracy',
                noteParagraphs: [
                  'Although democratic debate takes more time than decrees issued by a single ruler, open discussion catches errors earlier, resolves conflicts peacefully, and strengthens every citizen’s dignity.',
                ],
                table: {
                  headers: ['Strength', 'How It Helps Citizens'],
                  rows: [
                    ['Accountability', 'Governments must answer publicly or lose votes'],
                    ['Better Decisions', 'Consultation reduces reckless policy blunders'],
                    ['Peaceful Conflict Resolution', 'Courts and ballots replace violence'],
                    ['Self-Correction', 'Open press and elections allow course changes'],
                  ],
                },
                bullets: ['Democracy improves the quality of public decision-making over time.'],
                textbookParagraphs: [
                  'Think of a school council where students debate canteen hygiene and library hours openly: even when opinions differ, everyone leaves feeling heard and willing to cooperate.',
                ],
              },
            ],
            examTips: ['Explain "One person, one vote, one value" clearly with reference to political equality.'],
            keyTerms: [
              { term: 'Universal Adult Franchise', definition: 'Equal right of every adult citizen to vote regardless of wealth, gender, or background.' },
              { term: 'Rule of Law', definition: 'Principle that every citizen and leader is equally subject to the law and Constitution.' },
            ],
            exercises: [
              {
                question: 'Why does democracy allow more room for correcting its own mistakes?',
                solution: 'Public debate, independent courts, free journalism, and regular elections allow citizens to expose errors peacefully and replace leaders or revise policies.',
              },
            ],
            quiz: [
              {
                question: 'In a genuine democracy, the final decision-making power rests with:',
                options: ['The military', 'Elected representatives', 'Hereditary monarchs', 'Private corporations'],
                correctIndex: 1,
                explanation: 'Elected representatives accountable to voters hold final legislative authority.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'computer-science',
        name: 'ICT & Computing',
        bookName: 'ICT Textbook — Class 9',
        description: 'NCERT Class IX ICT: Control flow, Python programming basics, algorithms, and data handling.',
        chapters: [
          buildRichChapter({
            id: 'c9-ict-1',
            number: 1,
            title: 'Control Flow & Python Logic',
            summary: 'Conditionals (if/elif/else), definite for-loops, indefinite while-loops, and dry-run tracing tables.',
            bookTitle: 'ICT — Class IX (NCERT)',
            diagramType: 'algorithm',
            readTimeMin: 11,
            videoDurationSec: 470,
            textbookPages: 'pp. 40–66',
            instructor: 'Ms. Priya Desai',
            overview: 'Mastering selection and repetition unlocks every practical program from quiz scorers to automated climate loggers.',
            objectives: [
              'Choose accurately between if/elif/else branches, for loops, and while loops.',
              'Trace loop variable updates using a dry-run table.',
            ],
            sections: [
              {
                heading: 'Branching & Repetition Patterns',
                noteParagraphs: [
                  'Sequential programs execute top-to-bottom once. Adding conditionals lets software adapt to user input; adding loops lets it process thousands of records concisely without duplicated code.',
                ],
                bullets: [
                  'Use `for` when repeating a known number of times or stepping through a list.',
                  'Use `while` when repeating until a condition becomes False.',
                  'Always update the loop counter inside `while` to prevent infinite loops.',
                ],
                textbookParagraphs: [
                  'Notice how clean Python syntax enforces readability: consistent indentation defines exactly which statements belong inside an `if` block or loop body.',
                ],
              },
            ],
            examTips: ['Double-check `range(1, 6)` produces 1, 2, 3, 4, 5 (stops BEFORE the end argument).'],
            keyTerms: [
              { term: 'Iteration', definition: 'A single repeated pass executing a loop’s body.' },
              { term: 'Infinite Loop', definition: 'A loop whose exit condition never turns False.' },
            ],
            exercises: [
              {
                question: 'Write what `for i in range(2, 9, 2): print(i)` outputs.',
                solution: '2, 4, 6, 8 (steps by 2 starting from 2 and stopping before 9).',
              },
            ],
            quiz: [
              {
                question: 'Which Python statement terminates a loop immediately?',
                options: ['skip', 'stop', 'break', 'pass'],
                correctIndex: 2,
                explanation: '`break` exits the enclosing loop immediately.',
              },
            ],
          }),
        ],
      },
    ],
  },
  {
    level: 10,
    label: 'Class 10',
    subtitle: 'Active rationalized NCERT board curriculum (updated NCF-SE 2023 Class 10 rollout in progress).',
    subjects: [
      {
        slug: 'mathematics',
        name: 'Mathematics',
        bookName: 'Mathematics — NCERT Class 10',
        description: 'NCERT Class X Mathematics: Real Numbers, Polynomials, Quadratic Equations, Arithmetic Progressions, Triangles, Trigonometry, and Statistics.',
        chapters: [
          buildRichChapter({
            id: 'c10-m-1',
            number: 4,
            title: 'Quadratic Equations',
            summary: 'Standard form, factorisation, discriminant analysis, nature of roots, quadratic formula, and board word problems.',
            bookTitle: 'Mathematics — Class X (NCERT)',
            diagramType: 'parabola',
            readTimeMin: 14,
            videoDurationSec: 580,
            textbookPages: 'pp. 38–54',
            instructor: 'Dr. Meera Kulkarni',
            overview: 'Chapter 4 is one of the highest-weightage algebra chapters in Class 10 board exams, combining equation formulation, graphical roots, and real-world motion/geometry applications.',
            objectives: [
              'Identify quadratic equations in standard form ax² + bx + c = 0 (a ≠ 0).',
              'Solve quadratics by splitting the middle term and via Sridharacharya’s quadratic formula.',
              'Predict root count and equality directly from discriminant D = b² − 4ac.',
              'Model area, consecutive-integer, and speed–time word problems accurately.',
            ],
            sections: [
              {
                heading: 'Standard Form & Real-World Modelling',
                noteParagraphs: [
                  'Any equation reducible to ax² + bx + c = 0 where a, b, c are real constants and a ≠ 0 is a quadratic equation. Why must a ≠ 0? Because if a = 0, the x² term vanishes and the equation collapses into a straight-line linear equation!',
                  'Suppose a rectangular prayer hall has length one metre more than twice its breadth (l = 2b + 1) and area 300 m². Translating gives b(2b + 1) = 300 ⇒ 2b² + b − 300 = 0—an authentic quadratic straight from NCERT.',
                ],
                bullets: [
                  'Every quadratic equation has degree 2 and at most 2 real roots.',
                  'Roots are the x-coordinates where the parabola y = ax² + bx + c crosses or touches the x-axis.',
                ],
                textbookParagraphs: [
                  'In ancient India, Brahmagupta (628 CE) and Sridharacharya derived explicit general methods to solve quadratic equations—long before modern algebraic notation existed. Notice how reducing every word problem cleanly into ax² + bx + c = 0 before computing coefficients a, b, c prevents sign errors.',
                ],
                example: {
                  title: 'Example 4.1 — Checking Quadratic Form',
                  problem: 'Determine whether (x − 2)² + 1 = 2x − 3 is a quadratic equation.',
                  solution: 'Expand LHS: x² − 4x + 4 + 1 = x² − 4x + 5. Bring RHS across: x² − 6x + 8 = 0. Since a = 1 ≠ 0, yes, it is quadratic.',
                },
              },
              {
                heading: 'Sridharacharya’s Quadratic Formula & Discriminant',
                noteParagraphs: [
                  'When splitting the middle term feels tricky or yields irrational roots, the Quadratic Formula solves every quadratic equation reliably in three calm steps: identify a, b, c; compute D = b² − 4ac; substitute into the formula.',
                ],
                formula: {
                  label: 'Quadratic Formula & Discriminant',
                  expression: 'x = [ −b ± √(b² − 4ac) ] / 2a    where    D = b² − 4ac',
                  meaning: 'The ± sign produces the two roots simultaneously whenever D ≥ 0.',
                },
                table: {
                  headers: ['Discriminant (D)', 'Nature of Roots', 'Parabola Geometry'],
                  rows: [
                    ['D > 0', 'Two distinct real roots', 'Cuts the x-axis at 2 points'],
                    ['D = 0', 'Two equal real roots (−b/2a)', 'Touches x-axis at vertex'],
                    ['D < 0', 'No real roots', 'Stays entirely above/below x-axis'],
                  ],
                },
                bullets: [
                  'Always watch minus signs inside b² and −4ac: (−7)² = +49, NOT −49.',
                  'If D is a perfect square (0, 1, 4, 9, 25...), roots are rational numbers.',
                ],
                textbookParagraphs: [
                  'Think of the discriminant D as a diagnostic X-ray before investing time computing square roots. If D evaluates to −12, you can conclude immediately with full rigor that no real solution exists.',
                ],
                example: {
                  title: 'Example 4.2 — Equal Roots Condition',
                  problem: 'Find k so that 2x² + kx + 3 = 0 has two equal real roots.',
                  solution: 'Here a = 2, b = k, c = 3. For equal roots, D = 0 ⇒ k² − 4(2)(3) = 0 ⇒ k² = 24 ⇒ k = ±2√6.',
                },
              },
              {
                heading: 'Vieta’s Relations Between Roots & Coefficients',
                noteParagraphs: [
                  'Without even finding roots individually, you know their sum α + β = −b/a and product αβ = c/a—an extraordinarily handy board exam shortcut for checking answers!',
                ],
                bullets: [
                  'Sum of roots: α + β = −b / a.',
                  'Product of roots: α × β = c / a.',
                  'Forming a quadratic from roots: x² − (sum)x + (product) = 0.',
                ],
                textbookParagraphs: [
                  'After solving 2x² − 7x + 3 = 0 to get x = 3 and x = 1/2, verify instantly: sum = 3 + 0.5 = 3.5 = −(−7)/2, and product = 3 × 0.5 = 1.5 = 3/2. Zero doubt left!',
                ],
              },
              {
                heading: 'Word Problem Strategy for Board Exams',
                noteParagraphs: [
                  'Physical quantities such as length, breadth, age, speed, and count of articles can NEVER be negative. Always check both roots at the end and explicitly write "rejecting the negative root since speed/length cannot be negative".',
                ],
                bullets: [
                  'Speed–time formula: Time = Distance / Speed.',
                  'Consecutive integers: x and (x + 1); consecutive even/odd: x and (x + 2).',
                ],
                textbookParagraphs: [
                  'Carefully writing a one-line "Let statement" defining units (e.g., "Let uniform speed of train be x km/h") secures step marks even on multi-paragraph board questions.',
                ],
              },
            ],
            examTips: [
              'Always enclose negative values of b in parentheses when squaring: (−b)².',
              'Reject negative roots explicitly in geometry, age, and speed problems.',
              'Verify your roots using sum = −b/a and product = c/a before turning the page.',
            ],
            keyTerms: [
              { term: 'Quadratic Equation', definition: 'Second-degree polynomial equation written as ax² + bx + c = 0 with a ≠ 0.' },
              { term: 'Discriminant (D)', definition: 'The value b² − 4ac determining whether real roots are distinct, equal, or absent.' },
              { term: 'Parabola', definition: 'Symmetric U-shaped curve representing y = ax² + bx + c.' },
              { term: 'Roots / Solutions', definition: 'Values of x satisfying the equation ax² + bx + c = 0.' },
            ],
            exercises: [
              {
                question: 'Find the roots of 2x² − 7x + 3 = 0 using the quadratic formula.',
                solution: 'D = (−7)² − 4(2)(3) = 49 − 24 = 25. x = (7 ± √25)/4 = (7 ± 5)/4 ⇒ x = 3 or x = 1/2.',
              },
              {
                question: 'Find two consecutive positive integers whose sum of squares is 365.',
                solution: 'x² + (x+1)² = 365 ⇒ 2x² + 2x − 364 = 0 ⇒ x² + x − 182 = 0 ⇒ (x+14)(x−13) = 0. Rejecting −14, integers are 13 and 14.',
              },
              {
                question: 'Determine the nature of roots for 3x² − 4√3x + 4 = 0.',
                solution: 'D = (−4√3)² − 4(3)(4) = 48 − 48 = 0. Hence two equal real roots: x = 2/√3 each.',
              },
            ],
            quiz: [
              {
                question: 'For x² − 6x + 9 = 0, what is the discriminant D?',
                options: ['−36', '0', '18', '36'],
                correctIndex: 1,
                explanation: 'D = (−6)² − 4(1)(9) = 36 − 36 = 0 (equal roots x = 3).',
              },
              {
                question: 'If D < 0, how many real roots does the quadratic have?',
                options: ['0', '1', '2', 'Infinite'],
                correctIndex: 0,
                explanation: 'The square root of a negative number is not real.',
              },
              {
                question: 'What is the product of roots of 3x² − 5x + 12 = 0?',
                options: ['5/3', '−5/3', '4', '−4'],
                correctIndex: 2,
                explanation: 'Product αβ = c/a = 12/3 = 4.',
              },
              {
                question: 'Which condition MUST hold for ax² + bx + c = 0 to be quadratic?',
                options: ['b ≠ 0', 'c ≠ 0', 'a ≠ 0', 'D > 0'],
                correctIndex: 2,
                explanation: 'If a = 0, the x² term disappears leaving a linear equation.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'science',
        name: 'Science',
        bookName: 'Science — NCERT Class 10',
        description: 'NCERT Class X Science: Chemical Reactions, Acids & Bases, Life Processes, Light Reflection & Refraction, Electricity, and Magnetism.',
        chapters: [
          buildRichChapter({
            id: 'c10-s-1',
            number: 11,
            title: 'Electricity',
            summary: 'Charge, current, potential difference, Ohm’s Law, factors affecting resistance, series & parallel circuits, Joule heating, and electric power.',
            bookTitle: 'Science — Class X (NCERT)',
            diagramType: 'circuit',
            readTimeMin: 14,
            videoDurationSec: 590,
            textbookPages: 'pp. 171–194',
            instructor: 'Prof. Arjun Nair',
            overview: 'Electricity is a cornerstone Class 10 Physics chapter tested every year through circuit diagrams, derivations of equivalent resistance, and energy cost numericals.',
            objectives: [
              'Relate charge Q, current I, time t, potential difference V, and work done W.',
              'State Ohm’s Law, sketch V–I graphs, and calculate resistivity ρ.',
              'Derive equivalent resistance for series and parallel resistor networks.',
              'Compute heating effect (Joule’s law), electric power, and monthly electricity bills in kWh.',
            ],
            sections: [
              {
                heading: 'Current, Potential Difference & Ohm’s Law',
                noteParagraphs: [
                  'Electric current measures the net rate of electric charge flowing across a cross-section (I = Q/t; 1 Ampere = 1 Coulomb/second). Potential difference (V = W/Q) is the work done moving 1 Coulomb of unit positive charge between two points.',
                  'At constant temperature, Georg Simon Ohm proved that current flowing through a metallic conductor is directly proportional to the potential difference across its ends: V = IR.',
                ],
                formula: {
                  label: 'Fundamental Electrical Relations',
                  expression: 'I = Q/t   |   V = W/Q   |   V = IR   |   R = ρ(L / A)',
                  meaning: 'Resistance R rises linearly with conductor length L and falls inversely with cross-sectional area A.',
                },
                bullets: [
                  '1 electron carries charge e = 1.6 × 10⁻¹⁹ C → 1 Coulomb ≈ 6.25 × 10¹⁸ electrons.',
                  'Ammeter always connects in SERIES (low resistance); Voltmeter in PARALLEL (high resistance).',
                  'Alloys like nichrome resist oxidation and possess high resistivity—ideal for heating coils.',
                ],
                textbookParagraphs: [
                  'Picture water flowing through a pipe: potential difference (voltage) acts like pump pressure pushing charge, current is the flow rate of litres per second, and resistance is a narrow rough pinch slowing the stream. Doubling length doubles friction; doubling pipe cross-section halves it.',
                ],
                example: {
                  title: 'Example 11.1 — Resistance of a Stretched Wire',
                  problem: 'A wire of resistance 8 Ω is doubled on itself (length halved, area doubled). Find the new resistance.',
                  solution: 'R′ = ρ(L/2) / (2A) = ¼ × (ρL/A) = R/4 = 8/4 = 2 Ω.',
                },
              },
              {
                heading: 'Series vs Parallel Circuits',
                noteParagraphs: [
                  'Resistors connected end-to-end form a series chain carrying identical current. Resistors sharing the exact same two terminal nodes form a parallel network experiencing identical voltage.',
                ],
                table: {
                  headers: ['Property', 'Series Combination', 'Parallel Combination'],
                  rows: [
                    ['Equivalent R', 'Rₛ = R₁ + R₂ + R₃', '1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃'],
                    ['Current (I)', 'Same across every resistor', 'Splits across branches'],
                    ['Voltage (V)', 'Divides proportionally (V = IR)', 'Same across every branch'],
                    ['If one fails', 'Entire circuit breaks OFF', 'Other appliances stay ON'],
                  ],
                },
                bullets: [
                  'Home circuits strictly use PARALLEL wiring so each bulb/fan operates independently at 220 V.',
                ],
                textbookParagraphs: [
                  'Two 10 Ω resistors in series yield 20 Ω (higher resistance), whereas the same two resistors in parallel yield just 5 Ω (lower than either individual resistor!).',
                ],
              },
              {
                heading: 'Joule’s Law of Heating & Electric Power',
                noteParagraphs: [
                  'When current pushes through resistance, electrical energy converts steadily into heat (H = I²Rt)—powering toasters, irons, geysers, and protective fuses.',
                ],
                formula: {
                  label: 'Heating & Power Formulas',
                  expression: 'H = I²Rt   |   P = VI = I²R = V²/R   |   1 kWh = 3.6 × 10⁶ J',
                  meaning: '1 kWh equals 1 commercial "unit" recorded on domestic electricity meters.',
                },
                bullets: [
                  'Electric bulbs use tungsten filaments (melting point ~3380°C) sealed inside argon/nitrogen.',
                  'Safety fuse wire has a LOW melting point and connects in series along the live wire.',
                ],
                textbookParagraphs: [
                  'When computing monthly electricity bills, convert Watts to kilowatts (divide by 1000) before multiplying by total hours used across 30 days.',
                ],
                example: {
                  title: 'Example 11.2 — Calculating Electricity Cost',
                  problem: 'A 400 W refrigerator runs 8 hours daily for 30 days. Find cost at ₹5 per unit (kWh).',
                  solution: 'Energy = (400/1000 kW) × 8 h × 30 days = 0.4 × 240 = 96 kWh. Cost = 96 × ₹5 = ₹480.',
                },
              },
            ],
            examTips: [
              'Always state SI units (A, V, Ω, W, J, kWh) in every intermediate numerical line.',
              'Remember: equivalent resistance in parallel is ALWAYS smaller than the smallest individual resistor.',
            ],
            keyTerms: [
              { term: 'Ohm’s Law', definition: 'At constant temperature, current through a conductor is directly proportional to potential difference.' },
              { term: 'Resistivity (ρ)', definition: 'Intrinsic material property measuring resistance per unit length and unit area (Ω·m).' },
              { term: 'Kilowatt-hour (kWh)', definition: 'Commercial unit of electrical energy equal to 3.6 × 10⁶ Joules.' },
            ],
            exercises: [
              {
                question: 'Three resistors 2 Ω, 3 Ω, and 6 Ω are connected in parallel. Find equivalent resistance.',
                solution: '1/Rₚ = 1/2 + 1/3 + 1/6 = (3 + 2 + 1)/6 = 6/6 = 1 Ω.',
              },
              {
                question: 'Why are copper and aluminium used for overhead transmission cables?',
                solution: 'Both metals offer very low resistivity and high ductility, minimising energy lost as heat (I²Rt).',
              },
            ],
            quiz: [
              {
                question: '1 kilowatt-hour (kWh) equals how many Joules?',
                options: ['3.6 × 10³ J', '3.6 × 10⁴ J', '3.6 × 10⁵ J', '3.6 × 10⁶ J'],
                correctIndex: 3,
                explanation: '1000 W × 3600 s = 3,600,000 J = 3.6 × 10⁶ J.',
              },
              {
                question: 'How is an ammeter always connected inside a circuit?',
                options: ['In parallel', 'In series', 'Across the battery only', 'Either way'],
                correctIndex: 1,
                explanation: 'Ammeters have very low resistance and sit in series to measure total branch current.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'english',
        name: 'English',
        bookName: 'First Flight — NCERT Class 10',
        description: 'NCERT Class X First Flight: A Letter to God, Nelson Mandela, Anne Frank, poetry analysis, and formal board writing.',
        chapters: [
          buildRichChapter({
            id: 'c10-ff-1',
            number: 1,
            title: 'A Letter to God',
            summary: 'G.L. Fuentes’ iconic ironic tale of Lencho’s unshakeable faith, the hailstorm, and the compassionate postmaster.',
            bookTitle: 'First Flight — Class X (NCERT)',
            diagramType: 'grammar',
            readTimeMin: 11,
            videoDurationSec: 470,
            textbookPages: 'pp. 1–12',
            instructor: 'Ms. Ananya Sen',
            overview: 'A Letter to God explores the striking contrast between innocent, absolute faith and real-world human kindness through sharp situational irony.',
            objectives: [
              'Analyse the irony in Lencho calling post-office employees "a bunch of crooks".',
              'Contrast Lencho’s blind faith with the postmaster’s quiet empathy.',
            ],
            sections: [
              {
                heading: 'Summary & Situational Irony',
                noteParagraphs: [
                  'Lencho, a hardworking farmer living alone on a hilltop crest, prays for gentle rain to nourish his ripe cornfield. Instead, a ferocious hailstorm flattens every stalk—leaving his family facing hunger.',
                  'Holding total faith in divine help, Lencho mails a letter addressed simply "To God" requesting 100 pesos. Moved deeply by his sincerity, the postmaster pools charity money from his own salary and colleagues—gathering 70 pesos. When Lencho receives only 70 pesos, he writes a second letter thanking God yet accusing the post-office staff of stealing the missing 30 pesos!',
                ],
                bullets: [
                  'Irony: The very people who generously saved Lencho are accused of robbing him.',
                  'Symbolism: Raindrops initially compared to silver coins turn into destructive hailstones.',
                ],
                textbookParagraphs: [
                  'Notice how G.L. Fuentes balances humour with genuine tenderness: we smile at Lencho’s innocence while admiring the postmaster’s quiet nobility—helping anonymously purely to protect another person’s hope.',
                ],
              },
            ],
            examTips: ['Highlight both the literal and ironic meanings of the ending in 6-mark board answers.'],
            keyTerms: [
              { term: 'Situational Irony', definition: 'A literary contrast where the actual outcome is sharply opposite to what readers expect.' },
            ],
            exercises: [
              {
                question: 'Why did the postmaster sign the letter simply "God"?',
                solution: 'He did not want to shake Lencho’s deep faith by revealing that ordinary human beings had collected the money.',
              },
            ],
            quiz: [
              {
                question: 'How many pesos did the postmaster and employees manage to collect for Lencho?',
                options: ['50 pesos', '70 pesos', '85 pesos', '100 pesos'],
                correctIndex: 1,
                explanation: 'They collected slightly more than half—70 pesos out of the 100 requested.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'social-science',
        name: 'Social Science',
        bookName: 'Democratic Politics II — NCERT',
        description: 'NCERT Class X Political Science: Power Sharing, Federalism, Gender/Religion/Caste, Political Parties, and Outcomes of Democracy.',
        chapters: [
          buildRichChapter({
            id: 'c10-dp-1',
            number: 1,
            title: 'Power Sharing',
            summary: 'Belgium vs Sri Lanka case studies, prudential vs moral reasons, and horizontal/vertical power sharing.',
            bookTitle: 'Democratic Politics II — Class X (NCERT)',
            diagramType: 'constitution',
            readTimeMin: 11,
            videoDurationSec: 490,
            textbookPages: 'pp. 1–12',
            instructor: 'Mr. Rohan Verma',
            overview: 'Comparing Belgium’s peaceful power-sharing accommodation against Sri Lanka’s majoritarian conflict proves why inclusive governance safeguards unity.',
            objectives: [
              'Contrast Belgium’s constitutional accommodation with Sri Lanka’s 1956 Act.',
              'Differentiate prudential and moral justifications for sharing power.',
              'List the four modern forms of democratic power sharing.',
            ],
            sections: [
              {
                heading: 'Belgium vs Sri Lanka Comparison',
                noteParagraphs: [
                  'Both democracies faced sharp linguistic diversity. Belgium amended its constitution four times to guarantee equal Dutch and French representation plus community governments; Sri Lanka enforced Sinhala-only majoritarianism, alienating Tamil citizens.',
                ],
                table: {
                  headers: ['Feature', 'Belgium (Accommodation)', 'Sri Lanka (Majoritarianism)'],
                  rows: [
                    ['Core Approach', 'Equal representation & inclusion', 'Dominance of Sinhala majority'],
                    ['Regional Power', 'Independent state governments', 'Centralised state authority'],
                    ['Outcome', 'Lasting civic harmony & EU HQ', 'Decades of civil strife'],
                  ],
                },
                bullets: [
                  'Prudential reason: Reduces conflict and protects political stability.',
                  'Moral reason: Sharing power embodies the very spirit of democratic self-rule.',
                ],
                textbookParagraphs: [
                  'Horizontal power sharing divides authority across Legislature, Executive, and Judiciary at the same level (checks and balances), while vertical sharing distributes power between Union, State, and local governments (federalism).',
                ],
              },
            ],
            examTips: ['Always label both Prudential and Moral points explicitly in board answers.'],
            keyTerms: [
              { term: 'Majoritarianism', definition: 'Belief that a majority community should rule a country disregarding minority rights.' },
              { term: 'Checks and Balances', definition: 'System ensuring each equal organ of government monitors and limits the others.' },
            ],
            exercises: [
              {
                question: 'Differentiate horizontal and vertical distribution of power.',
                solution: 'Horizontal divides power among equal branches (Legislature, Executive, Judiciary); vertical divides power across government tiers (Union, State, Local).',
              },
            ],
            quiz: [
              {
                question: 'Belgium’s third tier of government elected by linguistic communities is called:',
                options: ['Federal Council', 'Community Government', 'Senate', 'Civic Assembly'],
                correctIndex: 1,
                explanation: 'Community government manages cultural, educational, and language issues.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'computer-science',
        name: 'ICT & Computing',
        bookName: 'Computer Applications — NCERT',
        description: 'NCERT Class X IT & Computer Applications: Relational Databases, SQL queries, HTML/CSS, and Cyber Ethics.',
        chapters: [
          buildRichChapter({
            id: 'c10-ict-1',
            number: 1,
            title: 'Database Concepts & SQL',
            summary: 'Relational tables, primary & foreign keys, DDL vs DML commands, SELECT/WHERE/ORDER BY queries, and aggregate functions.',
            bookTitle: 'Computer Applications — Class X (NCERT)',
            diagramType: 'binary',
            readTimeMin: 12,
            videoDurationSec: 500,
            textbookPages: 'pp. 68–92',
            instructor: 'Ms. Priya Desai',
            overview: 'Structured Query Language (SQL) powers banking records, school report cards, railway ticketing, and modern web applications worldwide.',
            objectives: [
              'Define tables, tuples (rows), attributes (columns), primary keys, and foreign keys.',
              'Write clean SQL queries using SELECT, WHERE, DISTINCT, and ORDER BY.',
            ],
            sections: [
              {
                heading: 'SQL Command Categories & Query Pattern',
                noteParagraphs: [
                  'DDL (CREATE, ALTER, DROP) shapes table structure; DML (SELECT, INSERT, UPDATE, DELETE) queries and updates stored data rows.',
                ],
                formula: {
                  label: 'Core SQL Retrieval Syntax',
                  expression: 'SELECT cols FROM table WHERE condition ORDER BY col ASC|DESC;',
                  meaning: 'Filters records matching condition and returns sorted rows cleanly.',
                },
                bullets: [
                  'PRIMARY KEY enforces both uniqueness and NOT NULL.',
                  'Always terminate SQL statements with a semicolon (;).',
                ],
                textbookParagraphs: [
                  'Using DISTINCT removes duplicate values in query output, while COUNT(*), AVG(), SUM(), MAX(), and MIN() summarise thousands of records instantly.',
                ],
              },
            ],
            examTips: ['Wrap string values in single quotes inside WHERE clauses (e.g., WHERE city = \'Jaipur\').'],
            keyTerms: [
              { term: 'Primary Key', definition: 'Unique, non-null attribute identifying every record in a table.' },
              { term: 'Tuple', definition: 'A single row (record) stored inside a relational database table.' },
            ],
            exercises: [
              {
                question: 'Write an SQL query to display names and marks of Class 10 students scoring >= 90 sorted highest first.',
                solution: 'SELECT name, marks FROM Students WHERE class = 10 AND marks >= 90 ORDER BY marks DESC;',
              },
            ],
            quiz: [
              {
                question: 'Which clause filters rows matching a specific condition in SQL?',
                options: ['ORDER BY', 'WHERE', 'GROUP BY', 'SELECT'],
                correctIndex: 1,
                explanation: 'WHERE specifies the row-level filter condition.',
              },
            ],
          }),
        ],
      },
    ],
  },
];
