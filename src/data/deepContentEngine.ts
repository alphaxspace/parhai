import {
  ChapterData,
  ClassLevel,
  NoteSection,
  QuizQuestion,
  SubjectSlug,
  TextbookExercise,
  TextbookSection,
} from '../types';

function subjectFraming(slug: SubjectSlug) {
  switch (slug) {
    case 'mathematics':
      return {
        toolLabel: 'Formulas, Proofs & Stepwise Numericals',
        diagramHint: 'Draw a neat labelled figure, graph, or number line on the right margin before writing equations.',
        mistake1Wrong: 'Skipping intermediate algebraic or unit-conversion steps',
        mistake1Right: 'Show Given -> Formula -> Substitution -> Simplified Answer with units',
        mistake1Why: 'Board and school rubrics award partial step marks even when a final arithmetic slip occurs.',
        mistake2Wrong: 'Mixing unlike units (cm with m, or minutes with hours)',
        mistake2Right: 'Convert every given quantity into matching SI or question-specified units first',
        mistake2Why: 'Mismatched units instantly invalidate the final numeric value.',
        mistake3Wrong: 'Copying a formula without checking sign rules or validity conditions',
        mistake3Right: 'Verify sign conventions (+/-), domain constraints, and boundary cases (0, negative values)',
        mistake3Why: 'Most lost marks in mathematics stem from tiny sign flips rather than concept gaps.',
        caseHeading: 'Structured Problem-Solving Method (4-Step Blueprint)',
        rubricNote: 'Always box or underline your final answer with the exact required unit (cm², m/s, degrees, ₹, or simplest fraction).',
        applicationRole: 'quantitative reasoning, measurement, estimation, and everyday design',
        vsaFocus: 'Direct formula statement, value evaluation, or one-step classification',
        saFocus: 'Two- to three-step worked numerical or geometric reasoning',
        laFocus: 'Multi-step proof, derivation, or word-problem modelling with verification',
        mnemonic: 'G-F-S-C: Given values -> Formula selected -> Substitute cleanly -> Check unit & sign.',
        careerLink: 'Architecture, civil engineering, data analytics, finance, aerospace, and computer graphics.',
      };
    case 'science':
      return {
        toolLabel: 'Observations, Diagrams & Conceptual Reasoning',
        diagramHint: 'Sketch clean pencil-labelled diagrams with arrowheads for rays, currents, or biological flows.',
        mistake1Wrong: 'Writing vague everyday words instead of precise NCERT scientific terms',
        mistake1Right: 'Highlight exact key terms (e.g., SI units, reagent colour changes, law names)',
        mistake1Why: 'Marking schemes look specifically for accurate scientific vocabulary and measurable evidence.',
        mistake2Wrong: 'Stating only "what happens" without explaining "why it happens"',
        mistake2Right: 'Pair every observation with the underlying cause, principle, or particle/energy mechanism',
        mistake2Why: 'Assertion-Reason and competency questions reward causal explanations over rote recall.',
        mistake3Wrong: 'Omitting SI units, chemical states, or arrows in equations/diagrams',
        mistake3Right: 'Include balanced states, correct SI units, and clear directional labels',
        mistake3Why: 'Unbalanced equations or missing units routinely forfeit 0.5-1 mark per item.',
        caseHeading: 'Scientific Inquiry & Experiment Protocol',
        rubricNote: 'Whenever comparing two terms (e.g. physical vs chemical, conductors vs insulators), present a neat two-column table with at least 3 distinct points.',
        applicationRole: 'laboratory experiments, health, environmental stewardship, and technology',
        vsaFocus: 'SI unit recall, chemical/organelle identification, or one-line law statement',
        saFocus: 'Give-reason explanation, neat comparison table, or two-step numerical',
        laFocus: 'Experimental procedure with observation/conclusion, diagram, and real-life application',
        mnemonic: 'O-H-E-R: Observe carefully -> Hypothesise cause -> Experiment fairly -> Record evidence.',
        careerLink: 'Medicine, biotechnology, clean energy engineering, environmental research, astronomy, and space missions.',
      };
    case 'english':
      return {
        toolLabel: 'Themes, Character Evidence & Language Craft',
        diagramHint: 'Quote one brief exact phrase or event from the text to ground every long-answer interpretation.',
        mistake1Wrong: 'Retelling the entire plot instead of answering the exact question asked',
        mistake1Right: 'Open directly with your thesis sentence, then pick 2-3 supporting textual moments',
        mistake1Why: 'Evaluators award marks for focused analytical answers, not plot summaries.',
        mistake2Wrong: 'Describing a character using only generic labels ("good", "bad", "nice")',
        mistake2Right: 'Use nuanced traits ("persevering", "pragmatic", "compassionate") backed by actions',
        mistake2Why: 'Specific adjectives paired with evidence raise expression and content scores sharply.',
        mistake3Wrong: 'Ignoring tense consistency, punctuation, or word-limit boundaries',
        mistake3Right: 'Write literature analysis in present tense for themes and proofread homophones/spellings',
        mistake3Why: 'Clear mechanics keep your ideas effortless to follow in board evaluations.',
        caseHeading: 'Reading Comprehension & Composition Framework',
        rubricNote: 'For extract-based questions, identify the speaker, listener, tone, and poetic device (simile, metaphor, irony, imagery) before drafting your reply.',
        applicationRole: 'critical reading, empathetic communication, vocabulary growth, and structured writing',
        vsaFocus: 'Speaker identification, word meaning in context, or poetic device naming',
        saFocus: 'Character motive, theme explanation, or value-based inference in 40-50 words',
        laFocus: 'Comparative character sketch, diary/letter extrapolation, or thematic essay (100-120 words)',
        mnemonic: 'P-E-E: Point stated clearly -> Evidence quoted from text -> Explain its deeper effect.',
        careerLink: 'Journalism, law, publishing, education, diplomacy, public policy, and creative storytelling.',
      };
    case 'social-science':
      return {
        toolLabel: 'Chronology, Geography & Civic Analysis',
        diagramHint: 'Anchor every historical or geographical point with its exact region, timeframe (BCE/CE or year), or constitutional principle.',
        mistake1Wrong: 'Writing one long unbroken paragraph for a 3- or 5-mark answer',
        mistake1Right: 'Structure answers into 3-5 crisp bullet points, each starting with a clear sub-idea',
        mistake1Why: 'Point-wise answers make every required argument immediately visible to examiners.',
        mistake2Wrong: 'Confusing dates, historical names, or tiers of government/economic sectors',
        mistake2Right: 'Anchor facts using timelines, India/World map locations, and comparison matrices',
        mistake2Why: 'Precision in names, places, and chronological order prevents factual deductions.',
        mistake3Wrong: 'Offering only personal opinion without citing evidence or constitutional logic',
        mistake3Right: 'Support claims with concrete examples, case studies, or institutional roles',
        mistake3Why: 'Balanced, evidence-backed reasoning earns top marks in analytical civic and history questions.',
        caseHeading: 'Map, Timeline & Source-Based Study Guide',
        rubricNote: 'Include cause -> event -> impact chains for history, factor -> effect links for geography, and rights/duties balance for civics.',
        applicationRole: 'informed citizenship, cultural awareness, economic literacy, and map reasoning',
        vsaFocus: 'Key term, year/location, constitutional article, or sector classification',
        saFocus: 'Three distinct causes, features, or differences presented as bullet points',
        laFocus: 'Structured 5-point essay linking historical/geographic cause, impact, and present relevance',
        mnemonic: 'W-W-W-I: When (date/era) -> Where (region/map) -> What happened -> Impact today.',
        careerLink: 'Civil services, urban planning, economics, cartography, archaeology, law, and international relations.',
      };
    case 'computer-science':
      return {
        toolLabel: 'Logic Flow, Syntax & Safe Digital Practice',
        diagramHint: 'Trace inputs, outputs, and edge cases step-by-step inside a small dry-run table before writing final code or conclusions.',
        mistake1Wrong: 'Memorising syntax lines without tracing what each step transforms',
        mistake1Right: 'Run a hand-trace table showing variable/state changes on every iteration or step',
        mistake1Why: 'Dry-running catches off-by-one, type mismatch, and logic bugs immediately.',
        mistake2Wrong: 'Skipping data types, closing tags, indentation, or protocol names',
        mistake2Right: 'Check indentation, quotes, paired tags, and exact standard acronyms (CPU, DNS, HTTPS)',
        mistake2Why: 'Even a single misplaced colon, bracket, or tag alters execution completely.',
        mistake3Wrong: 'Treating safety/ethics questions as casual common sense',
        mistake3Right: 'Name concrete safeguards (encryption, 2FA, citation, input validation, least privilege)',
        mistake3Why: 'Technical precision distinguishes complete computing answers from vague replies.',
        caseHeading: 'Algorithm Trace & Practical Lab Walkthrough',
        rubricNote: 'Always accompany practical answers with a clean Input -> Process -> Output breakdown or small labelled example.',
        applicationRole: 'computational thinking, digital literacy, structured problem solving, and cyber hygiene',
        vsaFocus: 'Acronym expansion, keyword/tag purpose, or single-line output prediction',
        saFocus: 'Two-column comparison, dry-run snippet trace, or safety justification',
        laFocus: 'Complete algorithm/flowchart/schema design with test inputs and edge-case handling',
        mnemonic: 'I-P-O-S: Input validation -> Process logic -> Output clearly -> Security check.',
        careerLink: 'Software engineering, cybersecurity, robotics, product design, database administration, and scientific computing.',
      };
  }
}

export function expandChapterToTwelvePages(
  chapter: ChapterData,
  classLevel: ClassLevel,
  subjectSlug: SubjectSlug
): ChapterData {
  const frame = subjectFraming(subjectSlug);
  const existingNoteSections = chapter.notes.sections;
  const existingTextbookSections = chapter.textbook.sections;
  const stageLabel =
    classLevel <= 8
      ? 'Middle Stage (NCF-SE 2023)'
      : classLevel === 9
      ? 'Secondary Stage (NCF-SE 2023)'
      : 'Board Preparation (Class X NCERT)';
  const firstKeyTerm = chapter.textbook.keyTerms[0];
  const secondKeyTerm = chapter.textbook.keyTerms[1] ?? firstKeyTerm;
  const primaryFormula = existingNoteSections.find((s) => s.formula)?.formula;
  const coreSummaryPoints = [
    chapter.notes.overview,
    ...chapter.textbook.objectives,
    ...chapter.notes.examTips,
  ].filter(Boolean);
  const primaryRule = chapter.notes.examTips[0] || chapter.summary;
  const secondRule = chapter.notes.examTips[1] || frame.rubricNote;
  const firstExample = existingTextbookSections.find((s) => s.example)?.example;
  const firstExercise = chapter.textbook.exercises[0];
  const secondExercise = chapter.textbook.exercises[1] ?? firstExercise;

  // Massive EduRev-style comprehensive revision notes (13–16 full sections, multi-paragraph theory, tables, drills, case study & PYQ bank)
  const deepNoteAdditions: NoteSection[] = [
    {
      id: `${chapter.id}-deep-roadmap`,
      heading: `Syllabus Map & Study Schedule (${stageLabel})`,
      body: [
        `This expanded EduRev-style master note pack turns "${chapter.title}" from ${chapter.textbook.bookTitle} into a complete self-contained revision book covering theory, formulas, NCERT terminology, step-by-step solved examples, error diagnostics, case-study comprehension, assertion-reason drills, fill-in-the-blanks, and model board-style question banks.`,
        `Before jumping into practice questions, verify the core chapter scope: ${chapter.summary} Studying this full chapter guide carefully takes roughly 35-45 minutes on first reading, and about 12-15 minutes during pre-exam rapid revision.`,
        `For textbook reading alongside these notes, switch to the Textbook tab at the top of the reader to view and download the formatted NCERT chapter PDF directly.`,
      ],
      table: {
        headers: ['Study Block', 'What You Master', 'Time', 'Assessment Weight'],
        rows: [
          ['Sections 1-3', 'Syllabus Context, Learning Objectives & Detailed Theory', '10 min', 'Foundation & 1-2M recall'],
          ['Sections 4-6', 'Deep Concept Synthesis, Glossary & Recall Mnemonics', '8 min', '3M reasoning & definitions'],
          ['Sections 7-9', 'Worked Blueprint, Case Study & Real-World Connections', '8 min', '4M case-based / competency'],
          ['Sections 10-12', 'Error Analysis, Exam Marking Blueprint & Rapid Drills', '9 min', 'Zero careless mark loss'],
          ['Sections 13-15', 'PYQ Model Bank, Mind-Sheet & Self-Test Quiz', '10 min', 'Full chapter test mastery'],
        ],
      },
      bullets: [
        `Primary textbook reference: ${chapter.textbook.bookTitle} · Chapter ${chapter.number}.`,
        `Core mastery focus: ${frame.toolLabel}.`,
        frame.diagramHint,
        `Active recall mnemonic: ${frame.mnemonic}`,
      ],
    },
    {
      id: `${chapter.id}-deep-concepts`,
      heading: `Extended Concept Explanation & Underlying Logic`,
      body: [
        `Every high-scoring answer in "${chapter.title}" starts from knowing BOTH the surface rule and the deeper reason behind it. ${chapter.notes.overview} When you understand why a rule holds, twisted phrasing and unseen exam problems stop feeling intimidating.`,
        `Divide this chapter mentally into three connected layers. Layer 1 captures the exact definitions and baseline facts (${firstKeyTerm?.term ?? chapter.title}). Layer 2 captures the operational rules, relationships, or processes (${primaryRule}). Layer 3 connects those ideas outward to real observations, quantitative checks, and unfamiliar case studies involving ${frame.applicationRole}.`,
        primaryFormula
          ? `Central equation spotlight — ${primaryFormula.label}: ${primaryFormula.expression}. ${primaryFormula.meaning} Always check what happens when one variable doubles, halves, or becomes zero — examiners love qualitative "what if" variations built directly on this exact relationship.`
          : `Because "${chapter.title}" emphasizes deep reasoning and precise expression, practise explaining each sub-topic in three crisp sentences: (a) state the core idea, (b) illustrate it with a specific NCERT example, and (c) explain why the opposite or incorrect claim fails.`,
        `Pause and check your comprehension before proceeding: Can you write the chapter's central principle on blank paper without peeking? Can you distinguish "${firstKeyTerm?.term ?? chapter.title}" cleanly from "${secondKeyTerm?.term ?? 'related terms'}"? Answering yes to both means your conceptual core is solid.`,
      ],
      bullets: coreSummaryPoints.slice(0, 7),
    },
    {
      id: `${chapter.id}-deep-glossary`,
      heading: `Complete NCERT Terminology & Concept Matrix`,
      body: [
        `Exact academic terminology separates average answers from top-band evaluations. Memorising vague paraphrases loses half-marks on key-word grading rubrics. Review the full term-by-term matrix below and test yourself by covering the middle column.`,
        `Notice how each term maps to specific exam formats: short definitions appear in 1-mark MCQs and fill-in-the-blanks, while contrasting two terms side by side commonly anchors 2-mark and 3-mark short-answer prompts.`,
      ],
      table: {
        headers: ['Term / Concept', 'Precise NCERT-Aligned Definition', 'Exam Application'],
        rows: [
          ...chapter.textbook.keyTerms.map((kt) => [
            kt.term,
            kt.definition,
            '1M definition / Assertion-Reason / MCQ',
          ]),
          [
            'Core Chapter Principle',
            primaryRule,
            '2M give-reason / concept check',
          ],
          [
            'Secondary Guiding Point',
            secondRule,
            '3M structured reasoning answer',
          ],
          [
            'Presentation Standard',
            frame.rubricNote,
            'All 3M & 5M written evaluations',
          ],
        ],
      },
      bullets: [
        `Open introductory lines of 3- and 5-mark responses using "${firstKeyTerm?.term ?? chapter.title}" explicitly.`,
        'Define each distinct term cleanly before comparing similarities or differences.',
      ],
    },
    {
      id: `${chapter.id}-deep-compare`,
      heading: `Recall Anchors, Mnemonics & Synthesis Comparison`,
      body: [
        `Long-term retention improves dramatically when dense chapter details are compressed into memorable mental hooks and side-by-side contrasts. Use the synthesis matrix below to separate ideas that students commonly confuse under time pressure.`,
        `Subject Recall Shortcut — ${frame.mnemonic} Rehearse this sequence aloud twice before every chapter test so your pen follows a calm, disciplined structure from the very first sentence.`,
      ],
      table: {
        headers: ['Dimension', 'What Strong Students Recall', 'What Weak Answers Miss'],
        rows: [
          ['Opening Statement', `Starts cleanly with "${firstKeyTerm?.term ?? chapter.title}" and exact context`, 'Jumps randomly into examples without defining the topic'],
          ['Core Rule / Logic', primaryRule, 'Writes vague opinions without the underlying principle'],
          ['Supporting Evidence', firstExample ? firstExample.title : 'Specific NCERT textbook example / data', 'Gives generic claims with zero illustration'],
          ['Units / Mechanics', frame.mistake2Right, frame.mistake2Wrong],
          ['Conclusion / Check', 'Verifies answer against original prompt constraints', 'Stops abruptly without checking reasonableness'],
        ],
      },
      bullets: [
        `Future link & real careers using this topic: ${frame.careerLink}`,
        'Try converting every table row above into one self-made flashcard for rapid bus-ride revision.',
      ],
    },
    {
      id: `${chapter.id}-deep-method`,
      heading: frame.caseHeading,
      body: [
        `Top-scoring students apply a repeatable workflow whenever confronting unfamiliar numericals, extracts, or reasoning prompts from "${chapter.title}". Using this four-step discipline prevents panic during timed tests and guarantees maximum partial credit even on challenging questions.`,
        `Always keep in mind that this chapter directly informs ${frame.applicationRole}. Translating abstract exam wording into a concrete everyday picture is the single fastest way to unlock tricky competency-based prompts.`,
      ],
      table: {
        headers: ['Step', 'Action to Perform', 'Self-Check Question'],
        rows: [
          ['Step 1: Read & Extract', 'Underline every given value, keyword, condition, or clue in the prompt.', 'What exact output is the question demanding?'],
          ['Step 2: Recall Principle', `Link the prompt to the matching rule or concept from "${chapter.title}".`, 'Which definition, law, or textual moment governs this?'],
          ['Step 3: Execute Cleanly', 'Show every intermediate calculation, reason, or evidence point line by line.', 'Are units, grammar, labels, and signs 100% consistent?'],
          ['Step 4: Sanity Verify', 'Re-read your final answer against the original prompt and real-life sense.', 'Does the magnitude, tone, or conclusion stay logical?'],
        ],
      },
      bullets: [
        firstExample
          ? `Benchmark worked example to practise blind: ${firstExample.title} — ${firstExample.problem}`
          : `Benchmark task to practise blind: ${firstExercise?.question ?? chapter.summary}`,
        `Key verification rule: ${primaryRule}`,
      ],
    },
    {
      id: `${chapter.id}-deep-casestudy`,
      heading: `Competency Case Study & Extract-Based Practice`,
      body: [
        `Modern NCERT and CBSE assessments dedicate dedicated weightage to source-based and case-study questions. Read the scenario below carefully and compare your reasoning against the structured model breakdown.`,
        `Scenario: A Class ${classLevel} study group is preparing a practical project connecting "${chapter.title}" to ${frame.applicationRole}. While compiling their notes, one student claims that "${primaryRule}" is optional once you know the final answer, whereas a second student insists that every step, term, and supporting example builds directly from ${firstKeyTerm?.term ?? chapter.title}.`,
        `Analysis Question 1: Which student reflects the accurate NCERT reasoning standard, and why? Model Response: The second student is correct. In "${chapter.title}", understanding ${firstKeyTerm?.term ?? 'the core idea'} and justifying each step ensures conclusions remain accurate across unfamiliar contexts rather than fragile memorisation.`,
        `Analysis Question 2: Cite one worked demonstration from this chapter that proves the concept works reliably. Model Response: ${firstExercise ? `${firstExercise.question} -> ${firstExercise.solution}` : chapter.notes.overview}`,
      ],
      bullets: [
        `Key competency habit: always extract evidence directly from the given passage before pulling outside facts.`,
        `Keep each case-study sub-answer crisp (2-3 focused lines per 1- or 2-mark sub-question).`,
      ],
    },
    {
      id: `${chapter.id}-deep-mistakes`,
      heading: `Common Mistakes, Traps & Error Analysis`,
      body: [
        `Even well-prepared students routinely surrender 15-20% of marks in "${chapter.title}" due to avoidable rushing, missing labels, sign flips, or imprecise phrasing. Audit every row below against your own notebook corrections before every unit test.`,
        `Tip: Keep a tiny "Mistake Log" page at the back of your study notebook recording every question you miss in class quizzes — revisiting those 5-10 lines before finals boosts marks faster than re-reading easy topics twice.`,
      ],
      table: {
        headers: ['Common Student Mistake', 'Correct High-Scoring Approach', 'Why Marks Are Won/Lost'],
        rows: [
          [frame.mistake1Wrong, frame.mistake1Right, frame.mistake1Why],
          [frame.mistake2Wrong, frame.mistake2Right, frame.mistake2Why],
          [frame.mistake3Wrong, frame.mistake3Right, frame.mistake3Why],
          [
            'Reading only quiz options without checking the governing principle',
            `Explain why "${primaryRule}" holds true using one concrete example`,
            'Competency questions change wording to catch surface memorisation.',
          ],
          [
            'Leaving final answers unformatted or buried inside dense prose',
            'Leave spacing between points, number sub-answers, and highlight final results',
            'Clean structure lets evaluators verify every marking point instantly.',
          ],
        ],
      },
      bullets: [
        'Reserve the final 3-5 minutes of every examination solely for verifying units, signs, spellings, and unanswered sub-parts.',
        'If unsure about a 3- or 5-mark problem, write the known definition, formula, or given facts clearly to earn foundational credit.',
      ],
    },
    {
      id: `${chapter.id}-deep-drills`,
      heading: `Rapid Recall Drills: Fill-in-the-Blanks & True/False`,
      body: [
        `Use these ultra-fast active recall prompts to test instant memory of "${chapter.title}" without checking earlier sections. Cover each answer after the arrow until you say your guess aloud.`,
        `Part A — Fill in the Blanks:`,
        `1. The chapter "${chapter.title}" belongs to the official NCERT edition "${chapter.textbook.bookTitle}" -> Answer: Chapter ${chapter.number}.`,
        `2. The most essential foundational term introduced here is __________ -> Answer: ${firstKeyTerm?.term ?? chapter.title}.`,
        `3. Core guiding rule to remember: "__________" -> Answer: ${primaryRule}`,
        `4. One real-life domain where this chapter directly applies is __________ -> Answer: ${frame.applicationRole}.`,
        `Part B — True / False with Justification:`,
        `5. Statement: Understanding underlying concepts in "${chapter.title}" only matters for 1-mark MCQs. -> FALSE (conceptual clarity drives VSA, SA, LA, and case-study answers alike).`,
        `6. Statement: Clear units, terminology, or textual evidence strengthen marks across assessments. -> TRUE (${frame.rubricNote}).`,
      ],
      bullets: [
        'Aim to answer all 6 rapid prompts accurately in under 90 seconds before taking a graded mock test.',
        'If you hesitate on any blank, jump back to Section 3 (Terminology Matrix) and revise that row once.',
      ],
    },
    {
      id: `${chapter.id}-deep-blueprint`,
      heading: `Exam Blueprint, Question Types & Marking Strategy`,
      body: [
        `Match your writing length and structure to the exact marks allocated. Over-writing a 1-mark question wastes precious minutes needed later for 5-mark analytical questions, while under-writing a 5-mark question silently caps your score.`,
      ],
      table: {
        headers: ['Format', 'Marks', 'Target Length', 'Focus Inside This Chapter'],
        rows: [
          ['MCQ & Assertion-Reason', '1M each', 'Single option + logic check', frame.vsaFocus],
          ['Very Short Answer (VSA)', '1-2M', '1-2 crisp sentences (20-30 words)', `Recall of ${firstKeyTerm?.term ?? chapter.title} & key principle`],
          ['Short Answer (SA)', '3M', '3 structured bullets (50-70 words)', frame.saFocus],
          ['Case-Based / Source Question', '4M', '2-3 concise sub-part answers', 'Apply chapter concepts to unseen scenario'],
          ['Long Answer (LA)', '5M', '4-5 clear points/steps (100-120 words)', frame.laFocus],
        ],
      },
      bullets: [
        'For 1M MCQs: eliminate two obviously weak distractors first, then test the remaining pair carefully.',
        'For 3M and 5M responses: start each bullet with a crisp sub-label so graders spot every point immediately.',
        frame.rubricNote,
      ],
    },
    {
      id: `${chapter.id}-deep-pyq`,
      heading: `Important Exam Questions Bank (with Model Answers)`,
      body: [
        `Review how full-mark model answers read for recurring school and board-style questions from "${chapter.title}". Notice how each answer balances precision, brevity, and exact NCERT terminology.`,
        `Q1 [1M]: Define "${firstKeyTerm?.term ?? chapter.title}" clearly.\nModel Answer: ${firstKeyTerm?.definition ?? chapter.summary}`,
        `Q2 [2M]: State the core principle of "${chapter.title}" and illustrate it with one application.\nModel Answer: ${primaryRule} For example, this applies directly in ${frame.applicationRole}.`,
        firstExercise
          ? `Q3 [3M]: ${firstExercise.question}\nModel Answer: ${firstExercise.solution}`
          : `Q3 [3M]: Explain why step-by-step reasoning matters inside "${chapter.title}".\nModel Answer: ${frame.mistake1Why} Following "${frame.mistake1Right}" ensures complete accuracy and full credit.`,
        secondExercise && secondExercise !== firstExercise
          ? `Q4 [3M]: ${secondExercise.question}\nModel Answer: ${secondExercise.solution}`
          : `Q4 [3M]: Compare two common mistakes in "${chapter.title}" and give their exact fixes.\nModel Answer: (a) Instead of ${frame.mistake1Wrong.toLowerCase()}, ${frame.mistake1Right.toLowerCase()}. (b) Instead of ${frame.mistake2Wrong.toLowerCase()}, ${frame.mistake2Right.toLowerCase()}.`,
        `Q5 [5M]: Write a comprehensive structured revision note for "${chapter.title}" covering scope, principle, method, and real-world value.\nModel Answer:\n• Scope: ${chapter.summary}\n• Core Rule: ${primaryRule}\n• Stepwise Approach: ${frame.mnemonic}\n• Key Vocabulary: ${chapter.textbook.keyTerms.map((t) => t.term).join(', ')}\n• Real-World Value: Connects directly to ${frame.applicationRole} and careers such as ${frame.careerLink}`,
      ],
      bullets: [
        'Practise writing Q3 and Q5 completely from memory on ruled sheets while timing yourself (4 minutes for 3M, 7 minutes for 5M).',
        'Ask Parhai’s 1-on-1 AI Doubt Tutor for extra practice questions at any difficulty level.',
      ],
    },
    {
      id: `${chapter.id}-deep-mindsheet`,
      heading: `One-Page Pre-Exam Rapid Revision Mind-Sheet`,
      body: [
        `Bookmark this section or click Print / PDF to keep a clean night-before cheat sheet covering every high-yield fact from "${chapter.title}" on a single glanceable page.`,
      ],
      table: {
        headers: ['Revision Anchor', 'High-Yield Summary'],
        rows: [
          ['Class & Chapter', `Class ${classLevel} · Ch ${chapter.number}: ${chapter.title}`],
          ['NCERT Textbook', chapter.textbook.bookTitle],
          ['One-Line Essence', primaryRule],
          ['Key Formula / Focus', primaryFormula ? `${primaryFormula.label}: ${primaryFormula.expression}` : frame.toolLabel],
          ['Recall Hook', frame.mnemonic],
          ['Essential Terms', chapter.textbook.keyTerms.map((t) => t.term).join(' · ')],
          ['Future Career Link', frame.careerLink],
          ['Readiness Target', 'Score >= 85% on Quick Practice Check without notes'],
        ],
      },
      bullets: [
        'Teach this chapter aloud in 2 minutes to a classmate or parent — any stumbling sentence flags the exact section to review.',
        'Switch to the Textbook tab to open or download the full formatted NCERT PDF chapter anytime.',
        'Tap "Ask AI Doubt" in the top bar for instant 1-on-1 help on any step.',
      ],
    },
  ];

  // Keep Textbook data comprehensive too so the generated PDF Textbook is dense & multi-page!
  const deepTextbookAdditions: TextbookSection[] = [
    {
      number: `${chapter.number}.${existingTextbookSections.length + 1}`,
      heading: `Extended Theory, Context & Real-World Connections`,
      paragraphs: [
        `${chapter.notes.overview} Within ${chapter.textbook.bookTitle}, "${chapter.title}" builds crucial foundations required for upcoming chapters and higher classes.`,
        `When reading through every paragraph of a textbook chapter, practise summarising each idea aloud in your own words. Active synthesis outperforms passive re-reading and makes exam definitions natural instead of forced.`,
        `Real-world connection: ${frame.applicationRole}. Professionals across ${frame.careerLink.toLowerCase()} apply these exact foundational principles daily.`,
      ],
      example: firstExample
        ? undefined
        : {
            title: `Example ${chapter.number}.1 — Core Concept Application`,
            problem:
              firstExercise?.question ??
              `State and briefly illustrate the main principle of "${chapter.title}".`,
            solution: firstExercise?.solution ?? primaryRule,
          },
    },
    {
      number: `${chapter.number}.${existingTextbookSections.length + 2}`,
      heading: `Method Guide & Step-by-Step Verification`,
      paragraphs: [
        `Recall hook: ${frame.mnemonic}`,
        `Step 1 (Read & Extract): Underline every given value, keyword, condition, or clue inside the prompt before answering.`,
        `Step 2 (Link to Principle): Recall the matching rule or definition from "${chapter.title}" — ${primaryRule}`,
        `Step 3 (Present Cleanly): ${frame.rubricNote}`,
        `Step 4 (Check Reasonableness): ${frame.diagramHint}`,
      ],
    },
    {
      number: `${chapter.number}.${existingTextbookSections.length + 3}`,
      heading: `Common Misconceptions & Textbook Verification`,
      paragraphs: [
        `Mistake 1 — Avoid: ${frame.mistake1Wrong}. Fix: ${frame.mistake1Right}. (${frame.mistake1Why})`,
        `Mistake 2 — Avoid: ${frame.mistake2Wrong}. Fix: ${frame.mistake2Right}. (${frame.mistake2Why})`,
        `Mistake 3 — Avoid: ${frame.mistake3Wrong}. Fix: ${frame.mistake3Right}. (${frame.mistake3Why})`,
      ],
    },
    {
      number: `${chapter.number}.${existingTextbookSections.length + 4}`,
      heading: `Assessment Readiness & Chapter Review`,
      paragraphs: [
        `Verify readiness across all question tiers before moving to the next chapter: Objective / VSA (${frame.vsaFocus}), Short Answer (${frame.saFocus}), and Long / Case-Based Answer (${frame.laFocus}).`,
        `Ensure you can define every key term clearly, reproduce any central formula or relationship accurately, and answer at least 80% of the end-of-chapter exercises independently without viewing solutions first.`,
      ],
    },
  ];

  const extraExercises: TextbookExercise[] = [
    {
      question: `[VSA · 1 Mark] Define "${firstKeyTerm?.term ?? chapter.title}" clearly in one sentence.`,
      solution: firstKeyTerm?.definition ?? chapter.summary,
    },
    {
      question: `[SA · 2 Marks] State the central principle of "${chapter.title}" and explain why it matters.`,
      solution: `${primaryRule} Understanding this clearly helps solve reasoning and application questions without relying on guesswork.`,
    },
    {
      question: `[SA · 3 Marks] Identify two common mistakes students make in "${chapter.title}" and explain how to avoid each.`,
      solution: `1. ${frame.mistake1Wrong} — instead, ${frame.mistake1Right}. 2. ${frame.mistake2Wrong} — instead, ${frame.mistake2Right}.`,
    },
    {
      question: `[Case-Based · 4 Marks] Explain how "${chapter.title}" connects to ${frame.applicationRole} and name two fields where it is used.`,
      solution: `It underpins ${frame.applicationRole}. Examples of real-world fields include ${frame.careerLink}`,
    },
    {
      question: `[LA · 5 Marks] Write a structured overview of "${chapter.title}" covering its scope, key rule, worked example idea, and real-world use.`,
      solution: `Scope: ${chapter.summary} Key Rule: ${primaryRule}. Worked Application: ${firstExercise?.question ?? chapter.notes.overview} (${firstExercise?.solution ?? ''}). Real-world relevance: ${frame.applicationRole}.`,
    },
    {
      question: `[Competency / HOTS] How would you verify your answer to an unfamiliar exam problem from "${chapter.title}" in the final two minutes of a test?`,
      solution: `Follow the 4-step check (${frame.mnemonic}): confirm exact question requirement, verify the governing principle/formula, check all units/signs/grammar/terminology, and verify real-world reasonableness.`,
    },
  ];

  const extraQuiz: QuizQuestion[] = [
    {
      id: `${chapter.id}-deep-q1`,
      question: `Which habit prevents the MOST common mark loss while solving "${chapter.title}" questions?`,
      options: [
        frame.mistake1Right,
        frame.mistake1Wrong,
        'Skipping reading the question carefully',
        'Omitting key terms and units',
      ],
      correctIndex: 0,
      explanation: frame.mistake1Why,
    },
    {
      id: `${chapter.id}-deep-q2`,
      question: `Assertion (A): Mastering core terminology helps raise scores in "${chapter.title}". Reason (R): ${frame.mistake2Why}`,
      options: [
        'Both A and R are true, and R supports A',
        'A is true, R is false',
        'A is false, R is true',
        'Both A and R are false',
      ],
      correctIndex: 0,
      explanation: 'Precise terminology and units directly match NCERT marking expectations.',
    },
    {
      id: `${chapter.id}-deep-q3`,
      question: `In a 3- or 5-mark exam answer on "${chapter.title}", which layout earns the cleanest evaluation?`,
      options: [
        'One long unbroken paragraph without headings',
        'Structured points pairing principle, example/steps, and accurate terms',
        'Listing only a single word without explanation',
        'Writing unrelated textbook chapters',
      ],
      correctIndex: 1,
      explanation: frame.rubricNote,
    },
    {
      id: `${chapter.id}-deep-q4`,
      question: `Which real-world area connects directly to "${chapter.title}"?`,
      options: [
        frame.applicationRole.charAt(0).toUpperCase() + frame.applicationRole.slice(1),
        'None — it exists purely on paper',
        'Only unrelated ancient trivia',
        'Pure random guessing',
      ],
      correctIndex: 0,
      explanation: `Every NCERT chapter builds practical foundations in ${frame.applicationRole}.`,
    },
    {
      id: `${chapter.id}-deep-q5`,
      question: `Which recall sequence best captures the recommended approach for "${chapter.title}"?`,
      options: [
        frame.mnemonic,
        'Skip straight to the final guess without checking units or clues',
        'Memorise page numbers instead of definitions',
        'Ignore worked examples completely',
      ],
      correctIndex: 0,
      explanation: `Using ${frame.mnemonic} keeps answers structured, logical, and accurate under exam pressure.`,
    },
    {
      id: `${chapter.id}-deep-q6`,
      question: `If you finish a chapter test with 3 minutes left, what should you check first?`,
      options: [
        'Units, signs, spellings, key terms, and unanswered sub-parts',
        'Erase your working steps',
        'Close your notebook immediately without checking',
        'Change correct definitions into vague sentences',
      ],
      correctIndex: 0,
      explanation: 'A quick final audit routinely recovers 2-5 careless marks per test.',
    },
  ];

  const mergedQuiz = [...chapter.notes.quiz];
  for (const q of extraQuiz) {
    if (mergedQuiz.length >= 10) break;
    mergedQuiz.push(q);
  }

  const mergedExercises = [...chapter.textbook.exercises];
  for (const ex of extraExercises) {
    if (mergedExercises.length >= 10) break;
    mergedExercises.push(ex);
  }

  const mergedNoteSections = [...existingNoteSections, ...deepNoteAdditions];
  const mergedTextbookSections = [...existingTextbookSections, ...deepTextbookAdditions];

  return {
    ...chapter,
    readTimeMin: Math.max(chapter.readTimeMin, 35),
    textbookPages: `Textbook PDF · ${chapter.textbookPages}`,
    notes: {
      ...chapter.notes,
      sections: mergedNoteSections,
      examTips: [...chapter.notes.examTips, frame.rubricNote, frame.diagramHint, frame.mnemonic],
      quiz: mergedQuiz,
    },
    textbook: {
      ...chapter.textbook,
      sections: mergedTextbookSections,
      exercises: mergedExercises,
    },
  };
}
