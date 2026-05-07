  /* ================================================================
     SECTION 1 — DATA
     All subject/topic/question/flashcard/summary content lives here.
     Each subject is an object with: id, title, subtitle, emoji,
     topics[], flashcards{}, questions[]
  ================================================================ */

  /* ---------- SHARED HELPERS ---------- */
  const LETTERS = ['A', 'B', 'C', 'D'];

  /** Fisher-Yates shuffle — returns a new shuffled array */
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* ================================================================
     SUBJECT 1 — Understanding the Self (UTS)
  ================================================================ */
  const UTS = {
    id: 'uts',
    title: 'Understanding the Self',
    subtitle: 'Online identity, emotions, brain & learning',
    emoji: '🧠',

    topics: [
      {
        id: 'digital', week: 'WEEK 13', title: 'The Digital Self', color: 'blue',
        desc: 'Online identity, self-presentation, impression management, social profiles, and gender online.',
        sections: [
          { heading: 'What is the Digital Self?', subs: [
            { title: 'Definition', items: [
              "The digital self, also known as online identity, describes a person's representation of himself on the Internet.",
              "In different social media platforms, a person can construct a controlled projection that impacts how other people perceive him.",
              "The Internet adds a fourth domain to the social world — the online life — alongside family, school, and neighborhood.",
            ]},
            { title: 'Characteristics of the Digital Self (Zhao, 2005)', items: [
              'Oriented inward — focused on the individual\'s inner sense of self.',
              'Narrative in nature — it tells a story about the person.',
              'Retractable — it can be taken back or withdrawn.',
              'Multipliable — a person can create multiple versions of their self online.',
            ]},
            { title: 'Digital Self vs. Social Self', items: [
              "An individual's belief of how other people perceive him defines the social self.",
              'People create a social identity to achieve perceived belongingness to a certain group.',
              'The digital self is also about what is acceptable and impressive to others from whom a person wants approval.',
            ]},
          ]},
          { heading: 'Self-Presentation & Impression Management', subs: [
            { title: 'Self-Presentation', items: [
              'Self-presentation refers to the conscious or unconscious efforts to create, modify, or maintain an impression of oneself.',
              'Reasons: facilitates social interaction, enables attainment of rewards, helps construct a desired identity.',
            ]},
            { title: 'Impression Management', items: [
              'Involves controlling how others perceive you through choices in clothing, grooming, body language, and communication.',
              'Instrumental motive — to gain rewards and increase self-esteem.',
              'Expressive motive — to control one\'s personal behavior and identity.',
            ]},
            { title: 'Impression Management Strategies', items: [
              'Self-Promotion — actively showing competence.',
              'Ingratiation — trying to win approval of others.',
              'Exemplification — strategic self-sacrifice.',
              'Intimidation — showing authority, power, or the potential to punish.',
              'Supplication — exploiting weaknesses to receive help or benefit.',
            ]},
          ]},
          { heading: 'Impacts & Boundaries of the Online Self', subs: [
            { title: 'Effects on Identity Formation', items: [
              'The Internet highly affects how teenagers form their identities.',
              'App-dependent behavior — relying heavily on digital applications for daily functions.',
              'Digiphrenia — trying to exist in more than one incarnation of yourself at the same time (Douglas Rushkoff).',
            ]},
            { title: 'Private vs. Public Self', items: [
              'Private self — mental events unobservable to others or within close networks.',
              'Public self — behaviors open to observation of all people on the internet.',
              'Social profiles are digital representations of individuals capturing identity, interests, and activities.',
            ]},
            { title: 'Identity & Gender Online', items: [
              'Individual identity develops over the course of a person\'s life through personal characteristics.',
              'Social identity is based on group membership; the group is a source of pride and self-esteem.',
              "Stereotype — a fixed, over-generalized belief about a particular group (Cardwell, 2014).",
              "Disembodiment hypothesis — through the Internet, people do not need to conform to an assigned gender.",
            ]},
          ]},
        ],
      },
      {
        id: 'emotional', week: 'WEEK 14', title: 'The Emotional Self', color: 'purple',
        desc: 'Emotions vs. feelings, theories of emotion, the limbic system, and emotional intelligence.',
        sections: [
          { heading: 'Emotions and Feelings', subs: [
            { title: 'What is Emotion?', items: [
              "The term emotion originated from the French word emouvoir meaning 'to shake, to stir.'",
              'A strong mental or instinctive feeling involving bodily processes and mental states.',
              'Emotions are typically brief, intense, and involve physiological changes (heart rate, facial expressions, hormones).',
            ]},
            { title: "Goleman's 8 Basic Emotion Families", items: [
              'Fear (Safety) — anxiety, apprehension, nervousness, dread, terror.',
              'Anger (Justice) — fury, outrage, resentment, wrath, hostility.',
              'Sadness (Loss) — grief, sorrow, gloom, melancholy, depression.',
              'Enjoyment (Gain) — happiness, joy, contentment, bliss, pride, ecstasy.',
              'Love (Attraction) — acceptance, trust, kindness, devotion, adoration.',
              'Disgust (Repulsion) — contempt, disdain, scorn, abhorrence, revulsion.',
              'Surprise (Attention) — shock, astonishment, amazement, wonder.',
              'Shame (Self-control) — guilt, embarrassment, remorse, humiliation.',
            ]},
            { title: 'Emotions vs. Feelings', items: [
              'Emotions are intense but temporary; feelings are low-key but sustainable.',
              'Emotions establish initial attitude toward reality; feelings establish long-term attitude.',
              'Emotions alert to immediate dangers; feelings alert to anticipated dangers.',
            ]},
          ]},
          { heading: 'Major Theories of Emotion', subs: [
            { title: 'James-Lange Theory', items: [
              'Proposed by William James and Carl Lange.',
              'Emotions do not begin with conscious experience but are caused by bodily sensations.',
              'The body reacts first, then we interpret that as an emotion.',
            ]},
            { title: 'Cannon-Bard Theory', items: [
              'Proposed by Walter B. Cannon and Philip Bard; also known as the thalamic theory of emotion.',
              'Emotions occur when the thalamus sends a message to the brain in response to a stimulus.',
              'Both emotional experience and physiological arousal occur simultaneously.',
            ]},
            { title: 'Schachter-Singer Two-Factor Theory', items: [
              'Developed by Stanley Schachter and Jerome Singer in the 1960s.',
              'Two key components: physiological arousal and cognitive interpretation.',
              'Physiological arousal is the body\'s immediate response; cognitive interpretation labels it as a specific emotion.',
            ]},
          ]},
          { heading: 'The Brain & Emotional Intelligence', subs: [
            { title: 'The Limbic System', items: [
              'Located lateral to the thalamus, underneath the cerebral cortex, and above the brainstem.',
              'Referred to as the "emotion center" of the brain.',
              'Key structures: Amygdala (fear/pleasure), Hippocampus (memory), Thalamus (relay), Hypothalamus (ANS/endocrine), Fornix (connects hippocampus).',
            ]},
            { title: 'Emotional Intelligence', items: [
              'The ability to identify, assess, and manage one\'s own and others\' emotions.',
              'People with high EI understand their own emotions and perceive others\' emotions accurately.',
              'Emotional Hijacking — intense emotional reaction temporarily overrides rational thought.',
            ]},
          ]},
        ],
      },
      {
        id: 'managing', week: 'WEEK 15–17', title: 'Managing and Caring for the Self', color: 'green',
        desc: 'Brain structure, information processing model, metacognition, and study strategies.',
        sections: [
          { heading: 'The Brain and Learning', subs: [
            { title: 'Brain Lobes (Exterior)', items: [
              'Frontal Lobes — rational and executive control center; planning, thinking, problem solving, personality.',
              'Temporal Lobes — sound and visual recognition, long-term memory; left temporal houses speech center.',
              'Occipital Lobes — recognizing and interpreting visual information.',
              'Parietal Lobes — process sensory info from the body; spatial orientation.',
            ]},
            { title: 'Interior Brain Structures', items: [
              'Brain Stem — monitors vital functions (heartbeat, respiration, temperature, digestion); houses the RAS.',
              'Hippocampus — consolidates learning; converts working memory to long-term storage.',
              'Amygdala — from Greek for "almond"; mainly regulates emotions, especially fear.',
              'Cerebrum — largest area (80% of brain weight); controls thinking, memory, speech, muscular movements.',
              'Cerebellum — coordinates movements; important for complex motor tasks.',
              'Glial cells — hold neurons together and filter harmful substances out of neurons.',
            ]},
          ]},
          { heading: 'Information Processing Model', subs: [
            { title: 'Stages of Processing (Robert Stahl, early 1980s)', items: [
              'Input — information detected by the five senses; enters the brain as electrical impulses.',
              'Sensory Register — holds sensory info briefly; brain screens for importance.',
              'Immediate Memory (STM) — holds data for up to about 30 seconds.',
              'Working Memory — where conscious processing occurs; limited capacity; workspace for ideas.',
              'Long-Term Memory — lasts for years or a lifetime. Types: explicit, episodic, and implicit memories.',
            ]},
            { title: 'Left and Right Hemisphere', items: [
              'Left — language comprehension, speech production, logical thinking, sequencing, math and science.',
              'Right — spatial and musical abilities, visual processing, creativity and imagination, emotional processing.',
              'Myth: People are either left-brained or right-brained. Fact: Most functions involve both hemispheres.',
            ]},
          ]},
          { heading: 'Metacognition and Study Strategies', subs: [
            { title: 'What is Metacognition?', items: [
              "From Greek 'meta' (beyond) — awareness and regulation of one's own thinking and learning.",
              'Metacognitive Knowledge types: Declarative (about oneself), Procedural (how to use strategies), Conditional (when/why).',
            ]},
            { title: 'Metacognitive Strategies & Classroom Tools', items: [
              'Think Aloud — verbalizing thoughts and decision-making while performing a task.',
              'Concept Maps — visual tools that represent relationships between ideas (hierarchical, spider, flowchart).',
              'Ticket-Out-The-Door — students write responses to questions during last minutes of class.',
              'One-Minute Paper — most important thing learned + what was understood the least.',
              'Muddiest Point — students describe what they didn\'t understand.',
            ]},
          ]},
        ],
      },
    ],

    flashcards: {
      digital: [
        { term: 'Digital Self',         def: "A person's representation of himself on the Internet; also known as online identity." },
        { term: 'Retractable',          def: 'A characteristic of the digital self (Zhao, 2005): it can be taken back or withdrawn.' },
        { term: 'Multipliable',         def: 'A characteristic of the digital self (Zhao, 2005): a person can create multiple online versions of themselves.' },
        { term: 'Social Self',          def: "Defined by an individual's belief of how other people perceive him; motivates creation of a social identity." },
        { term: 'Self-Presentation',    def: 'The conscious or unconscious efforts an individual makes to create, modify, or maintain an impression of himself.' },
        { term: 'Impression Management', def: 'Controlling or influencing how others perceive you through clothing, grooming, body language, and communication.' },
        { term: 'Instrumental Motive',  def: 'An impression management motive aimed at gaining rewards and increasing self-esteem.' },
        { term: 'Expressive Motive',    def: "An impression management motive involving attempts to control one's personal behavior and identity." },
        { term: 'Self-Promotion',       def: 'Impression management strategy where a person actively shows off competence.' },
        { term: 'Ingratiation',         def: 'Impression management strategy of trying to win approval or acceptance of others.' },
        { term: 'Exemplification',      def: "Impression management strategy described as 'strategic self-sacrifice.'" },
        { term: 'Intimidation',         def: 'Impression management strategy of showing off authority, power, or potential to punish.' },
        { term: 'Supplication',         def: "Impression management strategy of exploiting one's weaknesses to receive help or benefit." },
        { term: 'Digiphrenia',          def: 'Trying to exist in more than one incarnation of yourself at the same time (Douglas Rushkoff).' },
        { term: 'App-Dependent Behavior', def: 'Relying heavily on digital applications for communication, productivity, and entertainment.' },
        { term: 'Disembodiment Hypothesis', def: 'Through the Internet, individuals allow the mind to engage in social activities while the body is static.' },
        { term: 'Social Identity',      def: "A person's sense of who they are based on group membership; the group is a source of pride and self-esteem." },
        { term: 'Stereotype',           def: 'A fixed, over-generalized belief about a particular group or class of people (Cardwell, 2014).' },
        { term: 'Gender (Butler)',       def: 'A product of discourse, interactions, and social processes — not just biological.' },
      ],
      emotional: [
        { term: 'emouvoir',             def: "French origin of the word 'emotion,' meaning 'to shake, to stir.'" },
        { term: 'Physiological Arousal', def: 'Component of emotion involving the brain, nervous system, and secretion of hormones.' },
        { term: 'Fear (Goleman)',        def: 'Basic emotion family associated with Safety — includes anxiety, apprehension, nervousness, dread, terror.' },
        { term: 'Anger (Goleman)',       def: 'Basic emotion family associated with Justice — includes fury, outrage, resentment, wrath, hostility.' },
        { term: 'Sadness (Goleman)',     def: 'Basic emotion family associated with Loss — includes grief, sorrow, melancholy, despair, depression.' },
        { term: 'Enjoyment (Goleman)',   def: 'Basic emotion family associated with Gain — includes happiness, joy, contentment, bliss, pride, ecstasy.' },
        { term: 'Disgust (Goleman)',     def: 'Basic emotion family associated with Repulsion — includes contempt, disdain, scorn, abhorrence, revulsion.' },
        { term: 'Shame (Goleman)',       def: 'Basic emotion family associated with Self-control — includes guilt, embarrassment, remorse, humiliation.' },
        { term: 'James-Lange Theory',    def: 'Emotions do not begin with conscious experience but are caused by bodily sensations — the body reacts first.' },
        { term: 'Cannon-Bard Theory',    def: 'Also known as the thalamic theory; emotions occur when the thalamus sends a message to the brain in response to a stimulus.' },
        { term: 'Schachter-Singer Theory', def: 'Emotions consist of two components: physiological arousal and cognitive interpretation. Developed in the 1960s.' },
        { term: 'Limbic System',         def: 'Located beneath the cerebral cortex; referred to as the "emotion center" of the brain.' },
        { term: 'Amygdala',             def: 'Central component of the limbic system; processes emotions particularly fear and pleasure; key for emotional memories.' },
        { term: 'Hippocampus',          def: 'Primarily linked to memory formation; contributes to emotional regulation by interacting with the amygdala.' },
        { term: 'Thalamus',             def: 'Relays sensory information (including emotional stimuli) to different parts of the brain.' },
        { term: 'Hypothalamus',         def: 'Key regulator of the autonomic nervous system and endocrine system; orchestrates physiological responses to emotions.' },
        { term: 'Fornix',               def: 'A fiber bundle connecting the hippocampus to other limbic structures.' },
        { term: 'Emotional Hijacking',   def: 'A phenomenon where an intense emotional reaction temporarily overwhelms and overrides rational thought.' },
        { term: 'Emotional Intelligence', def: "The ability to identify, assess, and manage one's own emotions as well as the emotions of other people." },
      ],
      managing: [
        { term: 'Frontal Lobes',  def: 'Also called the rational and executive control center; responsible for planning, thinking, problem solving, and personality.' },
        { term: 'Temporal Lobes', def: 'Responsible for sound and visual recognition, some long-term memory; left temporal lobe houses the speech center.' },
        { term: 'Occipital Lobes', def: 'Used for recognizing and interpreting visual information.' },
        { term: 'Parietal Lobes', def: 'Process sensory information from various parts of the body; help with spatial orientation.' },
        { term: 'Brain Stem',     def: 'Monitors vital functions (heartbeat, respiration, temperature, digestion); houses the RAS responsible for alertness.' },
        { term: 'Cerebrum',       def: 'The largest area of the brain (80% of brain weight); controls thinking, memory, speech, and muscular movements.' },
        { term: 'Cerebellum',     def: 'Coordinates movements; monitors impulses from nerve endings in muscles; important for complex motor tasks.' },
        { term: 'Glial Cells',    def: 'Brain cells that hold neurons together and act as filters to keep harmful substances out of neurons.' },
        { term: 'Information Processing Model', def: 'Developed by Robert Stahl in the early 1980s; describes how the brain processes information.' },
        { term: 'Sensory Register', def: 'Holds sensory information for a very brief time while the brain screens it for importance.' },
        { term: 'Working Memory', def: 'Temporary memory where conscious processing occurs; limited capacity; a workspace for building and reworking ideas.' },
        { term: 'Left Hemisphere', def: 'Controls language comprehension, speech production, logical thinking, sequencing, math and science.' },
        { term: 'Right Hemisphere', def: 'Controls spatial and musical abilities, visual processing, holistic processing, creativity, imagination, and emotional processing.' },
        { term: 'Metacognition',  def: "From Greek 'meta' (beyond); awareness and regulation of one's own thinking and learning." },
        { term: 'Declarative Knowledge', def: 'Metacognitive knowledge about oneself, tasks, and strategies.' },
        { term: 'Procedural Knowledge', def: 'Metacognitive knowledge about how to use specific strategies to perform cognitive tasks.' },
        { term: 'Conditional Knowledge', def: 'Metacognitive knowledge about when and why to use particular strategies.' },
        { term: 'Think Aloud',    def: "A metacognitive strategy involving verbalizing one's thoughts and decision-making processes while performing a task." },
        { term: 'Concept Maps',   def: 'Organization tools that visually represent relationships between ideas (hierarchical, spider, or flowchart).' },
        { term: 'One-Minute Paper', def: 'Assessment where students write the most important thing they learned and what they understood the least.' },
      ],
    },

    questions: [
      /* ── WEEK 13 — THE DIGITAL SELF (items 1–18) ── */
      { id:1,  topic:'digital',   q:'The digital self is also known as _____.', choices:['Virtual identity','Online identity','Social persona','Digital persona'], answer:1 },
      { id:2,  topic:'digital',   q:'Before the Internet, the social world in a western-influenced society consisted of which domains?', choices:['Family, School, and Online life','Family, School, and Neighborhood','School, Neighborhood, and Workplace','Family, Workplace, and Community'], answer:1 },
      { id:3,  topic:'digital',   q:'According to Zhao (2005), which characteristic of the digital self refers to its ability to be withdrawn or taken back?', choices:['Oriented inward','Narrative in nature','Retractable','Multipliable'], answer:2 },
      { id:4,  topic:'digital',   q:'The digital self is described as _____ in nature, meaning it tells a story about a person.', choices:['Retractable','Narrative','Oriented inward','Multipliable'], answer:1 },
      { id:5,  topic:'digital',   q:"An individual's belief about how other people perceive him defines the _____.", choices:['Digital self','Individual identity','Social self','Public self'], answer:2 },
      { id:6,  topic:'digital',   q:'Self-presentation behavior refers to the _____ efforts an individual makes to create, modify, or maintain an impression of himself.', choices:['Involuntary and automatic','Conscious or unconscious','Physical and verbal','Strategic and aggressive'], answer:1 },
      { id:7,  topic:'digital',   q:'Which impression management strategy involves a person actively showing off their competence?', choices:['Ingratiation','Exemplification','Self-Promotion','Supplication'], answer:2 },
      { id:8,  topic:'digital',   q:"Which impression management strategy is described as 'strategic self-sacrifice'?", choices:['Supplication','Ingratiation','Intimidation','Exemplification'], answer:3 },
      { id:9,  topic:'digital',   q:'A person who exploits their weaknesses or shortcomings to receive help is using which strategy?', choices:['Intimidation','Supplication','Ingratiation','Self-Promotion'], answer:1 },
      { id:10, topic:'digital',   q:"The term 'digiphrenia' describes ___.", choices:['Addiction to mobile applications','The experience of trying to exist in more than one incarnation of yourself at the same time','The loss of real-world identity','Fear of digital technology'], answer:1 },
      { id:11, topic:'digital',   q:'App-dependent behavior refers to _____.', choices:['Creating multiple social media accounts','Relying heavily on digital applications for communication, productivity, and entertainment','Sharing personal information online','Managing one\'s digital identity'], answer:1 },
      { id:12, topic:'digital',   q:'The disembodiment hypothesis suggests that through the Internet, individuals _____.', choices:['Must conform to assigned gender roles','Are able to allow the mind to engage in social activities while the body is static','Lose their sense of identity','Become more aware of physical appearance'], answer:1 },
      { id:13, topic:'digital',   q:'Which of the following is an advantage of a public online profile?', choices:['Protection from scammers','Control over viewers','Facilitates open communication','Very limited network'], answer:2 },
      { id:14, topic:'digital',   q:'Which of the following is a disadvantage of a private online profile?', choices:['Increases the risk of fraud','Very limited network','Open to negative comments','Potential for virus attacks'], answer:1 },
      { id:15, topic:'digital',   q:'Individual identity _____.', choices:['Is based on group membership','Is created through similarities with others','Develops over the course of a person\'s life','Emphasizes group pride and self-esteem'], answer:2 },
      { id:16, topic:'digital',   q:'Social identity is based on _____.', choices:['Personal characteristics that differ from others','Group membership','Individual experiences','Online persona'], answer:1 },
      { id:17, topic:'digital',   q:'According to Judith Butler, gender is a product of _____.', choices:['Biological makeup','Discourse, interactions, and social processes','Online identity','Cultural traditions'], answer:1 },
      { id:18, topic:'digital',   q:'The instrumental motive for impression management aims to _____.', choices:["Control one's personal behavior and identity","Gain rewards and increase one's self-esteem",'Build social connections',"Develop one's digital self"], answer:1 },
      /* ── WEEK 14 — THE EMOTIONAL SELF (items 19–40) ── */
      { id:19, topic:'emotional', q:"The term 'emotion' originated from the French word ___.", choices:['emouvoir','emoter','empathie','emotionar'], answer:0 },
      { id:20, topic:'emotional', q:'According to Daniel Goleman, how many basic families of emotions are there?', choices:['Six','Seven','Eight','Ten'], answer:2 },
      { id:21, topic:'emotional', q:"Which basic emotion family is associated with 'Safety'?", choices:['Anger','Sadness','Fear','Shame'], answer:2 },
      { id:22, topic:'emotional', q:"Which basic emotion family is associated with 'Justice'?", choices:['Fear','Anger','Disgust','Shame'], answer:1 },
      { id:23, topic:'emotional', q:"Which basic emotion family is associated with 'Repulsion'?", choices:['Anger','Shame','Surprise','Disgust'], answer:3 },
      { id:24, topic:'emotional', q:'Which of the following belongs to the Enjoyment (Gain) family of emotions?', choices:['Grief','Guilt','Joy','Anxiety'], answer:2 },
      { id:25, topic:'emotional', q:'Which component of emotions involves the brain, nervous system, and secretion of hormones?', choices:['Cognitive processes','Behavioral reactions','Physiological arousal','Subjective feelings'], answer:2 },
      { id:26, topic:'emotional', q:'The James-Lange Theory states that emotions _____.', choices:['Are caused by the thalamus sending signals to the brain','Do not begin with conscious experience but are caused by bodily sensations','Are made up of physiological arousal and cognitive interpretation','Are produced simultaneously with physical reactions'], answer:1 },
      { id:27, topic:'emotional', q:'The Cannon-Bard Theory is also known as the _____.', choices:['Two-factor theory','Thalamic theory of emotion','Cognitive appraisal theory','Bodily sensation theory'], answer:1 },
      { id:28, topic:'emotional', q:'According to the Cannon-Bard Theory, emotions occur when _____.', choices:['The body reacts first before the mind','The thalamus sends a message to the brain in response to a stimulus','Cognitive interpretation labels physiological arousal','The amygdala triggers a fear response'], answer:1 },
      { id:29, topic:'emotional', q:'The Schachter-Singer Two-Factor Theory was developed in the _____.', choices:['1940s','1950s','1960s','1970s'], answer:2 },
      { id:30, topic:'emotional', q:'The Schachter-Singer Two-Factor Theory states that emotions consist of _____.', choices:['Fear and pleasure','The brain and nervous system','Physiological arousal and cognitive interpretation','Subjective feelings and behavioral reactions'], answer:2 },
      { id:31, topic:'emotional', q:'The limbic system is referred to as the _____ of the brain.', choices:['Rational center','Emotion center','Memory center','Motor center'], answer:1 },
      { id:32, topic:'emotional', q:'Which brain structure is primarily associated with processing emotions, particularly fear and pleasure?', choices:['Hippocampus','Thalamus','Amygdala','Hypothalamus'], answer:2 },
      { id:33, topic:'emotional', q:'The hippocampus is primarily linked to _____.', choices:['Emotional processing','Hormone regulation','Memory formation','Sensory relay'], answer:2 },
      { id:34, topic:'emotional', q:'The thalamus functions to _____.', choices:['Regulate hormones','Relay sensory information to different parts of the brain','Coordinate body movements','Store long-term memories'], answer:1 },
      { id:35, topic:'emotional', q:'The hypothalamus is a key regulator of _____.', choices:['Long-term memory','The autonomic nervous system and endocrine system','Sensory information relay','Emotional memories'], answer:1 },
      { id:36, topic:'emotional', q:'Emotional hijacking is defined as _____.', choices:['A strategy for managing emotions','A phenomenon where intense emotional reaction temporarily overrides rational thought','The ability to identify others\' emotions','A type of impression management'], answer:1 },
      { id:37, topic:'emotional', q:'Emotional intelligence refers to _____.', choices:['The ability to memorize facts quickly','The ability to identify, assess, and manage one\'s own and others\' emotions','Intelligence measured by IQ tests','The ability to suppress emotions'], answer:1 },
      { id:38, topic:'emotional', q:'Which characteristic states that as emotional intensity increases, logical thinking decreases?', choices:['Emotions are associated with behavioral characteristics','Emotions leave an after feeling called \'mood\'','Emotions and logical thinking have an inverse relationship','Emotions are closely related to biological needs'], answer:2 },
      { id:39, topic:'emotional', q:'Compared to emotions, feelings are _____.', choices:['More intense and short-lived','More enduring and significant','Caused by bodily sensations','Identical to emotions in duration'], answer:1 },
      { id:40, topic:'emotional', q:'The fornix is a fiber bundle that connects _____.', choices:['The amygdala to the prefrontal cortex','The hippocampus to other limbic structures','The thalamus to the hypothalamus','The limbic system to the brainstem'], answer:1 },
      /* ── WEEK 15-17 — MANAGING THE SELF (items 41–70) ── */
      { id:41, topic:'managing',  q:'The frontal lobe is also known as the _____.', choices:['Sensory and motor control center','Rational and executive control center','Speech and language center','Visual processing center'], answer:1 },
      { id:42, topic:'managing',  q:'Which lobe is responsible for sound and visual recognition and some parts of long-term memory?', choices:['Frontal lobe','Parietal lobe','Occipital lobe','Temporal lobe'], answer:3 },
      { id:43, topic:'managing',  q:'The occipital lobe is primarily used for _____.', choices:['Processing sensory information from body parts','Sound recognition','Recognizing and interpreting visual information','Planning and thinking'], answer:2 },
      { id:44, topic:'managing',  q:'The parietal lobe _____.', choices:['Controls speech production','Processes sensory information from various parts of the body and helps with spatial orientation','Is responsible for visual processing','Monitors vital body functions'], answer:1 },
      { id:45, topic:'managing',  q:'Which part of the brain monitors vital body functions like heartbeat, respiration, and digestion?', choices:['Cerebellum','Limbic system','Brain stem','Hypothalamus'], answer:2 },
      { id:46, topic:'managing',  q:'The Information Processing Model was developed by _____.', choices:['Daniel Goleman','Robert Stahl','William James','Robert Sternberg'], answer:1 },
      { id:47, topic:'managing',  q:'The Information Processing Model was developed during the _____.', choices:['Early 1960s','Early 1970s','Early 1980s','Early 1990s'], answer:2 },
      { id:48, topic:'managing',  q:'In the Information Processing Model, what holds sensory information for a very brief time?', choices:['Working memory','Long-term memory','Sensory register','Immediate memory'], answer:2 },
      { id:49, topic:'managing',  q:'Immediate memory is also known as _____.', choices:['Long-term memory','Working memory','Sensory register','Short-term memory'], answer:3 },
      { id:50, topic:'managing',  q:'Working memory is where _____ occurs.', choices:['Unconscious storage','Conscious processing','Sensory detection','Hormonal regulation'], answer:1 },
      { id:51, topic:'managing',  q:'Immediate memory (short-term memory) holds data for up to about _____.', choices:['5 seconds','15 seconds','30 seconds','60 seconds'], answer:2 },
      { id:52, topic:'managing',  q:'Which of the following is a type of long-term memory?', choices:['Sensory memory','Working memory','Episodic memory','Immediate memory'], answer:2 },
      { id:53, topic:'managing',  q:'The left hemisphere of the brain is responsible for _____.', choices:['Spatial and musical abilities','Holistic processing','Language comprehension and logical thinking','Creativity and imagination'], answer:2 },
      { id:54, topic:'managing',  q:'Which hemisphere handles spatial and musical abilities, visual processing, and creativity?', choices:['Left hemisphere','Right hemisphere','Both hemispheres equally','The brainstem'], answer:1 },
      { id:55, topic:'managing',  q:"What is the common myth about the brain's hemispheres?", choices:['Both hemispheres contribute to cognitive tasks','People are either left-brained or right-brained','The left hemisphere controls language','The right hemisphere handles creativity'], answer:1 },
      { id:56, topic:'managing',  q:"The word 'metacognition' comes from the Greek word 'meta' meaning ___.", choices:['Mind','Beyond or transcending','Knowledge','Learning'], answer:1 },
      { id:57, topic:'managing',  q:'Metacognition refers to _____.', choices:['The ability to process information quickly',"Awareness, understanding, and regulation of one's own thinking and learning",'Emotional intelligence','The study of brain structures'], answer:1 },
      { id:58, topic:'managing',  q:'Which type of metacognitive knowledge refers to knowing about oneself, tasks, and strategies?', choices:['Procedural knowledge','Conditional knowledge','Declarative knowledge','Strategic knowledge'], answer:2 },
      { id:59, topic:'managing',  q:'Procedural knowledge involves _____.', choices:['Knowledge about when and why to use strategies','Knowledge about oneself and tasks','Knowledge about how to use specific strategies to perform cognitive tasks','Knowledge about emotions'], answer:2 },
      { id:60, topic:'managing',  q:'Conditional knowledge is the knowledge about _____.', choices:['How to perform cognitive tasks','When and why to use particular strategies',"One's own emotions",'Brain structures'], answer:1 },
      { id:61, topic:'managing',  q:"The 'Think Aloud' metacognitive strategy involves ___.", choices:['Reviewing notes silently',"Verbalizing one's thoughts, actions, and decision-making processes while performing a task",'Drawing concept maps','Writing a one-minute paper'], answer:1 },
      { id:62, topic:'managing',  q:'Concept maps are best described as _____.', choices:['Study schedules','Organization tools that visually represent relationships between ideas, images, or words','Written summaries of lessons','Test-taking strategies'], answer:1 },
      { id:63, topic:'managing',  q:"Which classroom assessment tool asks students to write about the most important thing they learned and what they understood the least?", choices:['Ticket-Out-The-Door','Muddiest Point','One-Minute Paper','Memory Matrix'], answer:2 },
      { id:64, topic:'managing',  q:"The 'Ticket-Out-The-Door' assessment is conducted ___.", choices:['At the beginning of class','During the middle of class','During the last few minutes of class','As homework'], answer:2 },
      { id:65, topic:'managing',  q:'The cerebellum _____.', choices:['Consolidates long-term memories','Coordinates movements and monitors impulses from nerve endings in the muscles','Regulates hormones','Processes emotional stimuli'], answer:1 },
      { id:66, topic:'managing',  q:"The word 'amygdala' comes from a Greek word meaning ___.", choices:['Fear','Brain','Almond','Emotion'], answer:2 },
      { id:67, topic:'managing',  q:"The cerebrum comprises _____ of the brain's weight.", choices:['50%','60%','70%','80%'], answer:3 },
      { id:68, topic:'managing',  q:'The reticular activating system (RAS) is responsible for _____.', choices:['Motor coordination',"The brain's alertness",'Memory consolidation','Hormonal regulation'], answer:1 },
      { id:69, topic:'managing',  q:'Glial cells function to _____.', choices:['Transmit electrical impulses throughout the brain','Hold neurons together and filter harmful substances out of neurons','Store long-term memories','Regulate hormones'], answer:1 },
      { id:70, topic:'managing',  q:'Self-assessment of self-regulated learning skills enables learners to _____.', choices:['Memorize more information quickly','Reflect on learning habits, identify strengths and weaknesses, and set realistic goals','Avoid difficult subjects','Improve physical health'], answer:1 },
    ],
  };

  /* ================================================================
     SUBJECT 2 — Information Assurance & Security (IAS)
  ================================================================ */
  const IAS = {
    id: 'ias',
    title: 'Information Assurance & Security',
    subtitle: 'Cryptography, security maintenance, and IAS personnel',
    emoji: '🔐',

    topics: [
      {
        id: 'crypto', week: 'WEEK 10', title: 'Cryptography', color: 'blue',
        desc: 'Cipher methods, hash functions, symmetric & asymmetric encryption, PKI, and secure protocols.',
        sections: [
          { heading: 'Foundations of Cryptology', subs: [
            { title: 'Key Definitions', items: [
              'Cryptology is the science of encryption; it encompasses cryptography and cryptanalysis.',
              'Cryptography involves making and using codes to secure messages.',
              'Cryptanalysis involves cracking or breaking encrypted messages back into their unencrypted origins.',
              'All popular web browsers use built-in encryption features for secure e-commerce applications.',
            ]},
            { title: 'Cipher Methods Overview', items: [
              'Bit stream cipher: Each plaintext bit is transformed into a cipher bit one bit at a time.',
              'Block cipher: Message is divided into blocks (e.g., 8-bit or 16-bit blocks), and each block is transformed using an algorithm and key.',
            ]},
          ]},
          { heading: 'Cipher Types', subs: [
            { title: 'Substitution Ciphers', items: [
              'Caesar cipher (shift cipher): Each letter is shifted a certain number of positions down the alphabet. Example with shift of 3: HELLO → KHOOR.',
              'Monoalphabetic substitution: Uses a single substitution table as the key.',
              'Polyalphabetic substitution: Uses multiple substitution alphabets.',
              'Vigenère cipher: Advanced polyalphabetic cipher; uses 26 distinct cipher alphabets; a keyword determines the substitution alphabets.',
              'Pigpen cipher: A geometric simple substitution cipher that exchanges letters for symbols that are fragments of a grid.',
            ]},
            { title: 'Transposition & Special Ciphers', items: [
              'Transposition cipher: Rearranges values within a block to create ciphertext.',
              'Scytale cipher: An ancient transposition cipher where text is written on a strip wrapped around a rod.',
              'XOR (Exclusive OR): If two bits are identical, result is binary 0; if not identical, result is binary 1.',
              'Vernam cipher: Developed at AT&T Bell Labs; uses a set of characters once per encryption process (one-time pad concept).',
            ]},
            { title: 'Hash Functions', items: [
              'Mathematical algorithms used to confirm specific message identity and that no content has changed.',
              'MD5: Output length 128 bits; now considered cryptographically broken due to collision attack vulnerabilities.',
              'SHA-1: Output length 160 bits; considered insecure.',
              'SHA-2: Output can be 224, 256, 384, or 512 bits; widely used in modern cryptography and digital certificates.',
              'SHA-3: Latest SHA family member; based on the Keccak algorithm.',
              'BLAKE2: Faster than MD5 and SHA-2 while still secure.',
            ]},
          ]},
          { heading: 'Symmetric & Asymmetric Encryption', subs: [
            { title: 'Symmetric Encryption (Private-Key)', items: [
              'Requires the same secret key to encipher and decipher the message.',
              'DES (Data Encryption Standard): 64-bit block size; 56-bit key; adopted by NIST in 1976.',
              'Triple DES (3DES): Created to provide security far beyond DES.',
              'AES (Advanced Encryption Standard): Developed to replace both DES and 3DES.',
            ]},
            { title: 'Asymmetric Encryption (Public-Key)', items: [
              'Uses two different but related keys. Either key can encrypt or decrypt a message.',
              'RSA algorithm was the first public-key encryption algorithm developed and published for commercial use.',
              'Hybrid systems combine symmetric and asymmetric encryption (e.g., Diffie-Hellman Key Exchange).',
            ]},
          ]},
          { heading: 'PKI, Digital Signatures & Protocols', subs: [
            { title: 'Public Key Infrastructure (PKI)', items: [
              'An integrated system enabling secure communication.',
              'PKI protects through: Authentication, Integrity, Privacy, Authorization, and Nonrepudiation.',
              'Typical PKI includes: Certificate Authority (CA), Registration Authority (RA), certificate directories, protocols, and policies.',
              'Nonrepudiation: Process that verifies the message was sent by the sender and thus cannot be refuted.',
            ]},
            { title: 'Steganography', items: [
              'Known as the "art of secret writing"; has been used for centuries.',
              'Most popular modern version hides information within files that contain digital pictures or other images.',
            ]},
            { title: 'Secure Communication Protocols', items: [
              'SSL (Secure Sockets Layer): Uses public key encryption to secure a channel over the public Internet.',
              'PGP (Pretty Good Privacy): Designed in 1991 by Phil Zimmermann; provides 6 services: authentication, encryption, compression, e-mail compatibility, segmentation, key management.',
              'WEP (Wired Equivalent Privacy): Early attempt to provide security with the 802.11 network protocol.',
              'WPA and WPA2: Created to resolve issues with WEP.',
              'IPSec: Open-source protocol framework for security within the TCP/IP family.',
              'SET (Secure Electronic Transactions): Developed by MasterCard and VISA in 1997; uses DES to encrypt credit card information.',
            ]},
          ]},
        ],
      },
      {
        id: 'maintenance', week: 'WEEK 14', title: 'Security Maintenance & Administration', color: 'purple',
        desc: 'Security maintenance roles, administration functions, incident response, and security governance.',
        sections: [
          { heading: 'Maintenance vs. Administration', subs: [
            { title: 'Key Definitions', items: [
              'Information Security Maintenance: Ongoing actions, monitoring, and updates necessary to preserve the confidentiality, integrity, and availability of an organization\'s digital assets.',
              'Information Security Administration: Management and oversight of security policies, procedures, and practices within an organization.',
            ]},
          ]},
          { heading: 'Information Security Maintenance Activities', subs: [
            { title: 'Core Maintenance Tasks', items: [
              'Patch Management: Identifying, acquiring, testing, and applying updates ("patches") to software and OS to address known vulnerabilities.',
              'Antivirus Management: Overseeing and maintaining antivirus software within the organization\'s IT infrastructure.',
              'Firewall Maintenance: Managing the barrier between trusted internal networks and untrusted external networks.',
              'Data Backup and Recovery: Strategies to protect and restore digital data in case of loss, hardware failures, human errors, or catastrophic events.',
              'Security Policy Enforcement: Implementation of predefined rules to ensure compliance with security policies and standards.',
            ]},
            { title: 'Monitoring & Response Tasks', items: [
              'Network and Log Monitoring: Continuous process of observing and analyzing data traffic, system performance, and device status.',
              'Vulnerability Scanning: Proactive process of systematically identifying and assessing potential weaknesses within a system, network, or application.',
              'Incident Response: Structured approach taken by organizations to manage and address security incidents.',
              'User Account Management: Creating, modifying, and maintaining user accounts — includes registration, granting/revoking access, and password management.',
              'Security Awareness Training: Organized educational process aimed at informing individuals about information security.',
            ]},
          ]},
          { heading: 'Information Security Administration', subs: [
            { title: 'Core Administrative Functions', items: [
              'CISO: Senior executive responsible for the overall security posture; oversees the entire information security program.',
              'Risk Assessment and Management: Identifying, evaluating, and mitigating potential risks to information assets.',
              'Compliance Management: Systematic approach to ensure adherence to relevant laws, regulations, industry standards, and internal policies.',
              'Access Control: Systematic process of defining and regulating what resources or data individuals can access.',
              'Identity Management: Creation, maintenance, and validation of user identities.',
              'SIEM (Security Information and Event Management): Provides real-time analysis of security alerts generated by network hardware and applications.',
            ]},
            { title: 'Strategic Administration', items: [
              'Security Governance: Structured framework and set of processes by which organizations establish and oversee security strategies and policies.',
              'Security Architecture and Design: Structured approach to creating and implementing robust security measures in IT infrastructure.',
              'Security Vendor Management: Strategic oversight of relationships with third-party vendors offering security-related products or services.',
              'Security Metrics and Reporting: Systematic measurement, analysis, and communication of key security indicators.',
              'Legal Regulatory Compliance: Ensuring the organization\'s security practices adhere to legal and regulatory requirements.',
            ]},
          ]},
        ],
      },
      {
        id: 'personnel', week: 'WEEK 15', title: 'Information Security Personnel', color: 'green',
        desc: 'Security roles, insider threats, staffing, and employee security training programs.',
        sections: [
          { heading: 'Information Security Roles', subs: [
            { title: 'Executive & Analyst Roles', items: [
              'CISO: Deep understanding of cybersecurity principles; develops and communicates strategic security vision; requires decision-making skills, strong communication, and ethical leadership.',
              'Security Analysts: Monitor and analyze security threats; conduct real-time analysis of security alerts; implement security measures and respond to incidents.',
              'SOC Analyst: Works in a centralized Security Operations Center; monitors security alerts and incidents; analyzes security data.',
            ]},
            { title: 'Technical & Compliance Roles', items: [
              'Network Security Administrator: Secures the organization\'s network infrastructure; configures firewalls; monitors network traffic.',
              'Application Security Officer: Secures software applications; conducts security assessments and code reviews; protects against injection attacks and cross-site scripting.',
              'Security Architect: Designs and builds the organization\'s security infrastructure; creates security frameworks; defines security requirements.',
              'Incident Responder: Manages and mitigates security incidents; investigates security breaches; coordinates incident response efforts.',
              'Security Compliance Officer: Ensures adherence to relevant regulations and standards; conducts compliance assessments; coordinates audits.',
              'Security Awareness Training Specialist: Develops training programs; conducts awareness campaigns; ensures employees understand and follow security protocols.',
            ]},
          ]},
          { heading: 'Insider Threats', subs: [
            { title: 'Definition & Types', items: [
              'Insider threats: Risk of individuals within an organization exploiting their privileged access to compromise the confidentiality, integrity, or availability of sensitive information — intentionally or unintentionally.',
              'Types: Malicious intent (sabotage/espionage), unintentional actions (human error), compromised accounts, insider collaboration.',
            ]},
            { title: 'Mitigation Strategies', items: [
              'Malicious intent → Implement principle of least privilege; conduct background checks; establish insider threat program.',
              'Unintentional actions → Provide regular security awareness training; foster a security-conscious culture.',
              'Compromised accounts → Utilize multi-factor authentication (MFA); implement robust account monitoring.',
              'Collaboration → Implement strict access restrictions based on job responsibilities; conduct regular audits.',
              'All types → Use Data Loss Prevention (DLP) solutions to control sensitive data movement.',
            ]},
          ]},
          { heading: 'Employee Security Training Programs', subs: [
            { title: 'Core Training Types', items: [
              'Cybersecurity Awareness Training: Recognizing phishing attempts, securing passwords, data protection, and regulatory compliance.',
              'Social Engineering Awareness: Addresses phishing, pretexting, and impersonation tactics.',
              'Password Security Training: Creating strong passwords; emphasizes password confidentiality and regular updates.',
              'Mobile Device Security: Secure practices for mobile devices — app security, device encryption, avoiding public Wi-Fi risks.',
              'Incident Reporting and Response: How to recognize, report, and respond to security incidents promptly.',
            ]},
            { title: 'Advanced Training Programs', items: [
              'Regulatory Compliance Training: Ensures employees are aware of and comply with relevant industry or legal regulations.',
              'Remote Work Security: Secure VPN usage, home network security, and device protection for remote employees.',
              'Phishing Simulation Exercises: Simulated phishing attacks to test employees\' ability to recognize and resist phishing attempts; provides immediate feedback.',
              'Security Culture Building: Cultivates a collective mindset and behaviors that prioritize information security.',
            ]},
          ]},
        ],
      },
    ],

    flashcards: {
      crypto: [
        { term: 'Cryptology',       def: 'The science of encryption; encompasses both cryptography (making codes) and cryptanalysis (breaking codes).' },
        { term: 'Cryptography',     def: 'The practice of making and using codes to secure messages.' },
        { term: 'Cryptanalysis',    def: 'The practice of cracking or breaking encrypted messages back into their unencrypted origins.' },
        { term: 'Bit Stream Cipher', def: 'Cipher method that transforms each plaintext bit into a cipher bit one bit at a time.' },
        { term: 'Block Cipher',     def: 'Cipher method that divides messages into blocks (e.g., 8-bit or 16-bit) and transforms each block using an algorithm and key.' },
        { term: 'Caesar Cipher',    def: 'A substitution cipher where each letter is shifted a fixed number of positions in the alphabet. With shift of 3: HELLO → KHOOR.' },
        { term: 'Vigenère Cipher',  def: 'Advanced polyalphabetic substitution cipher that uses 26 distinct cipher alphabets; a keyword determines the substitution.' },
        { term: 'Pigpen Cipher',    def: 'A geometric simple substitution cipher that exchanges letters for symbols that are fragments of a grid.' },
        { term: 'XOR',              def: 'Boolean algebra function: identical bits → result is 0; non-identical bits → result is 1.' },
        { term: 'Vernam Cipher',    def: 'Developed at AT&T Bell Labs; uses a set of characters once per encryption process (one-time pad concept).' },
        { term: 'MD5',              def: 'Hash function with 128-bit output; now considered cryptographically broken due to collision attack vulnerabilities.' },
        { term: 'SHA-1',            def: 'Hash function with 160-bit output; considered insecure due to collision attack weaknesses.' },
        { term: 'SHA-2',            def: 'Family of hash functions (SHA-256, SHA-512, etc.); widely used in modern cryptography and digital certificates.' },
        { term: 'Symmetric Encryption', def: 'Uses the same secret key to encipher and decipher messages; also known as private-key encryption.' },
        { term: 'DES',              def: 'Data Encryption Standard; 64-bit block, 56-bit key; adopted by NIST in 1976 as a federal standard.' },
        { term: 'AES',              def: 'Advanced Encryption Standard; developed to replace both DES and 3DES.' },
        { term: 'Asymmetric Encryption', def: 'Uses two different but related keys (public and private); also known as public-key encryption.' },
        { term: 'RSA',              def: 'The first public-key encryption algorithm developed and published for commercial use.' },
        { term: 'PKI',              def: 'Public Key Infrastructure; integrated system enabling secure communication through Authentication, Integrity, Privacy, Authorization, and Nonrepudiation.' },
        { term: 'Nonrepudiation',   def: 'The process that verifies the message was sent by the sender and thus cannot be refuted.' },
        { term: 'Steganography',    def: 'The "art of secret writing"; hides information within other files (images, audio).' },
        { term: 'SSL',              def: 'Secure Sockets Layer; uses public key encryption to secure a channel over the public Internet.' },
        { term: 'PGP',              def: 'Pretty Good Privacy; designed in 1991 by Phil Zimmermann; provides 6 services: authentication, encryption, compression, e-mail compatibility, segmentation, and key management.' },
        { term: 'WEP',              def: 'Wired Equivalent Privacy; early security protocol for 802.11 wireless networks; has known vulnerabilities.' },
        { term: 'SET',              def: 'Secure Electronic Transactions; developed by MasterCard and VISA in 1997; uses DES to encrypt credit card information.' },
      ],
      maintenance: [
        { term: 'Info Security Maintenance',     def: 'Ongoing actions, monitoring, and updates necessary to preserve the CIA of an organization\'s digital assets.' },
        { term: 'Info Security Administration',  def: 'Management and oversight of security policies, procedures, and practices within an organization.' },
        { term: 'Patch Management',              def: 'Identifying, acquiring, testing, and applying updates ("patches") to software and operating systems.' },
        { term: 'Firewall',                      def: 'A network component that acts as a barrier between a trusted internal network and untrusted external networks.' },
        { term: 'Vulnerability Scanning',        def: 'A proactive process of systematically identifying and assessing potential weaknesses in a system, network, or application.' },
        { term: 'Data Backup and Recovery',      def: 'Strategies to protect and restore digital data in case of data loss, hardware failures, or catastrophic events.' },
        { term: 'Security Policy Enforcement',   def: 'Implementation of predefined rules to ensure compliance with security policies and standards.' },
        { term: 'Network Monitoring',            def: 'Continuous process of observing and analyzing data traffic, system performance, and device status.' },
        { term: 'Incident Response',             def: 'A structured approach taken by organizations to manage and address security incidents.' },
        { term: 'User Account Management',       def: 'Administrative process of creating, modifying, and maintaining user accounts — includes registration, granting/revoking access, password management.' },
        { term: 'CISO',                          def: 'Chief Information Security Officer; senior executive responsible for the overall security posture of the organization.' },
        { term: 'Risk Assessment',               def: 'Identifying, evaluating, and mitigating potential risks to an organization\'s information assets.' },
        { term: 'Compliance Management',         def: 'Systematic approach to ensure adherence to relevant laws, regulations, industry standards, and internal policies.' },
        { term: 'Access Control',                def: 'Systematic process of defining and regulating what resources or data individuals or entities can access.' },
        { term: 'Identity Management',           def: 'Creation, maintenance, and validation of user identities to ensure individuals are who they claim to be.' },
        { term: 'SIEM',                          def: 'Security Information and Event Management; provides real-time analysis of security alerts.' },
        { term: 'Security Governance',           def: 'Structured framework and set of processes by which organizations establish, implement, and oversee security strategies and policies.' },
        { term: 'Security Vendor Management',    def: 'Strategic oversight and control of relationships with third-party vendors offering security-related products or services.' },
        { term: 'Security Metrics & Reporting',  def: 'Systematic measurement, analysis, and communication of key security indicators to assess the effectiveness of security measures.' },
        { term: 'Security Architecture & Design', def: 'Structured approach to creating and implementing robust security measures within an organization\'s IT infrastructure.' },
      ],
      personnel: [
        { term: 'CISO',                         def: 'Chief Information Security Officer; develops strategic vision for the information security program; requires decision-making, communication, and ethical leadership.' },
        { term: 'Security Analyst',             def: 'Monitors and analyzes security threats; conducts real-time analysis of security alerts; responds to incidents.' },
        { term: 'Network Security Admin',       def: 'Secures the organization\'s network infrastructure; configures firewalls; monitors network traffic for unusual activities.' },
        { term: 'Application Security Officer', def: 'Secures software applications; conducts security assessments and code reviews; protects against application-level vulnerabilities.' },
        { term: 'Security Architect',           def: 'Designs and builds the organization\'s security infrastructure; creates security frameworks; defines security requirements.' },
        { term: 'Incident Responder',           def: 'Manages and mitigates security incidents; investigates security breaches; coordinates incident response efforts.' },
        { term: 'Security Compliance Officer',  def: 'Ensures adherence to relevant regulations and standards; conducts compliance assessments; coordinates audits.' },
        { term: 'Security Awareness Specialist', def: 'Develops training programs; conducts awareness campaigns; ensures employees understand and follow security protocols.' },
        { term: 'SOC Analyst',                  def: 'Security Operations Center Analyst; monitors security alerts and incidents; analyzes security data; enhances overall security posture.' },
        { term: 'Insider Threats',              def: 'Risk of individuals within an organization exploiting privileged access to compromise confidentiality, integrity, or availability.' },
        { term: 'Principle of Least Privilege', def: 'Security principle: grant users only the minimum access rights necessary for their job functions.' },
        { term: 'DLP',                          def: 'Data Loss Prevention; solutions that control sensitive data movement to mitigate both malicious and unintentional insider threats.' },
        { term: 'Multi-Factor Authentication',  def: 'Security measure requiring multiple forms of verification; used to secure user accounts against compromised account threats.' },
        { term: 'Cybersecurity Awareness Training', def: 'Comprehensive training covering phishing recognition, password security, data protection, and regulatory compliance.' },
        { term: 'Social Engineering Awareness', def: 'Training that addresses tactics like phishing, pretexting, and impersonation.' },
        { term: 'Phishing Simulation',          def: 'Simulated phishing attacks to test employees\' ability to recognize and resist phishing attempts; provides immediate feedback.' },
        { term: 'Security Culture Building',    def: 'Strategic initiative to cultivate a collective mindset that prioritizes and actively contributes to information security.' },
      ],
    },

    questions: [
      /* ── WEEK 10 — CRYPTOGRAPHY (items 1–24) ── */
      { id:1,  topic:'crypto', q:'The science of encryption that encompasses both cryptography and cryptanalysis is called _____.', choices:['Cryptography','Cryptanalysis','Cryptology','Steganography'], answer:2 },
      { id:2,  topic:'crypto', q:'Which cipher method encrypts each plaintext bit one bit at a time?', choices:['Block cipher','Bit stream cipher','Substitution cipher','Transposition cipher'], answer:1 },
      { id:3,  topic:'crypto', q:'Using the Caesar cipher with a shift of 3, the plaintext "HELLO" becomes _____.', choices:['IFMMP','KHOOR','JGNNQ','MJQQT'], answer:1 },
      { id:4,  topic:'crypto', q:'The Vigenère cipher is classified as which type of substitution?', choices:['Monoalphabetic substitution','Polyalphabetic substitution','Block cipher','Transposition cipher'], answer:1 },
      { id:5,  topic:'crypto', q:'In XOR (Exclusive OR), if two bits are identical, the result is _____.', choices:['Binary 1','Binary 0','Undefined','The same as the input'], answer:1 },
      { id:6,  topic:'crypto', q:'The Vernam cipher was developed at _____.', choices:['MIT','AT&T Bell Labs','IBM Research','NIST'], answer:1 },
      { id:7,  topic:'crypto', q:'MD5 produces a hash output of _____ bits.', choices:['64','128','160','256'], answer:1 },
      { id:8,  topic:'crypto', q:'SHA-1 produces a hash output of _____ bits.', choices:['128','160','256','512'], answer:1 },
      { id:9,  topic:'crypto', q:'Symmetric encryption is also known as _____.', choices:['Public-key encryption','Asymmetric encryption','Private-key encryption','Hash encryption'], answer:2 },
      { id:10, topic:'crypto', q:'DES (Data Encryption Standard) uses a _____ key size.', choices:['32-bit','64-bit','56-bit','128-bit'], answer:2 },
      { id:11, topic:'crypto', q:'Asymmetric encryption is also known as _____.', choices:['Private-key encryption','Hash encryption','Public-key encryption','Symmetric encryption'], answer:2 },
      { id:12, topic:'crypto', q:'RSA was the first _____ encryption algorithm developed and published for commercial use.', choices:['Symmetric','Hash-based','Public-key','Block cipher'], answer:2 },
      { id:13, topic:'crypto', q:'PKI (Public Key Infrastructure) protects information assets through which of the following?', choices:['Speed, efficiency, and cost-reduction','Authentication, Integrity, Privacy, Authorization, and Nonrepudiation','Virus detection and firewall management','Compression and segmentation'], answer:1 },
      { id:14, topic:'crypto', q:'Nonrepudiation is the process that verifies _____.', choices:['The message is encrypted','The message was sent by the sender and cannot be refuted','The receiver accepted the message','The message arrived without corruption'], answer:1 },
      { id:15, topic:'crypto', q:'Steganography is known as the _____.', choices:['Science of encryption','Art of secret writing','Process of key management','Method of digital signing'], answer:1 },
      { id:16, topic:'crypto', q:'SSL (Secure Sockets Layer) uses _____ to secure a channel over the public Internet.', choices:['Symmetric key encryption','Public key encryption','Hash functions only','Steganography'], answer:1 },
      { id:17, topic:'crypto', q:'WEP (Wired Equivalent Privacy) was an early attempt to provide security with the _____ network protocol.', choices:['Ethernet 100Base-T','802.11 (Wi-Fi)','Bluetooth','TCP/IP'], answer:1 },
      { id:18, topic:'crypto', q:'PGP (Pretty Good Privacy) was designed in 1991 by _____.', choices:['Phil Zimmermann','Ron Rivest','Whitfield Diffie','Martin Hellman'], answer:0 },
      { id:19, topic:'crypto', q:'SET (Secure Electronic Transactions) was developed by _____ in 1997 to protect against electronic payment fraud.', choices:['NIST and NSA','IBM and Microsoft','MasterCard and VISA','PayPal and Amazon'], answer:2 },
      { id:20, topic:'crypto', q:'DES was adopted by NIST as a federal standard for encrypting non-classified information in _____.', choices:['1968','1976','1984','1992'], answer:1 },
      { id:21, topic:'crypto', q:'SHA-2 can produce hash outputs of which sizes?', choices:['128 or 160 bits only','256 bits only','224, 256, 384, or 512 bits','512 or 1024 bits'], answer:2 },
      { id:22, topic:'crypto', q:'Triple DES (3DES) was created to _____.', choices:['Replace AES after it was compromised','Provide security far beyond the original DES','Reduce the processing overhead of DES','Introduce public-key capabilities to DES'], answer:1 },
      { id:23, topic:'crypto', q:'The scytale cipher is classified as which type of cipher?', choices:['Substitution cipher','Hash cipher','Block cipher','Transposition cipher'], answer:3 },
      { id:24, topic:'crypto', q:'IPSec (Internet Protocol Security) is described as _____.', choices:['A proprietary protocol owned by Microsoft','An open-source protocol framework for security within the TCP/IP family','A wireless security protocol for 802.11 networks','A digital certificate management system'], answer:1 },
      /* ── WEEK 14 — MAINTENANCE & ADMINISTRATION (items 25–47) ── */
      { id:25, topic:'maintenance', q:'Information Security Maintenance refers to _____.', choices:['Management and oversight of security policies','Ongoing actions, monitoring, and updates to preserve confidentiality, integrity, and availability','Recruiting and managing security personnel','Compliance with legal and regulatory requirements'], answer:1 },
      { id:26, topic:'maintenance', q:'Information Security Administration refers to _____.', choices:['Ongoing actions and monitoring of security threats','Responding to security incidents in real time','Management and oversight of security policies, procedures, and practices','Developing training programs for employees'], answer:2 },
      { id:27, topic:'maintenance', q:'Patch management involves _____.', choices:['Backing up data to prevent loss','Identifying, acquiring, testing, and applying updates to software and operating systems','Monitoring network traffic for anomalies','Creating user accounts and managing access'], answer:1 },
      { id:28, topic:'maintenance', q:'Which component acts as a barrier between trusted internal networks and untrusted external networks like the Internet?', choices:['Antivirus software','SIEM','Firewall','VPN'], answer:2 },
      { id:29, topic:'maintenance', q:'Vulnerability scanning is described as a _____ information security process.', choices:['Reactive','Proactive','Administrative','Manual'], answer:1 },
      { id:30, topic:'maintenance', q:'Data backup and recovery strategies protect against which of the following?', choices:['Phishing attacks and social engineering','Data loss, hardware failures, human errors, or catastrophic events','Insider threats and malicious actors','Unauthorized software installations'], answer:1 },
      { id:31, topic:'maintenance', q:'Network monitoring is the continuous process of observing and analyzing _____.', choices:['Employee behavior and communications','Data traffic, system performance, and device status','Password strength and authentication logs','Physical access to server rooms'], answer:1 },
      { id:32, topic:'maintenance', q:'Incident response refers to a _____ approach taken by organizations to manage security incidents.', choices:['Informal and ad hoc','Structured','Passive and reactive','Vendor-dependent'], answer:1 },
      { id:33, topic:'maintenance', q:'User account management includes tasks such as _____.', choices:['Designing network architectures','Writing security policies','User registration, granting/revoking access, and password management','Monitoring security alerts in real time'], answer:2 },
      { id:34, topic:'maintenance', q:'The CISO is a _____ responsible for the overall security posture of the organization.', choices:['Junior analyst','Mid-level technician','Senior executive','External consultant'], answer:2 },
      { id:35, topic:'maintenance', q:'Risk assessment and management is responsible for _____.', choices:['Enforcing password policies','Identifying, evaluating, and mitigating potential risks to information assets','Setting up firewalls and antivirus systems','Training employees on phishing awareness'], answer:1 },
      { id:36, topic:'maintenance', q:'Compliance management ensures the organization adheres to _____.', choices:['Marketing and branding guidelines','Relevant laws, regulations, industry standards, and internal policies','Technical specifications of network hardware','Employee performance targets'], answer:1 },
      { id:37, topic:'maintenance', q:'Access control involves the systematic process of defining and regulating _____.', choices:['Employee salaries and roles','What resources or data individuals or entities can access','Security vendor contracts','Network bandwidth allocation'], answer:1 },
      { id:38, topic:'maintenance', q:'Identity management deals with _____.', choices:['Monitoring physical access to facilities','Creation, maintenance, and validation of user identities','Managing network device configurations','Auditing financial transactions'], answer:1 },
      { id:39, topic:'maintenance', q:'SIEM stands for _____.', choices:['Security Incident and Event Monitoring','Security Information and Event Management','System Integrity and Endpoint Management','Security Infrastructure and Encryption Module'], answer:1 },
      { id:40, topic:'maintenance', q:'Security governance is the structured framework for _____.', choices:['Monitoring employee internet usage','Establishing, implementing, and overseeing security strategies, policies, and practices','Purchasing security hardware and software','Providing user account credentials'], answer:1 },
      { id:41, topic:'maintenance', q:'Security vendor management involves the strategic oversight of _____.', choices:['Internal security team members','Relationships with third-party vendors offering security-related products or services','Physical security guards and access control','Employee background check processes'], answer:1 },
      { id:42, topic:'maintenance', q:'Security metrics and reporting involve _____.', choices:['Designing security architectures from scratch','Systematic measurement, analysis, and communication of key security indicators','Testing new security hardware in isolated environments','Reviewing employee security awareness quiz scores'], answer:1 },
      { id:43, topic:'maintenance', q:"Legal and regulatory compliance refers to an organization's adherence to ___.", choices:['Internal team performance metrics','Laws, rules, regulations, and industry standards pertaining to its operations','Vendor pricing agreements','Employee union agreements'], answer:1 },
      { id:44, topic:'maintenance', q:'Security architecture and design encompass _____.', choices:['Hiring and training security analysts','A structured approach to creating and implementing robust security measures in IT infrastructure','Developing employee security awareness programs','Monitoring security budget expenditures'], answer:1 },
      { id:45, topic:'maintenance', q:'Antivirus management involves _____.', choices:['Installing firewalls at network perimeters','Overseeing and maintaining antivirus software across the organization\'s IT infrastructure','Configuring VPNs for remote access','Managing digital certificates'], answer:1 },
      { id:46, topic:'maintenance', q:'Security awareness programs are designed to _____.', choices:['Replace technical security controls','Educate employees about potential security threats, best practices, and policies','Automate incident detection and response','Audit vendor security practices'], answer:1 },
      { id:47, topic:'maintenance', q:'Policy and procedure updates in information security involve _____.', choices:['Purchasing new security hardware annually','Revising and modifying established rules and guidelines to adapt to changing needs or legal requirements','Training new hires on security tools','Conducting penetration tests on the network'], answer:1 },
      /* ── WEEK 15 — PERSONNEL (items 48–70) ── */
      { id:48, topic:'personnel', q:'What does CISO stand for?', choices:['Chief Information and Security Operations','Centralized Information Security Office','Chief Information Security Officer','Certified Information Security Operator'], answer:2 },
      { id:49, topic:'personnel', q:'Security analysts are primarily responsible for _____.', choices:["Designing the organization's network infrastructure",'Monitoring and analyzing security threats and responding to incidents','Developing security training programs for employees','Ensuring regulatory compliance'], answer:1 },
      { id:50, topic:'personnel', q:'Network Security Administrators specialize in _____.', choices:['Securing software applications from code-level vulnerabilities','Educating employees about cybersecurity best practices','Securing the organization\'s network infrastructure and configuring firewalls','Investigating and responding to security breaches'], answer:2 },
      { id:51, topic:'personnel', q:'Application Security Officers focus on securing _____.', choices:['Network hardware and infrastructure','Software applications and protecting against application-level vulnerabilities','Employee accounts and physical access','Budget allocation for security tools'], answer:1 },
      { id:52, topic:'personnel', q:'Security Architects are responsible for _____.', choices:['Monitoring daily security alerts','Designing and building the organization\'s security infrastructure and frameworks','Providing cybersecurity awareness training','Investigating data breaches after they occur'], answer:1 },
      { id:53, topic:'personnel', q:'Incident Responders are tasked with _____.', choices:['Designing secure network architectures','Developing compliance policies','Managing and mitigating security incidents, including investigating breaches','Educating employees on password security'], answer:2 },
      { id:54, topic:'personnel', q:'Security Compliance Officers ensure that the organization _____.', choices:['Has the fastest network speeds','Adheres to relevant regulations and standards through compliance assessments and audits','Uses the latest antivirus software','Monitors employee social media activity'], answer:1 },
      { id:55, topic:'personnel', q:'A Security Awareness Training Specialist is primarily responsible for _____.', choices:['Conducting penetration tests on network systems','Developing training programs and conducting awareness campaigns for employees','Designing the organization\'s security architecture','Managing vendor relationships'], answer:1 },
      { id:56, topic:'personnel', q:'SOC stands for _____.', choices:['Security Operations Command','Security Operations Center','System Operations Coordinator','Secure Output Controller'], answer:1 },
      { id:57, topic:'personnel', q:'Information security staffing involves _____.', choices:['Purchasing and maintaining security tools and technologies','The strategic process of recruiting, training, and managing security personnel','Monitoring network traffic for potential threats','Developing and enforcing security policies'], answer:1 },
      { id:58, topic:'personnel', q:'Insider threats refer to the risk of _____.', choices:['External hackers breaching the network perimeter','Natural disasters causing data loss','Individuals within an organization exploiting their privileged access','Third-party vendors accessing sensitive data'], answer:2 },
      { id:59, topic:'personnel', q:'To address insider threats from malicious intent, organizations should implement access controls based on _____.', choices:['Maximum access for all employees','The principle of least privilege','Job titles and seniority levels','Employee performance reviews'], answer:1 },
      { id:60, topic:'personnel', q:'To address unintentional insider threats, the primary mitigation strategy is _____.', choices:['Installing advanced firewall systems','Providing regular security awareness training to employees','Implementing strict data encryption protocols','Hiring more security analysts'], answer:1 },
      { id:61, topic:'personnel', q:'To address compromised accounts, organizations should utilize _____.', choices:['Advanced antivirus software','Single-sign-on solutions','Multi-factor authentication','Physical biometric access controls'], answer:2 },
      { id:62, topic:'personnel', q:'DLP solutions help mitigate insider threats by _____.', choices:['Detecting and stopping malware infections','Controlling sensitive data movement and preventing data leaks','Monitoring employee physical access to facilities','Automatically patching software vulnerabilities'], answer:1 },
      { id:63, topic:'personnel', q:'Cybersecurity awareness training covers which of the following topics?', choices:['Network architecture design principles','Recognizing phishing attempts, securing passwords, and understanding data protection','Advanced cryptography algorithms','Security vendor management'], answer:1 },
      { id:64, topic:'personnel', q:'Social engineering awareness training focuses on tactics such as _____.', choices:['SQL injection and buffer overflow attacks','Phishing, pretexting, and impersonation','Ransomware and malware distribution','Network packet sniffing'], answer:1 },
      { id:65, topic:'personnel', q:'Password security training emphasizes _____.', choices:['Using the same password for multiple accounts for simplicity','Password confidentiality and regular updates','Sharing passwords with trusted colleagues','Storing passwords in plain text files'], answer:1 },
      { id:66, topic:'personnel', q:'Phishing simulation exercises are conducted to _____.', choices:['Train IT staff on advanced penetration testing','Test employees\' ability to recognize and resist phishing attempts and provide immediate feedback','Evaluate network security configurations','Measure employee productivity levels'], answer:1 },
      { id:67, topic:'personnel', q:'Security culture building aims to _____.', choices:['Replace formal security training programs','Cultivate a culture of security awareness and responsibility among all employees','Reduce IT security budgets through employee self-service','Automate all security monitoring processes'], answer:1 },
      { id:68, topic:'personnel', q:'Mobile device security training instructs employees on _____.', choices:['Advanced network packet analysis techniques','Secure practices for using mobile devices including app security, encryption, and avoiding public Wi-Fi risks','How to configure corporate firewalls remotely','Legal requirements for data retention'], answer:1 },
      { id:69, topic:'personnel', q:'Regulatory compliance training ensures employees are aware of _____.', choices:['The latest offensive cybersecurity techniques','Relevant industry or legal regulations governing data protection and security','How to set up endpoint detection systems','Optimal password hashing algorithms'], answer:1 },
      { id:70, topic:'personnel', q:'Remote work security training addresses which of the following?', choices:['Physical access badge procedures for on-site offices','Secure VPN usage, home network security, and device protection for remote employees','Advanced threat hunting and malware analysis','Server room environmental controls'], answer:1 },
      /* ── EXTRA POOL — CRYPTOGRAPHY ── */
      { id:71,  topic:'crypto',      q:'Which cryptographic attack relies on analyzing patterns and frequencies of letters or symbols in a ciphertext to deduce the plaintext?', choices:['Brute-force attack','Differential cryptanalysis','Frequency analysis','Side-channel attack'], answer:2 },
      { id:72,  topic:'crypto',      q:'Given the cipher table (Plain A→V, B→Y, C→X … T→E …), the plaintext starts with "T". Which of the following could be the second letter of the plaintext, which is a name of a city in the Philippines?', choices:['I','V','R','C'], answer:2 },
      { id:73,  topic:'crypto',      q:'What is the main challenge in breaking a monoalphabetic substitution cipher with a longer key, compared to a shorter key?', choices:['Longer keys are more resistant to brute-force attacks','Longer keys result in stronger encryption','Longer keys are more susceptible to frequency analysis','Longer keys increase the likelihood of key repetition'], answer:0 },
      { id:74,  topic:'crypto',      q:'What is the primary characteristic of a transposition cipher?', choices:['Substitution of letters','Rearrangement of letters','Use of multiple alphabets','Dynamic key generation'], answer:1 },
      { id:75,  topic:'crypto',      q:'You intercepted a ciphertext and also have a list of names known to be associated with the sender. Which technique could help crack the cipher without the actual key?', choices:['Brute-force decryption with every possible key','Frequency analysis based on letter patterns','Matching known names from the list to repeated patterns in the ciphertext','Identifying and exploiting linguistic inconsistencies in the ciphertext'], answer:2 },
      { id:76,  topic:'crypto',      q:'You intercepted a Vigenère-cipher message and discovered a repeated ciphertext sequence of length 8. What can you deduce about the key length?', choices:['The key must be exactly 8 letters long.','The key length is likely a factor of the distance between the repeated sequences.','The key could be any length as long as it includes the repeated sequence.','You cannot determine the key length based solely on this information.'], answer:1 },
      { id:77,  topic:'crypto',      q:'In the context of cryptography, what does the term "key" refer to in a transposition cipher?', choices:['The algorithm used for encryption','The plaintext message','The sequence of characters used for rearranging','The ciphertext'], answer:2 },
      { id:78,  topic:'crypto',      q:'Which of the following methods rearranges the letters of a message without changing the individual letters themselves?', choices:['Substitution cipher','Transposition cipher','Polyalphabetic cipher','Caesar cipher'], answer:1 },
      { id:79,  topic:'crypto',      q:'What is the primary limitation of the Caesar cipher as a basic form of monoalphabetic substitution?', choices:['Vulnerability to frequency analysis','Limited key space','Inability to handle multiple alphabets','Complexity of key generation'], answer:1 },
      { id:80,  topic:'crypto',      q:'During World War II, which historical advancement would most significantly improve a codebreaker\'s chances of cracking a monoalphabetic cipher?', choices:['The invention of the printing press','The development of the Enigma machine','The invention of the telegraph','The creation of the first computers'], answer:3 },
      { id:81,  topic:'crypto',      q:'How does homophonic substitution enhance the security of monoalphabetic ciphers?', choices:['By using multiple ciphertext symbols for each plaintext symbol','By reducing the key space','By eliminating frequency patterns in the ciphertext','By employing dynamic key generation'], answer:0 },
      { id:82,  topic:'crypto',      q:'What is the primary advantage of using a polyalphabetic substitution cipher over a monoalphabetic cipher?', choices:['Increased key space','Resistance to frequency analysis','Simplified key management','Faster encryption/decryption'], answer:1 },
      { id:83,  topic:'crypto',      q:'What would NOT be a characteristic of a substitution cipher?', choices:['The cipher exchanges one value for another.','Each letter in the plaintext is replaced with a different letter according to a predetermined rule.','This rule is typically represented by a substitution table or key.','This rule requires using only one alphabet during the encryption process.'], answer:3 },
      { id:84,  topic:'crypto',      q:'In the context of asymmetric key cryptography, what is the primary function of a digital signature?', choices:['Encryption of messages','Authentication of the sender','Key exchange between parties','Integrity verification of the message'], answer:1 },
      /* ── EXTRA POOL — MAINTENANCE & ADMINISTRATION ── */
      { id:85,  topic:'maintenance', q:'During a security maintenance audit, a critical patch is overdue due to compatibility concerns. What is the most responsible course of action?', choices:['Apply the patch immediately to address the vulnerability.','Engage in detailed risk analysis to assess the impact.','Ignore the patch and rely on existing security controls.','Inform the audit team that the patch will be applied later.'], answer:1 },
      { id:86,  topic:'maintenance', q:'An organization has a limited budget for security maintenance. What key factors should be prioritized?', choices:['The availability of free open-source security tools','The organization\'s threat landscape and critical assets','The total number of employees in the organization','All of the above options'], answer:1 },
      { id:87,  topic:'maintenance', q:'When evaluating the effectiveness of a security maintenance program, which factor should be given the highest priority?', choices:['The total budget allocated for security maintenance','The number of security incidents reported','The speed of response to security incidents','The frequency of security audits'], answer:1 },
      { id:88,  topic:'maintenance', q:'Which metric would be the LEAST effective in quantifying the ROI for security training?', choices:['The number of employees successfully completing the training program.','The reduction in phishing incidents reported after training.','The change in employee knowledge measured through surveys.','The cost of training compared to the avoided financial losses from security incidents.'], answer:0 },
      { id:89,  topic:'maintenance', q:'When assessing the performance of a security administrator, which metric is most indicative of effective security administration?', choices:['The length of firewall rules','The average response time to security incidents','The number of employees in the organization','The number of access control policies in place'], answer:1 },
      { id:90,  topic:'maintenance', q:'An organization is assessing the effectiveness of its security maintenance program. Which security metric should be considered?', choices:['The total number of security policies in place','The organization\'s total revenue for the fiscal year','The average response time to security incidents','The percentage of employees who have attended security training'], answer:2 },
      { id:91,  topic:'maintenance', q:'In the context of evaluating security maintenance, what role does regular risk assessment play in enhancing an organization\'s security posture?', choices:['Risk assessment focuses on identifying security incidents and breaches.','Risk assessment identifies vulnerabilities in software applications.','Risk assessment helps prioritize security efforts and resource allocation.','Risk assessment ensures compliance with industry standards.'], answer:2 },
      { id:92,  topic:'maintenance', q:'When conducting a security maintenance review, why is maintaining a detailed inventory of all hardware and software assets crucial?', choices:['It allows organizations to track asset values for insurance purposes.','It ensures that the organization remains compliant with environmental regulations.','It helps in identifying vulnerabilities and ensuring proper maintenance.','It streamlines the procurement process for new assets.'], answer:2 },
      { id:93,  topic:'maintenance', q:'A security maintenance team has identified a critical vulnerability in a legacy system that cannot be patched. What should the team do next?', choices:['Notify management and request a larger budget for security measures.','Decommission the system immediately to eliminate the risk.','Continuously monitor the system for any potential security breaches.','Ignore the vulnerability since it cannot be addressed.'], answer:2 },
      { id:94,  topic:'maintenance', q:'In the context of evaluating security administration, why is it essential to maintain a comprehensive inventory of all hardware and software assets?', choices:['To track asset values for financial reporting','To ensure compliance with environmental regulations','To streamline its procurement processes','To identify and address vulnerabilities and ensure proper maintenance'], answer:3 },
      { id:95,  topic:'maintenance', q:'When considering access control in security administration, what is the primary objective of implementing the principle of "Least Privilege"?', choices:['To grant all users the highest level of access for convenience','To minimize the number of security policies and controls','To provide users with only the minimum access required to perform their job','To simplify the access control process for administrators'], answer:2 },
      { id:96,  topic:'maintenance', q:'During a security audit, it is discovered that an organization has not conducted any security training. What potential risks could arise?', choices:['Increased budget allocation for security measures','A higher number of security incidents caused by employees','Improved employee morale and job satisfaction','Improved security awareness and a reduction in security incidents'], answer:1 },
      { id:97,  topic:'maintenance', q:'In the context of security administration, what is the primary goal of establishing a comprehensive disaster recovery plan?', choices:['To prevent all disasters from occurring','To recover data and systems in the event of a catastrophe','To maintain 100% uptime of its systems','To ensure that all employees have disaster preparedness training'], answer:1 },
      { id:98,  topic:'maintenance', q:'A security administrator is responsible for granting and revoking user access. What critical factors should be considered when evaluating the effectiveness of an access control policy?', choices:['The number of security incidents reported by users','The number of employees in the organization','The alignment of access controls with business needs','The total budget allocated for access control tools'], answer:2 },
      { id:99,  topic:'maintenance', q:'A company\'s firewall policies have grown complex over time, impacting performance. What approach can help optimize firewall policies without compromising security?', choices:['Remove all existing rules and start from scratch.','Implement rule consolidation and cleanup.','Increase the number of rules for granular control.','Replace the firewall with a more powerful model.'], answer:1 },
      { id:100, topic:'maintenance', q:'A security administrator manages relationships with third-party vendors. What factors should be evaluated when determining the effectiveness of these vendor relationships?', choices:['The location of the vendor\'s headquarters','The number of employees working for the vendor','The vendor\'s compliance with security standards and regulations','The vendor\'s reputation and brand recognition'], answer:2 },
      { id:101, topic:'maintenance', q:'When evaluating the effectiveness of an organization\'s security maintenance plan, which aspect is more critical?', choices:['Proactive security measures, as they prevent incidents from occurring.','Reactive incident response, as it ensures timely mitigation of threats.','Both proactive measures and reactive response are equally important and should be balanced.','Neither; the organization\'s risk tolerance alone should determine the approach.'], answer:2 },
      { id:102, topic:'maintenance', q:'An organization is implementing a security incident response plan. What key elements should be evaluated to determine the readiness of the plan?', choices:['The number of security incidents reported in the past year','The financial cost associated with each security incident','The defined roles and responsibilities of the incident response team','The physical security measures in place at the organization\'s premises'], answer:2 },
      { id:103, topic:'maintenance', q:'In the context of evaluating security administration, what is the significance of a well-defined change management process?', choices:['It helps organizations reduce the number of security incidents.','It provides a systematic approach for managing organizational restructuring.','It ensures that security policies and controls remain up to date.','It simplifies the process of hiring and firing employees.'], answer:2 },
      { id:119, topic:'maintenance', q:'The term that refers to the ongoing actions, monitoring, and updates necessary to preserve the confidentiality, integrity, and availability of an organization\'s information assets over time.', choices:['Information security maintenance','Information security administration','Information security management','All of the choices'], answer:0 },
      /* ── EXTRA POOL — PERSONNEL ── */
      { id:104, topic:'personnel',   q:'What does a Security Awareness Training Specialist aim to achieve through employee education?', choices:['Developing security awareness','Identifying security threats','Reducing the risk of policy violations','Enhancing cryptographic protocols'], answer:0 },
      { id:105, topic:'personnel',   q:'What is the primary responsibility of a Security Awareness Training Specialist?', choices:['Educating admins on firewall policies','Educating employees on security best practices','Instilling awareness of network traffic','Implementing awareness on access control measures'], answer:1 },
      { id:106, topic:'personnel',   q:'Which of the following is a job function of a security architect?', choices:['Designing secure network architectures and systems','Conducting risk assessments and identifying vulnerabilities','Integrating security controls and encryption protocols','All of the choices'], answer:3 },
      { id:107, topic:'personnel',   q:'A term that refers to the risk of individuals within an organization exploiting their privileged access to compromise CIA of sensitive information, either intentionally or unintentionally.', choices:['Inside job','Espionage','Insider threats','Cracking'], answer:2 },
      { id:108, topic:'personnel',   q:'They are individuals responsible for safeguarding an organization\'s information assets by implementing and managing cybersecurity measures to protect against threats and ensure data integrity and confidentiality.', choices:['Security analysts','System admins','Security officers','Information security personnel'], answer:3 },
      { id:109, topic:'personnel',   q:'When assessing the performance of security administrators, which aspect should be analyzed to determine the efficiency of access control policies?', choices:['The ease of use of access controls by employees','The organization\'s total revenue for the fiscal year','The number of security policies in place','The physical security measures in the organization\'s premises'], answer:0 },
      { id:110, topic:'personnel',   q:'Which role is responsible for overseeing the overall security posture of an organization?', choices:['Security Operations Center (SOC) Analyst','Chief Information Security Officer (CISO)','Incident Responder','Application Security Engineer'], answer:1 },
      { id:111, topic:'personnel',   q:'Which skill is essential for an Incident Responder in handling security incidents effectively?', choices:['Data analysis','Network architecture','Cryptography','Software development'], answer:0 },
      { id:112, topic:'personnel',   q:'Your organization has a blame-free security culture but you notice a decline in incident reporting. What could be the reason?', choices:['Employees have become complacent and no longer perceive threats.','The incentive program for reporting is no longer effective.','Increased fear of blame or negative consequences could be discouraging reporting.','Employees might not understand the importance of reporting minor incidents.'], answer:3 },
      { id:113, topic:'personnel',   q:'The strategic process of recruiting, training, and managing personnel dedicated to safeguarding an organization\'s information assets from cybersecurity threats is called _____.', choices:['Information security staffing','Information security personnel administration','Information security staff administration','Information security personnel management'], answer:0 },
      { id:114, topic:'personnel',   q:'In the context of security policy training for employees, what is the main objective of the trainings?', choices:['Developing high employee security compliance','Ensuring staff readiness','Promoting a culture of security awareness','Conducting staff awareness audits'], answer:2 },
      { id:115, topic:'personnel',   q:'With limited resources and training time, how should you prioritize the security topics in your organization\'s training program?', choices:['Focus on the latest and most trending cybersecurity threats.','Base the selection solely on industry compliance requirements.','Conduct a risk assessment to identify the most relevant threats specific to your organization.','Prioritize topics with the highest potential financial impact.'], answer:2 },
      { id:116, topic:'personnel',   q:'What does regulatory compliance training for employees primarily address?', choices:['Developing compliance on secure software','Promoting a culture of security awareness','Ensuring compliance with applicable laws and standards','Implementing compliance to access control measures'], answer:2 },
      { id:117, topic:'personnel',   q:'You design a mock phishing email campaign and some employees still fall victim. What insights can you glean from this outcome?', choices:['The training program is completely ineffective and needs a complete overhaul.','The simulated attack was too sophisticated and could fool anyone.','The training successfully identified vulnerable employees, highlighting areas for targeted reinforcement.','The attack format needs to be adjusted to replicate real-world phishing tactics more closely.'], answer:2 },
      { id:118, topic:'personnel',   q:'In the security pyramid, the topmost layer represents _____.', choices:['The view that security is a business issue','The DNA of employees','The strategy for addressing the scale of security challenge','The view that security is a technology issue'], answer:0 },
    ],
  };

  /* All subjects available in the app */
  const SUBJECTS = { uts: UTS, ias: IAS };


  /* ================================================================
     SECTION 2 — APP STATE
     A single state object drives the entire UI. Mutate state, then
     call render() to update the DOM.
  ================================================================ */
  const state = {
    page:     'subject-select',   // 'subject-select' | 'subject-home' | 'topic' | 'full-quiz' | 'results'
    subjectId: null,              // 'uts' | 'ias'
    topicId:   null,              // topic id within the active subject
    tab:      'summary',          // 'summary' | 'flashcards' | 'quiz'

    /* flashcard state */
    fcIndex:  0,
    fcFlipped: false,

    /* topic quiz state */
    tqQuestions: [],
    tqIndex:     0,
    tqSelected:  null,
    tqConfirmed: false,
    tqScore:     0,
    tqDone:      false,

    /* full quiz state */
    fqQuestions: [],
    fqIndex:     0,
    fqSelected:  null,
    fqConfirmed: false,
    fqScore:     0,
  };

  /* Shorthand getters (read-only convenience) */
  const subject  = () => SUBJECTS[state.subjectId];
  const topic    = () => subject()?.topics.find(t => t.id === state.topicId);
  const flashcards = () => subject()?.flashcards[state.topicId] ?? [];


  /* ================================================================
     SECTION 3 — RENDER ENGINE
     render() reads state and rebuilds the DOM from scratch.
     This is intentionally simple (not optimized) so the logic is
     easy to follow.
  ================================================================ */
  function render() {
    const root = document.getElementById('root');
    switch (state.page) {
      case 'subject-select': root.innerHTML = renderSubjectSelect(); break;
      case 'subject-home':   root.innerHTML = renderSubjectHome();   break;
      case 'topic':          root.innerHTML = renderTopicPage();     break;
      case 'full-quiz':      root.innerHTML = renderFullQuiz();      break;
      case 'results':        root.innerHTML = renderResults();       break;
    }
    bindEvents(); // re-attach event listeners after each render
  }


  /* ---- Page: Subject Select ---- */
  function renderSubjectSelect() {
    const cards = Object.values(SUBJECTS).map(s => `
      <button class="subject-card" data-action="select-subject" data-subject="${s.id}">
        <span class="sc-emoji">${s.emoji}</span>
        <h2>${s.title}</h2>
        <p>${s.subtitle}</p>
      </button>
    `).join('');

    return `
      <div class="page">
        <div class="container">
          <div class="ss-header">
            <span class="label-pill">Final Exam Reviewer</span>
            <h1>Choose Your Subject</h1>
            <p>Select a subject to start reviewing with summaries, flashcards, and practice exams.</p>
          </div>
          <div class="subject-grid">${cards}</div>
        </div>
      </div>`;
  }


  /* ---- Page: Subject Home ---- */
  function renderSubjectHome() {
    const s = subject();
    const topicCards = s.topics.map(t => {
      const sectionCount = t.sections.reduce((a, sec) => a + sec.subs.length, 0);
      const fcCount      = (s.flashcards[t.id] ?? []).length;
      const qCount       = s.questions.filter(q => q.topic === t.id).length;
      return `
        <button class="topic-card ${t.color}" data-action="open-topic" data-topic="${t.id}">
          <div class="tc-head">
            <div class="tc-body">
              <span class="week-badge ${t.color}">${t.week}</span>
              <h2>${t.title}</h2>
              <p>${t.desc}</p>
              <div class="topic-meta">
                <span>📖 ${sectionCount} sections</span>
                <span>▪ ${fcCount} flashcards</span>
                <span>❓ ${qCount} questions</span>
              </div>
            </div>
            <span class="tc-arrow">›</span>
          </div>
        </button>`;
    }).join('');

    return `
      <div class="page">
        <div class="container">
          <button class="back-btn" data-action="back-to-subjects">← Back to Subjects</button>
          <div class="home-header">
            <span class="label-pill">${s.emoji} ${s.title}</span>
            <h1>Exam Reviewer</h1>
            <p>Study summaries, flashcards, and a ${s.questions.length}-item practice exam — all in one place.</p>
          </div>
          ${topicCards}
          <div class="divider">or jump straight to</div>
          <button class="btn-primary" data-action="start-full-quiz">Start Full Practice Exam</button>
          <p class="hint">70 items${s.questions.length > 70 ? ` · drawn from ${s.questions.length}-question pool` : ''} · all topics · new mix every attempt · instant feedback</p>
        </div>
      </div>`;
  }


  /* ---- Page: Topic (tabs: summary / flashcards / quiz) ---- */
  function renderTopicPage() {
    const t   = topic();
    const fcs = flashcards();
    const sectionCount = t.sections.reduce((a, sec) => a + sec.subs.length, 0);

    const tabBar = `
      <div class="tab-bar">
        ${['summary','flashcards','quiz'].map(id => `
          <button class="tab-btn ${state.tab === id ? 'active' : ''}" data-action="switch-tab" data-tab="${id}">
            ${{ summary:'📖 Summary', flashcards:'▪ Flashcards', quiz:'❓ Quiz' }[id]}
          </button>`).join('')}
      </div>`;

    const tabContent =
      state.tab === 'summary'    ? renderSummaryTab(t.sections) :
      state.tab === 'flashcards' ? renderFlashcardsTab(fcs)     :
                                   renderQuizTab();

    const bottomNav = ['summary','flashcards','quiz'].map(id => `
      <button class="bottom-nav__btn ${state.tab === id ? 'active' : ''}" data-action="switch-tab" data-tab="${id}">
        <span class="nav-icon">${{ summary:'📖', flashcards:'▪', quiz:'❓' }[id]}</span>
        <span>${{ summary:'Summary', flashcards:'Flashcards', quiz:'Quiz' }[id]}</span>
      </button>`).join('');

    return `
      <div class="page">
        <div class="container">
          <button class="back-btn" data-action="back-to-home">← Back</button>
          <div class="hero-card ${t.color}">
            <span class="week-badge ${t.color}">${t.week}</span>
            <h1>${t.title}</h1>
            <p>${sectionCount} sections · ${fcs.length} flashcards · ${state.tqQuestions.length} quiz questions</p>
          </div>
          ${tabBar}
          <div id="tab-content">${tabContent}</div>
        </div>
        <nav class="bottom-nav">
          <div class="bottom-nav__inner">${bottomNav}</div>
        </nav>
      </div>`;
  }


  /* ---- Tab: Summary (accordion) ---- */
  function renderSummaryTab(sections) {
    return sections.map((sec, si) => `
      <div class="section-group">
        <div class="section-heading">${sec.heading}</div>
        ${sec.subs.map((sub, i) => `
          <div class="accordion">
            <button class="accordion__trigger" data-action="toggle-accordion" data-key="${si}-${i}">
              <span>${sub.title}</span>
              <span class="accordion__arrow" data-arrow="${si}-${i}">▼</span>
            </button>
            <div class="accordion__body" id="acc-${si}-${i}">
              <ul>${sub.items.map(item => `<li>${item}</li>`).join('')}</ul>
            </div>
          </div>`).join('')}
      </div>`).join('');
  }


  /* ---- Tab: Flashcards ---- */
  function renderFlashcardsTab(cards) {
    if (!cards.length) return '<p class="hint">No flashcards available for this topic.</p>';
    const card = cards[state.fcIndex];
    const pct  = ((state.fcIndex + 1) / cards.length) * 100;
    return `
      <div class="fc-progress">
        <span>${state.fcIndex + 1} of ${cards.length}</span>
        <div class="progress-bar">
          <div class="progress-bar__fill" style="width:${pct}%"></div>
        </div>
      </div>
      <div class="flashcard-wrapper" data-action="flip-card">
        <div class="flashcard ${state.fcFlipped ? 'flipped' : ''}">
          <div class="fc-face">
            <div class="fc-label">Term</div>
            <div class="fc-term">${card.term}</div>
            <div class="fc-hint">Tap to reveal definition</div>
          </div>
          <div class="fc-face fc-face--back">
            <div class="fc-label">Definition</div>
            <div class="fc-def">${card.def}</div>
            <div class="fc-hint">Tap to go back</div>
          </div>
        </div>
      </div>
      <div class="fc-controls">
        <button class="btn-secondary" data-action="fc-prev" ${state.fcIndex === 0 ? 'disabled' : ''}>Previous</button>
        <button class="btn-primary"   data-action="fc-next" ${state.fcIndex === cards.length - 1 ? 'disabled' : ''}>Next</button>
      </div>
      <button class="fc-restart" data-action="fc-restart">Restart flashcards</button>`;
  }


  /* ---- Tab: Topic Quiz ---- */
  function renderQuizTab() {
    const qs = state.tqQuestions;
    if (!qs.length) return '<p class="hint">No questions for this topic.</p>';

    /* Completed screen */
    if (state.tqDone) {
      const pct = Math.round((state.tqScore / qs.length) * 100);
      return `
        <div class="quiz-done">
          <div class="score-ring">
            <span class="score-ring__num">${state.tqScore}</span>
            <span class="score-ring__of">of ${qs.length}</span>
          </div>
          <div class="score-label">${pct}% correct</div>
          <div class="score-pct">${topic().title}</div>
          <button class="btn-primary" style="margin-top:1.25rem" data-action="tq-retry">Retry with New Order</button>
        </div>`;
    }

    return renderQuestionCard(
      qs, state.tqIndex, state.tqSelected, state.tqConfirmed, state.tqScore,
      'tq-select', 'tq-confirm', 'tq-next'
    );
  }


  /* ---- Page: Full Quiz ---- */
  function renderFullQuiz() {
    const qs = state.fqQuestions;
    const s  = subject();
    const topicColor = (topicId) => s.topics.find(t => t.id === topicId)?.color ?? 'blue';
    const topicName  = (topicId) => s.topics.find(t => t.id === topicId)?.title ?? topicId;

    const q    = qs[state.fqIndex];
    const pct  = ((state.fqIndex + 1) / qs.length) * 100;
    const color = topicColor(q.topic);

    const choicesHTML = q.choices.map((c, i) => {
      let cls = 'choice-btn';
      if (state.fqConfirmed) {
        if (i === q.answer)       cls += ' correct';
        else if (i === state.fqSelected) cls += ' wrong';
        else cls += ' muted';
      } else if (i === state.fqSelected) cls += ' selected';
      return `
        <button class="${cls}" data-action="fq-select" data-idx="${i}" ${state.fqConfirmed ? 'disabled' : ''}>
          <span class="choice-letter">${LETTERS[i]}</span>${c}
        </button>`;
    }).join('');

    const feedback = state.fqConfirmed ? `
      <div class="feedback ${state.fqSelected === q.answer ? 'correct' : 'wrong'}">
        ${state.fqSelected === q.answer
          ? 'Correct!'
          : `Incorrect. The correct answer is: <strong>${q.choices[q.answer]}</strong>`}
      </div>` : '';

    const actionBtn = !state.fqConfirmed
      ? `<button class="btn-primary" data-action="fq-confirm" ${state.fqSelected === null ? 'disabled' : ''}>Confirm</button>`
      : `<button class="btn-primary" data-action="fq-next">${state.fqIndex === qs.length - 1 ? 'See Results' : 'Next Question'}</button>`;

    return `
      <div class="page">
        <div class="container">
          <button class="back-btn" data-action="back-to-home">← Back to Topics</button>
          <div class="quiz-header">
            <span>Question ${state.fqIndex + 1} <span style="font-weight:400">of ${qs.length}</span>
              <span class="shuffle-badge">🔀 Shuffled</span></span>
            <span class="q-topic-badge ${color}">${topicName(q.topic)}</span>
          </div>
          <div class="progress-bar"><div class="progress-bar__fill" style="width:${pct}%"></div></div>
          <div class="question-card">
            <div class="question-text">${q.q}</div>
            <div class="choices">${choicesHTML}</div>
            ${feedback}
          </div>
          <div class="quiz-actions">${actionBtn}</div>
        </div>
      </div>`;
  }


  /* ---- Shared: Question Card HTML (used by both topic quiz + to avoid duplication) ---- */
  function renderQuestionCard(qs, idx, selected, confirmed, score, selAct, confirmAct, nextAct) {
    const q   = qs[idx];
    const pct = ((idx + 1) / qs.length) * 100;

    const choicesHTML = q.choices.map((c, i) => {
      let cls = 'choice-btn';
      if (confirmed) {
        if (i === q.answer)   cls += ' correct';
        else if (i === selected) cls += ' wrong';
        else cls += ' muted';
      } else if (i === selected) cls += ' selected';
      return `
        <button class="${cls}" data-action="${selAct}" data-idx="${i}" ${confirmed ? 'disabled' : ''}>
          <span class="choice-letter">${LETTERS[i]}</span>${c}
        </button>`;
    }).join('');

    const feedback = confirmed ? `
      <div class="feedback ${selected === q.answer ? 'correct' : 'wrong'}">
        ${selected === q.answer
          ? 'Correct!'
          : `Incorrect. The correct answer is: <strong>${q.choices[q.answer]}</strong>`}
      </div>` : '';

    const actionBtn = !confirmed
      ? `<button class="btn-primary" data-action="${confirmAct}" ${selected === null ? 'disabled' : ''}>Confirm</button>`
      : `<button class="btn-primary" data-action="${nextAct}">${idx === qs.length - 1 ? 'See Score' : 'Next'}</button>`;

    return `
      <div class="quiz-header">
        <span>Question ${idx + 1} of ${qs.length} <span class="shuffle-badge">🔀 Shuffled</span></span>
        <span class="quiz-score">Score: ${score}</span>
      </div>
      <div class="progress-bar"><div class="progress-bar__fill" style="width:${pct}%"></div></div>
      <div class="question-card">
        <div class="question-text">${q.q}</div>
        <div class="choices">${choicesHTML}</div>
        ${feedback}
      </div>
      <div class="quiz-actions">${actionBtn}</div>`;
  }


  /* ---- Page: Results ---- */
  function renderResults() {
    const s   = subject();
    const pct = Math.round((state.fqScore / state.fqQuestions.length) * 100);
    const label =
      pct >= 90 ? 'Excellent! 🎉' :
      pct >= 80 ? 'Very Good! 👏' :
      pct >= 70 ? 'Good Job! 👍' :
      pct >= 60 ? 'Fair' : 'Needs Review';

    const rows = s.topics.map(t => {
      const count = s.questions.filter(q => q.topic === t.id).length;
      return `
        <div class="topic-row">
          <span class="week-badge ${t.color}" style="font-size:.68rem">${t.title}</span>
          <span class="topic-row__count">${count} items</span>
        </div>`;
    }).join('');

    return `
      <div class="page">
        <div class="container results-center">
          <h1>Practice Results</h1>
          <p>${s.title} — Final Exam Reviewer</p>
          <div class="score-ring">
            <span class="score-ring__num">${state.fqScore}</span>
            <span class="score-ring__of">of ${state.fqQuestions.length}</span>
          </div>
          <div class="score-label">${label}</div>
          <div class="score-pct">${pct}% correct</div>
          <div class="topic-breakdown">
            <div class="topic-breakdown__title">Topics Covered</div>
            ${rows}
          </div>
          <div class="results-actions">
            <button class="btn-primary" data-action="retake-quiz">Retake with New Order</button>
            <button class="link-muted"  data-action="back-to-home">Back to Topics</button>
          </div>
        </div>
      </div>`;
  }


  /* ================================================================
     SECTION 4 — EVENT BINDING
     Uses event delegation on #root via data-action attributes.
     This keeps event binding simple — re-bind after every render.
  ================================================================ */
  function bindEvents() {
    document.getElementById('root').addEventListener('click', handleClick);
  }

  function handleClick(e) {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;

    switch (action) {

      /* ── Navigation ── */
      case 'select-subject':
        state.subjectId = btn.dataset.subject;
        state.page = 'subject-home';
        break;

      case 'back-to-subjects':
        state.subjectId = null;
        state.page = 'subject-select';
        break;

      case 'back-to-home':
        state.page = 'subject-home';
        break;

      case 'open-topic': {
        state.topicId = btn.dataset.topic;
        state.tab     = 'summary';
        state.page    = 'topic';
        /* Pre-shuffle topic quiz questions */
        state.tqQuestions = shuffle(subject().questions.filter(q => q.topic === state.topicId));
        state.tqIndex = 0; state.tqSelected = null; state.tqConfirmed = false;
        state.tqScore = 0; state.tqDone = false;
        /* Reset flashcards */
        state.fcIndex = 0; state.fcFlipped = false;
        break;
      }

      case 'start-full-quiz':
        state.fqQuestions = shuffle(subject().questions).slice(0, 70);
        state.fqIndex = 0; state.fqSelected = null; state.fqConfirmed = false; state.fqScore = 0;
        state.page = 'full-quiz';
        break;

      /* ── Tabs ── */
      case 'switch-tab': {
        const newTab = btn.dataset.tab;
        state.tab = newTab;
        if (newTab === 'flashcards') { state.fcIndex = 0; state.fcFlipped = false; }
        if (newTab === 'quiz') {
          state.tqQuestions = shuffle(subject().questions.filter(q => q.topic === state.topicId));
          state.tqIndex = 0; state.tqSelected = null; state.tqConfirmed = false; state.tqScore = 0; state.tqDone = false;
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      }

      /* ── Accordion ── */
      case 'toggle-accordion': {
        const key  = btn.dataset.key;
        const body  = document.getElementById(`acc-${key}`);
        const arrow = document.querySelector(`[data-arrow="${key}"]`);
        if (!body) return;
        const isOpen = body.classList.toggle('open');
        arrow && arrow.classList.toggle('open', isOpen);
        return; // no full re-render needed for accordion toggle
      }

      /* ── Flashcards ── */
      case 'flip-card':   state.fcFlipped = !state.fcFlipped; break;
      case 'fc-prev':     if (state.fcIndex > 0) { state.fcIndex--; state.fcFlipped = false; } break;
      case 'fc-next':     if (state.fcIndex < flashcards().length - 1) { state.fcIndex++; state.fcFlipped = false; } break;
      case 'fc-restart':  state.fcIndex = 0; state.fcFlipped = false; break;

      /* ── Topic Quiz ── */
      case 'tq-select':
        if (!state.tqConfirmed) state.tqSelected = +btn.dataset.idx;
        break;

      case 'tq-confirm':
        if (state.tqSelected === null) return;
        state.tqConfirmed = true;
        if (state.tqSelected === state.tqQuestions[state.tqIndex].answer) state.tqScore++;
        break;

      case 'tq-next':
        if (state.tqIndex === state.tqQuestions.length - 1) {
          state.tqDone = true;
        } else {
          state.tqIndex++; state.tqSelected = null; state.tqConfirmed = false;
        }
        break;

      case 'tq-retry':
        state.tqQuestions = shuffle(subject().questions.filter(q => q.topic === state.topicId));
        state.tqIndex = 0; state.tqSelected = null; state.tqConfirmed = false; state.tqScore = 0; state.tqDone = false;
        break;

      /* ── Full Quiz ── */
      case 'fq-select':
        if (!state.fqConfirmed) state.fqSelected = +btn.dataset.idx;
        break;

      case 'fq-confirm':
        if (state.fqSelected === null) return;
        state.fqConfirmed = true;
        if (state.fqSelected === state.fqQuestions[state.fqIndex].answer) state.fqScore++;
        break;

      case 'fq-next':
        if (state.fqIndex === state.fqQuestions.length - 1) {
          state.page = 'results';
        } else {
          state.fqIndex++; state.fqSelected = null; state.fqConfirmed = false;
        }
        break;

      /* ── Results ── */
      case 'retake-quiz':
        state.fqQuestions = shuffle(subject().questions).slice(0, 70);
        state.fqIndex = 0; state.fqSelected = null; state.fqConfirmed = false; state.fqScore = 0;
        state.page = 'full-quiz';
        break;

      default: return;
    }

    render(); // re-render after every state change
  }


  /* ================================================================
     SECTION 5 — INIT
     Kick off the app by rendering the first screen.
  ================================================================ */
  render();

