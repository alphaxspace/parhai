import { ClassData } from '../types';
import { buildRichChapter } from './chapterBuilder';

export const CLASSES_6_TO_8: ClassData[] = [
  {
    level: 6,
    label: 'Class 6',
    subtitle: 'NCF-SE 2023 New NCERT editions: Ganita Prakash, Curiosity, Poorvi, and Exploring Society.',
    subjects: [
      {
        slug: 'mathematics',
        name: 'Mathematics',
        bookName: 'Ganita Prakash — Class 6',
        description: 'New NCERT Class VI textbook covering Patterns in Mathematics, Lines and Angles, Number Play, Prime Time, and Fractions.',
        chapters: [
          buildRichChapter({
            id: 'c6-gp-1',
            number: 1,
            title: 'Patterns in Mathematics',
            summary: 'Number sequences, visual shapes, triangular and square numbers, Virahanka–Fibonacci sequence, and pattern relationships.',
            bookTitle: 'Ganita Prakash — Class VI (New NCERT)',
            diagramType: 'fractions',
            readTimeMin: 12,
            videoDurationSec: 540,
            textbookPages: 'pp. 1–12',
            instructor: 'Dr. Meera Kulkarni',
            overview: 'Mathematics is fundamentally the search for patterns in numbers and shapes and the explanations for why those patterns occur.',
            objectives: [
              'Recognise major number sequences including counting, odd, even, triangular, square, cube, and Virahanka numbers.',
              'Visualise arithmetic sequences through dot arrangements and geometric polygons.',
              'Explain why the sum of consecutive odd numbers always produces a perfect square.',
              'Connect shape sequences (polygons, stacked triangles, Koch-style patterns) to underlying numerical rules.',
            ],
            sections: [
              {
                heading: 'What is Mathematics? Seeing Patterns Everywhere',
                noteParagraphs: [
                  'From the spiral arrangement of sunflower seeds to the tiles lining a floor and the orbits of planets, nature and human design abound with predictable structures. In Ganita Prakash, mathematics is introduced not as blind memorisation of formulas, but as the art of noticing patterns and asking why they hold true.',
                  'A mathematical pattern follows a clear, repeatable rule. Once you discover the rule behind a sequence, you can predict the 10th, 50th, or 1000th term without counting every step individually.',
                ],
                bullets: [
                  'All-ones sequence: 1, 1, 1, 1, ...',
                  'Counting numbers: 1, 2, 3, 4, 5, ...',
                  'Odd numbers: 1, 3, 5, 7, 9, ... (each step adds 2)',
                  'Even numbers: 2, 4, 6, 8, 10, ... (each step adds 2)',
                ],
                textbookParagraphs: [
                  'Think about how you recognise that tomorrow will follow today, or how a railway timetable repeats every morning. Mathematicians take that same instinct and apply it to numbers, shapes, distances, and relationships. When we inspect a sequence like 1, 3, 5, 7, 9, we notice more than a list of values: we notice a constant jump of +2, and we notice that every number leaves a remainder of 1 when divided by 2.',
                  'In ancient India, scholars studying poetry, astronomy, and architecture regularly used patterns to simplify huge calculations. Even today, discovering a pattern often turns a tedious ten-minute sum into a calm ten-second insight.',
                ],
                example: {
                  title: 'Example 1.1 — Extending a Sequence',
                  problem: 'Find the next three terms and the underlying rule in the sequence: 1, 4, 9, 16, 25, ...',
                  solution: 'Notice each term is a counting number multiplied by itself: 1×1=1, 2×2=4, 3×3=9, 4×4=16, 5×5=25. The next three terms are 6×6 = 36, 7×7 = 49, and 8×8 = 64.',
                },
              },
              {
                heading: 'Triangular, Square & Cube Numbers',
                noteParagraphs: [
                  'Many famous number sequences earn their names directly from geometry. When you arrange pebbles in neat equilateral triangles, the counts form the triangular numbers: 1, 3, 6, 10, 15, 21, ...',
                  'When you arrange pebbles into solid squares, you obtain the square numbers: 1, 4, 9, 16, 25, 36, ... Adding the third dimension of height produces cube numbers: 1, 8, 27, 64, 125, ...',
                ],
                bullets: [
                  'Triangular numbers: add consecutive counting numbers (1, 1+2=3, 1+2+3=6, 1+2+3+4=10).',
                  'Square numbers: multiply a counting number by itself (n²).',
                  'Cube numbers: multiply a counting number by itself three times (n³).',
                  'Powers of 2: 1, 2, 4, 8, 16, 32, ... (each term doubles the previous one).',
                ],
                formula: {
                  label: 'Key Sequence Rules',
                  expression: 'Tₙ = n(n + 1)/2   |   Sₙ = n²   |   Cₙ = n³',
                  meaning: 'Tₙ gives the nth triangular number, Sₙ the nth square number, and Cₙ the nth cube number.',
                },
                table: {
                  headers: ['Position (n)', 'Triangular (Tₙ)', 'Square (Sₙ)', 'Cube (Cₙ)', 'Powers of 2'],
                  rows: [
                    ['1', '1', '1', '1', '1'],
                    ['2', '3', '4', '8', '2'],
                    ['3', '6', '9', '27', '4'],
                    ['4', '10', '16', '64', '8'],
                    ['5', '15', '25', '125', '16'],
                  ],
                },
                textbookParagraphs: [
                  'Take a handful of small seeds or buttons and try building triangles on your desk. Start with 1 seed. Place a row of 2 seeds beneath it to get 3. Place a row of 3 seeds beneath that to get 6. Each new row simply adds the next counting number, showing visibly why triangular numbers equal running sums of counting numbers.',
                  'Now arrange 16 seeds into a 4×4 square. How do you expand it into a 5×5 square? You attach an L-shaped border along the top and right edges containing 9 seeds—an odd number! That physical experiment gives an unforgettable geometric proof of a deep numerical law.',
                ],
                example: {
                  title: 'Example 1.2 — Finding the 7th Triangular Number',
                  problem: 'Calculate the 7th triangular number both by addition and using the formula.',
                  solution: 'By addition: 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28. By formula: T₇ = 7 × (7 + 1) / 2 = 56 / 2 = 28.',
                },
              },
              {
                heading: 'The Virahanka–Fibonacci Numbers',
                noteParagraphs: [
                  'Around the 6th century CE, the Indian scholar Virahanka analysed patterns of short (1-beat) and long (2-beat) poetic syllables and discovered the sequence 1, 2, 3, 5, 8, 13, 21, 34, ... Hundreds of years later, the same sequence became widely known in Europe through Fibonacci.',
                  'Every term after the first two is simply the sum of the two terms immediately preceding it. For instance, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8, and 5 + 8 = 13.',
                ],
                bullets: [
                  'Starts with 1, 2 (or 1, 1, 2) depending on convention.',
                  'Appears in Sanskrit prosody (metre rhythm counts) and nature (petal counts, pinecone spirals).',
                  'Grows steadily faster than counting numbers yet slower than powers of 2.',
                ],
                textbookParagraphs: [
                  'Suppose you are climbing a staircase and can step either 1 stair or 2 stairs at a time. To reach stair 1, there is 1 way (1). To reach stair 2, there are 2 ways (1+1, or 2). To reach stair 3, there are 3 ways (1+1+1, 1+2, or 2+1). Count the ways for stair 4 and you get 5; for stair 5, you get 8! This poetic puzzle mirrors Virahanka’s rhythm analysis exactly.',
                ],
              },
              {
                heading: 'Relationships Among Number Sequences',
                noteParagraphs: [
                  'One of the most rewarding discoveries in Ganita Prakash is how seemingly different sequences transform into one another when added together.',
                  'Adding consecutive odd numbers starting from 1 always yields a perfect square (1+3=4, 1+3+5=9, 1+3+5+7=16). Meanwhile, adding two consecutive triangular numbers also creates a square (1+3=4, 3+6=9, 6+10=16, 10+15=25)!',
                ],
                bullets: [
                  'Sum of first n odd numbers = n² (square number).',
                  'Sum of two consecutive triangular numbers: Tₙ + Tₙ₋₁ = n².',
                  'Adding counting numbers up to n and back down to 1: 1+2+3+2+1 = 9 = 3².',
                  'Hexagonal numbers and regular polygon sides grow in predictable arithmetic steps.',
                ],
                textbookParagraphs: [
                  'Why do two consecutive triangular numbers make a square? Picture a 4×4 grid of 16 dots sliced diagonally from bottom-left to top-right. One triangle contains 1+2+3+4 = 10 dots, and the remaining smaller triangle contains 1+2+3 = 6 dots. Put them back together and you recover the 4×4 square: 10 + 6 = 16.',
                  'Similarly, the symmetric staircase sum 1 + 2 + 3 + 4 + 3 + 2 + 1 equals 16 = 4². Every number pattern tells a geometric story when viewed from the right angle.',
                ],
              },
            ],
            examTips: [
              'Always write out the differences between consecutive terms first when identifying an unfamiliar sequence.',
              'Remember the exact Indian attribution: Virahanka numbers (1, 2, 3, 5, 8, 13, ...) arose in rhythmic poetry.',
              'When asked "why" a sum of odd numbers makes a square, draw L-shaped dot layers to earn full reasoning marks.',
              'Keep the formula Tₙ = n(n+1)/2 handy for quickly adding large lists of consecutive counting numbers.',
            ],
            keyTerms: [
              { term: 'Sequence', definition: 'An ordered list of numbers or shapes arranged according to a definite mathematical rule.' },
              { term: 'Triangular Number', definition: 'A number of dots that can form a filled equilateral triangle (1, 3, 6, 10, 15, ...).' },
              { term: 'Square Number', definition: 'The product of a counting number multiplied by itself (n²).' },
              { term: 'Virahanka Sequence', definition: 'A sequence in which every term is the sum of the previous two terms (1, 2, 3, 5, 8, 13, ...).' },
              { term: 'Regular Polygon', definition: 'A closed straight-sided shape where all sides and all interior angles are equal.' },
            ],
            exercises: [
              {
                question: 'Find the sum of the first 12 odd counting numbers without adding them one by one.',
                solution: 'The sum of the first n odd numbers equals n². For n = 12, sum = 12² = 144.',
              },
              {
                question: 'Verify that T₅ + T₆ equals a perfect square.',
                solution: 'T₅ = 15 and T₆ = 21. Their sum is 15 + 21 = 36, which equals 6².',
              },
              {
                question: 'Write the next three numbers in the Virahanka sequence after 1, 2, 3, 5, 8, 13.',
                solution: '8 + 13 = 21, 13 + 21 = 34, and 21 + 34 = 55. Next three numbers: 21, 34, 55.',
              },
              {
                question: 'Evaluate the symmetric sum: 1 + 2 + 3 + 4 + 5 + 6 + 5 + 4 + 3 + 2 + 1.',
                solution: 'The peak number is 6, so the symmetric sum equals 6² = 36.',
              },
            ],
            quiz: [
              {
                question: 'What is the sum of the first 9 odd numbers?',
                options: ['45', '64', '81', '90'],
                correctIndex: 2,
                explanation: 'The sum of the first n odd numbers is n², so 9² = 81.',
              },
              {
                question: 'Which number belongs to BOTH triangular and square numbers?',
                options: ['10', '25', '36', '27'],
                correctIndex: 2,
                explanation: '36 = 6² (square) and 36 = 1+2+3+4+5+6+7+8 (8th triangular number).',
              },
              {
                question: 'What comes after 34 in the Virahanka sequence ..., 13, 21, 34, ?',
                options: ['47', '55', '68', '42'],
                correctIndex: 1,
                explanation: 'Each term equals the sum of the previous two: 21 + 34 = 55.',
              },
              {
                question: 'What is the 6th cube number?',
                options: ['36', '125', '216', '343'],
                correctIndex: 2,
                explanation: '6 × 6 × 6 = 216.',
              },
            ],
          }),
          buildRichChapter({
            id: 'c6-gp-2',
            number: 7,
            title: 'Fractions',
            summary: 'Fractional units on the number line, equivalent fractions, Brahmagupta’s method of adding and comparing fractions.',
            bookTitle: 'Ganita Prakash — Class VI (New NCERT)',
            diagramType: 'fractions',
            readTimeMin: 12,
            videoDurationSec: 520,
            textbookPages: 'pp. 151–182',
            instructor: 'Dr. Meera Kulkarni',
            overview: 'Fractions extend our number system beyond whole numbers to measure equal shares precisely, locate values on a number line, and perform exact arithmetic.',
            objectives: [
              'Interpret fractions as counts of equal fractional units (e.g., 3/5 means three 1/5 units).',
              'Place proper, improper, and mixed fractions accurately on a number line.',
              'Generate equivalent fractions and reduce fractions to lowest terms.',
              'Add and subtract fractions with unlike denominators using Brahmagupta’s common-unit method.',
            ],
            sections: [
              {
                heading: 'Fractional Units & Sharing Equally',
                noteParagraphs: [
                  'When 1 whole roti is divided into 4 equal pieces, each piece is one fractional unit written 1/4 (one-fourth). If you take 3 such pieces, you hold 3/4—meaning "3 copies of the unit 1/4".',
                  'Viewing every fraction as a count of equal-sized pieces prevents the classic mistake of treating the numerator and denominator as two unrelated integers.',
                ],
                bullets: [
                  'The denominator names the size of each equal share (4 means quarters, 5 means fifths).',
                  'The numerator counts how many of those equal shares are selected.',
                  'A larger denominator means smaller pieces (1/8 < 1/4 < 1/2).',
                ],
                textbookParagraphs: [
                  'Imagine sharing 3 identical chikkis equally among 4 friends. Each friend receives three quarter-pieces, written 3/4. Notice that whether you cut each chikki into 4 pieces and hand out 3 pieces per person, or distribute half a chikki plus one quarter, the total amount received is identical.',
                  'Every fraction greater than 1 (such as 7/4) simply means more than one complete unit—here, 1 whole plus 3/4, also written as the mixed fraction 1¾.',
                ],
                example: {
                  title: 'Example 2.1 — Mixed to Improper Fraction',
                  problem: 'Express 3⅔ as an improper fraction.',
                  solution: 'Each whole equals 3 thirds (3/3), so 3 wholes equal 9 thirds. Adding 2 more thirds gives 11/3.',
                },
              },
              {
                heading: 'Equivalent Fractions & Simplest Form',
                noteParagraphs: [
                  'If you fold a paper strip into 2 equal parts and shade 1 part (1/2), then fold it again to create 4 equal parts, the exact same shaded region now measures 2/4. Fractions representing the same position on the number line are called equivalent fractions.',
                  'Multiplying or dividing both numerator and denominator by the same non-zero whole number preserves the fraction’s value.',
                ],
                bullets: [
                  '1/2 = 2/4 = 3/6 = 4/8 = 5/10.',
                  'A fraction is in lowest (simplest) terms when numerator and denominator share no common factor other than 1.',
                  'To compare two fractions, convert both to the same denominator or compare against a benchmark like 1/2.',
                ],
                table: {
                  headers: ['Fraction', 'Equivalent (×2)', 'Equivalent (×3)', 'Decimal Value'],
                  rows: [
                    ['1/2', '2/4', '3/6', '0.5'],
                    ['2/3', '4/6', '6/9', '0.667'],
                    ['3/5', '6/10', '9/15', '0.6'],
                    ['3/4', '6/8', '9/12', '0.75'],
                  ],
                },
                textbookParagraphs: [
                  'Reducing a fraction to simplest form is much like tidying a measurement: saying "1/2 metre" is far clearer than saying "50/100 metre". Keep dividing both numerator and denominator by common factors (2, 3, 5, ...) until the only remaining common factor is 1.',
                ],
              },
              {
                heading: 'Brahmagupta’s Method for Adding & Subtracting Fractions',
                noteParagraphs: [
                  'In 628 CE, the Indian mathematician Brahmagupta stated the crisp rule taught in Ganita Prakash: first convert unlike fractions into equivalent fractions sharing the same fractional unit (common denominator), and only then add or subtract their numerators.',
                  'Once both fractions speak in the same unit size—say twelfths instead of thirds and quarters—addition behaves exactly like adding whole numbers.',
                ],
                formula: {
                  label: 'Brahmagupta’s Common-Unit Rule',
                  expression: 'a/b ± c/d = (ad ± bc) / bd   (or use LCM of b and d)',
                  meaning: 'Express both fractions using a common denominator before combining numerators.',
                },
                bullets: [
                  'Step 1: Find the smallest common multiple (LCM) of the denominators.',
                  'Step 2: Rewrite each fraction as an equivalent fraction with that LCM denominator.',
                  'Step 3: Add or subtract numerators while keeping the common denominator unchanged.',
                  'Step 4: Simplify the result to lowest terms (or mixed form if greater than 1).',
                ],
                textbookParagraphs: [
                  'Why is 1/2 + 1/3 NOT equal to 2/5? Because halves and thirds are different-sized pieces! If you put half a pizza next to one-third of a pizza, you visibly have far more than two-fifths (less than half!). Rewriting 1/2 as 3/6 and 1/3 as 2/6 converts both into sixths, giving 3/6 + 2/6 = 5/6—just one tiny sixth short of a whole pizza.',
                ],
                example: {
                  title: 'Example 2.2 — Adding Unlike Fractions',
                  problem: 'Find the exact sum of 2/3 and 3/5.',
                  solution: 'The LCM of 3 and 5 is 15. Convert: 2/3 = 10/15 and 3/5 = 9/15. Adding gives (10 + 9)/15 = 19/15 = 1 4/15.',
                },
              },
              {
                heading: 'Comparing Fractions Smartly',
                noteParagraphs: [
                  'Before jumping into long LCM conversions, check quick reasoning shortcuts: if numerators match, the smaller denominator gives the bigger fraction (3/5 > 3/8). If denominators match, the larger numerator wins (5/7 > 3/7).',
                  'Benchmark comparison against 1/2 or 1 often solves problems mentally: 5/8 > 1/2 while 3/10 < 1/2, so 5/8 > 3/10 immediately.',
                ],
                bullets: [
                  'Same denominator → compare numerators directly.',
                  'Same numerator → smaller denominator means larger pieces.',
                  'Cross-multiplication check: a/b > c/d whenever ad > bc (for positive denominators).',
                ],
                textbookParagraphs: [
                  'Checking how far a fraction sits below 1 whole is another clever trick. Compare 7/8 and 11/12: 7/8 is missing 1/8 from 1, whereas 11/12 is missing only 1/12 from 1. Since 1/12 is smaller than 1/8, 11/12 lies closer to 1 and is therefore the larger fraction.',
                ],
              },
            ],
            examTips: [
              'Never add or subtract denominators directly—always unify the fractional unit first.',
              'Use the LCM instead of simply multiplying denominators when possible to keep numbers small.',
              'Always reduce your final fraction to its simplest form by dividing numerator and denominator by their HCF.',
              'Check whether an answer makes physical sense using the 1/2 and 1 benchmark.',
            ],
            keyTerms: [
              { term: 'Fractional Unit', definition: 'A single equal part of a whole, written as 1/n (e.g., 1/3, 1/5, 1/8).' },
              { term: 'Equivalent Fractions', definition: 'Different fractions representing the exact same value and position on the number line.' },
              { term: 'Mixed Fraction', definition: 'A number written as a whole number combined with a proper fraction, like 2⅓.' },
              { term: 'Lowest Terms', definition: 'The simplest form of a fraction where numerator and denominator share no common factor other than 1.' },
            ],
            exercises: [
              {
                question: 'Compare 4/7 and 5/9 using a common denominator.',
                solution: 'LCM of 7 and 9 is 63. Convert: 4/7 = 36/63 and 5/9 = 35/63. Since 36 > 35, 4/7 > 5/9.',
              },
              {
                question: 'Calculate 3/4 + 5/6 and express the answer as a mixed fraction.',
                solution: 'LCM of 4 and 6 is 12. 3/4 = 9/12 and 5/6 = 10/12. Sum = 19/12 = 1 7/12.',
              },
              {
                question: 'Subtract 2/5 from 3/4.',
                solution: 'LCM of 4 and 5 is 20. 3/4 = 15/20 and 2/5 = 8/20. Difference = 7/20.',
              },
              {
                question: 'Simplify 48/72 to its lowest terms.',
                solution: 'The HCF of 48 and 72 is 24. Dividing numerator and denominator by 24 yields 2/3.',
              },
            ],
            quiz: [
              {
                question: 'Which fraction is larger: 5/6 or 7/9?',
                options: ['5/6', '7/9', 'Both are equal', 'Cannot compare'],
                correctIndex: 0,
                explanation: 'Using LCM 18: 5/6 = 15/18 and 7/9 = 14/18, so 5/6 is larger.',
              },
              {
                question: 'What is 1/2 + 1/3?',
                options: ['2/5', '5/6', '1/6', '3/5'],
                correctIndex: 1,
                explanation: 'Convert to sixths: 3/6 + 2/6 = 5/6.',
              },
              {
                question: 'Which of these fractions is in its lowest terms?',
                options: ['6/9', '14/21', '9/16', '15/25'],
                correctIndex: 2,
                explanation: '9 and 16 share no common factor greater than 1.',
              },
              {
                question: 'Which improper fraction equals 2 3/5?',
                options: ['11/5', '13/5', '10/5', '16/5'],
                correctIndex: 1,
                explanation: '2 × 5 + 3 = 13, so 2 3/5 = 13/5.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'science',
        name: 'Science',
        bookName: 'Curiosity — Class 6',
        description: 'New NCERT Class VI Curiosity textbook: Wonderful World of Science, Diversity in Living World, Mindful Eating, Magnets, and States of Water.',
        chapters: [
          buildRichChapter({
            id: 'c6-cur-1',
            number: 3,
            title: 'Mindful Eating: A Path to a Healthy Body',
            summary: 'Traditional regional diets, major nutrients, food tests (starch, fat, protein), balanced diet, and food miles.',
            bookTitle: 'Curiosity — Class VI (New NCERT)',
            diagramType: 'photosynthesis',
            readTimeMin: 12,
            videoDurationSec: 520,
            textbookPages: 'pp. 35–58',
            instructor: 'Prof. Arjun Nair',
            overview: 'Chapter 3 of Curiosity connects India’s diverse traditional cuisines with nutrition science, simple laboratory food tests, and sustainable eating habits.',
            objectives: [
              'Relate regional Indian dishes to locally grown crops and climate conditions.',
              'Classify carbohydrates, fats, proteins, vitamins, minerals, roughage, and water by function.',
              'Perform and interpret qualitative tests for starch, fats, and proteins.',
              'Understand food miles and the benefits of local, seasonal, millet-rich diets.',
            ],
            sections: [
              {
                heading: 'Diversity in Food & Regional Diets',
                noteParagraphs: [
                  'Across India, meals vary dramatically with soil, rainfall, and temperature. Coastal and eastern states rely heavily on rice and fish; northern plains cultivate wheat, pulses, and mustard; arid regions thrive on hardy millets like bajra, jowar, and ragi.',
                  'Traditional Indian kitchens evolved balanced combinations naturally—dal with rice, makki di roti with sarson da saag, or idli with sambar—pairing grains with legumes for complete nutrition.',
                ],
                bullets: [
                  'Millets (Shree Anna) are nutrient-dense, fibre-rich, and require far less water to grow.',
                  'Eating seasonal, locally sourced food keeps meals fresh and lowers transport emissions.',
                ],
                textbookParagraphs: [
                  'Have you ever noticed how differently breakfast looks in Punjab, Tamil Nadu, Assam, and Gujarat? These differences are not accidental. Crops depend on climate and soil moisture, and local cooking methods—fermentation, steaming, roasting, or using seasonal spices—help preserve nutrients and keep bodies comfortable in local weather.',
                  'The journey food makes from farm to plate is measured as "food miles". Shorter food miles mean fresher produce, less spoilage, better income for local farmers, and reduced fuel consumption.',
                ],
              },
              {
                heading: 'Major Nutrients & Their Roles',
                noteParagraphs: [
                  'Every food item supplies one or more essential components called nutrients. Carbohydrates and fats supply primary energy; proteins build and repair tissues; vitamins and minerals guard against illness.',
                  'Alongside these five nutrients, dietary fibre (roughage) clears undigested waste and water regulates temperature and transports dissolved substances inside the body.',
                ],
                table: {
                  headers: ['Nutrient', 'Primary Role', 'Common Sources', 'Deficiency Condition'],
                  rows: [
                    ['Carbohydrates', 'Instant energy', 'Rice, wheat, potato, millets', 'Fatigue & low stamina'],
                    ['Fats', 'Stored energy & warmth', 'Ghee, nuts, groundnut oil', 'Dry skin, low energy'],
                    ['Proteins', 'Growth & tissue repair', 'Pulses, eggs, paneer, soy', 'Stunted growth'],
                    ['Vitamin C', 'Healthy gums & immunity', 'Amla, lemon, guava', 'Scurvy (bleeding gums)'],
                    ['Vitamin D', 'Strong bones & teeth', 'Morning sunlight, milk', 'Rickets (soft bones)'],
                    ['Iron / Iodine', 'Blood / Thyroid function', 'Spinach, jaggery / iodised salt', 'Anaemia / Goitre'],
                  ],
                },
                bullets: [
                  'Fats release more than twice the energy per gram compared to carbohydrates.',
                  'Vitamin C is heat-sensitive, so washing chopped vegetables or overcooking reduces it.',
                  'Calcium + Vitamin D work together to keep bones dense and resilient.',
                ],
                textbookParagraphs: [
                  'Children and teenagers need relatively higher amounts of protein because their bodies are rapidly constructing new muscle, bone, and blood cells. Vegetarians obtain complete protein easily by pairing cereals (wheat/rice) with pulses (dal/rajma/chana), nuts, curd, or paneer.',
                ],
              },
              {
                heading: 'Laboratory Tests for Starch, Fats & Proteins',
                noteParagraphs: [
                  'Scientists test food composition using simple colour-change reactions. Dilute iodine checks for starch; a translucent paper stain reveals fat; copper sulphate plus caustic soda detects protein.',
                ],
                bullets: [
                  'Starch Test: Add 2–3 drops of dilute iodine solution → blue-black colour confirms starch.',
                  'Fat Test: Rub crushed food firmly on clean white paper and let dry → oily translucent patch confirms fat.',
                  'Protein Test: Make food paste, add water + 2 drops copper sulphate + 10 drops caustic soda → violet colour confirms protein.',
                ],
                textbookParagraphs: [
                  'Before performing the starch test, crush solid items like potato or rice lightly and place a tiny portion in a test tube or saucer. Adding dilute iodine immediately reveals dark blue-black spots wherever starch granules sit. Raw peanuts leave an unmistakable translucent patch when pressed onto plain paper, showing the presence of plant oils.',
                ],
                example: {
                  title: 'Activity Observation — Testing Boiled Rice',
                  problem: 'A student adds dilute iodine to boiled rice and observes a deep blue-black colour. What nutrient is present?',
                  solution: 'The blue-black reaction confirms that boiled rice is rich in starch (a complex carbohydrate).',
                },
              },
              {
                heading: 'Balanced Diet, Junk Food & Food Miles',
                noteParagraphs: [
                  'A balanced diet provides every nutrient, roughage, and water in proportions suited to a person’s age and physical activity. Packaged ultra-processed snacks often contain excess refined sugar, salt, and saturated fats while lacking vitamins and fibre.',
                ],
                bullets: [
                  'Avoid eating too much fried junk food to prevent obesity and sluggishness.',
                  'Reduce food waste by serving modest portions and respecting farmers’ effort.',
                  'Read nutrition labels before purchasing packaged foods.',
                ],
                textbookParagraphs: [
                  'Consider a single slice of bread travelling from wheat farm to flour mill, bakery, warehouse, supermarket, and kitchen. Each transport link burns fuel and consumes packaging—adding food miles. Choosing regional fruits, whole dals, and home-cooked snacks gives higher nutrition per rupee and keeps our ecological footprint light.',
                ],
              },
            ],
            examTips: [
              'Remember exact reagent colour results: Iodine + Starch = Blue-black; Protein test = Violet.',
              'Differentiate clearly between energy-giving (carbs/fats), body-building (proteins), and protective (vitamins/minerals) foods.',
              'Define "food miles" cleanly as the total distance food travels from producer to consumer.',
            ],
            keyTerms: [
              { term: 'Nutrients', definition: 'Chemical components in food necessary for energy, growth, repair, and disease protection.' },
              { term: 'Balanced Diet', definition: 'A daily diet supplying all essential nutrients, fibre, and water in appropriate amounts.' },
              { term: 'Dietary Fibre (Roughage)', definition: 'Plant-based fibre that aids digestion and prevents constipation.' },
              { term: 'Deficiency Disease', definition: 'An illness caused by prolonged shortage of one or more specific nutrients.' },
              { term: 'Food Miles', definition: 'The distance travelled by food from where it is produced to where it is eaten.' },
            ],
            exercises: [
              {
                question: 'Why should vegetables be washed BEFORE peeling or cutting rather than after?',
                solution: 'Washing cut vegetables rinses away water-soluble vitamins (such as Vitamin B and Vitamin C) and minerals from exposed surfaces.',
              },
              {
                question: 'Explain why millets are promoted as smart foods in modern Indian diets.',
                solution: 'Millets provide abundant fibre, minerals, and steady energy while thriving in low-rainfall regions with minimal chemical inputs.',
              },
              {
                question: 'A child suffers from bleeding gums and slow wound healing. Identify the likely deficiency and suggest two dietary fixes.',
                solution: 'The child likely has Scurvy caused by Vitamin C deficiency. Include citrus fruits (lemon, orange), amla, or fresh guava daily.',
              },
            ],
            quiz: [
              {
                question: 'Which reagent turns violet in the presence of proteins?',
                options: ['Iodine solution', 'Copper sulphate + caustic soda', 'Vinegar', 'Lime water'],
                correctIndex: 1,
                explanation: 'In the biuret protein test, copper sulphate and caustic soda turn violet with protein.',
              },
              {
                question: 'An oily translucent patch left on white paper indicates the presence of:',
                options: ['Starch', 'Protein', 'Fat', 'Vitamin C'],
                correctIndex: 2,
                explanation: 'Fats and oils make paper translucent to light even after drying.',
              },
              {
                question: 'Goitre (swollen neck gland) results from a lack of:',
                options: ['Iron', 'Calcium', 'Iodine', 'Vitamin A'],
                correctIndex: 2,
                explanation: 'Iodine is required by the thyroid gland; deficiency causes goitre.',
              },
              {
                question: 'The total distance food travels from farm to plate is termed:',
                options: ['Food cycle', 'Food miles', 'Crop span', 'Nutrition index'],
                correctIndex: 1,
                explanation: 'Food miles measure the transport distance between production and consumption.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'english',
        name: 'English',
        bookName: 'Poorvi — Class 6',
        description: 'New NCERT Class VI Poorvi English textbook: Fables, Folk Tales, Science & Curiosity, and integrated language study.',
        chapters: [
          buildRichChapter({
            id: 'c6-pv-1',
            number: 1,
            title: 'A Bottle of Dew',
            summary: 'Unit 1 (Fables and Folk Tales): Adapted from Sudha Murty’s story about Rama Natha, Madhumati, and Sage Mahipati.',
            bookTitle: 'Poorvi — Class VI (New NCERT)',
            diagramType: 'grammar',
            readTimeMin: 10,
            videoDurationSec: 460,
            textbookPages: 'pp. 1–14',
            instructor: 'Ms. Ananya Sen',
            overview: 'A Bottle of Dew opens Poorvi with a timeless fable revealing that perseverance, honest labour, and patience create real prosperity where magical shortcuts fail.',
            objectives: [
              'Trace the transformation in Rama Natha’s mindset from laziness to disciplined effort.',
              'Identify character traits of Rama Natha, Madhumati, and Sage Mahipati with text evidence.',
              'Practise homophones (dew/due, knew/new) and contextual vocabulary.',
              'Reflect on the central moral linking hard work to self-reliance.',
            ],
            sections: [
              {
                heading: 'Summary & Story Arc',
                noteParagraphs: [
                  'Rama Natha was the son of a wealthy landlord who inherited large tracts of fertile land. Instead of tending them, he wasted both time and money searching for a mythical magic potion capable of turning ordinary objects into gold.',
                  'His practical wife Madhumati watched their savings shrink steadily and worried deeply about their future. One day a wise sage named Mahipati visited their village and offered Rama Natha a secret recipe: collect five litres of morning dew exclusively from banana plants he planted and watered himself.',
                ],
                bullets: [
                  'Setting: A quiet agricultural village with fertile inherited land.',
                  'Conflict: Rama Natha’s obsession with an effortless shortcut to gold.',
                  'Turning Point: Six disciplined years cultivating rows of banana plants.',
                  'Resolution: Sage Mahipati reveals the real "gold" was earned by honest work.',
                ],
                textbookParagraphs: [
                  'For six patient winters, Rama Natha rose before dawn, cleared weeds, irrigated his plantation, and gently gathered tiny glistening droplets of dew into a bottle. Meanwhile, Madhumati harvested the lush bunches of bananas and sold them briskly at the local market.',
                  'By the time five litres of dew sparkled inside the bottle, the bare wasteland had transformed into a thriving orchard, and their home brimmed with copper and silver coins earned honestly. When Rama Natha eagerly presented the bottle, the sage simply sprinkled a few drops onto a copper vessel—and smiled as nothing changed. Madhumati then brought forward the wooden boxes overflowing with gold coins earned from six years of banana sales.',
                ],
              },
              {
                heading: 'Character Study',
                noteParagraphs: [
                  'Notice how the author contrasts three distinct attitudes toward work and wisdom:',
                ],
                table: {
                  headers: ['Character', 'Key Traits', 'Role in the Story'],
                  rows: [
                    ['Rama Natha', 'Initially gullible & idle; later patient & hardworking', 'Undergoes the main personal transformation'],
                    ['Madhumati', 'Practical, observant, supportive, enterprising', 'Turns the banana harvest into steady family wealth'],
                    ['Sage Mahipati', 'Wise, tactful, compassionate mentor', 'Uses clever guidance instead of harsh scolding'],
                  ],
                },
                bullets: [
                  'Sage Mahipati understood that merely lecturing Rama Natha would fail—he needed experiential proof.',
                  'Madhumati silently preserved every coin from the harvest to show the tangible reward of effort.',
                ],
                textbookParagraphs: [
                  'Great teachers rarely force answers down a student’s throat. Sage Mahipati recognised that Rama Natha possessed strong willpower—it was merely directed toward a fantasy. By designing a task requiring sustained care of real plants, the sage redirected that energy into productive craftsmanship.',
                ],
              },
              {
                heading: 'Language Focus: Homophones & Word Usage',
                noteParagraphs: [
                  'Poorvi builds vocabulary directly from stories. Pay special attention to homophones—words that sound identical when spoken aloud but carry different spellings and meanings.',
                ],
                bullets: [
                  'dew (morning water droplets on leaves) vs due (expected or owed).',
                  'won (achieved victory) vs one (the number 1).',
                  'waist (part of the body) vs waste (spend carelessly).',
                  'bare (uncovered/empty) vs bear (endure / the animal).',
                ],
                textbookParagraphs: [
                  'Read the pair aloud: "Rama Natha collected dew before the taxes fell due." Listening carefully to context clues guarantees accurate spelling in both comprehension answers and composition writing.',
                ],
              },
              {
                heading: 'Theme & Real-Life Reflection',
                noteParagraphs: [
                  'The story’s lasting message extends far beyond farming: genuine mastery in studies, sports, music, or science never arrives inside a magic bottle. Daily habits compound quietly into remarkable results.',
                ],
                bullets: [
                  'Shortcuts tempt us when we fear slow, steady progress.',
                  'Teamwork multiplies individual effort—as seen in Rama Natha and Madhumati’s partnership.',
                ],
                textbookParagraphs: [
                  'Ask yourself: if Rama Natha had simply sat idle waiting for someone else to hand him dew, what would have happened? His wealth came directly from showing up every morning for six years without giving up. In the same way, revising one small chapter carefully every day yields far stronger understanding than frantic late-night cramming before an exam.',
                ],
              },
            ],
            examTips: [
              'Always mention both Rama Natha’s initial mistake and his final realisation in long-answer character questions.',
              'Quote Madhumati’s quiet contribution—she sold the bananas and saved the coins diligently.',
              'Practise spelling pairs of homophones inside full sentences rather than isolated lists.',
            ],
            keyTerms: [
              { term: 'Potion', definition: 'A liquid believed in legends or folklore to possess magical powers.' },
              { term: 'Plantation', definition: 'A large estate or farm where crops such as bananas, tea, or rubber are cultivated.' },
              { term: 'Homophone', definition: 'One of two or more words pronounced alike but differing in spelling and meaning.' },
              { term: 'Perseverance', definition: 'Steady persistence in a task despite difficulty or slow progress.' },
            ],
            exercises: [
              {
                question: 'Why did Sage Mahipati ask Rama Natha to tend the banana plants himself instead of buying bananas?',
                solution: 'The sage wanted Rama Natha to break his habit of laziness and experience firsthand how diligent personal work generates real wealth.',
              },
              {
                question: 'How did Madhumati contribute to the family’s transformation?',
                solution: 'While Rama Natha gathered dew, Madhumati collected and sold the ripe bananas in the market and carefully saved the earnings to prove the true reward of their labour.',
              },
              {
                question: 'Use the homophones "dew" and "due" in two clear sentences.',
                solution: '1. Drops of morning dew sparkled on the grass. 2. Our science project is due on Friday.',
              },
            ],
            quiz: [
              {
                question: 'Who is the author of the original story adapted as "A Bottle of Dew"?',
                options: ['Ruskin Bond', 'Sudha Murty', 'R.K. Narayan', 'Rabindranath Tagore'],
                correctIndex: 1,
                explanation: '"A Bottle of Dew" is adapted from a popular folk-style tale by Sudha Murty.',
              },
              {
                question: 'How many litres of dew did Sage Mahipati ask Rama Natha to collect?',
                options: ['Two litres', 'Five litres', 'Ten litres', 'One litre'],
                correctIndex: 1,
                explanation: 'The sage instructed him to collect five litres of winter dew from banana leaves.',
              },
              {
                question: 'Where did the gold coins shown at the end actually come from?',
                options: ['The magic potion', 'A buried chest', 'Six years of selling bananas', 'A gift from the king'],
                correctIndex: 2,
                explanation: 'Madhumati saved the profits earned by selling bananas grown on their thriving plantation.',
              },
              {
                question: 'Choose the correct homophone: "The cricket team ____ the match."',
                options: ['one', 'won', 'own', 'worn'],
                correctIndex: 1,
                explanation: '"Won" is the past tense of win.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'social-science',
        name: 'Social Science',
        bookName: 'Exploring Society — Class 6',
        description: 'New NCERT integrated textbook (India and Beyond): Locating Places on Earth, Oceans & Continents, Beginnings of Indian Civilisation, and Grassroots Democracy.',
        chapters: [
          buildRichChapter({
            id: 'c6-es-1',
            number: 1,
            title: 'Locating Places on the Earth',
            summary: 'Maps, scale, cardinal directions, symbols, latitudes, longitudes, Prime Meridian, and Indian Standard Time (IST).',
            bookTitle: 'Exploring Society: India and Beyond — Class VI',
            diagramType: 'globe',
            readTimeMin: 12,
            videoDurationSec: 530,
            textbookPages: 'pp. 1–24',
            instructor: 'Mr. Rohan Verma',
            overview: 'Exploring Society integrates geography with everyday navigation, showing how maps and Earth’s invisible grid of coordinates pinpoint every location and time zone accurately.',
            objectives: [
              'Distinguish between physical, political, and thematic maps.',
              'Use scale, cardinal/intermediate directions, and conventional symbols to read maps.',
              'Explain parallels of latitude, meridians of longitude, and major reference lines.',
              'Calculate local time differences and explain why India uses 82.5°E for IST.',
            ],
            sections: [
              {
                heading: 'Maps & Their Essential Components',
                noteParagraphs: [
                  'A map is a flat drawing of all or part of the Earth’s surface viewed from above. Every reliable map rests on three pillars: Distance (scale), Direction (compass rose), and Symbols (legend/key).',
                  'Different maps serve distinct purposes: Political maps highlight countries and capitals; Physical maps display rivers and mountain ranges; Thematic maps plot rainfall, crops, or population density.',
                ],
                bullets: [
                  'Cardinal directions: North (N), South (S), East (E), West (W).',
                  'Intermediate directions: NE, SE, SW, NW.',
                  'Scale links map distance to ground distance (e.g., 1 cm = 100 km).',
                ],
                textbookParagraphs: [
                  'Imagine drawing the entire road route from your home to school on a single notebook page. You obviously cannot draw full metres—you shrink them proportionally using a scale. Conventional symbols (blue lines for rivers, dashed lines for borders, tiny triangles for peaks) make maps universally readable across languages.',
                ],
              },
              {
                heading: 'Parallels of Latitude',
                noteParagraphs: [
                  'Because a flat map distorts a round planet, geographers drape Earth in a spherical grid. Horizontal circles parallel to the Equator (0°) are called parallels of latitude. They measure distance north (N) or south (S) up to 90° at the poles.',
                ],
                table: {
                  headers: ['Key Latitude', 'Angular Value', 'Significance'],
                  rows: [
                    ['Equator', '0°', 'Divides Earth into Northern & Southern Hemispheres'],
                    ['Tropic of Cancer', '23.5° N', 'Passes right through central India'],
                    ['Tropic of Capricorn', '23.5° S', 'Southern limit of direct overhead Sun'],
                    ['North / South Pole', '90° N / 90° S', 'Northernmost & southernmost points'],
                  ],
                },
                bullets: [
                  'Latitudes shrink in circumference as you move away from the Equator toward the poles.',
                  'Regions near the Equator remain warm year-round; polar zones remain frigid.',
                ],
                textbookParagraphs: [
                  'Unlike meridians, parallels of latitude never intersect. Notice how the Equator forms the longest possible circle around the globe, while 90°N and 90°S shrink down to exact single points at Earth’s rotation poles.',
                ],
              },
              {
                heading: 'Meridians of Longitude & Time Zones',
                noteParagraphs: [
                  'Vertical semicircles running from North Pole to South Pole are meridians of longitude. The 0° meridian passing through Greenwich (London) is the Prime Meridian, separating Eastern (E) and Western (W) Hemispheres.',
                  'Earth completes one full 360° spin in 24 hours—meaning it rotates 15° every hour, or 1° every 4 minutes!',
                ],
                formula: {
                  label: 'Longitude–Time Relationship',
                  expression: '15° longitude = 1 hour   |   1° longitude = 4 minutes',
                  meaning: 'Locations east of Greenwich are ahead in time; locations west are behind.',
                },
                bullets: [
                  'India’s longitudes span roughly 68°E (Gujarat) to 97°E (Arunachal Pradesh)—nearly a 2-hour solar gap.',
                  'India adopts a single standard meridian at 82.5°E (near Mirzapur, UP) for IST.',
                  'IST = Greenwich Mean Time (GMT) + 5 hours 30 minutes.',
                ],
                textbookParagraphs: [
                  'Historical Indian astronomy used the Ujjayini meridian (passing near modern Ujjain) centuries before modern Greenwich Mean Time. Today, the International Date Line runs near 180° longitude in the Pacific Ocean; crossing it eastward or westward shifts the calendar date by one full day.',
                ],
                example: {
                  title: 'Example 1.1 — Computing IST from GMT',
                  problem: 'If it is 12:00 noon at Greenwich (0°), what is the time in India (IST at 82.5°E)?',
                  solution: '82.5° × 4 minutes/degree = 330 minutes = 5 hours 30 minutes. Since India lies east of Greenwich, IST is 5:30 PM.',
                },
              },
              {
                heading: 'Pinpointing Exact Locations on the Grid',
                noteParagraphs: [
                  'Every city on Earth owns a unique coordinate pair combining latitude and longitude—like New Delhi at roughly 28.6°N, 77.2°E or Bengaluru at 13.0°N, 77.6°E. Aviation, ships, weather tracking, and GPS apps depend directly on this ancient geometric coordinate grid.',
                ],
                bullets: [
                  'Always write latitude (N/S) first, followed by longitude (E/W).',
                  'Opposite meridians combine to form a full great circle around the globe.',
                ],
                textbookParagraphs: [
                  'Knowing just a latitude narrows a city down to an entire horizontal band circling the globe; adding longitude cuts straight across that band at one exact pin-point intersection. That simple pairing lets satellites and rescue teams locate any vessel within metres.',
                ],
              },
            ],
            examTips: [
              'Show the step "82.5 × 4 = 330 minutes = 5 hr 30 min" when asked why IST is GMT + 5:30.',
              'Remember: latitudes measure North/South while running East/West; longitudes measure East/West while running North/South.',
              'Always mark Equator (0°) and Prime Meridian (0°) cleanly on schematic globe diagrams.',
            ],
            keyTerms: [
              { term: 'Scale', definition: 'The ratio between distance on a map and the corresponding actual distance on the ground.' },
              { term: 'Latitude', definition: 'Angular distance of a place north or south of the Equator.' },
              { term: 'Longitude', definition: 'Angular distance of a place east or west of the Prime Meridian.' },
              { term: 'Indian Standard Time (IST)', definition: 'Unified national time across India based on the 82.5°E meridian (GMT + 5:30).' },
              { term: 'Prime Meridian', definition: 'The 0° reference meridian passing through Greenwich, London.' },
            ],
            exercises: [
              {
                question: 'Why does India use a single standard time instead of multiple local solar times?',
                solution: 'Because Gujarat and Arunachal Pradesh differ by nearly 2 hours in sunrise time, a unified IST (82.5°E) keeps railways, airlines, schools, and broadcast schedules synchronised nationwide.',
              },
              {
                question: 'If it is 4:00 PM at 0° longitude, what is the local time at 30°E and 30°W?',
                solution: '30° × 4 min = 120 min = 2 hours. At 30°E (east, ahead): 6:00 PM. At 30°W (west, behind): 2:00 PM.',
              },
              {
                question: 'Differentiate between physical and thematic maps with one example each.',
                solution: 'Physical maps display natural landforms like the Himalayas and Ganga plains; thematic maps depict specific data such as annual monsoon rainfall across India.',
              },
            ],
            quiz: [
              {
                question: 'How many minutes does Earth take to rotate through 1° of longitude?',
                options: ['1 minute', '4 minutes', '15 minutes', '60 minutes'],
                correctIndex: 1,
                explanation: '24 hours = 1440 minutes. 1440 ÷ 360° = 4 minutes per degree.',
              },
              {
                question: 'India’s Standard Meridian passes at:',
                options: ['0°', '68° E', '82.5° E', '97° E'],
                correctIndex: 2,
                explanation: 'IST is computed along the 82°30′E meridian near Mirzapur.',
              },
              {
                question: 'Which latitude divides Earth into Northern and Southern Hemispheres?',
                options: ['Tropic of Cancer', 'Prime Meridian', 'Equator', 'Arctic Circle'],
                correctIndex: 2,
                explanation: 'The Equator (0° latitude) splits the planet symmetrically into two hemispheres.',
              },
              {
                question: 'A map showing state capitals and international borders is a:',
                options: ['Physical map', 'Political map', 'Thematic map', 'Relief map'],
                correctIndex: 1,
                explanation: 'Political maps display human administrative boundaries, states, and capitals.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'computer-science',
        name: 'ICT & Computing',
        bookName: 'ICT Textbook — NCERT',
        description: 'NCERT Information & Communication Technology: Algorithms, Flowcharts, Digital Citizenship, and Structured Problem Solving.',
        chapters: [
          buildRichChapter({
            id: 'c6-ict-1',
            number: 1,
            title: 'Algorithms & Flowcharts',
            summary: 'Breaking down real-life problems logically, designing step-by-step algorithms, IPO cycles, and standard flowchart symbols.',
            bookTitle: 'ICT — Class VI (NCERT)',
            diagramType: 'algorithm',
            readTimeMin: 10,
            videoDurationSec: 460,
            textbookPages: 'pp. 1–20',
            instructor: 'Ms. Priya Desai',
            overview: 'Before writing a single line of code, computer scientists plan solutions cleanly using algorithms and visual flowcharts.',
            objectives: [
              'Define an algorithm and list the qualities of a good, unambiguous instruction set.',
              'Trace the Input–Process–Output (IPO) cycle across everyday devices.',
              'Draw clean flowcharts using Terminator, Input/Output, Process, and Decision symbols.',
            ],
            sections: [
              {
                heading: 'Understanding Algorithmic Thinking',
                noteParagraphs: [
                  'An algorithm is a finite, ordered sequence of crisp instructions that solves a specific problem. Whether you are baking bread, finding a dictionary word, or checking whether a number is even, you already follow informal algorithms every day.',
                  'A computer executes instructions literally without guessing intent—so every step must be precise, ordered, and guaranteed to finish.',
                ],
                bullets: [
                  'Finiteness: Must stop after a definite number of steps.',
                  'Clarity: Each instruction has only one possible meaning.',
                  'Correctness: Produces the exact expected output for valid inputs.',
                ],
                textbookParagraphs: [
                  'Consider telling someone to "make tea" versus listing: (1) Boil 1 cup water, (2) Add 1 spoon tea leaves, (3) Steep 2 minutes, (4) Strain into cup. The second list behaves like a true algorithm because nothing vague is left to guesswork.',
                ],
              },
              {
                heading: 'Standard Flowchart Symbols',
                noteParagraphs: [
                  'A flowchart draws an algorithm visually so anyone can follow decisions and loops at a glance.',
                ],
                table: {
                  headers: ['Shape', 'Name', 'Purpose'],
                  rows: [
                    ['Oval', 'Terminator', 'Marks START or STOP of the flow'],
                    ['Parallelogram', 'Input / Output', 'Reading data or displaying results'],
                    ['Rectangle', 'Process', 'Calculations or assignments (e.g., Sum = A + B)'],
                    ['Diamond', 'Decision', 'True/False check with Yes and No branches'],
                    ['Arrow', 'Flow Line', 'Shows exact execution direction'],
                  ],
                },
                bullets: [
                  'Only one flow line enters START/STOP ovals—zero lines enter Start, zero leave Stop.',
                  'Decision diamonds always branch into at least two labelled paths (Yes / No).',
                ],
                textbookParagraphs: [
                  'Professional software engineers sketch flowcharts on whiteboards before coding complex ticket-booking apps or traffic signals because catching a logical bug on paper takes seconds instead of hours.',
                ],
                example: {
                  title: 'Example 1.1 — Checking Even or Odd',
                  problem: 'Outline the algorithm to determine whether integer N is even or odd.',
                  solution: '1. Start. 2. Read N. 3. Compute R = N mod 2 (remainder). 4. If R == 0 print "Even", else print "Odd". 5. Stop.',
                },
              },
              {
                heading: 'The Input–Process–Output (IPO) Cycle',
                noteParagraphs: [
                  'Every digital system from a pocket calculator to a weather satellite runs continuously on IPO: accept raw input, process it using stored rules, and output useful information.',
                ],
                bullets: [
                  'Calculator: Input (7, +, 5) → Process (Addition) → Output (12).',
                  'Thermostat: Input (Room temp) → Process (Compare to 24°C) → Output (AC On/Off).',
                ],
                textbookParagraphs: [
                  'Data represents raw unorganised facts (like marks 78, 85, 92). After processing—calculating the average 85—the result becomes meaningful information that supports decisions.',
                ],
              },
              {
                heading: 'Debugging Common Logic Mistakes',
                noteParagraphs: [
                  'Testing an algorithm with sample values by hand (called a dry run) exposes missing branches, swapped conditions, and never-ending loops cleanly.',
                ],
                bullets: [
                  'Always test edge values like 0, negative numbers, and equal values.',
                  'Verify every Decision diamond branch eventually reaches STOP.',
                ],
                textbookParagraphs: [
                  'If your flowchart checks "Is Marks > 40?" and prints Pass, what happens when Marks equals exactly 40? Catching boundary cases like >= versus > separates reliable algorithms from buggy ones.',
                ],
              },
            ],
            examTips: [
              'Always label Decision diamond exit arrows clearly as Yes and No.',
              'Draw neat parallelograms (not rectangles) for Input/Output steps.',
            ],
            keyTerms: [
              { term: 'Algorithm', definition: 'A finite step-by-step logical procedure to solve a problem.' },
              { term: 'Flowchart', definition: 'A visual diagram using standard symbols to depict an algorithm.' },
              { term: 'Dry Run', definition: 'Tracing an algorithm manually with sample inputs to verify correctness.' },
            ],
            exercises: [
              {
                question: 'Write an algorithm to compute the perimeter and area of a rectangle given length L and breadth B.',
                solution: '1. Start. 2. Read L and B. 3. Perimeter = 2 × (L + B). 4. Area = L × B. 5. Display Perimeter and Area. 6. Stop.',
              },
              {
                question: 'Identify the correct flowchart symbol for "Check if Age >= 18".',
                solution: 'Diamond (Decision symbol), because it evaluates a True/False condition branching into Yes and No paths.',
              },
            ],
            quiz: [
              {
                question: 'Which symbol represents reading user input in a flowchart?',
                options: ['Oval', 'Parallelogram', 'Diamond', 'Triangle'],
                correctIndex: 1,
                explanation: 'Parallelograms denote Input and Output operations.',
              },
              {
                question: 'Testing an algorithm step-by-step on paper with sample inputs is called:',
                options: ['Compiling', 'Dry Run', 'Formatting', 'Uploading'],
                correctIndex: 1,
                explanation: 'A dry run manually traces variables to spot logic errors early.',
              },
              {
                question: 'Which step completes the Input → ____ → Output cycle?',
                options: ['Delete', 'Process', 'Print', 'Store'],
                correctIndex: 1,
                explanation: 'Computers transform input into output through the Process stage.',
              },
            ],
          }),
        ],
      },
    ],
  },
  {
    level: 7,
    label: 'Class 7',
    subtitle: 'NCF-SE 2023 New NCERT editions: Ganita Prakash, Curiosity, Poorvi, and Exploring Society.',
    subjects: [
      {
        slug: 'mathematics',
        name: 'Mathematics',
        bookName: 'Ganita Prakash — Class 7',
        description: 'New NCERT Class VII Mathematics: Large Numbers Around Us, Arithmetic Expressions, A Peek Beyond the Point, and Expressions Using Letter Numbers.',
        chapters: [
          buildRichChapter({
            id: 'c7-gp-1',
            number: 1,
            title: 'Arithmetic Expressions & Letter Numbers',
            summary: 'Order of operations, distributive property, forming algebraic expressions with variables, and simplifying like terms.',
            bookTitle: 'Ganita Prakash — Class VII (New NCERT)',
            diagramType: 'angles',
            readTimeMin: 12,
            videoDurationSec: 520,
            textbookPages: 'pp. 25–48',
            instructor: 'Dr. Meera Kulkarni',
            overview: 'Combining arithmetic expressions with letter numbers unlocks general formulas capable of describing infinitely many situations simultaneously.',
            objectives: [
              'Evaluate multi-step arithmetic expressions using brackets and precedence rules.',
              'Apply the distributive law to speed up mental multiplication.',
              'Translate real-world statements into algebraic expressions using letter numbers.',
              'Combine like terms safely while keeping unlike terms distinct.',
            ],
            sections: [
              {
                heading: 'Reading & Grouping Arithmetic Expressions',
                noteParagraphs: [
                  'An arithmetic expression like 12 + 3 × 5 communicates a precise value only when everyone agrees on the order in which operations happen: brackets first, then multiplication/division (left to right), then addition/subtraction (left to right).',
                ],
                formula: {
                  label: 'Distributive Law of Multiplication',
                  expression: 'a × (b + c) = (a × b) + (a × c)',
                  meaning: 'Multiplying a sum by a number gives the exact same value as multiplying each term separately.',
                },
                bullets: [
                  '12 + 3 × 5 = 12 + 15 = 27 (NOT 15 × 5 = 75).',
                  'Use parentheses to override default priority: (12 + 3) × 5 = 75.',
                  'Check signs carefully whenever removing brackets preceded by a minus sign: 20 − (8 + 4) = 20 − 8 − 4 = 8.',
                ],
                textbookParagraphs: [
                  'Suppose a book costs ₹85 and a notebook costs ₹15, and your class buys 40 complete sets. Instead of multiplying 40×85 and 40×15 separately, the distributive property invites you to group 40 × (85 + 15) = 40 × 100 = ₹4,000 in a single calm step.',
                ],
                example: {
                  title: 'Example 1.1 — Smart Grouping',
                  problem: 'Evaluate 98 × 25 mentally using the distributive law.',
                  solution: 'Write 98 = 100 − 2. Then 25 × (100 − 2) = 2500 − 50 = 2450.',
                },
              },
              {
                heading: 'Introducing Letter Numbers (Variables)',
                noteParagraphs: [
                  'A letter number such as n, x, or p acts as a placeholder representing a value that can change. If each matchstick triangle needs 3 sticks, building n separate triangles requires 3n sticks.',
                ],
                bullets: [
                  'Terms are parts of an expression separated by + or − signs.',
                  'Like terms share the exact same letter variables raised to equal powers (4x and 7x).',
                  'Unlike terms (5x and 5y) cannot be merged into one term.',
                ],
                table: {
                  headers: ['Word Statement', 'Algebraic Expression'],
                  rows: [
                    ['Five more than a number x', 'x + 5'],
                    ['Three times p decreased by 7', '3p − 7'],
                    ['Half of n plus 10', 'n/2 + 10'],
                    ['Perimeter of square of side s', '4s'],
                  ],
                },
                textbookParagraphs: [
                  'Notice how compactly algebra records universal truths: writing "Perimeter = 4s" captures every square that has ever existed—from a 1 cm stamp to a 500 m plaza—in just two symbols.',
                ],
              },
              {
                heading: 'Simplifying Expressions & Combining Like Terms',
                noteParagraphs: [
                  'To simplify 5x + 3y + 2x − y, gather like terms together: (5x + 2x) + (3y − y) = 7x + 2y. Evaluating an expression simply substitutes a concrete number for each variable.',
                ],
                bullets: [
                  'Always attach the sign (+ or −) immediately preceding a term when rearranging.',
                  'Substituting x = 4 into 3x + 5 gives 3(4) + 5 = 17.',
                ],
                textbookParagraphs: [
                  'Think of x as "boxes of apples" and y as "baskets of mangoes". Adding 5 boxes and 2 boxes clearly yields 7 boxes (7x), while 3 baskets minus 1 basket leaves 2 baskets (2y). You would never combine apples and mangoes into one box count—just as you never add 7x + 2y into 9xy!',
                ],
              },
              {
                heading: 'Real-World Patterns Using Expressions',
                noteParagraphs: [
                  'Returning to Ganita Prakash’s pattern theme: if a chair row adds 2 extra seats per step (5, 7, 9, 11, ...), row n holds exactly 2n + 3 seats. Checking n=1 gives 5, n=2 gives 7, n=10 gives 23!',
                ],
                bullets: [
                  'Test your formula on at least three terms (n = 1, 2, 3) to confirm accuracy.',
                ],
                textbookParagraphs: [
                  'Expressions bridge arithmetic directly into science, finance, and computer programming—every spreadsheet formula and physics law is ultimately an algebraic expression waiting for real values.',
                ],
              },
            ],
            examTips: [
              'Multiply negative sign across every term inside brackets: −(a − b) = −a + b.',
              'Never merge unlike terms like 3x + 4 into 7x.',
            ],
            keyTerms: [
              { term: 'Variable (Letter Number)', definition: 'A letter symbol representing an unknown or varying numerical quantity.' },
              { term: 'Like Terms', definition: 'Terms having identical variable parts raised to the same powers.' },
              { term: 'Coefficient', definition: 'The numerical factor multiplying a variable inside a term (e.g., 7 in 7x).' },
            ],
            exercises: [
              {
                question: 'Simplify: 6a + 4b − 2a + 5b − 3.',
                solution: 'Group like terms: (6a − 2a) + (4b + 5b) − 3 = 4a + 9b − 3.',
              },
              {
                question: 'Evaluate 4x − 3y + 7 when x = 5 and y = 2.',
                solution: '4(5) − 3(2) + 7 = 20 − 6 + 7 = 21.',
              },
              {
                question: 'Use the distributive property to evaluate 103 × 14.',
                solution: '14 × (100 + 3) = 1400 + 42 = 1442.',
              },
            ],
            quiz: [
              {
                question: 'Simplify: 3(2x + 4) − 2x',
                options: ['4x + 12', '4x + 4', '8x + 12', '6x + 4'],
                correctIndex: 0,
                explanation: '6x + 12 − 2x = 4x + 12.',
              },
              {
                question: 'What is the value of 15 − 3 × 2 + 4?',
                options: ['28', '13', '19', '9'],
                correctIndex: 1,
                explanation: 'Multiply first: 15 − 6 + 4 = 13.',
              },
              {
                question: 'Which pair contains like terms?',
                options: ['4x and 4y', '3x and 5x²', '7p and −2p', '5 and 5a'],
                correctIndex: 2,
                explanation: '7p and −2p share the exact same variable p.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'science',
        name: 'Science',
        bookName: 'Curiosity — Class 7',
        description: 'New NCERT Class VII Curiosity: Exploring Substances (Acidic/Basic/Neutral), Electricity Circuits, Metals & Non-metals, Physical & Chemical Changes, and Heat Transfer.',
        chapters: [
          buildRichChapter({
            id: 'c7-cur-1',
            number: 2,
            title: 'Exploring Substances: Acidic, Basic, and Neutral',
            summary: 'Natural indicators (litmus, turmeric, red rose/china rose), properties of acids and bases, and everyday neutralisation.',
            bookTitle: 'Curiosity — Class VII (New NCERT)',
            diagramType: 'photosynthesis',
            readTimeMin: 12,
            videoDurationSec: 510,
            textbookPages: 'pp. 15–32',
            instructor: 'Prof. Arjun Nair',
            overview: 'Chapter 2 of Class 7 Curiosity teaches scientific classification using everyday household indicators and shows how neutralisation solves practical problems from ant bites to soil acidity.',
            objectives: [
              'Identify acids, bases, and neutral substances using natural colour indicators.',
              'Predict colour changes of red/blue litmus, turmeric, and china rose extracts.',
              'Explain neutralisation reactions with everyday examples.',
            ],
            sections: [
              {
                heading: 'Classifying Substances by Taste & Feel',
                noteParagraphs: [
                  'Citrus fruits, tamarind, and vinegar taste sour because they contain natural organic acids. Baking soda and soap feel slippery/soapy and taste bitter because they contain bases. Substances like pure water, common salt, and sugar are neutral.',
                  'Safety rule: never taste or touch unknown laboratory chemicals directly—scientists always rely on indicators.',
                ],
                bullets: [
                  'Acids: citric acid (lemon), acetic acid (vinegar), lactic acid (curd), tartaric acid (tamarind).',
                  'Bases: sodium bicarbonate (baking soda), calcium hydroxide (lime water), soap solutions.',
                  'Neutral: distilled water, sugar solution, sodium chloride (table salt).',
                ],
                textbookParagraphs: [
                  'Your own kitchen behaves like an introductory chemistry laboratory. Lemon juice reacts sharply with baking soda to release fizzing carbon dioxide bubbles—an instant clue that acidic and basic materials interact vigorously.',
                ],
              },
              {
                heading: 'Natural Indicators & Colour Changes',
                noteParagraphs: [
                  'Indicators change colour visibly when added to acidic or basic solutions. Curiosity highlights three classic plant-based indicators: Litmus (from lichens), Turmeric, and China Rose (hibiscus/gudhal) petals.',
                ],
                table: {
                  headers: ['Indicator', 'In Acidic Solution', 'In Basic Solution', 'In Neutral Solution'],
                  rows: [
                    ['Blue Litmus', 'Turns Red', 'Stays Blue', 'Stays Blue'],
                    ['Red Litmus', 'Stays Red', 'Turns Blue', 'Stays Red'],
                    ['Turmeric Paste', 'Stays Yellow', 'Turns Reddish-Brown', 'Stays Yellow'],
                    ['China Rose Extract', 'Turns Dark Pink/Magenta', 'Turns Green', 'Stays Light Pink'],
                  ],
                },
                bullets: [
                  'That is why washing a yellow curry stain on a white shirt with basic soap suddenly turns it red!',
                  'Red litmus serves strictly to test bases; blue litmus tests acids.',
                ],
                textbookParagraphs: [
                  'You can prepare turmeric indicator paper at home in five minutes: rub thick turmeric paste onto plain filter paper, let it dry in shade, and cut narrow strips. A drop of soapy water paints a crisp brick-red stripe across the yellow sheet, proving soap’s basic nature.',
                ],
              },
              {
                heading: 'Neutralisation Reactions',
                noteParagraphs: [
                  'When an acid and a base mix in proper proportions, they cancel each other’s acidic and basic effects, forming a neutral salt, water, and releasing gentle heat.',
                ],
                formula: {
                  label: 'Neutralisation Equation',
                  expression: 'Acid + Base → Salt + Water + Heat',
                  meaning: 'Example: Hydrochloric acid + Sodium hydroxide → Sodium chloride + Water.',
                },
                bullets: [
                  'Acidity/indigestion: milk of magnesia (mild base) neutralises excess stomach acid.',
                  'Ant sting: injects formic acid; moist baking soda or calamine neutralises pain.',
                  'Acidic soil: farmers add quicklime (calcium oxide) or slaked lime (base).',
                  'Factory waste: treated with bases before releasing into rivers to protect aquatic life.',
                ],
                textbookParagraphs: [
                  'Test-tube neutralisation feels noticeably warm to the touch because energy is released as acid and base react. Mastering neutralisation connects classroom chemistry directly to medicine, agriculture, and clean water stewardship.',
                ],
              },
              {
                heading: 'Olfactory Indicators & Practical Lab Safety',
                noteParagraphs: [
                  'Certain substances such as onion juice and vanilla change smell rather than colour in bases—a clever way visually impaired scientists can detect chemical nature accurately.',
                ],
                bullets: [
                  'Always label test tubes before adding indicators.',
                  'Wash hands cleanly after handling soapy bases or vinegar.',
                ],
                textbookParagraphs: [
                  'Scientific inquiry stays safe and repeatable when observations are recorded in tidy tables rather than remembered loosely. Always test a control sample of pure distilled water beside your experiment.',
                ],
              },
            ],
            examTips: [
              'Memorise the exact indicator colour table—especially turmeric turning reddish-brown ONLY in bases.',
              'Remember: "Acid + Base → Salt + Water + Heat" always releases heat (exothermic).',
            ],
            keyTerms: [
              { term: 'Indicator', definition: 'A special substance showing distinct colour changes in acidic versus basic media.' },
              { term: 'Neutralisation', definition: 'Reaction between an acid and a base producing salt, water, and heat.' },
              { term: 'Litmus', definition: 'A natural purple dye extracted from lichens widely used as indicator paper.' },
            ],
            exercises: [
              {
                question: 'Why does a turmeric stain on a shirt turn red when rubbed with soap?',
                solution: 'Turmeric acts as a natural indicator that stays yellow in neutral/acidic media but turns reddish-brown when exposed to a base like soap.',
              },
              {
                question: 'Suggest two real-life applications of neutralisation.',
                solution: '1. Taking milk of magnesia antacid to soothe stomach acidity. 2. Applying moist baking soda on an acidic ant sting.',
              },
            ],
            quiz: [
              {
                question: 'China rose extract turns what colour in a basic soap solution?',
                options: ['Dark pink', 'Green', 'Yellow', 'Blue'],
                correctIndex: 1,
                explanation: 'China rose turns dark pink/magenta in acids and green in bases.',
              },
              {
                question: 'Which acid is present in curd?',
                options: ['Acetic acid', 'Lactic acid', 'Citric acid', 'Formic acid'],
                correctIndex: 1,
                explanation: 'Lactobacillus bacteria convert milk sugar into lactic acid in curd.',
              },
              {
                question: 'What happens to a red litmus strip dipped in pure distilled water?',
                options: ['Turns blue', 'Turns yellow', 'Stays red', 'Dissolves'],
                correctIndex: 2,
                explanation: 'Distilled water is neutral, so neither red nor blue litmus changes colour.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'english',
        name: 'English',
        bookName: 'Poorvi — Class 7',
        description: 'New NCERT Class VII Poorvi textbook: The Day the River Spoke, Try Again, Three Days to See, and integrated grammar.',
        chapters: [
          buildRichChapter({
            id: 'c7-pv-1',
            number: 1,
            title: 'The Day the River Spoke',
            summary: 'Unit 1 of Poorvi Class 7: Jahnavi’s determination to attend school, dialogue with the river, and the courage to dream.',
            bookTitle: 'Poorvi — Class VII (New NCERT)',
            diagramType: 'grammar',
            readTimeMin: 10,
            videoDurationSec: 440,
            textbookPages: 'pp. 1–16',
            instructor: 'Ms. Ananya Sen',
            overview: 'This opening narrative of Class 7 Poorvi follows young Jahnavi, who longs to go to school despite household chores, and discovers courage through her imagined conversation with a living river.',
            objectives: [
              'Analyse Jahnavi’s inner curiosity and perseverance in the face of discouragement.',
              'Interpret personification when the river offers gentle encouragement.',
              'Practise reported dialogue punctuation and active-to-passive voice.',
            ],
            sections: [
              {
                heading: 'Summary & Central Conflict',
                noteParagraphs: [
                  'Jahnavi lives near a calm flowing river and watches her brothers march off to school every morning while she stays behind minding her baby brother and helping with chores.',
                  'One afternoon, feeling disheartened, she whispers her secret wish to the river. To her astonishment, the river replies gently, reminding her that even a small stream must keep pushing past rocks until it reaches the vast sea.',
                ],
                bullets: [
                  'Protagonist: Jahnavi—curious, resilient, determined to learn.',
                  'Mentor figure: The river (a poetic symbol of unstoppable forward motion).',
                  'Theme: Every child deserves education and courage to speak up.',
                ],
                textbookParagraphs: [
                  'The author uses quiet nature imagery—rustling reeds, ripples shining in sunlight, stepping stones—to mirror Jahnavi’s growing confidence. Once she overcomes her shyness and steps right up to the classroom door to ask permission, the teacher warmly welcomes her in.',
                ],
              },
              {
                heading: 'Personification & Voice',
                noteParagraphs: [
                  'Giving the river human speech ("Little girl, don’t be afraid") is called personification—a vivid literary device that turns a silent landscape into an encouraging friend.',
                ],
                bullets: [
                  'Always punctuate spoken dialogue accurately inside quotation marks.',
                  'Remember active/passive transformation while keeping original tense intact.',
                ],
                textbookParagraphs: [
                  'Compare: "The river encouraged Jahnavi" (active—actor leads) with "Jahnavi was encouraged by the river" (passive—receiver leads). Both preserve the exact past tense meaning.',
                ],
              },
            ],
            examTips: [
              'Explain how the river symbolises perseverance—flowing continuously around obstacles.',
            ],
            keyTerms: [
              { term: 'Personification', definition: 'Attributing human speech, feelings, or actions to non-human nature or objects.' },
              { term: 'Active Voice', definition: 'Sentence form where the subject performs the verb’s action directly.' },
            ],
            exercises: [
              {
                question: 'Why did the river encourage Jahnavi to visit the school bravely?',
                solution: 'Because the teacher would appreciate her eagerness to learn, and just like a flowing river, curiosity grows stronger when it keeps moving forward.',
              },
            ],
            quiz: [
              {
                question: 'Which literary device is used when the river speaks directly to Jahnavi?',
                options: ['Simile', 'Personification', 'Alliteration', 'Hyperbole'],
                correctIndex: 1,
                explanation: 'Giving the non-human river the human ability to speak is personification.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'social-science',
        name: 'Social Science',
        bookName: 'Exploring Society — Class 7',
        description: 'New NCERT Class VII Exploring Society: Geographical Diversity of India, Climates, Rise of Empires, Constitution of India, and Markets.',
        chapters: [
          buildRichChapter({
            id: 'c7-es-1',
            number: 1,
            title: 'Geographical Diversity of India',
            summary: 'Major physical regions of India—Himalayas, Northern Plains, Thar Desert, Deccan Plateau, Coastal Plains, and Islands.',
            bookTitle: 'Exploring Society: India and Beyond — Class VII',
            diagramType: 'globe',
            readTimeMin: 11,
            videoDurationSec: 500,
            textbookPages: 'pp. 1–24',
            instructor: 'Mr. Rohan Verma',
            overview: 'India spans snow-crowned mountains, fertile river plains, arid deserts, volcanic plateaus, sweeping coastlines, and tropical islands—each shaping culture, food, and livelihoods.',
            objectives: [
              'Locate India’s six major physiographic divisions.',
              'Explain how mountain barriers protect climate and feed perennial rivers.',
              'Connect local landforms to agriculture, housing, and regional festivals.',
            ],
            sections: [
              {
                heading: 'The Himalayan Wall & Northern Plains',
                noteParagraphs: [
                  'The young fold mountains of the Himalayas shield India from freezing Central Asian winds and trap moist monsoon clouds, feeding perennial rivers like the Indus, Ganga, and Brahmaputra.',
                  'Over millions of years, these rivers deposited deep fertile silt (alluvium) across the Northern Plains, supporting dense agriculture and historic cities.',
                ],
                bullets: [
                  'Three parallel ranges: Himadri (Greater), Himachal (Lesser), and Shiwalik (Outer).',
                  'Alluvial soil yields abundant wheat, rice, sugarcane, and pulses.',
                ],
                textbookParagraphs: [
                  'Living across the plains feels utterly different from terraced villages in Himachal or Sikkim. Flat terrain supports canals, highways, and broad farmland, while mountain communities adapt with sloped roofs, stone walls, and apple orchards.',
                ],
              },
              {
                heading: 'Peninsular Plateau, Thar Desert & Coasts',
                noteParagraphs: [
                  'South of the plains rises the ancient triangular Peninsular (Deccan) Plateau bordered by Western and Eastern Ghats. To the northwest stretches the arid Thar Desert; along the oceans lie narrow coastal strips and island archipelagos (Andaman & Nicobar, Lakshadweep).',
                ],
                table: {
                  headers: ['Landform', 'Key Feature', 'Primary Livelihood'],
                  rows: [
                    ['Himalayas', 'High snow peaks & glaciers', 'Orchards, terrace farming, tourism'],
                    ['Northern Plains', 'Flat fertile alluvial soil', 'Wheat, rice, sugarcane agriculture'],
                    ['Thar Desert', 'Arid dunes, extreme day/night heat', 'Pastoralism, solar energy, crafts'],
                    ['Deccan Plateau', 'Mineral-rich black & red soil', 'Cotton, millets, mining, IT hubs'],
                    ['Coasts & Islands', 'Ports, lagoons, mangroves', 'Fishing, coconut, shipping trade'],
                  ],
                },
                bullets: [
                  'Western Ghats receive heavy monsoon rainfall and hold rich biodiversity hotspots.',
                  'India’s long coastline connects trade routes across the Arabian Sea and Bay of Bengal.',
                ],
                textbookParagraphs: [
                  'Rather than dividing people, India’s geographic diversity weaves a rich interdependent fabric: minerals from plateaus build machinery for farms on the plains, and coastal ports ship produce worldwide.',
                ],
              },
            ],
            examTips: [
              'Always link each landform to how it shapes local climate and occupation.',
            ],
            keyTerms: [
              { term: 'Alluvium', definition: 'Rich fine soil deposited by flowing rivers across flat plains.' },
              { term: 'Peninsula', definition: 'A large landmass bordered by water on three sides.' },
            ],
            exercises: [
              {
                question: 'Why are the Northern Plains among the most densely populated regions of the world?',
                solution: 'Abundant river water, deep fertile alluvial soil, mild winters, and flat terrain ideal for roads, railways, and farming support large settlements.',
              },
            ],
            quiz: [
              {
                question: 'Which mountain range prevents icy Central Asian winds from sweeping across India?',
                options: ['Aravalli', 'Western Ghats', 'Himalayas', 'Vindhyas'],
                correctIndex: 2,
                explanation: 'The towering Himalayas act as a natural climatic barrier in the north.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'computer-science',
        name: 'ICT & Computing',
        bookName: 'ICT Textbook — NCERT',
        description: 'NCERT ICT: Binary number systems, logic gates intro, spreadsheets, and cyber ethics.',
        chapters: [
          buildRichChapter({
            id: 'c7-ict-1',
            number: 1,
            title: 'Number Systems & Binary Logic',
            summary: 'Decimal vs binary representations, repeated division-by-2 conversion, place values, and why digital hardware uses base-2.',
            bookTitle: 'ICT — Class VII (NCERT)',
            diagramType: 'binary',
            readTimeMin: 10,
            videoDurationSec: 450,
            textbookPages: 'pp. 1–18',
            instructor: 'Ms. Priya Desai',
            overview: 'Every image, song, and sentence inside a phone is stored as long streams of 0s and 1s called bits.',
            objectives: [
              'Convert integers fluently between decimal (base-10) and binary (base-2).',
              'Explain bits, bytes, kilobytes, and megabytes.',
            ],
            sections: [
              {
                heading: 'Why Base-2 Dominates Computing',
                noteParagraphs: [
                  'Microscopic transistors act like lightning-fast switches holding only two ultra-reliable states: OFF (0) and ON (1). This immunity to electrical noise makes binary far steadier than decimal voltages.',
                ],
                formula: {
                  label: 'Binary Place-Value Expansion',
                  expression: '1101₂ = 1×8 + 1×4 + 0×2 + 1×1 = 13₁₀',
                  meaning: 'Multiply each bit by its corresponding power of 2 from right (2⁰=1) to left.',
                },
                bullets: [
                  '1 Nibble = 4 bits; 1 Byte = 8 bits.',
                  'Read division-by-2 remainders strictly from bottom to top.',
                ],
                textbookParagraphs: [
                  'In ancient India, Pingala’s binary prosody system (laghu and guru syllables) anticipated modern binary coding over two millennia ago.',
                ],
              },
              {
                heading: 'Conversion Table (0 to 15)',
                noteParagraphs: [
                  'Practise converting small decimals rapidly using the 8-4-2-1 power weights.',
                ],
                table: {
                  headers: ['Decimal', 'Binary (4-bit)', 'Weights Added'],
                  rows: [
                    ['5', '0101', '4 + 1'],
                    ['9', '1001', '8 + 1'],
                    ['12', '1100', '8 + 4'],
                    ['15', '1111', '8 + 4 + 2 + 1'],
                  ],
                },
                bullets: ['If the rightmost bit is 1, the decimal number is odd.'],
                textbookParagraphs: [
                  'Checking parity (even vs odd) takes one glance at the least significant bit: every even number ends in 0 in binary.',
                ],
              },
            ],
            examTips: ['Always verify your binary answer by adding the 2ⁿ weights back to decimal.'],
            keyTerms: [
              { term: 'Bit', definition: 'Smallest unit of digital data representing either 0 or 1.' },
              { term: 'Byte', definition: 'A group of 8 bits, sufficient to encode one standard ASCII character.' },
            ],
            exercises: [
              {
                question: 'Convert 25₁₀ to binary.',
                solution: '25 = 16 + 8 + 1 → 11001₂.',
              },
            ],
            quiz: [
              {
                question: 'How many bits make 1 byte?',
                options: ['4', '8', '16', '32'],
                correctIndex: 1,
                explanation: 'One byte consists of exactly 8 bits.',
              },
            ],
          }),
        ],
      },
    ],
  },
  {
    level: 8,
    label: 'Class 8',
    subtitle: 'NCF-SE 2023 New NCERT editions: Ganita Prakash, Curiosity, Poorvi, and Exploring Society.',
    subjects: [
      {
        slug: 'mathematics',
        name: 'Mathematics',
        bookName: 'Ganita Prakash — Class 8',
        description: 'New NCERT Class VIII Ganita Prakash: A Square and A Cube, Power Play, Quadrilaterals, Proportional Reasoning, and Baudhayana–Pythagoras Theorem.',
        chapters: [
          buildRichChapter({
            id: 'c8-gp-1',
            number: 1,
            title: 'A Square and A Cube',
            summary: 'Properties of perfect squares and cubes, prime factorisation method, square roots, cube roots, and digital patterns.',
            bookTitle: 'Ganita Prakash — Class VIII (New NCERT)',
            diagramType: 'parabola',
            readTimeMin: 12,
            videoDurationSec: 540,
            textbookPages: 'pp. 1–26',
            instructor: 'Dr. Meera Kulkarni',
            overview: 'Ganita Prakash Class 8 opens by revealing deep structural patterns hidden inside perfect squares, perfect cubes, and their inverse roots.',
            objectives: [
              'Identify non-square numbers instantly by their unit digits.',
              'Compute square roots and cube roots reliably using prime factorisation.',
              'Apply odd-number sums and algebraic identities to square numbers mentally.',
            ],
            sections: [
              {
                heading: 'Unit Digit Rules for Perfect Squares',
                noteParagraphs: [
                  'Squaring the digits 0 through 9 reveals a remarkable shortcut: a perfect square can ONLY end in 0, 1, 4, 5, 6, or 9. It NEVER ends in 2, 3, 7, or 8, and always ends in an even number of trailing zeros.',
                ],
                bullets: [
                  'Numbers ending in 1 or 9 have squares ending in 1.',
                  'Numbers ending in 4 or 6 have squares ending in 6.',
                  'Between n² and (n+1)², there are exactly 2n non-square natural numbers.',
                ],
                textbookParagraphs: [
                  'Why can a square never have 3 trailing zeros? Because every trailing zero comes from a factor of 10, and squaring doubles every factor’s exponent—so 10² gives 2 zeros, 100² gives 4 zeros, always an even count!',
                ],
              },
              {
                heading: 'Square Roots & Cube Roots by Prime Factorisation',
                noteParagraphs: [
                  'For a square root, pair identical prime factors and pick one from each pair. For a cube root, group identical prime factors into triplets and pick one from each triplet.',
                ],
                formula: {
                  label: 'Root Extraction Principle',
                  expression: '√(p² × q²) = p × q   |   ∛(p³ × q³) = p × q',
                  meaning: 'Prime factorisation reveals exact roots and identifies missing factors needed to make a perfect square or cube.',
                },
                bullets: [
                  'Example: 144 = 2×2 × 2×2 × 3×3 → √144 = 2 × 2 × 3 = 12.',
                  'Example: 216 = 2×2×2 × 3×3×3 → ∛216 = 2 × 3 = 6.',
                ],
                textbookParagraphs: [
                  'Remember the famous Ramanujan taxi-cab number 1729: it is the smallest positive integer expressible as the sum of two positive cubes in two distinct ways—12³ + 1³ and 10³ + 9³!',
                ],
                example: {
                  title: 'Example 1.1 — Smallest Multiplier for a Perfect Cube',
                  problem: 'Find the smallest natural number to multiply 72 by so the product is a perfect cube.',
                  solution: 'Prime factorise: 72 = 2×2×2 × 3×3. The factor 2 forms a full triplet, while 3 appears only twice. Multiplying by 3 completes the triplet: 72 × 3 = 216 = 6³.',
                },
              },
            ],
            examTips: [
              'Show complete prime factorisation trees cleanly before pairing or grouping triplets.',
              'Remember: unit digits 2, 3, 7, 8 instantly rule out a number being a perfect square.',
            ],
            keyTerms: [
              { term: 'Perfect Square', definition: 'An integer that equals the square of another integer (e.g., 49 = 7²).' },
              { term: 'Cube Root (∛n)', definition: 'The value which multiplied by itself three times yields n.' },
              { term: 'Hardy–Ramanujan Number', definition: '1729 — the smallest number expressible as the sum of two cubes in two different ways.' },
            ],
            exercises: [
              {
                question: 'Find √1764 by prime factorisation.',
                solution: '1764 = 2² × 3² × 7². Picking one from each pair: √1764 = 2 × 3 × 7 = 42.',
              },
              {
                question: 'How many non-square natural numbers lie between 9² and 10²?',
                solution: 'Between n² and (n+1)² lie 2n non-squares: 2 × 9 = 18 numbers.',
              },
            ],
            quiz: [
              {
                question: 'Which of the following numbers CANNOT be a perfect square?',
                options: ['1225', '2025', '1538', '1024'],
                correctIndex: 2,
                explanation: 'No perfect square ends in the digit 8.',
              },
              {
                question: 'What is ∛343?',
                options: ['6', '7', '8', '9'],
                correctIndex: 1,
                explanation: '7 × 7 × 7 = 343.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'science',
        name: 'Science',
        bookName: 'Curiosity — Class 8',
        description: 'New NCERT Class VIII Curiosity: Invisible Living World, Health, Electricity Magnetic & Heating Effects, Forces, Pressure & Cyclones, and Light Mirrors & Lenses.',
        chapters: [
          buildRichChapter({
            id: 'c8-cur-1',
            number: 2,
            title: 'The Invisible Living World: Beyond Our Naked Eye',
            summary: 'Cell discovery, structure of plant and animal cells, microorganisms (bacteria, fungi, protozoa, algae), and their beneficial vs harmful roles.',
            bookTitle: 'Curiosity — Class VIII (New NCERT)',
            diagramType: 'cell',
            readTimeMin: 12,
            videoDurationSec: 530,
            textbookPages: 'pp. 16–38',
            instructor: 'Prof. Arjun Nair',
            overview: 'Chapter 2 of Class 8 Curiosity zooms inside microscopic life—uniting cell biology with the fascinating world of helpful and disease-causing microbes.',
            objectives: [
              'Identify major cell organelles and explain their specific biological jobs.',
              'Contrast plant cells, animal cells, and unicellular organisms.',
              'Explain how beneficial microbes ferment food, fix nitrogen, and decompose waste.',
            ],
            sections: [
              {
                heading: 'The Cell: Basic Unit of All Life',
                noteParagraphs: [
                  'Robert Hooke coined the term "cell" in 1665 while examining cork slices under an early microscope. Every living organism—from single-celled Amoeba to massive banyan trees—is constructed from cells.',
                ],
                table: {
                  headers: ['Organelle / Structure', 'Function', 'Plant vs Animal Cell'],
                  rows: [
                    ['Cell Wall', 'Rigid outer protection & shape', 'Plant only (cellulose)'],
                    ['Cell Membrane', 'Controls movement in/out', 'Both'],
                    ['Nucleus', 'Control centre holding DNA', 'Both'],
                    ['Cytoplasm', 'Medium suspending organelles', 'Both'],
                    ['Chloroplasts', 'Photosynthesis', 'Plant only'],
                    ['Vacuole', 'Stores water & nutrients', 'Large central in plant'],
                  ],
                },
                bullets: [
                  'Cells specialise into tissues, tissues into organs, and organs into organ systems.',
                ],
                textbookParagraphs: [
                  'Observe an onion peel stained with safranin under a microscope: crisp rectangular compartments with dark nuclei stand side by side like tiny bricks. Cheek cells stained with methylene blue appear softer and irregular because they lack a rigid cellulose wall.',
                ],
              },
              {
                heading: 'Microorganisms: Friends & Foes',
                noteParagraphs: [
                  'Microorganisms include bacteria, fungi, protozoa, algae, and viruses. While some pathogens cause disease, the vast majority sustain Earth’s ecosystems—turning milk into curd, rising bread dough, producing antibiotics like penicillin, and decomposing dead organic matter into rich compost.',
                ],
                bullets: [
                  'Lactobacillus turns milk into curd.',
                  'Yeast produces carbon dioxide during fermentation, puffing up idli/bread dough.',
                  'Rhizobium bacteria inside legume root nodules fix atmospheric nitrogen into usable nitrates.',
                ],
                textbookParagraphs: [
                  'Pasteurisation—heating milk briefly to 70°C then chilling rapidly—kills harmful microbes without altering nutritional goodness, safeguarding households across the globe.',
                ],
              },
            ],
            examTips: ['Draw double boundary lines strictly on plant cell diagrams to represent the cell wall.'],
            keyTerms: [
              { term: 'Chloroplast', definition: 'Green plant cell organelle containing chlorophyll for photosynthesis.' },
              { term: 'Fermentation', definition: 'Conversion of sugar into acid or alcohol/gas by microbes like yeast.' },
              { term: 'Pathogen', definition: 'Any disease-causing microorganism.' },
            ],
            exercises: [
              {
                question: 'State three key structural differences between plant and animal cells.',
                solution: 'Plant cells possess a rigid cell wall, chloroplasts for photosynthesis, and a large central vacuole; animal cells lack cell walls and chloroplasts and have small or temporary vacuoles.',
              },
            ],
            quiz: [
              {
                question: 'Which bacterium helps convert milk into curd?',
                options: ['Rhizobium', 'Lactobacillus', 'Amoeba', 'Yeast'],
                correctIndex: 1,
                explanation: 'Lactobacillus multiplies in warm milk and converts lactose into lactic acid.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'english',
        name: 'English',
        bookName: 'Poorvi — Class 8',
        description: 'New NCERT Class VIII Poorvi textbook across 5 themed units: Wit & Wisdom, Values, Mystery & Magic, Environment, and Science & Curiosity.',
        chapters: [
          buildRichChapter({
            id: 'c8-pv-1',
            number: 1,
            title: 'The Wit that Won Hearts',
            summary: 'Unit 1 (Wit and Wisdom): Celebrated tale of quick thinking, tact, and diplomacy in resolving tense court disputes.',
            bookTitle: 'Poorvi — Class VIII (New NCERT)',
            diagramType: 'grammar',
            readTimeMin: 10,
            videoDurationSec: 440,
            textbookPages: 'pp. 1–16',
            instructor: 'Ms. Ananya Sen',
            overview: 'Unit 1 of Class 8 Poorvi highlights how calm humour, intelligence, and respect defuse conflict far more effectively than pride or force.',
            objectives: [
              'Identify instances of irony, quick wit, and persuasive dialogue.',
              'Master direct and indirect (reported) speech shifts.',
            ],
            sections: [
              {
                heading: 'Summary & Literary Highlights',
                noteParagraphs: [
                  'When harsh words and rivalry threaten harmony inside a royal court, a sharp-witted advisor chooses clever, gentle storytelling instead of argument—allowing everyone to reflect calmly without losing dignity.',
                ],
                bullets: [
                  'Key message: True wisdom pairs intelligence with kindness and humility.',
                  'Humour disarms anger where confrontation escalates it.',
                ],
                textbookParagraphs: [
                  'Notice how reported speech lets writers summarise court debates crisply: He said, "I shall solve this puzzle tomorrow" becomes He said that he would solve that puzzle the next day.',
                ],
              },
            ],
            examTips: ['Keep universal truths in simple present tense when changing to indirect speech.'],
            keyTerms: [
              { term: 'Diplomacy', definition: 'Skill in handling sensitive disagreements with tact and mutual respect.' },
            ],
            exercises: [
              {
                question: 'Convert to indirect speech: The minister said, "Wisdom is stronger than anger."',
                solution: 'The minister said that wisdom is stronger than anger. (Universal truth keeps present tense.)',
              },
            ],
            quiz: [
              {
                question: 'Indirect speech of: She said, "I am reading Poorvi."',
                options: [
                  'She said that she is reading Poorvi.',
                  'She said that she was reading Poorvi.',
                  'She asked if she read Poorvi.',
                  'She says she was reading Poorvi.',
                ],
                correctIndex: 1,
                explanation: '"am reading" shifts back to "was reading" when the reporting verb is past tense.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'social-science',
        name: 'Social Science',
        bookName: 'Exploring Society — Class 8',
        description: 'New NCERT Class VIII Exploring Society: Natural Resources, Marathas, Colonial Era, Electoral System, Parliamentary System, and Factors of Production.',
        chapters: [
          buildRichChapter({
            id: 'c8-es-1',
            number: 1,
            title: 'Natural Resources and Their Use',
            summary: 'Renewable vs non-renewable resources, resource distribution, sustainable development, and community stewardship.',
            bookTitle: 'Exploring Society: India and Beyond — Class VIII',
            diagramType: 'constitution',
            readTimeMin: 11,
            videoDurationSec: 490,
            textbookPages: 'pp. 1–20',
            instructor: 'Mr. Rohan Verma',
            overview: 'Class 8 Exploring Society opens by examining how forests, water, minerals, and energy become valuable resources—and why sustainable stewardship protects future generations.',
            objectives: [
              'Classify natural resources by renewability, origin, and actual use.',
              'Explain why uneven global distribution spurs trade and cooperation.',
              'Propose practical sustainable conservation strategies.',
            ],
            sections: [
              {
                heading: 'Renewable vs Non-Renewable Resources',
                noteParagraphs: [
                  'Resources like sunlight, wind, and forests replenish naturally within human lifetimes when used responsibly. Coal, petroleum, and metallic ores took millions of years to form and are strictly finite.',
                ],
                table: {
                  headers: ['Category', 'Regeneration Time', 'Examples'],
                  rows: [
                    ['Renewable', 'Days to decades', 'Solar, wind, flowing water, forests'],
                    ['Non-Renewable', 'Millions of years', 'Coal, crude oil, natural gas, iron ore'],
                  ],
                },
                bullets: [
                  'Even renewable resources like groundwater become depleted if extracted faster than rain recharges them.',
                  'Technology and human skill turn raw materials into useful economic resources.',
                ],
                textbookParagraphs: [
                  'Reducing waste, reusing goods, and shifting to solar and wind power stretch finite reserves and safeguard clean air and river ecosystems.',
                ],
              },
            ],
            examTips: ['Explain the difference between a natural endowment and an actual resource using a clear example like solar panels.'],
            keyTerms: [
              { term: 'Sustainable Development', definition: 'Meeting present needs without compromising the ability of future generations to meet theirs.' },
            ],
            exercises: [
              {
                question: 'Why can groundwater turn scarce even though it is classified as renewable?',
                solution: 'Excessive pumping for cities and water-intensive crops removes water faster than monsoon rainfall can recharge underground aquifers.',
              },
            ],
            quiz: [
              {
                question: 'Which of the following is a non-renewable resource?',
                options: ['Sunlight', 'Wind energy', 'Petroleum', 'Tidal power'],
                correctIndex: 2,
                explanation: 'Petroleum formed over millions of years and cannot be quickly replenished.',
              },
            ],
          }),
        ],
      },
      {
        slug: 'computer-science',
        name: 'ICT & Computing',
        bookName: 'ICT Textbook — NCERT',
        description: 'NCERT ICT: Computer networks, LAN/MAN/WAN, packets, TCP/IP, and digital security.',
        chapters: [
          buildRichChapter({
            id: 'c8-ict-1',
            number: 1,
            title: 'Computer Networks & Internet',
            summary: 'Topologies, network types (PAN, LAN, MAN, WAN), switches, routers, and safe online practices.',
            bookTitle: 'ICT — Class VIII (NCERT)',
            diagramType: 'network',
            readTimeMin: 10,
            videoDurationSec: 450,
            textbookPages: 'pp. 1–20',
            instructor: 'Ms. Priya Desai',
            overview: 'Modern computing thrives on connected devices sharing data instantaneously across rooms, cities, and oceans.',
            objectives: [
              'Differentiate PAN, LAN, MAN, and WAN networks by geographic scale.',
              'Explain the roles of switches, routers, and TCP/IP packets.',
            ],
            sections: [
              {
                heading: 'Network Scales & Hardware',
                noteParagraphs: [
                  'Switches link computers inside a single local network (LAN), while routers guide data packets cleanly across separate networks—connecting your school lab to the global Internet (WAN).',
                ],
                table: {
                  headers: ['Network', 'Span', 'Example'],
                  rows: [
                    ['PAN', 'A few metres', 'Bluetooth headphones & phone'],
                    ['LAN', 'Up to ~1 km', 'School computer lab'],
                    ['MAN', 'Across a city', 'Metropolitan fibre ring'],
                    ['WAN', 'Global', 'The Internet'],
                  ],
                },
                bullets: [
                  'Strong passwords, HTTPS sites, and two-factor authentication defend personal accounts.',
                ],
                textbookParagraphs: [
                  'When you open a webpage, your text and image data breaks into numbered packets that travel independent fast routes and reassemble accurately at your browser.',
                ],
              },
            ],
            examTips: ['State both range and example when comparing LAN, MAN, and WAN.'],
            keyTerms: [
              { term: 'Protocol', definition: 'Agreed set of rules governing communication between networked devices.' },
              { term: 'Router', definition: 'Hardware device directing data packets between distinct networks.' },
            ],
            exercises: [
              {
                question: 'Distinguish between a Switch and a Router.',
                solution: 'A Switch connects devices inside the same LAN; a Router connects multiple distinct networks and directs traffic across them.',
              },
            ],
            quiz: [
              {
                question: 'The global Internet is the largest example of a:',
                options: ['PAN', 'LAN', 'MAN', 'WAN'],
                correctIndex: 3,
                explanation: 'Wide Area Networks connect devices across countries and continents.',
              },
            ],
          }),
        ],
      },
    ],
  },
];
