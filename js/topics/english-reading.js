'use strict';
// ── Revision · English, Reading (Years 7–8) ─────────────────────────────────
// Phase 3 of English Years 0–10 (2025, in effect from 2026). Each exercise
// follows the knowledge and practices of one element or sub-element.
//
// The site practises what can be checked: word knowledge, grammar,
// punctuation, language features and close reading of short passages written
// for this site. Reading whole texts, writing them, and speaking are left to
// the classroom. Questions tagged Extension reach towards Year 9.
//
// Every example is written to have one defensible answer. Keep it that way
// when adding more: if a second option could be argued for, change it.
// ─────────────────────────────────────────────────────────────────────────────

(() => {
  const C = Sci.choice, TF = Sci.tf;
  const EXT = 'Extension';
  const match = Sci.match;


  // ═══ R2 Language features ═══════════════════════════════════════════════
  // Reading › Comprehension › Text form, structure, style, and features
  // (Year 7 knowledge): allusion, repetition, rhetorical questions, hyperbole,
  // listing, cliché, contrast, puns. Year 8 Writing adds anecdote as a
  // rhetorical device. Practices: identifying language features and explaining
  // how they contribute to meaning and influence the audience (Year 7);
  // considering their effectiveness for the text's purpose (Year 8).
  // Extension: appeals to emotion, logic and credibility (Year 9 persuasive
  // texts), and conjunctive adverbs elsewhere.
  // Year 9 challenge (Phase 4 Text Studies, features of text): sound devices,
  // lineation, irony, symbol and motif, tone and mood, features working
  // together, and evaluating their effect in a written analysis.

  const FEATURES = {
    hyperbole: {
      name: 'hyperbole', learn: 'hyperbole', as: 'hyperbole',
      why: 'It is a deliberate exaggeration, not meant to be taken literally.',
      // Each example carries its clue, quoted in the feedback.
      examples: [
        ['The queue for the new bubble tea shop stretched all the way to Hamilton.', '“all the way to Hamilton” is far longer than any real queue'],
        ['This homework is going to take me until I am ninety.', '“until I am ninety” is an impossible length of time'],
        ['Tama’s grin was so wide it nearly ran off the sides of his face.', 'no grin can run off a face'],
        ['Our maths teacher has about a thousand rules for drawing a margin.', '“a thousand rules” is an impossible number'],
        ['By the time the bus came, we had all grown long white beards.', 'nobody grows a beard waiting for a bus'],
        ['My little brother complained about the trip roughly four million times.', '“four million times” is an impossible number']
      ]
    },
    rhetorical: {
      name: 'rhetorical question', learn: 'rhetorical', as: 'a rhetorical question',
      why: 'It is a question asked for effect, not to get an answer.',
      examples: [
        ['If we don’t protect our beaches, who will?', 'the writer expects the silent answer “nobody”, so it must be us'],
        ['Do we really want our children breathing smoky air?', 'the only possible answer is “no”'],
        ['Isn’t it time we listened to young people?', 'the question pushes the reader to think “yes”'],
        ['How many trees have to fall before we act?', 'no number is wanted; the question urges action'],
        ['Why would anyone buy a plastic bottle when the water fountain costs nothing?', 'the expected answer is “nobody would”'],
        ['Who doesn’t enjoy a long weekend?', 'the answer, “everyone does”, is too obvious to say']
      ]
    },
    repetition: {
      name: 'repetition', learn: 'repetition', as: 'repetition',
      why: 'The same word or phrase is used again and again for emphasis.',
      // Repeating a word also repeats its first sound, and a run of repeated
      // phrases can look like a list: never offer those as the wrong answer.
      avoid: ['listing', 'alliteration'],
      examples: [
        ['Every day she trained. Every day she failed. Every day she came back.', '“Every day” comes three times'],
        ['We will not wait. We will not be silent. We will not give up.', '“We will not” comes three times'],
        ['It was cold. It was dark. It was the longest night of the trip.', '“It was” comes three times'],
        ['We waited. And waited. And waited.', '“waited” comes three times'],
        ['Again and again and again, the waves rolled up the beach.', '“again” comes three times'],
        ['Practise, practise, practise: that is the only secret.', '“practise” comes three times']
      ]
    },
    listing: {
      name: 'listing', learn: 'listing', as: 'listing',
      why: 'It gives a series of items, one after another.',
      avoid: ['alliteration'],
      examples: [
        ['Into the bag went sunscreen, a towel, two sandwiches, a torch, a map and a spare jersey.', 'six things to pack follow one another'],
        ['The beach was covered with bottle caps, fishing line, chip packets and broken jandals.', 'four kinds of rubbish follow one another'],
        ['The market sold fresh bread, kūmara, honey, flowers and handmade soap.', 'five things for sale follow one another'],
        ['By morning, tents, chairs, chilly bins, towels and a kayak lay scattered across the sand.', 'five scattered things follow one another'],
        ['She packed her gumboots, raincoat, hat, gloves and thermos for the tramp.', 'five pieces of gear follow one another'],
        ['The shelves held jars of buttons, shells, marbles, seeds and old coins.', 'five collections follow one another']
      ]
    },
    contrast: {
      name: 'contrast', learn: 'contrast', as: 'contrast',
      why: 'It places opposite things side by side to highlight the difference.',
      avoid: ['alliteration', 'onomatopoeia'],
      examples: [
        ['Outside, the storm roared; inside, the kitchen was warm and still.', 'the roaring storm is set against the still kitchen'],
        ['The old library was dusty and silent; the new one is full of noise and light.', 'old and silent is set against new and noisy'],
        ['He spoke softly, but his words hit hard.', 'speaking softly is set against words that hit hard'],
        ['At the start of the year Ana hid at the back; by the end, she led the debate team.', 'hiding at the back is set against leading the team'],
        ['The city was loud and bright; the farm was dark by eight.', 'the loud, bright city is set against the dark farm'],
        ['Her brother is loud and messy; she is quiet and neat.', 'loud and messy is set against quiet and neat']
      ]
    },
    pun: {
      name: 'pun', learn: 'pun', as: 'a pun',
      why: 'It plays on a word with two meanings, or two words that sound alike.',
      examples: [
        ['The bakery’s sign read: “We knead your business.”', '“knead” (what you do to dough) sounds like “need”'],
        ['The maths book was sad because it had too many problems.', '“problems” means both sums and troubles'],
        ['The scarecrow won a prize for being outstanding in his field.', '“outstanding in his field” means both excellent and standing out in a paddock'],
        ['The café’s coffee is always brew-tiful.', '“brew-tiful” blends brew and beautiful'],
        ['I used to be a banker, but I lost interest.', '“interest” means both money a bank pays and enthusiasm'],
        ['The fisherman’s new boat was reel-y impressive.', '“reel-y” sounds like “really” and names a fishing reel']
      ]
    },
    allusion: {
      name: 'allusion', learn: 'allusion', as: 'an allusion',
      why: 'It refers to a well-known story, person or event without explaining it.',
      examples: [
        ['Our tiny goalkeeper was David facing their Goliath.', 'it points to the Bible story of small David beating the giant Goliath'],
        ['Our team’s Cinderella season ended at midnight in the semi-final.', 'it points to the fairy tale of Cinderella, whose magic ended at midnight'],
        ['Like Māui slowing the sun, the coach seemed to hold back the final whistle.', 'it points to the story of Māui slowing the sun'],
        ['Matiu is a real Sherlock Holmes when it comes to finding lost socks.', 'it points to the famous detective Sherlock Holmes'],
        ['She protected her new phone the way Smaug guarded his treasure.', 'it points to Smaug, the dragon in <em>The Hobbit</em>'],
        ['Opening the email, he felt like Harry Potter receiving his Hogwarts letter.', 'it points to Harry Potter’s letter from Hogwarts']
      ]
    },
    cliche: {
      name: 'cliché', learn: 'cliche', as: 'a cliché',
      why: 'It is an overused saying that has lost its freshness.',
      examples: [
        ['At the end of the day, it’s all about teamwork.', '“at the end of the day” is a worn-out saying'],
        ['Every cloud has a silver lining.', 'this saying has been used so often it has gone stale'],
        ['Only time will tell if the new skate park is a success.', '“only time will tell” is a worn-out saying'],
        ['Losing the game was a blessing in disguise.', '“a blessing in disguise” is a worn-out saying'],
        ['After the laptop froze, we were back to square one.', '“back to square one” is a worn-out saying'],
        ['We reached the station in the nick of time.', '“in the nick of time” is a worn-out saying']
      ]
    },
    alliteration: {
      name: 'alliteration', learn: 'alliteration', as: 'alliteration',
      why: 'The same first consonant sound starts several words close together.',
      examples: [
        ['The wild wind whirled across the wide water.', 'w starts wild, wind, whirled, wide and water'],
        ['Tama’s terrible tackle cost the team the trophy.', 't starts Tama’s, terrible, tackle, team and trophy'],
        ['The big brown bull blocked the bridge.', 'b starts big, brown, bull, blocked and bridge'],
        ['Pīwakawaka flitted and fluttered through the ferns.', 'f starts flitted, fluttered and ferns'],
        ['Mum made marvellous mince pies for the market.', 'm starts Mum, made, marvellous, mince and market'],
        ['Kiri’s kayak cut cleanly across the calm cove.', 'the same hard k sound starts Kiri’s, kayak, cut, cleanly, calm and cove: it is the sound that counts, not the letter']
      ]
    },
    onomatopoeia: {
      name: 'onomatopoeia', learn: 'onomatopoeia', as: 'onomatopoeia',
      why: 'The word sounds like the noise it names.',
      avoid: ['alliteration'],
      examples: [
        ['The kettle hissed and the toast popped.', '“hissed” and “popped” sound like the noises they name'],
        ['Crash! The tray hit the floor.', '“Crash!” sounds like the noise it names'],
        ['The gate creaked open in the wind.', '“creaked” sounds like the noise it names'],
        ['With a splash, Mia hit the water.', '“splash” sounds like the noise it names'],
        ['The fire crackled and spat all night.', '“crackled” sounds like the noise it names'],
        ['Insects buzzed lazily around the harakeke flowers.', '“buzzed” sounds like the noise it names']
      ]
    }
  };
  const FKEYS = Object.keys(FEATURES);
  // Two features clash when an example of one could be read as the other.
  const clash = (a, b) => (FEATURES[a].avoid || []).includes(b) || (FEATURES[b].avoid || []).includes(a);
  const pickFeatures = (rng, n) => {
    for (;;) {
      const s = rng.sample(FKEYS, n);
      if (s.every((a, i) => s.every((b, j) => i === j || !clash(a, b)))) return s;
    }
  };
  const fTitle = k => FEATURES[k].name[0].toUpperCase() + FEATURES[k].name.slice(1);

  Sci.topic({
    id: 'er2', unit: 'reading',
    title: 'Language Features',
    blurb: 'The techniques writers use to shape meaning, and the effect each one has on a reader.',
    hint: 'Name the feature, quote where it is used, then explain its effect: what it makes the reader think, feel or do, ' +
          'and how that serves the writer’s purpose. Hyperbole exaggerates; a rhetorical question expects no answer; ' +
          'an allusion refers to something well known; a pun plays on a double meaning; a cliché is an overused saying.',

    learn: [
      { id: 'hyperbole', title: 'Hyperbole',
        text: '<p>Deliberate <strong>exaggeration</strong>, not meant literally.</p><p><em>“The queue stretched all the way to Hamilton.”</em></p><p>Effect: emphasis, humour or strong feeling.</p>' },
      { id: 'rhetorical', title: 'Rhetorical question',
        text: '<p>A question asked for <strong>effect</strong>, not to get an answer.</p><p><em>“If we don’t protect our beaches, who will?”</em></p><p>Effect: makes the reader think, or quietly agree.</p>' },
      { id: 'repetition', title: 'Repetition',
        text: '<p>Using the <strong>same word or phrase</strong> again and again.</p><p><em>“We will not wait. We will not be silent. We will not give up.”</em></p><p>Effect: rhythm and emphasis; it sticks in the mind.</p>' },
      { id: 'listing', title: 'Listing',
        text: '<p>A <strong>series of items</strong>, one after another.</p><p><em>“Bottle caps, fishing line, chip packets and broken jandals.”</em></p><p>Effect: shows how much there is, or builds up detail.</p>' },
      { id: 'contrast', title: 'Contrast',
        text: '<p>Placing <strong>opposites</strong> side by side.</p><p><em>“Outside, the storm roared; inside, the kitchen was warm and still.”</em></p><p>Effect: each side makes the other stand out more.</p>' },
      { id: 'pun', title: 'Pun',
        text: '<p>A play on a word with <strong>two meanings</strong>, or two words that sound alike.</p><p><em>“We knead your business.”</em> (knead / need)</p><p>Effect: humour; it catches attention.</p>' },
      { id: 'allusion', title: 'Allusion',
        text: '<p>A reference to a <strong>well-known</strong> story, person or event, without explaining it.</p><p><em>“Our tiny goalkeeper was David facing their Goliath.”</em></p><p>Effect: packs in extra meaning for readers who know the reference.</p>' },
      { id: 'cliche', title: 'Cliché',
        text: '<p>An <strong>overused</strong> saying that has lost its freshness.</p><p><em>“At the end of the day …”, “every cloud has a silver lining”</em></p><p>Effect: familiar, but flat. Good writers usually find a fresher way to say it.</p>' },
      { id: 'alliteration', title: 'Alliteration',
        text: '<p>The <strong>same first consonant sound</strong> at the start of several words close together.</p><p><em>“The big brown bull blocked the bridge.”</em></p><p>It is the sound that counts: <em>calm</em> and <em>kayak</em> alliterate. Effect: catchy, easy to remember; hard sounds feel punchy, soft ones gentle.</p>' },
      { id: 'onomatopoeia', title: 'Onomatopoeia',
        text: '<p>A word that <strong>sounds like the noise</strong> it names.</p><p><em>“The kettle hissed and the toast popped.”</em> <em>Crash, buzz, creak, splash.</em></p><p>Effect: the reader can almost hear the scene, so it feels vivid.</p>' },
      { id: 'anecdote', title: 'Anecdote', years: '8',
        text: '<p>A <strong>short story about a real event or person</strong>, often personal, used to make a point, usually in persuasive writing.</p><p><em>“When I was nine, I watched my koro pull a plastic bag from a turtle’s mouth.”</em></p><p>Effect: makes an issue feel real and personal.</p>' },
      { id: 'effect', title: 'Explaining an effect', wide: true,
        text: '<ol class="learn-steps"><li><strong>Name</strong> the feature: “The writer uses hyperbole …”</li>' +
              '<li><strong>Quote</strong> it: “… ‘the queue stretched all the way to Hamilton’ …”</li>' +
              '<li><strong>Explain</strong> the effect on the reader: “… to show how long and frustrating the wait felt.”</li></ol>' +
              '<p>The same feature can have different effects in different texts, so always link it to the writer’s <strong>purpose</strong>: to inform, persuade or entertain.</p>' },
      { id: 'appeals', title: 'Extension: three appeals',
        text: '<p>Persuasive writers appeal to the audience in three ways:</p>' +
              Sci.table(['Appeal', 'Uses', 'Example'], [['<strong>Logos</strong>', 'logic and evidence', '“Ninety percent of beach rubbish is plastic.”'],
                ['<strong>Pathos</strong>', 'emotion', '“Imagine a turtle tangled in a bag.”'], ['<strong>Ethos</strong>', 'the speaker’s credibility', '“As a lifeguard for ten years, I …”']]) },
      { id: 'sound', title: 'Sound devices', years: '9', wide: true,
        text: Sci.table(['Device', 'Repeats or imitates', 'Example'], [
                ['<strong>Alliteration</strong>', 'the same first consonant sound', '“big, bold banners”'],
                ['<strong>Assonance</strong>', 'the same vowel sound inside words', '“alone, the old boat floated home”'],
                ['<strong>Sibilance</strong>', 's and sh sounds', '“the sea sighed and shushed”'],
                ['<strong>Onomatopoeia</strong>', 'the sound it names', '“crackle”, “thud”, “hiss”']]) +
              '<p>Sound shapes mood: soft s sounds can soothe, or sound sinister; hard b, k and t sounds feel harsh or energetic.</p>' },
      { id: 'irony', title: 'Three kinds of irony', years: '9', wide: true,
        text: Sci.table(['Kind', 'What happens', 'Example'], [
                ['<strong>Dramatic</strong>', 'the audience knows something a character does not', 'Romeo thinks Juliet is dead; we know she is asleep.'],
                ['<strong>Situational</strong>', 'the outcome is the opposite of what we expect', 'A fire station burns down.'],
                ['<strong>Verbal</strong>', 'someone says the opposite of what they mean', '“Lovely weather,” in a downpour.']]) +
              '<p>Bad luck is not irony. Rain on picnic day is just <strong>coincidence</strong>; rain stopping a rain dance is irony, because the outcome turns against the very thing that was intended.</p>' },
      { id: 'lineation', title: 'Line breaks in poetry', years: '9',
        text: '<p>An <strong>end-stopped</strong> line finishes with punctuation, so the reader pauses.</p>' +
              '<p><strong>Enjambment</strong>: the sentence runs on over the line break, pulling the reader forward.</p>' +
              '<p>A <strong>caesura</strong> is a pause in the middle of a line, made by punctuation: <em>“I knocked. No answer. Again.”</em></p>' +
              '<p>Poets use all three to control pace and emphasis.</p>' },
      { id: 'symbol', title: 'Symbol, motif and pathetic fallacy', years: '9', wide: true,
        text: '<p>A <strong>symbol</strong> is an object, colour or image that stands for a bigger idea: a seedling after a fire can stand for hope.</p>' +
              '<p>A <strong>motif</strong> is an image or idea that keeps returning through a text, gathering meaning each time.</p>' +
              '<p><strong>Pathetic fallacy</strong>: weather or nature that mirrors the characters’ feelings, such as a storm breaking as an argument starts.</p>' },
      { id: 'tone', title: 'Tone and mood', years: '9',
        text: '<p><strong>Tone</strong> is the writer’s or speaker’s attitude: how the text sounds. <em>Sarcastic, nostalgic, formal, urgent.</em></p>' +
              '<p><strong>Mood</strong> is the feeling the text creates in the reader. <em>Tense, eerie, joyful, calm.</em></p>' +
              '<p>Choose precise words: “nostalgic” says much more than “happy”.</p>' },
      { id: 'analyse', title: 'Analysing at Year 9', years: '9', wide: true,
        text: '<ol class="learn-steps"><li><strong>Technique:</strong> name it precisely.</li>' +
              '<li><strong>Evidence:</strong> quote briefly.</li>' +
              '<li><strong>Effect:</strong> explain how it works on the reader: the sound, the pace, the picture it creates.</li>' +
              '<li><strong>Purpose:</strong> say why the writer wanted that effect, and link it to the message or theme.</li></ol>' +
              '<p>Features often <strong>work together</strong>: short sentences and a sudden sound word can build and then break tension. Say how they combine.</p>' +
              '<p>To <strong>evaluate</strong>, judge how well a feature works for this audience and purpose, and say why.</p>' +
              '<p><em>“The repetition of ‘Our’ in ‘Our park. Our future. Our choice.’ builds a chant-like rhythm that unites the audience, persuading them the park is theirs to defend.”</em></p>' }
    ],

    examples: [
      {
        title: 'Example 1: naming a feature and explaining its effect',
        steps: [
          'The sentence: <em>“By the time the bus came, we had grown long grey beards.”</em>',
          '<strong>Name:</strong> nobody really grows a beard while waiting for a bus, so this is hyperbole.',
          '<strong>Effect:</strong> the exaggeration shows, with humour, how long and boring the wait felt.'
        ],
        result: 'Name it, quote it, explain its effect'
      },
      {
        title: 'Example 2: telling similar features apart',
        steps: [
          '<em>“Every cloud has a silver lining.”</em> An old, overused saying: a <strong>cliché</strong>.',
          '<em>“We knead your business.”</em> A double meaning (knead / need): a <strong>pun</strong>.',
          '<em>“Our goalkeeper was David facing their Goliath.”</em> A reference to a well-known story: an <strong>allusion</strong>.'
        ]
      }
    ],

    slots: [
      // 1 · Name the feature.
      {
        name: 'Name the feature', learn: 'effect',
        items: [Sci.gen(rng => {
          const k = rng.pick(FKEYS), f = FEATURES[k];
          const [text, clue] = rng.pick(f.examples);
          return C(rng, {
            prompt: `<em>“${text.replace(/^“|”$/g, '')}”</em> Which language feature is used here?`,
            right: f.name, wrong: rng.sample(FKEYS.filter(x => x !== k && !clash(k, x)), 3).map(x => FEATURES[x].name), wide: false,
            learn: f.learn, explain: `This is ${f.as}: ${clue}. ${f.why}`
          });
        })]
      },

      // 2 · Match features to examples.
      {
        name: 'Match the features', learn: 'effect',
        items: [Sci.gen(rng => {
          const four = pickFeatures(rng, 4);
          const ex = four.map(k => rng.pick(FEATURES[k].examples));
          return match(rng, 'Match each language feature to an example of it.',
            four.map((k, i) => [fTitle(k), ex[i][0]]),
            four.map((k, i) => `${fTitle(k)}: ${ex[i][1]}.`).join(' '));
        })]
      },

      // 3 · Sort examples into features.
      {
        name: 'Sort the examples', learn: 'effect',
        items: [Sci.gen(rng => {
          const three = pickFeatures(rng, 3);
          const items = three.flatMap((k, b) => FEATURES[k].examples.map(([text]) => ({ text, bin: b })));
          return Sci.sort(rng, {
            prompt: 'Which feature does each sentence use?',
            bins: three.map(fTitle),
            items, pick: 6,
            explain: three.map(k => `${fTitle(k)}: ${FEATURES[k].why[0].toLowerCase() + FEATURES[k].why.slice(1)}`).join(' ')
          });
        })]
      },

      // 4 · Find the feature in a short passage.
      {
        name: 'Find it in a passage', learn: 'effect',
        items: [
          ['hyperbole', 3, ['The bus was late again this morning.', 'We stood at the stop with our bags.', 'Nobody knew when it would come.', 'By the time it arrived, we had all grown long white beards.'],
            'Nobody grows a beard waiting for a bus: the exaggeration shows how endless the wait felt. The other lines are plain statements.'],
          ['a rhetorical question', 0, ['Is this really how we want our school creek to look?', 'It fills with litter after every lunchtime.', 'Most of it blows in from the field.', 'The council has offered to help with a clean-up.'],
            'The question expects no answer: the obvious reply, “no”, pushes readers to care about the creek. The other lines state facts.'],
          ['contrast', 1, ['Mere opened the door to her nan’s house.', 'Outside, the wind howled; inside, everything was warm and quiet.', 'She hung her wet coat by the fire.', 'A pot of soup was waiting on the stove.'],
            'The howling wind outside is set against the warm quiet inside. The other lines simply say what Mere did and saw.'],
          ['listing', 3, ['The storm hit the campsite at midnight.', 'Nobody was hurt, but the wind was fierce.', 'In the morning we saw the damage.', 'Tents, chairs, chilly bins, towels and a kayak lay across the beach.'],
            'Item after item (tents, chairs, chilly bins, towels, a kayak) shows how much the storm scattered. The other lines tell what happened.'],
          ['a pun', 1, ['A new café has opened near our school.', 'Its sign says: “Our coffee is always brew-tiful.”', 'Inside, the menu is short.', 'Most students go there for the hot chips.'],
            '“Brew-tiful” blends brew and beautiful: a play on words. The other lines describe the café plainly.'],
          ['an allusion', 2, ['The final was tied with one minute left.', 'Their striker was a head taller than anyone on our team.', 'It was David against Goliath.', 'The whistle blew and the crowd went quiet.'],
            '“David against Goliath” refers to the Bible story of a small fighter who beat a giant, without explaining it. The line about the striker is a plain fact; the allusion turns it into an underdog story.'],
          ['repetition', 0, ['We drove through rain. We drove through fog. We drove through the night.', 'The trip home took nine hours.', 'Dad sang along to the radio.', 'We finally arrived at two in the morning.'],
            '“We drove through” comes three times, so the trip feels endless. The other lines tell plain facts.'],
          ['a cliché', 1, ['The team had lost every game this season.', 'The coach told them, “At the end of the day, it’s all about trying your best.”', 'The players nodded.', 'Then they went back out to practise.'],
            '“At the end of the day” is an overused saying. The other lines tell what happened plainly.']
        ].map(([feat, at, lines, why]) => rng => Sci.spot(rng, {
          prompt: 'Read this short passage.',
          lines, wrong: at,
          cue: `Click the line that uses ${feat}.`,
          find: `uses ${feat}`,
          explain: why
        }))
      },

      // 5 · What is the effect?
      {
        name: 'What is the effect?', learn: 'effect',
        items: [
          rng => C(rng, { learn: 'hyperbole',
            prompt: '<em>“The queue for the new bubble tea shop stretched all the way to Hamilton.”</em> What is the main effect of the hyperbole?',
            right: 'It shows how long and frustrating the queue felt.', wrong: ['It tells the reader the queue really reached Hamilton.', 'It shows the shop is unpopular with most people.', 'It makes the queue sound calm and well organised.'],
            explain: 'Hyperbole is not meant literally: no queue really reached Hamilton. The exaggeration shows how the wait felt, and a huge queue means the shop is popular, not unpopular.' }),
          rng => C(rng, { learn: 'rhetorical',
            prompt: '<em>“If we don’t protect our beaches, who will?”</em> What is the main effect of this rhetorical question?',
            right: 'It leads readers to answer “us”, so they feel responsible.', wrong: ['It asks readers to post their answers to the writer.', 'It shows the writer is unsure who should protect beaches.', 'It lets readers decide that nobody really needs to act at all.'],
            explain: 'The writer expects no reply and is not unsure. The answer, “us”, is so obvious that readers are drawn into agreeing they must act.' }),
          rng => C(rng, { learn: 'repetition',
            prompt: '<em>“We will not wait. We will not be silent. We will not give up.”</em> What is the main effect of the repetition?',
            right: 'It hammers home how determined the speaker is.', wrong: ['It shows the speaker has run out of things to say.', 'It makes the speaker sound unsure and hesitant.', 'It slows the speech down so listeners can relax.'],
            explain: 'Each “We will not” lands like a blow, so the speaker sounds more determined, not unsure or out of ideas.' }),
          rng => C(rng, { learn: 'contrast',
            prompt: '<em>“Outside, the storm roared; inside, the kitchen was warm and still.”</em> What is the main effect of the contrast?',
            right: 'Next to the wild storm, the kitchen feels extra safe.', wrong: ['It makes the storm and the kitchen seem alike.', 'It makes the kitchen seem cold, gloomy and unwelcoming.', 'It shows the storm was not really very loud.'],
            explain: 'Placing opposites side by side makes each stand out more: the roaring storm makes the warm, still kitchen feel even safer.' }),
          rng => C(rng, { learn: 'listing',
            prompt: '<em>“The beach was covered with bottle caps, fishing line, chip packets and broken jandals.”</em> What is the main effect of the listing?',
            right: 'It piles up the rubbish so the problem feels huge.', wrong: ['It shows the rubbish was all the same kind.', 'It suggests there were only a few bits of rubbish.', 'It makes the beach sound lively and fun.'],
            explain: 'Item after item, four different kinds, builds up a picture of a lot of rubbish.' }),
          rng => C(rng, { learn: 'allusion',
            prompt: '<em>“Our team’s Cinderella season ended at midnight in the semi-final.”</em> What does the allusion suggest?',
            right: 'Their surprise success was magical but did not last.', wrong: ['The team played its semi-final at midnight.', 'The team was treated unfairly by the referees.', 'The team was expected to win the title from the very start.'],
            explain: 'Cinderella is an unexpected success whose magic ends at midnight. “Midnight” is not a real time here, and an underdog was not expected to win.' }),
          rng => C(rng, { learn: 'pun',
            prompt: 'A bakery’s sign says: <em>“We knead your business.”</em> Why does it work as a pun?',
            right: '“Knead” sounds like “need”, so the sign means two things.', wrong: ['“Knead” is spelt wrongly, which makes people laugh.', '“Knead” is just an old spelling of “need”, so it means the same.', 'Bakers are always in need of more customers.'],
            explain: 'Knead (what you do to dough) and need sound alike but mean different things. The sign says “we need your business” and points to baking at once.' }),
          rng => C(rng, { learn: 'cliche',
            prompt: '<em>“At the end of the day, it’s all about teamwork.”</em> What is the effect of the cliché?',
            right: 'It sounds familiar but adds nothing fresh.', wrong: ['It surprises the reader with a new idea.', 'It proves teamwork matters with clear evidence.', 'It makes the writer sound original and clever.'],
            explain: 'Clichés are easy to understand but usually weaken writing: readers have heard them so often that they skim past.' })
        ]
      },

      // 6 · Features and purpose.
      {
        name: 'Features for a purpose', learn: 'effect',
        items: [
          rng => C(rng, { learn: 'rhetorical',
            prompt: 'A student wants classmates to answer “nobody” in their heads, and so agree that buying plastic bottles makes no sense. Which sentence does that best?',
            right: 'Why would anyone buy a plastic bottle when the water fountain costs nothing?',
            wrong: ['Refillable bottles are cheaper than plastic ones over a year.', 'Plastic bottles, cans, cups and wrappers fill our bins.', 'Our bins overflow with a mountain of plastic every single hour.'],
            explain: 'Only the rhetorical question gets readers to supply the answer, “nobody”, themselves. The fact, the list and the hyperbole tell them instead of asking.' }),
          rng => C(rng, { learn: 'listing',
            prompt: 'A speech needs to show how many <strong>different kinds</strong> of rubbish wash up on the beach. Which sentence does that best?',
            right: 'Bottle caps, fishing line, chip packets and jandals wash up every tide.',
            wrong: ['A million tonnes of rubbish wash up on our beach every single tide.', 'How can we let our beautiful beach become a rubbish dump?', 'At the end of the day, beach rubbish is everyone’s problem.'],
            explain: 'Listing names the kinds one after another. The hyperbole only exaggerates the amount, the rhetorical question names no rubbish, and the cliché is vague.' }),
          rng => C(rng, { learn: 'hyperbole',
            prompt: 'A writer wants to show, with humour, how annoying a long car trip was. Which sentence does that best?',
            right: 'My little brother complained about the trip roughly four million times.',
            wrong: ['My brother complained every hour of the nine-hour trip.', 'We stopped at Taupō, Tūrangi, Waiouru, Taihape and Bulls on the way home.', 'The trip was long, and my little brother complained a lot.'],
            explain: '“Four million times” is an impossible number: hyperbole, and the exaggeration is what makes it funny. The others are accurate, so they inform rather than amuse.' }),
          rng => C(rng, { learn: 'hyperbole',
            prompt: 'Which feature would be <strong>least</strong> suitable in a science report on water quality?',
            right: 'Hyperbole', wrong: ['A list of the tests carried out', 'Precise, technical words', 'Headings for each section'],
            explain: 'A report must be accurate. Deliberate exaggeration would make readers doubt the results.' }),
          rng => C(rng, { learn: 'repetition',
            prompt: 'A speech to save a local park needs a closing line with a strong, memorable rhythm. Which line does that best?',
            right: 'Our park. Our future. Our choice.',
            wrong: ['Thank you for listening to my speech today.', 'In conclusion, the park should stay open.', 'The park has trees, a playground and a pond.'],
            explain: 'Repeating “Our” three times gives the ending a beat listeners remember. The list of what the park has gives detail, not rhythm.' }),
          rng => C(rng, { learn: 'contrast',
            prompt: 'Which sentence shows most sharply how Ana changed over the year?',
            right: 'At the start of the year Ana hid at the back; by the end, she led the debate team.',
            wrong: ['Ana was shy, quiet, nervous and unsure when she first started at the school in February.', 'Ana joined the debate team in May and spoke in three debates.', 'Was Ana, the quiet girl at the back, ever going to speak up?'],
            explain: 'Contrast sets “hid at the back” against “led the debate team”, so the change stands out. The others show Ana at only one point in time.' }),
          rng => C(rng, { learn: 'pun',
            prompt: 'A café owner wants a sign with a playful double meaning that makes people smile. Which sign does that?',
            right: 'There’s a latte love in every cup.',
            wrong: ['Fresh coffee, hot chocolate, tea and smoothies.', 'The best coffee in the whole universe.', 'Coffee so good you will come back for more.'],
            explain: '“A latte love” sounds like “a lot of love”: a pun. The others are a list, hyperbole and a plain boast, with no double meaning.' })
        ]
      },

      // 7 · Spot the misconception.
      {
        name: 'Spot the misconception', learn: 'effect',
        items: [
          rng => Sci.spot(rng, { learn: 'rhetorical', prompt: 'A student analyses a line from a speech.',
            lines: ['The writer asks, “Who wants to breathe dirty air?”', 'This is a rhetorical question.', 'The writer asks because they do not know the answer.', 'It leads readers to agree that nobody wants dirty air.'],
            wrong: 2, explain: 'The writer knows the answer, “nobody”, and expects readers to supply it silently. A rhetorical question makes readers think, or agree; it is not a request for information.' }),
          rng => Sci.spot(rng, { learn: 'hyperbole', prompt: 'A student analyses a line from a story.',
            lines: ['The narrator says the bag “weighed more than a car”.', 'This is hyperbole.', 'It tells us the bag’s exact weight.', 'It shows how heavy and tiring the bag felt.'],
            wrong: 2, explain: 'Hyperbole is not meant literally. It exaggerates to show a feeling.' }),
          rng => Sci.spot(rng, { learn: 'cliche', prompt: 'A student analyses a saying in a story.',
            lines: ['“Every cloud has a silver lining” appears in the story.', 'This is a pun, because it has two meanings.', 'It is a very common, overused saying.', 'So it is an example of a cliché.'],
            wrong: 1, explain: 'There is no play on words here. It is a cliché: an overused saying.' }),
          rng => Sci.spot(rng, { learn: 'pun', prompt: 'A student analyses a sign.',
            lines: ['The sign says “We knead you” outside a bakery.', '“Knead” sounds like “need”.', 'This makes it an allusion.', 'The double meaning adds humour.'],
            wrong: 2, explain: 'A play on words with a double meaning is a pun. An allusion refers to a well-known story or person.' }),
          rng => Sci.spot(rng, { learn: 'listing', prompt: 'A student analyses a speech.',
            lines: ['The speech mentions “plastic bags, bottles, straws and wrappers”.', 'This is listing.', 'Listing always makes writing boring.', 'Here it shows how many kinds of rubbish there are.'],
            wrong: 2, explain: 'No feature always has the same effect. Here the list builds up how big the problem is.' }),
          rng => Sci.spot(rng, { learn: 'allusion', prompt: 'A student analyses a sports report.',
            lines: ['The report calls the goalkeeper “our David against their Goliath”.', 'This refers to a well-known story.', 'That makes it an allusion.', 'It means our goalkeeper was sure to lose.'],
            wrong: 3, explain: 'In the story, small David beats the giant Goliath. The allusion makes the goalkeeper an underdog who might win against the odds, not a certain loser.' })
        ]
      },

      // 8 · True or false.
      {
        name: 'True or false', learn: 'effect',
        items: [
          rng => TF(rng, { statement: '“Every cloud has a silver lining” is a pun.', answer: false, learn: 'cliche', explain: 'No word in it has a double meaning. It is a cliché: a saying used so often it has gone stale.' }),
          rng => TF(rng, { statement: '“The bag weighed more than a car” is meant to be taken literally.', answer: false, learn: 'hyperbole', explain: 'Nobody could carry a bag that heavy. It is hyperbole: the exaggeration shows how heavy the bag felt.' }),
          rng => TF(rng, { statement: 'A rhetorical question is always phrased as a question.', answer: true, learn: 'rhetorical', explain: 'It still has a question mark. What makes it rhetorical is that no answer is expected: “Who doesn’t enjoy a long weekend?”' }),
          rng => TF(rng, { statement: 'An allusion refers to a well-known story, person or event.', answer: true, learn: 'allusion', explain: 'Calling a small goalkeeper “David facing Goliath” points to the Bible story without explaining it.' }),
          rng => TF(rng, { statement: '<em>“Unlike her loud brother, Mere was quiet.”</em> This sentence uses listing.', answer: false, learn: 'contrast', explain: 'There is no series of items. It uses contrast: quiet Mere is set against her loud brother.' }),
          rng => TF(rng, { statement: 'In <em>“Every day she trained. Every day she failed. Every day she came back.”</em> the repetition makes her sound determined.', answer: true, learn: 'repetition', explain: 'Each “Every day” shows her coming back again, so the repetition builds her determination.' }),
          rng => TF(rng, { statement: 'Hyperbole usually suits a science report.', answer: false, learn: 'hyperbole', explain: 'A report must be accurate, and exaggeration would make readers doubt it. Hyperbole suits stories, humour and some persuasive writing.' }),
          rng => TF(rng, { statement: '<em>“The fisherman’s new boat was reel-y impressive.”</em> This is a pun.', answer: true, learn: 'pun', explain: '“Reel-y” sounds like “really” and names a fishing reel: two meanings at once.' }),
          rng => TF(rng, { statement: 'A language feature always has exactly the same effect, whatever the text.', answer: false, explain: 'The effect depends on the text, its purpose and its audience. A list can show a mess in one text and plenty in another.' }),
          rng => TF(rng, { statement: 'An anecdote is a short story about a real event or person, often personal, used to make a point.', answer: true, learn: 'anecdote', explain: '“When I was nine, I watched my koro pull a plastic bag from a turtle’s mouth” makes an issue feel real.' }),
          rng => TF(rng, { statement: '<em>“Our park. Our future. Our choice.”</em> would suit a persuasive speech better than a science report.', answer: true, explain: 'The repetition builds feeling and rhythm, which persuades; a report needs plain, precise statements.' }),
          rng => TF(rng, { statement: 'A cliché is usually the freshest way to make a point.', answer: false, learn: 'cliche', explain: 'A cliché is the opposite: an overused saying. A specific detail is usually fresher.' })
        ]
      },

      // 9 · Replace the cliché.
      {
        name: 'Fresher than a cliché', learn: 'cliche',
        items: [
          ['The test was a piece of cake.', 'I finished the test with twenty minutes to spare.',
            ['Honestly, the test was a walk in the park for me.', 'The test was really, really easy for all of us.', 'The test was as easy as pie, if you ask me.'],
            'Twenty minutes to spare is a detail the reader can picture, and it shows how easy the test was. “Really, really easy” is plain but vague; “a walk in the park” and “easy as pie” are just other clichés.'],
          ['Only time will tell if the new skate park is a success.', 'By summer we will know whether the skate park is busy.',
            ['Time will tell whether the new skate park works.', 'It’s anyone’s guess if the skate park will work.', 'We will find out about the skate park at some point.'],
            '“By summer” and “busy” say when and how we will know. “At some point” is vague; “time will tell” and “anyone’s guess” are clichés.'],
          ['She was as quiet as a mouse.', 'She slipped into the room so softly that nobody looked up.',
            ['She was as quiet as a church mouse that evening.', 'She came into the room and was very, very quiet.', 'You could have heard a pin drop when she came into the room.'],
            'Nobody looking up shows how quiet she was. “Very, very quiet” tells without showing; the church mouse and the pin drop are clichés.'],
          ['After the laptop crashed, we were back to square one.', 'After the laptop crashed, we had to rewrite all three pages.',
            ['After the laptop crashed, it was back to the drawing board.', 'After the laptop crashed, we started from scratch.', 'After the laptop crashed, we were back where we started.'],
            'Only the fresh version says what was lost: three pages. “Back where we started” is vague, and “back to the drawing board” and “from scratch” are clichés.'],
          ['Missing the bus was a blessing in disguise.', 'Missing the bus meant Hemi was home when his sister fell off her bike.',
            ['Missing the bus turned out to be a silver lining for Hemi.', 'Missing the bus was a stroke of luck, as it turned out.', 'Missing the bus turned out to be a good thing for Hemi in the end.'],
            'The fresh version says why missing the bus was good: Hemi was there to help. “A good thing in the end” is vague; the silver lining and the stroke of luck are clichés.'],
          ['We reached the station in the nick of time.', 'We reached the platform just as the doors began to close.',
            ['We reached the station very quickly and just made it.', 'We reached the station at the eleventh hour.', 'We reached the station without a moment to spare.'],
            'The closing doors are a detail we can picture. “Just made it” is vague; “the eleventh hour” and “without a moment to spare” are clichés.']
        ].map(([cliche, fresh, others, why]) => rng => C(rng, {
          prompt: `<em>“${cliche}”</em> Which version replaces the cliché with something fresher and more precise?`,
          right: fresh, wrong: others,
          explain: why
        }))
      },

      // 10 · Extension.
      {
        name: 'Extension: persuasion and beyond', learn: 'appeals', challenge: 'also',
        items: [
          rng => C(rng, { tag: EXT, prompt: 'A speech says: <em>“Ninety percent of the rubbish on our beaches is plastic.”</em> Which appeal is this mainly using?',
            right: 'Logos: an appeal to logic and evidence', wrong: ['Pathos: an appeal to emotion', 'Ethos: an appeal to the speaker’s credibility'],
            explain: 'A statistic is evidence, so it appeals to logic.' }),
          rng => C(rng, { tag: EXT, prompt: '<em>“As a lifeguard for ten years, I have seen what rips can do.”</em> Which appeal is this mainly using?',
            right: 'Ethos: an appeal to the speaker’s credibility', wrong: ['Logos: an appeal to logic and evidence', 'Pathos: an appeal to emotion'],
            explain: 'The speaker shows why we should trust them on this topic.' }),
          rng => C(rng, { tag: EXT, prompt: '<em>“Imagine a baby turtle, tangled in a plastic bag, slowly losing its fight.”</em> Which appeal is this mainly using?',
            right: 'Pathos: an appeal to emotion', wrong: ['Logos: an appeal to logic and evidence', 'Ethos: an appeal to the speaker’s credibility'],
            explain: 'The image is designed to make the audience feel sad and want to act.' }),
          rng => C(rng, { tag: EXT, learn: 'anecdote', prompt: 'Why might a persuasive speaker open with an anecdote?',
            right: 'It makes the issue feel personal and real.', wrong: ['It shows the speaker is an expert on the topic.', 'It gives the audience the statistics first.', 'It avoids taking a side until the end.'],
            explain: 'A short story about a real event draws the audience in before the reasons and evidence. Expertise would be ethos, and statistics would be logos.' }),
          rng => C(rng, { tag: EXT, prompt: 'Which sentence combines hyperbole <strong>and</strong> contrast?',
            right: 'The classroom was a furnace; the library next door was the South Pole.', wrong: ['The classroom was a furnace today, and the library next door was hot too.', 'The classroom was warm; the library next door was cool.', 'The classroom was hotter than the library next door today.'],
            explain: '“Furnace” and “South Pole” exaggerate (hyperbole), and they are set against each other (contrast). A furnace beside a hot library has no contrast; warm beside cool has no exaggeration.' }),
          rng => C(rng, { tag: EXT, prompt: 'Which sentence combines a rhetorical question <strong>and</strong> hyperbole?',
            right: 'Who doesn’t love waiting forty years for a bus?', wrong: ['Who doesn’t love waiting for a late bus?', 'We waited forty years for the bus.', 'Why was the bus forty minutes late today?'],
            explain: 'Nobody waits forty years (hyperbole), and nobody is expected to answer (rhetorical question). “Why was the bus late?” is a real question with an answer.' }),
          rng => C(rng, { tag: EXT, prompt: 'A persuasive writer wants a claim to sound as certain as possible. Which version does that?',
            right: 'This plan will cut litter.', wrong: ['This plan might cut litter.', 'This plan could cut litter.', 'This plan may possibly cut litter.'],
            explain: 'Words such as might, could and may soften a claim. “Will” sounds certain, which makes it more persuasive, but it must be backed by evidence.' })
        ]
      },

      // ── Year 9 challenge: these positions appear only in the challenge set.

      // 11 · Sound devices.
      {
        name: 'Year 9: sound devices', learn: 'sound', challenge: 'only',
        items: [
          rng => C(rng, { prompt: '<em>“The silent snake slid slowly through the grass, hissing softly.”</em> Which sound device creates the hissing effect?',
            right: 'Sibilance', wrong: ['Assonance', 'Rhyme', 'Rhythm'],
            explain: 'The repeated s sounds (silent, snake, slid, slowly, hissing, softly) imitate a hiss. Sibilance is the name for repeated s and sh sounds.' }),
          rng => C(rng, { prompt: '<em>“Alone, the old boat floated slowly home.”</em> Which sound device is used?',
            right: 'Assonance', wrong: ['Sibilance', 'Onomatopoeia', 'Alliteration'],
            explain: 'The long “o” vowel sound repeats inside the words: alone, old, boat, floated, slowly, home. It slows the line and makes it feel lonely.' }),
          rng => C(rng, { prompt: '<em>“The fire crackled, the kettle whistled, and the door banged shut.”</em> Which sound device is used?',
            right: 'Onomatopoeia', wrong: ['Assonance', 'Rhyme', 'Sibilance'],
            explain: '“Crackled”, “whistled” and “banged” sound like the noises they name.' }),
          rng => C(rng, { prompt: '<em>“Big, bold, bright and brilliant: the best bike is back.”</em> Which sound device is used?',
            right: 'Alliteration', wrong: ['Assonance', 'Sibilance', 'Onomatopoeia'],
            explain: 'The same first consonant sound, b, starts word after word. It makes the slogan punchy and easy to remember.' }),
          rng => C(rng, { prompt: '<em>“The sea sighed and shushed against the sand.”</em> What is the main effect of the sibilance?',
            right: 'Soft s and sh sounds imitate gentle waves, so it feels calm.',
            wrong: ['The hissing sounds make the sea feel violent and dangerous.', 'It repeats vowel sounds inside words to slow the line down.', 'The s sounds show the sea is whispering a secret.'],
            explain: 'Sibilance is soft and breathy here, like waves on sand: nothing in “sighed” suggests danger. Repeating vowel sounds would be assonance.' }),
          rng => C(rng, { prompt: '<em>“Crack! The bat struck the ball, and it thudded into the fence.”</em> Why does the writer use onomatopoeia here?',
            right: 'The reader can almost hear the hit, so it feels immediate.',
            wrong: ['The sounds slow the moment down so it feels calm and gentle.', 'It tells the reader exactly how far the ball travelled.', 'The sound words show the ball was hit softly and carefully.'],
            explain: 'Sound words put the reader inside the moment. “Crack” and “thudded” are sharp and heavy, not soft or calm, and they say nothing about distance.' })
        ]
      },

      // 12 · Line breaks in poetry.
      {
        name: 'Year 9: line breaks', learn: 'lineation', challenge: 'only',
        items: [
          rng => C(rng, { prompt: '<p class="poem"><em>The tide came in across the stones<br>and took the castle we had built<br>before the sun went down.</em></p>Look at the ends of lines 1 and 2. What is this technique called?',
            right: 'Enjambment', wrong: ['Caesura', 'End-stopped lines', 'Assonance'],
            explain: 'There is no punctuation at the end of lines 1 and 2: the sentence runs on over the line breaks. That is enjambment.' }),
          rng => C(rng, { prompt: '<p class="poem"><em>I knocked. No answer. Again.<br>The hallway held its breath.</em></p>Look at the middle of line 1. What is this called?',
            right: 'Caesura', wrong: ['Enjambment', 'End-stopped lines', 'Rhythm'],
            explain: 'The full stops make pauses inside line 1. A pause within a line, usually made by punctuation, is a caesura.' }),
          rng => C(rng, { prompt: '<p class="poem"><em>The bell rang loud and long.<br>The yard fell still.<br>We waited.</em></p>Look at the end of each line. What are lines like these called?',
            right: 'End-stopped lines', wrong: ['Enjambment', 'Caesura', 'Sibilance'],
            explain: 'Every line finishes with a full stop, so the reader pauses: the lines are end-stopped.' }),
          rng => C(rng, { prompt: '<p class="poem"><em>and still I ran, and ran, and ran<br>until the road ran out<br>beneath my feet</em></p>What is the main effect of the enjambment?',
            right: 'The lines spill on without a stop, so we rush like the runner.',
            wrong: ['Each line ends in a firm pause, slowing the reader right down.', 'The run-on lines show the runner is calm and in no hurry.', 'The lines rhyme, so the poem sounds like a cheerful song.'],
            explain: 'With no stopping point at the line ends, the reader is carried along, matching the breathless running. The lines do not rhyme, and nothing pauses at the line ends.' }),
          rng => C(rng, { prompt: '<p class="poem"><em>He turned. Stopped. Listened.<br>Something moved in the dark.</em></p>What is the main effect of the caesuras in line 1?',
            right: 'The pauses slow the pace, so we hold our breath with him.',
            wrong: ['The pauses speed the line up so it feels cheerful.', 'The full stops show he has finished and feels calm.', 'They join the two lines into one flowing sentence.'],
            explain: 'Each full stop forces a pause, so the moment stretches out and the tension grows. Pauses slow a line; they do not speed it up or join it to the next.' }),
          rng => C(rng, { prompt: 'A poet wants the reader to rush breathlessly through a description of a flood. Which technique would help most?',
            right: 'Enjambment, so each line spills into the next', wrong: ['End-stopped lines, each ending with a full stop', 'A caesura in every line', 'A long pause at the end of each line'],
            explain: 'Enjambment removes the stopping points at line ends. The other choices all add pauses, which slow the reader down.' })
        ]
      },

      // 13 · Irony.
      {
        name: 'Year 9: irony', learn: 'irony', challenge: 'only',
        items: [
          ['The town’s new fire station burned down a week after it opened.', 'Situational irony', 'A fire station is the last building we expect to burn: the outcome is the opposite of what we expect.'],
          ['Stepping out into the pouring rain, Mere smiled and said, “Perfect beach weather.”', 'Verbal irony', 'Mere says the opposite of what she means.'],
          ['In <em>Romeo and Juliet</em>, the audience knows Juliet has only taken a sleeping potion, but Romeo believes she is dead.', 'Dramatic irony', 'The audience knows something the character does not.'],
          ['At a pantomime, the children shout “He’s behind you!” because they can see the villain and the hero cannot.', 'Dramatic irony', 'The audience can see what the character cannot.'],
          ['The school’s “Keep Our Grounds Tidy” poster competition left the hall covered in paper scraps.', 'Situational irony', 'A tidiness competition made a mess: the opposite of what was intended.'],
          ['After the team lost 40–0, the coach said, “Well, that went brilliantly.”', 'Verbal irony', 'The coach means the opposite of “brilliantly”.'],
          ['It rained on the day of the school picnic.', 'Coincidence (just bad luck)', 'Rain on a picnic day is bad luck, not irony: nothing about a picnic makes rain the opposite of what was intended.'],
          ['The rain dance at the school fair was cancelled because of rain.', 'Situational irony', 'A rain dance is meant to bring rain, yet the rain stopped it: the outcome turns against the very thing intended. That is more than bad luck.']
        ].map(([s, right, why]) => rng => C(rng, {
          prompt: `${s}<br>Which kind of irony is this, if any?`,
          right, wrong: ['Dramatic irony', 'Situational irony', 'Verbal irony', 'Coincidence (just bad luck)'].filter(x => x !== right).slice(0, 3),
          explain: why
        })).concat([
          rng => C(rng, { prompt: 'Why do writers use dramatic irony?',
            right: 'We know more than the character, so we wait tensely for the truth.',
            wrong: ['It lets a character say the opposite of what they really mean.', 'It surprises the audience with an ending nobody saw coming.', 'It makes the weather match how the characters are feeling.'],
            explain: 'The gap between what we know and what the character knows creates suspense. Saying the opposite is verbal irony; a surprise outcome is situational irony; weather matching feelings is pathetic fallacy.' })
        ])
      },

      // 14 · Symbol and motif.
      {
        name: 'Year 9: symbol and motif', learn: 'symbol', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'In a short story, Ana wears her late grandmother’s pounamu pendant and holds it whenever she is afraid. What does the pendant most likely symbolise?',
            right: 'Strength drawn from her grandmother', wrong: ['Her fear of losing more family', 'Her family’s wealth and status', 'Her wish to forget the past'],
            explain: 'She reaches for it when afraid, and it calms her, so it stands for the comfort and strength her grandmother still gives. It is what she turns to against fear, not the fear itself.' }),
          rng => C(rng, { prompt: 'A story ends with a green seedling pushing up through the ash of a burnt forest. What does the seedling most likely symbolise?',
            right: 'Hope and a new beginning', wrong: ['Danger that is still to come', 'The end of the forest forever', 'How lonely the narrator feels'],
            explain: 'New life rising from destruction is a classic symbol of hope.' }),
          rng => C(rng, { prompt: 'In a novel, a locked gate appears again and again: when Sam is sent away, when he is refused a job, and when his friends leave him out. What is this repeated image called?',
            right: 'A motif', wrong: ['A symbol', 'Situational irony', 'Pathetic fallacy'],
            explain: 'Each gate may work as a symbol of being shut out, but the question is about the image returning again and again, gathering meaning each time: that makes it a motif.' }),
          rng => C(rng, { prompt: '<em>“As the two brothers argued, the sky darkened and thunder rolled over the hills.”</em> Which technique is this?',
            right: 'Pathetic fallacy: the weather mirrors the characters’ feelings',
            wrong: ['Dramatic irony: the reader knows more than the brothers', 'Onomatopoeia: the words sound like thunder', 'Hyperbole: the storm is bigger than any real storm could be'],
            explain: 'The storm matches the anger between the brothers.' }),
          rng => C(rng, { prompt: 'What is the difference between a symbol and a motif?',
            right: 'A symbol stands for an idea; a motif keeps returning.',
            wrong: ['A symbol is an object; a motif is a feeling.', 'A symbol appears many times; a motif appears only once.', 'A symbol is hidden; a motif is always stated outright.'],
            explain: 'A symbol can be an object, colour or image that stands for a bigger idea. A motif can be a repeated symbol, but what makes it a motif is that it returns through the text.' })
        ]
      },

      // 15 · Tone and mood.
      {
        name: 'Year 9: tone and mood', learn: 'tone', challenge: 'only',
        items: [
          rng => C(rng, { prompt: '<em>“Oh good, another meeting about meetings. Just what my week needed.”</em> Which word best describes the tone?',
            right: 'Sarcastic', wrong: ['Nostalgic', 'Celebratory', 'Ominous'],
            explain: 'The speaker says the opposite of what they feel, mockingly.' }),
          rng => C(rng, { prompt: '<em>“I still remember Sunday mornings in Nan’s kitchen: the radio murmuring, flour on everything, and the smell of rēwena bread.”</em> Which word best describes the tone?',
            right: 'Nostalgic', wrong: ['Sarcastic', 'Urgent', 'Ominous'],
            explain: 'The writer looks back fondly at a happy time that has passed.' }),
          rng => C(rng, { prompt: '<em>“The house had been empty for years. Tonight, a light was on in the attic.”</em> What mood does this create?',
            right: 'Eerie and unsettling', wrong: ['Joyful and relaxed', 'Warm and nostalgic', 'Mocking and sarcastic'],
            explain: 'A light in a house that should be empty makes the reader uneasy.' }),
          rng => C(rng, { prompt: '<em>“Act now. Every day we wait, another hectare of bush is lost.”</em> Which word best describes the tone?',
            right: 'Urgent', wrong: ['Nostalgic', 'Light-hearted', 'Sarcastic'],
            explain: 'The command “Act now” and the daily loss press the reader to act immediately.' }),
          rng => C(rng, { prompt: '<em>“Students are reminded that the library closes at 3 pm on Fridays.”</em> Which best describes the tone?',
            right: 'Formal and neutral', wrong: ['Angry and urgent', 'Sarcastic and mocking', 'Warm and nostalgic'],
            explain: 'It states information plainly, with no emotion.' }),
          rng => C(rng, { prompt: 'What is the difference between tone and mood?',
            right: 'Tone is the writer’s attitude; mood is what the reader feels.',
            wrong: ['Tone is the feeling in the reader; mood is the writer’s attitude.', 'Tone is only found in speeches; mood is only found in stories.', 'They mean exactly the same thing.'],
            explain: 'A writer can take a calm tone while creating a tense mood in the reader.' })
        ]
      },

      // 16 · Features working together, and judging effectiveness.
      {
        name: 'Year 9: features working together', learn: 'analyse', challenge: 'only',
        items: [
          rng => C(rng, { prompt: '<em>“The bush was silent. No birds. No wind. Then, somewhere behind us, a branch snapped.”</em> How do the features work together here?',
            right: 'Short sentences build a tense hush that “snapped” breaks.',
            wrong: ['Long, flowing sentences make the bush feel calm and peaceful.', 'Short sentences make it calm, so “snapped” feels gentle.', 'Repeating “No” lists what is missing, making the bush dull.'],
            explain: 'The pace and the sound word combine: the short, quiet build-up makes the sudden noise more startling. The sentences are short, not flowing, and the hush is tense, not calm or dull.' }),
          rng => C(rng, { prompt: '<em>“Every year we lose more. More forest. More birds. More of what makes this place home. If not now, when?”</em> How do the features work together here?',
            right: 'Repeating “More” piles up the loss; the question demands action.',
            wrong: ['Repeating “More” shows growth; the question asks listeners for ideas.', 'A list of statistics proves it; the question asks for data.', 'Hyperbole makes the loss funny; the question softens it.'],
            explain: 'Each “More” adds another loss, and “If not now, when?” expects the answer “now”. “More” here counts what is lost, not growth, and the question wants action, not ideas or data.' }),
          rng => C(rng, { prompt: '<em>“Outside, the city roared with traffic and sirens; inside the tiny flat, Mum hummed softly over the stove.”</em> How do the features work together here?',
            right: 'Roaring city against soft humming makes the flat feel safe.',
            wrong: ['The contrasting sounds show the flat is as noisy as the city.', 'The semicolon joins them to show the city and flat are alike.', 'Hyperbole shows the flat is noisier than the city outside.'],
            explain: '“Roared” and “hummed softly” are opposite sounds, and the contrast makes the flat feel like a refuge. Contrast sets things apart; it does not make them alike.' }),
          rng => C(rng, { prompt: 'A café’s slogan reads: <em>“Fresh. Fast. Fantastic. Why settle for less?”</em> How do the features work together?',
            right: 'Alliteration makes it catchy; the question implies others are worse.',
            wrong: ['Alliteration makes it catchy; the question asks for customer feedback.', 'Assonance slows it down; the question shows the café is unsure.', 'Onomatopoeia imitates coffee; the question is a pun on “less”.'],
            explain: 'Three punchy f words stick in the mind, and the question implies the answer “I shouldn’t”, so other cafés seem second best. It is rhetorical, so it asks for no feedback.' }),
          rng => C(rng, { prompt: 'A speech to Year 7 students about joining a beach clean-up opens with: <em>“According to a recent report, marine debris accumulation rates have increased substantially.”</em> Why is this opening likely to be <strong>less effective</strong> for this audience?',
            right: 'Its formal, technical words may lose eleven-year-olds.',
            wrong: ['Evidence is never persuasive in a speech to students.', 'It uses too much hyperbole for a serious topic.', 'It is far too emotional and personal for a speech.'],
            explain: 'Evaluating means judging a feature against the audience and purpose. Evidence can persuade, and this line is neither exaggerated nor emotional; but “marine debris accumulation rates” does not suit eleven-year-olds. A vivid image or an anecdote would engage them more.' })
        ]
      },

      // 17 · The strongest analysis.
      {
        name: 'Year 9: the strongest analysis', learn: 'analyse', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'A speech ends: <em>“Our park. Our future. Our choice.”</em> Which is the strongest analysis?',
            right: 'Repeating “Our” builds a chant that unites the audience, persuading them the park is theirs to defend.',
            wrong: ['Repeating “Our” three times makes the speech sound slow and sad, showing the speaker has given up.', 'The writer uses repetition.', 'The writer repeats “Our” three times, which is a good technique.'],
            explain: 'The strongest answer names the technique, quotes it, explains its effect and links it to the writer’s purpose. An effect has to fit the text: a speaker who has given up would not end with “Our choice”.' }),
          rng => C(rng, { prompt: 'A story says: <em>“The classroom was a furnace.”</em> Which is the strongest analysis?',
            right: 'The metaphor “a furnace” makes us feel how stifling the room is, which explains why nobody can concentrate.',
            wrong: ['The metaphor “a furnace” shows the room is cosy and warm, which explains why the students feel relaxed.', 'The writer uses a metaphor to make the writing more interesting.', 'This is a metaphor because it compares two things.'],
            explain: 'The strongest explains the effect and links it to the story. A furnace is fiercely, uncomfortably hot, not cosy, so the other full-length answer misreads the effect; the short ones only name or define.' }),
          rng => C(rng, { prompt: 'A poem says: <em>“The sea sighed and shushed against the sand.”</em> Which is the strongest analysis?',
            right: 'Sibilance in “sighed and shushed” imitates soft waves, creating a calm mood that matches the speaker’s peace.',
            wrong: ['Sibilance in “sighed and shushed” imitates crashing waves, creating a violent mood that shows the speaker’s fear.', 'There is sibilance, which is when a writer uses s sounds.', 'This line is good because it uses lots of techniques.'],
            explain: 'Technique, evidence, effect and purpose are all there in the strongest answer. “Sighed” and “shushed” are soft sounds, so “crashing” and “violent” misread them.' }),
          rng => C(rng, { prompt: 'A student writes: <em>“The writer uses a rhetorical question, ‘If not us, then who?’”</em> What should come next to make this a strong analysis?',
            right: 'Its effect on the reader, and how that serves the purpose', wrong: ['Another example of a rhetorical question from the text', 'A definition of what a rhetorical question is', 'A summary of what the whole text is about'],
            explain: 'The student has named and quoted. The thinking is in explaining the effect and the purpose.' }),
          rng => C(rng, { prompt: 'Which sentence <strong>evaluates</strong> a feature, rather than just identifying it?',
            right: 'The turtle anecdote works best, because it turns a distant statistic into a story we can picture.',
            wrong: ['The writer tells an anecdote about a turtle in paragraph two, then gives a statistic about plastic.', 'The writer uses an anecdote about a turtle.', 'An anecdote is a short story about a real event.'],
            explain: 'Evaluating means judging how well something works, and saying why. Describing where the anecdote and the statistic appear, however fully, only identifies them.' })
        ]
      },

      // 18 · Name it from memory: typed recall, with small spelling slips forgiven.
      {
        name: 'Year 9: name the device', learn: 'sound', challenge: 'only',
        items: [
          // Only features whose examples carry no second feature.
          Sci.gen(rng => {
            const say = { hyperbole: ['hyperbole'], rhetorical: ['rhetorical question', 'a rhetorical question'], pun: ['pun', 'a pun'],
                          allusion: ['allusion', 'an allusion'], cliche: ['cliché', 'cliche', 'a cliché', 'a cliche'],
                          alliteration: ['alliteration'], onomatopoeia: ['onomatopoeia'] };
            const k = rng.pick(Object.keys(say)), f = FEATURES[k];
            const [text, clue] = rng.pick(f.examples);
            return Sci.recall(rng, { prompt: `<em>“${text.replace(/^“|”$/g, '')}”</em> Name the language feature used here.`,
              answer: say[k], near: FKEYS.filter(x => x !== k).map(x => FEATURES[x].name), learn: f.learn,
              explain: `This is ${f.as}: ${clue}.` });
          }),
          rng => Sci.recall(rng, { prompt: '<em>“The wind whispered across the grass, hushing the restless sea.”</em> Name the sound device made by the soft s and sh sounds running through the line.',
            answer: 'sibilance', near: ['assonance', 'alliteration'],
            explain: '<strong>Sibilance</strong>: whispered, across, grass, hushing, restless, sea. The hushing sounds imitate the wind.' }),
          rng => Sci.recall(rng, { prompt: '<em>“Deep in the dream, the creek gleamed green.”</em> Name the sound device made by the long e vowel sound repeated inside the words.',
            answer: 'assonance', near: ['sibilance', 'alliteration', 'resonance'],
            explain: '<strong>Assonance</strong>: deep, dream, creek, gleamed, green. Repeated vowel sounds inside words; alliteration repeats the first consonant sound.' }),
          rng => Sci.recall(rng, { prompt: '<em>“The rain pattered, the gutters gurgled and the gate clanged.”</em> “Pattered”, “gurgled” and “clanged” imitate the noises they name. What is the name for words like these?',
            answer: 'onomatopoeia', near: ['alliteration'],
            explain: '<strong>Onomatopoeia</strong>: the words sound like the noises. (“Gutters gurgled” also alliterates, but the question is about the noise words.)' }),
          rng => Sci.recall(rng, { prompt: '<em>“Proud pūkeko picked their path through the paddock.”</em> Name the sound device made by the p sound starting word after word.',
            answer: 'alliteration', near: ['assonance', 'sibilance'],
            explain: '<strong>Alliteration</strong>: proud, pūkeko, picked, path, paddock all start with p.' }),
          rng => Sci.recall(rng, { learn: 'lineation', prompt: '<p class="poem"><em>The river carried every leaf<br>it found along the bank<br>down to the waiting sea.</em></p>The sentence runs on over the ends of lines 1 and 2, with no punctuation there. Name the technique.',
            answer: ['enjambment', 'enjambement'], near: ['caesura'],
            explain: '<strong>Enjambment</strong>: the sentence carries on over the line breaks, pulling the reader forward like the river.' }),
          rng => Sci.recall(rng, { learn: 'lineation', prompt: '<p class="poem"><em>She waited. Nothing. Then a knock.<br>The door swung slowly in.</em></p>Name the technique: the pauses made by the full stops in the middle of line 1.',
            answer: ['caesura', 'caesuras', 'caesurae', 'cesura'], near: ['enjambment'],
            explain: 'A pause in the middle of a line, made by punctuation, is a <strong>caesura</strong>.' }),
          rng => Sci.recall(rng, { learn: 'lineation', prompt: '<p class="poem"><em>The tide went out.<br>The gulls flew home.<br>The beach was ours.</em></p>Every line finishes with a full stop. What are lines like these called?',
            answer: ['end-stopped', 'end-stopped lines', 'end stopped', 'end stopped lines', 'endstopped'], near: ['enjambment'],
            explain: 'Lines that finish with punctuation, so the reader pauses, are <strong>end-stopped</strong>.' })
        ]
      }
    ]
  });



  // ═══ R1 Word roots and origins ════════════════════════════════════════════
  // Reading › Comprehension › Vocabulary (Years 7–8): many English words come
  // from Anglo-Saxon, Latin and Greek; Greek and Latin roots and affixes (tele-,
  // bio-, auto-, pre-, sub-) help with unfamiliar words; strategies include
  // context, morphemes, word origins, glossaries and dictionaries; glossaries
  // and online dictionaries support kupu Māori in New Zealand texts.
  // Extension: everyday Anglo-Saxon words beside formal Latin ones.

  const ROOTS = [
    ['tele', 'far', 'Greek', 'telescope, telephone'], ['bio', 'life', 'Greek', 'biology, biography'], ['auto', 'self', 'Greek', 'autograph, automatic'],
    ['graph', 'write, draw', 'Greek', 'autograph, paragraph'], ['micro', 'small', 'Greek', 'microscope, microphone'], ['phon', 'sound', 'Greek', 'telephone, symphony'],
    ['geo', 'earth', 'Greek', 'geography, geology'], ['chron', 'time', 'Greek', 'chronological, synchronise'], ['therm', 'heat', 'Greek', 'thermometer, thermal'],
    ['scope', 'look at', 'Greek', 'microscope, periscope'], ['port', 'carry', 'Latin', 'transport, portable'], ['dict', 'say', 'Latin', 'predict, dictionary'],
    ['aqua', 'water', 'Latin', 'aquarium, aquatic'], ['struct', 'build', 'Latin', 'construct, structure'], ['rupt', 'break', 'Latin', 'erupt, interrupt'],
    ['vis', 'see', 'Latin', 'visible, vision'], ['aud', 'hear', 'Latin', 'audible, audience'], ['script', 'write', 'Latin', 'script, manuscript'],
    ['ject', 'throw', 'Latin', 'eject, project'], ['tract', 'pull', 'Latin', 'tractor, attract']
  ];
  // [prefix, meaning, a word that uses it, and the prefix it is easily confused with]
  const PREFIXES = [['pre-', 'before', 'preview, prehistoric', 'post- means after'], ['sub-', 'under', 'submarine, subway', 'above is super-'],
                    ['inter-', 'between', 'international, interval', 'across is trans-'], ['anti-', 'against', 'antiseptic, antisocial', 'before is ante-, as in antenatal'],
                    ['trans-', 'across', 'transport, transatlantic', 'between is inter-'], ['super-', 'above, beyond', 'superhuman, supersonic', 'under is sub-'],
                    ['mis-', 'wrongly', 'misspell, misunderstand', 'not is un-, in- or dis-'], ['re-', 'again', 'rewrite, replay', 'wrongly is mis-'],
                    ['semi-', 'half', 'semicircle, semifinal', 'many is multi-'], ['multi-', 'many', 'multicultural, multimedia', 'half is semi-'],
                    ['uni-', 'one', 'unicycle, uniform', 'two is bi-, as in bicycle'], ['circum-', 'around', 'circumference, circumnavigate', 'across is trans-']];
  // Each wrong meaning gets one part right and one wrong, so the student has to use both.
  const BUILT = [
    ['telescope', 'tele (far) + scope (look at)', 'an instrument for looking at faraway things', ['an instrument for looking at very small things', 'an instrument for hearing faraway sounds', 'a machine for writing to faraway people'], 'periscope, telephone'],
    ['biography', 'bio (life) + graph (write)', 'a written account of someone’s life', ['the scientific study of living things', 'a written description of the Earth', 'a life spent travelling the world'], 'biology, paragraph'],
    ['microscope', 'micro (small) + scope (look at)', 'an instrument for looking at very small things', ['an instrument for looking at things far away', 'an instrument for hearing very quiet sounds', 'an instrument for measuring very small amounts'], 'microphone, periscope'],
    ['submarine', 'sub (under) + marine (sea)', 'a vessel that travels under the sea', ['a vessel that travels across the sea', 'a passage that runs under a road', 'a vessel that sails between islands'], 'subway, marine'],
    ['transport', 'trans (across) + port (carry)', 'to carry from one place to another', ['to carry something back again', 'to send a message across a distance', 'to be able to be carried easily'], 'portable, transatlantic'],
    ['predict', 'pre (before) + dict (say)', 'to say what will happen before it happens', ['to say what happened after it is over', 'to write down what will happen beforehand', 'to prepare something before it happens'], 'dictate, contradict'],
    ['thermometer', 'therm (heat) + meter (measure)', 'an instrument that measures temperature', ['an instrument that measures how long things take', 'an instrument that produces heat', 'an instrument that measures distance'], 'thermal, speedometer'],
    ['interrupt', 'inter (between) + rupt (break)', 'to break into the middle of something', ['to carry something between two places', 'to break something into small pieces', 'to burst out suddenly from inside'], 'erupt, international'],
    ['audible', 'aud (hear) + ible (able to be)', 'able to be heard', ['able to be seen', 'able to hear clearly', 'a group of people listening'], 'audience, visible'],
    ['chronological', 'chron (time) + logical', 'arranged in time order', ['arranged by size', 'arranged in alphabetical order', 'arranged by place on a map'], 'chronic, synchronise']
  ];
  // [sentence, word, meaning, wrong meanings, the clue that unlocks it]
  const CONTEXT = [
    ['After the arduous climb, the trampers collapsed at the hut.', 'arduous', 'difficult and tiring', ['short and easy', 'cold and wet', 'quiet and peaceful'],
      'The trampers <em>collapsed at the hut</em>, so the climb must have worn them out.'],
    ['The tiny, frail chick could barely lift its head.', 'frail', 'weak and delicate', ['loud and noisy', 'fat and healthy', 'brightly coloured'],
      'The chick <em>could barely lift its head</em>, so it must be weak.'],
    ['Mere was elated when she heard she had won the scholarship.', 'elated', 'extremely happy', ['confused', 'disappointed', 'tired'],
      'Winning a scholarship is <em>good news</em>, so she must have been very happy.'],
    ['The river was so murky that we could not see the bottom.', 'murky', 'dark and cloudy', ['clear and shallow', 'fast and cold', 'warm and still'],
      'They <em>could not see the bottom</em>, so the water must have been hard to see through.'],
    ['The children were boisterous after the long morning inside, racing and shouting across the field.', 'boisterous', 'noisy and full of energy', ['tired and ready for a sleep', 'quiet and well behaved', 'sad and lonely'],
      'They were <em>racing and shouting</em> after a <em>long morning inside</em>: noisy and full of energy.'],
    ['The old tōtara was colossal; five people could not reach around it.', 'colossal', 'extremely large', ['very old', 'quite small', 'easily broken'],
      '<em>Five people could not reach around it</em>, so the tree must be huge.'],
    ['He gave a terse reply and walked off without another word.', 'terse', 'short and unfriendly', ['long and detailed', 'warm and kind', 'loud and cheerful'],
      'He <em>walked off without another word</em>, so the reply must have been short and cold.'],
    ['The ancient waka was fragile, so nobody was allowed to touch it.', 'fragile', 'easily broken', ['very heavy', 'brightly painted', 'recently made'],
      '<em>Nobody was allowed to touch it</em> because touching could damage it, and it is <em>ancient</em>, so not recently made.'],
    ['Unlike her gregarious brother, Aroha preferred to sit alone.', 'gregarious', 'sociable, enjoying company', ['shy and quiet', 'clever and hard-working', 'older and taller'],
      '<em>Unlike</em> signals a contrast: Aroha liked to sit alone, so her brother must be the opposite, someone who enjoys company. Shy and quiet describes Aroha, not him.'],
    ['The kererū is frugivorous, which means it eats mainly fruit.', 'frugivorous', 'eating mainly fruit', ['eating mainly insects', 'active mainly at night', 'found only in the bush'],
      '<em>Which means</em> signals a definition: the sentence explains the word for you. Look for <em>which means</em>, <em>that is</em> and <em>or</em>.'],
    ['Keep hazardous items, such as bleach and matches, locked away.', 'hazardous', 'likely to cause harm', ['expensive to replace', 'used for cleaning', 'rarely needed'],
      '<em>Such as</em> signals examples: bleach and matches are both dangerous. Matches are not for cleaning, so “used for cleaning” fits only one example.']
  ];
  const KUPU = [['whānau', 'family'], ['kai', 'food'], ['mahi', 'work'], ['aroha', 'love, compassion'], ['whenua', 'land'], ['awa', 'river'],
                ['maunga', 'mountain'], ['moana', 'sea, ocean'], ['tamariki', 'children'], ['kaitiaki', 'guardian'], ['ako', 'learn, teach'], ['kōrero', 'talk, conversation']];

  Sci.topic({
    id: 'er1', unit: 'reading',
    title: 'Word Roots and Origins',
    blurb: 'Working out unfamiliar words from their parts, their history and their context.',
    hint: 'Break the word into parts. Greek and Latin roots carry meaning (tele = far, scope = look at, port = carry, dict = say), and prefixes change it ' +
          '(pre = before, sub = under, inter = between). Then check against the context of the sentence.',

    learn: [
      { id: 'roots', title: 'Greek and Latin roots', wide: true,
        text: Sci.table(['Root', 'Means', 'From', 'In'], ROOTS.slice(0, 12).map(([r, m, o, e]) => [`<strong>${r}</strong>`, m, o, e])) },
      { id: 'roots2', title: 'More roots', wide: true,
        text: Sci.table(['Root', 'Means', 'From', 'In'], ROOTS.slice(12).map(([r, m, o, e]) => [`<strong>${r}</strong>`, m, o, e])) },
      { id: 'prefixes', title: 'Prefixes', wide: true,
        text: Sci.table(['Prefix', 'Means', 'In'], PREFIXES.map(([p, m, e]) => [`<strong>${p}</strong>`, m, e])) +
              '<p>To make an opposite, use <strong>un-, in-, dis-</strong>. In- changes to fit the next sound: <em>im</em>possible, <em>il</em>legal, <em>ir</em>responsible.</p>' },
      { id: 'build', title: 'Working out a word',
        text: '<ol class="learn-steps"><li>Split it into parts: <em>tele + scope</em></li><li>Use what each part means: far + look at</li><li>Put it together: an instrument for looking at faraway things</li><li>Check it makes sense in the sentence</li></ol>' },
      { id: 'context', title: 'Using context',
        text: '<p>The words around an unfamiliar word often give clues.</p><p><em>After the <strong>arduous</strong> climb, the trampers collapsed.</em></p><p>They collapsed, so the climb must have been difficult and tiring.</p>' },
      { id: 'origins', title: 'Where English words come from',
        text: '<ul><li><strong>Anglo-Saxon</strong> (Old English): short everyday words like <em>house, eat, good, sun</em></li>' +
              '<li><strong>Latin</strong>: many longer, formal and academic words like <em>construct, visible, audience</em></li>' +
              '<li><strong>Greek</strong>: many science and technical words like <em>biology, thermometer, microscope</em></li></ul>' },
      { id: 'kupu', title: 'Kupu Māori in New Zealand texts',
        text: '<p>Many New Zealand texts use kupu Māori. A text’s <strong>glossary</strong> or an online dictionary helps with meaning and pronunciation.</p>' +
              Sci.table(['Kupu', 'Meaning'], KUPU.slice(0, 8)) },
      { id: 'register', title: 'Extension: everyday or formal?',
        text: '<p>English often has an everyday Anglo-Saxon word and a formal Latin one for the same idea:</p>' +
              Sci.table(['Everyday (Anglo-Saxon)', 'Formal (Latin)'], [['begin', 'commence'], ['ask', 'enquire'], ['help', 'assist'], ['end', 'terminate']]) +
              '<p>Formal writing often uses the Latin word; friendly writing the Anglo-Saxon one.</p>' },
      { id: 'roots9', title: 'Harder Greek and Latin roots', years: '9', wide: true,
        text: '<p>Many harder words, especially in science and social studies, are built from these roots.</p>' +
              Sci.table(['Root', 'Means', 'From', 'In'], [
                ['<strong>bene</strong>', 'good, well', 'Latin', 'benefit, benevolent'],
                ['<strong>mal</strong>', 'bad, badly', 'Latin', 'malfunction, malnutrition'],
                ['<strong>omni</strong>', 'all', 'Latin', 'omnivore, omnipresent'],
                ['<strong>vor</strong>', 'eat', 'Latin', 'carnivore, herbivore'],
                ['<strong>cred</strong>', 'believe', 'Latin', 'credible, incredible'],
                ['<strong>mort</strong>', 'death', 'Latin', 'mortal, immortal'],
                ['<strong>demo</strong>', 'people', 'Greek', 'democracy, demographic'],
                ['<strong>-cracy</strong>', 'rule, power', 'Greek', 'democracy, autocracy'],
                ['<strong>-phobia</strong>', 'fear', 'Greek', 'arachnophobia, acrophobia'],
                ['<strong>-logy</strong>', 'study of', 'Greek', 'zoology, psychology'],
                ['<strong>path</strong>', 'feeling; disease', 'Greek', 'sympathy, pathology'],
                ['<strong>phil</strong>', 'love', 'Greek', 'philosophy, philanthropist'],
                ['<strong>anthrop</strong>', 'human', 'Greek', 'anthropology, philanthropist'],
                ['<strong>hydro</strong>', 'water', 'Greek', 'hydrant, dehydrated'],
                ['<strong>photo</strong>', 'light', 'Greek', 'photograph, photosynthesis']]) },
      { id: 'subjectwords', title: 'Roots unlock subject words', years: '9', wide: true,
        text: '<p>Science and social studies are full of long words built from roots. Break them up and they explain themselves.</p>' +
              Sci.table(['Word', 'Parts', 'Meaning'], [
                ['photosynthesis', 'photo (light) + synthesis (putting together)', 'plants using light to make food'],
                ['herbivore', 'herb (plant) + vor (eat)', 'an animal that eats only plants'],
                ['democracy', 'demo (people) + cracy (rule)', 'rule by the people, through voting'],
                ['pathology', 'path (disease) + logy (study of)', 'the study of disease'],
                ['hydroelectric', 'hydro (water) + electric', 'electricity generated from moving water']]) },
      { id: 'wordclass', title: 'Suffixes change word class', years: '9', wide: true,
        text: '<p>A suffix often changes a word’s <strong>class</strong>: the job it does in a sentence.</p>' +
              Sci.table(['Suffixes', 'Usually make', 'Examples'], [
                ['-tion, -ness, -ment, -ity, -er, -or', 'a <strong>noun</strong> (a thing, idea or person)', 'creation, kindness, movement, ability, builder'],
                ['-ify, -ise, -en', 'a <strong>verb</strong> (an action)', 'simplify, organise, strengthen'],
                ['-ous, -ful, -less, -able, -ive', 'an <strong>adjective</strong> (describes a noun)', 'dangerous, careful, fearless, readable, expensive'],
                ['-ly', 'an <strong>adverb</strong> (describes a verb)', 'carefully, quickly']]) +
              '<p>Usually, not always: <em>wooden</em> is an adjective, <em>handful</em> a noun and <em>friendly</em> an adjective. Check the job the word does in the sentence.</p>' +
              '<p>A <strong>word family</strong> shares a root: <em>create</em> (verb), <em>creation</em> (noun), <em>creative</em> (adjective), <em>creatively</em> (adverb). Pick the member that fits the job in your sentence.</p>' },
      { id: 'antonyms', title: 'Antonyms and negative prefixes', years: '9', wide: true,
        text: '<p><strong>Synonyms</strong> have similar meanings (<em>empty, vacant</em>). <strong>Antonyms</strong> are opposites (<em>generous, mean</em>).</p>' +
              '<p>Many antonyms are made with a negative prefix: <strong>un-, in-, im-, il-, ir-, dis-, non-</strong>. <em>honest → dishonest, legal → illegal.</em></p>' +
              '<p>Watch out: <em>invaluable</em> means so valuable it cannot be measured, and <em>inflammable</em> means the same as <em>flammable</em> (easily set on fire). Neither is an opposite.</p>' },
      { id: 'idioms', title: 'Idiomatic expressions', years: '9', wide: true,
        text: '<p>An <strong>idiom</strong> is a fixed phrase whose meaning cannot be worked out from its separate words. Read it as a whole, using the context.</p>' +
              Sci.table(['Idiom', 'Means'], [
                ['spill the beans', 'reveal a secret'], ['under the weather', 'unwell'],
                ['bite the bullet', 'face something unpleasant you cannot avoid'], ['cut to the chase', 'get to the main point'],
                ['she’ll be right (NZ and Australia)', 'it will be fine']]) },
      { id: 'borrowed', title: 'Words borrowed into English', years: '9', wide: true,
        text: '<p>English has borrowed words from many languages, often naming things that arrived with them.</p>' +
              Sci.table(['From', 'Borrowed words'], [
                ['French', 'ballet, café, restaurant'], ['Italian', 'piano, spaghetti'], ['Spanish', 'mosquito, canyon'],
                ['German', 'kindergarten'], ['Arabic', 'algebra'], ['Hindi', 'shampoo'], ['Japanese', 'tsunami, karaoke'], ['Old Norse', 'sky, egg']]) +
              '<p>New Zealand English has borrowed many words from <strong>te reo Māori</strong>: <em>kia ora, whānau, kai, haka, kūmara, mana</em>.</p>' +
              '<p>Borrowing goes both ways: te reo Māori took <em>hipi</em> (sheep) and <em>miraka</em> (milk) from English.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: working out “transport”',
        steps: ['Split it: <strong>trans</strong> + <strong>port</strong>.', 'Trans means across; port means carry.', 'So <em>transport</em> means to carry across, from one place to another.']
      },
      {
        title: 'Example 2: a word family',
        steps: ['<em>Visible, vision, visual, revise</em> all contain <strong>vis</strong>, meaning see.', 'Knowing one root unlocks a whole family of words.']
      }
    ],

    slots: [
      { name: 'Match roots to meanings', learn: 'roots',
        items: [Sci.gen(rng => {
          const four = rng.sample(ROOTS, 4);
          return Sci.match(rng, 'Match each root to its meaning.', four.map(([r, m]) => [r, m]),
            four.map(([r, m, , e]) => `${r} = ${m} (${e})`).join('; ') + '.');
        })] },
      { name: 'Prefix meanings', learn: 'prefixes',
        items: [Sci.gen(rng => {
          const [p, m, e, not] = rng.pick(PREFIXES);
          return C(rng, { prompt: `What does the prefix <strong>${p}</strong> mean?`, right: m,
            wrong: rng.sample(PREFIXES.filter(x => x[0] !== p).map(x => x[1]), 3), wide: false,
            explain: `${p} means “${m}”, as in ${e}. Careful: ${not}.` });
        }), Sci.gen(rng => {
          // Negative prefixes: in- changes its spelling to fit the next sound.
          const [base, p, whole, why] = rng.pick([
            ['responsible', 'ir-', 'irresponsible', 'in- becomes ir- before r, as in irregular'],
            ['legal', 'il-', 'illegal', 'in- becomes il- before l, as in illogical'],
            ['possible', 'im-', 'impossible', 'in- becomes im- before p, b and m, as in impatient'],
            ['perfect', 'im-', 'imperfect', 'in- becomes im- before p, b and m, as in imbalance'],
            ['visible', 'in-', 'invisible', 'in- keeps its spelling before most letters, as in incorrect'],
            ['honest', 'dis-', 'dishonest', 'honest takes dis-; “unhonest” is not a word'],
            ['agree', 'dis-', 'disagree', 'dis- often makes the opposite of a verb, as in disappear'],
            ['happy', 'un-', 'unhappy', 'un- is the commonest opposite prefix for everyday words, as in unkind']
          ]);
          return C(rng, { learn: 'prefixes', prompt: `Which prefix turns <strong>${base}</strong> into its opposite?`, right: p,
            wrong: rng.sample(['un-', 'in-', 'im-', 'il-', 'ir-', 'dis-'].filter(x => x !== p), 3), wide: false,
            explain: `<strong>${whole}</strong>: ${why}.` });
        })] },
      { name: 'Work out the meaning', learn: 'build',
        items: [Sci.gen(rng => {
          const [w, parts, right, wrong, more] = rng.pick(BUILT);
          return C(rng, { prompt: `<strong>${w}</strong> comes from <em>${parts}</em>. What does it mean?`, right, wrong,
            explain: `Put both parts together: ${parts} gives “${right}”. Each other meaning misreads a part, or adds one that is not there. The same parts turn up in ${more}.` });
        })] },
      { name: 'Same root', learn: 'roots2',
        items: [Sci.gen(rng => {
          const [r, m, , e] = rng.pick(ROOTS);
          const fam = e.split(', ')[0];
          const others = rng.sample(ROOTS.filter(x => x[0] !== r), 3).map(x => x[3].split(', ')[1]);
          return C(rng, { prompt: `Which word shares a root with <strong>${fam}</strong>, meaning “${m}”?`,
            right: e.split(', ')[1], wrong: others, wide: false,
            explain: `Both contain <strong>${r}</strong>, meaning ${m}: ${e}.` });
        })] },
      { name: 'Which root helps?', learn: 'roots',
        items: [Sci.gen(rng => {
          // Words not in the tables: spotting a known root inside a new word.
          const [w, r, gloss] = rng.pick([
            ['dictator', 'dict', 'a ruler whose say is law'], ['export', 'port', 'to carry goods out of a country'],
            ['telepathy', 'tele', 'sensing someone’s thoughts from far away'], ['geologist', 'geo', 'a scientist who studies the earth’s rocks'],
            ['chronicle', 'chron', 'a record of events in time order'], ['thermostat', 'therm', 'a switch that keeps heat at a set level'],
            ['aquaplane', 'aqua', 'to slide across a film of water'], ['infrastructure', 'struct', 'what is built to run a city, such as roads and pipes'],
            ['rupture', 'rupt', 'a break or burst'], ['visor', 'vis', 'the part of a helmet you see through'],
            ['auditorium', 'aud', 'a hall where an audience listens'], ['inscription', 'script', 'words written or carved on something'],
            ['reject', 'ject', 'to throw back, or refuse'], ['distract', 'tract', 'to pull someone’s attention away'],
            ['microbe', 'micro', 'a tiny living thing'], ['phonics', 'phon', 'the sounds that letters make']
          ]);
          const [, m] = ROOTS.find(x => x[0] === r);
          const sameIdea = x => x[1].split(', ').some(mm => m.split(', ').includes(mm));
          const wrong = rng.sample(ROOTS.filter(x => !w.includes(x[0]) && !sameIdea(x)), 3).map(x => `${x[0]} (${x[1]})`);
          return C(rng, { prompt: `Which root helps you work out what <strong>${w}</strong> means?`, right: `${r} (${m})`, wrong, wide: false,
            explain: `<strong>${w}</strong> contains <strong>${r}</strong> (${m}): ${gloss}. The other roots are not in the word.` });
        })] },
      { name: 'Meaning from context', learn: 'context',
        items: CONTEXT.map(([s, w, right, wrong, why]) => rng => C(rng, {
          prompt: `<em>${s.replace(w, `<strong>${w}</strong>`)}</em> What does <strong>${w}</strong> most likely mean?`, right, wrong,
          explain: why })) },
      { name: 'Build the word', learn: 'build',
        items: [Sci.gen(rng => {
          // The note gives one part; the student supplies the other and joins them.
          const [clue, ans, part, how] = rng.pick([
            ['able to be seen', 'visible', 'It is built on vis (see).', 'vis (see) + ible (able to be)'],
            ['not able to be heard', 'inaudible', 'It is built on aud (hear).', 'in (not) + aud (hear) + ible (able to be)'],
            ['to break into the middle of something', 'interrupt', 'It ends in rupt (break).', 'inter (between) + rupt (break): keep both r’s where the parts join'],
            ['an instrument for measuring heat', 'thermometer', 'It ends in meter (measure).', 'therm (heat) + o + meter (measure)'],
            ['the story of your own life, written by you', 'autobiography', 'It contains bio (life).', 'auto (self) + bio (life) + graphy (writing)'],
            ['to carry across', 'transport', 'It ends in port (carry).', 'trans (across) + port (carry)'],
            ['to say beforehand', 'predict', 'It ends in dict (say).', 'pre (before) + dict (say)'],
            ['a tank for keeping water animals', 'aquarium', 'It ends in rium, meaning a place for.', 'aqua (water) + rium (a place for)'],
            ['to pull towards', 'attract', 'It ends in tract (pull).', 'at (towards) + tract (pull): keep both t’s where the parts join'],
            ['to spell wrongly', 'misspell', 'It is built on spell.', 'mis (wrongly) + spell: keep both s’s where the parts join']
          ]);
          return Sci.word(rng, { prompt: `Write the word that means <em>${clue}</em>.`, note: part, answer: ans, explain: `<strong>${ans}</strong>: ${how}.` });
        })] },
      { name: 'Kupu Māori', learn: 'kupu',
        items: [Sci.gen(rng => {
          const four = rng.sample(KUPU, 4);
          return Sci.match(rng, 'Match each kupu Māori to its meaning.', four, 'A text glossary or an online dictionary such as Te Aka helps with the meaning and pronunciation of kupu Māori.');
        })] },
      { name: 'True or false', learn: 'origins',
        items: [
          rng => TF(rng, { statement: '“Portable” and “export” share a root meaning carry.', answer: true, learn: 'roots2', explain: 'Both contain port (carry). Portable: able to be carried (-able = able to be). Export: carried out of a country. The same root is in import and transport.' }),
          rng => TF(rng, { statement: '“Submerge” means to rise above the water.', answer: false, learn: 'prefixes', explain: 'Sub- means under: to submerge is to go under the water, as a submarine does. Rising out of the water is to emerge.' }),
          rng => TF(rng, { statement: 'A bilingual student speaks two languages.', answer: true, learn: 'prefixes', explain: 'Bi- means two (bicycle) and lingu means tongue or language (linguist): two languages.' }),
          rng => TF(rng, { statement: '“Invisible” and “inedible” use the same prefix, meaning not.', answer: true, learn: 'prefixes', explain: 'In- = not: not able to be seen, not able to be eaten.' }),
          rng => TF(rng, { statement: '“Geography” means the study of rocks.', answer: false, learn: 'roots', explain: 'Geo = earth and graph = write: geography describes the earth and its places. The study of rocks is geology (-logy = study of).' }),
          rng => TF(rng, { statement: '“Telephone” and “television” share a root meaning sound.', answer: false, learn: 'roots', explain: 'They share tele (far). Phon (sound) is only in telephone; vis (see) is in television.' }),
          rng => TF(rng, { statement: 'Every word in the family <em>visible, vision, visual, revise</em> contains a root meaning see.', answer: true, learn: 'roots2', explain: 'All four contain vis (see). To revise is to see again: to look over your work.' }),
          rng => TF(rng, { statement: 'In a New Zealand story, <em>“Tama helped his whānau load the car”</em> tells you that whānau means friends.', answer: false, learn: 'kupu', explain: 'The sentence only shows that whānau are people Tama helps. A glossary or a dictionary such as Te Aka gives the meaning: family, including extended family.' })
        ] },
      { name: 'Extension: everyday or formal?', learn: 'register', challenge: 'also',
        items: [
          rng => C(rng, { tag: EXT, prompt: 'Which word is the formal, Latin-based partner of <strong>begin</strong>?', right: 'commence', wrong: ['start', 'open', 'undertake'], explain: '“Commence” came from Latin, through French. Begin, start and open are Old English; “undertake” sounds formal, but it is built from two short everyday words, under and take, not from Latin.' }),
          rng => C(rng, { tag: EXT, prompt: 'Which word is the everyday, Anglo-Saxon partner of <strong>assist</strong>?', right: 'help', wrong: ['facilitate', 'support', 'accommodate'], explain: '“Help” is Old English. Facilitate, support and accommodate all came into English from Latin, some through French.' }),
          rng => C(rng, { tag: EXT, prompt: 'A formal letter says: <em>Please enquire at reception.</em> What is the everyday version?', right: 'Please ask at reception.', wrong: ['Please commence at reception.', 'Please terminate at reception.', 'Please assist at reception.'], explain: '“Enquire” is the formal Latin-based word for “ask”.' }),
          rng => C(rng, { tag: EXT, learn: 'origins', prompt: 'Why do science words often use Greek roots?', right: 'Scientists built new words from Greek parts.', wrong: ['The ancient Greeks invented all of science.', 'Greek was England’s language when science began.', 'Science words came to England with Greek traders.'], explain: 'Words like thermometer and microscope were made from Greek parts, long after ancient Greece, to name new inventions and ideas. They were built, not borrowed through trade, and English, not Greek, was spoken in England.' }),
          rng => C(rng, { tag: EXT, prompt: '“Chronic” shares a root with “chronological”. What might a chronic illness be?', right: 'One that lasts a long time', wrong: ['One that is very painful', 'One that is caught from animals', 'One that affects the skin'], explain: 'Chron = time: a chronic illness continues over a long time.' }),
          rng => C(rng, { tag: EXT, prompt: 'What does <strong>circumnavigate</strong> mean?', right: 'To sail all the way around', wrong: ['To sail under', 'To sail across once', 'To sail backwards'], explain: 'Circum = around; navigate = sail or steer.' })
        ] },

      // ── Year 9 challenge: these positions appear only in the challenge set.

      // 11 · Harder roots.
      { name: 'Year 9: harder roots', learn: 'roots9', challenge: 'only',
        items: [
          rng => C(rng, { prompt: '<strong>bene</strong> means good or well. A <strong>benevolent</strong> ruler is most likely …',
            right: 'kind, and wanting to help others', wrong: ['cruel, and wanting to harm others', 'good at winning battles and wars', 'wealthy and fond of fine things'],
            explain: 'Bene (well) + vol (wish): wishing others well. “Good at winning battles” uses the wrong sense of good, and nothing in the word means wealth. A ruler who wants to harm people would be <em>malevolent</em>, with mal (bad).' }),
          rng => C(rng, { prompt: 'The report said many of the children were suffering from <strong>malnutrition</strong>. What does this mean?',
            right: 'Not getting enough of the right food', wrong: ['An allergy that makes some foods unsafe to eat', 'Illness caused by eating food that has gone bad', 'Eating meals too quickly to digest them'],
            explain: 'Mal (bad, badly) + nutrition (nourishment): badly nourished, over weeks and months. Food that has gone bad causes food poisoning, which is a different thing: the food is bad, not the nourishment.' }),
          rng => C(rng, { prompt: 'Using <strong>auto</strong> (self) and <strong>-cracy</strong> (rule, power), what is an <strong>autocracy</strong>?',
            right: 'A country ruled by one person with total power', wrong: ['A country ruled by the people through voting', 'A country with no government at all', 'A country run by machines'],
            explain: 'Auto (self) + cracy (rule): one person rules by themselves. Rule by the people is a democracy.' }),
          rng => C(rng, { prompt: '<strong>acro</strong> means height or top. What is <strong>acrophobia</strong>?',
            right: 'An extreme fear of heights', wrong: ['The study of mountains', 'A love of climbing', 'A disease caught at high altitude'],
            explain: 'Acro (height) + phobia (fear). The study of something would end in -logy; a love of something would use phil.' }),
          rng => C(rng, { prompt: '<strong>Empathy</strong> contains the root <strong>path</strong> (feeling). What is empathy?',
            right: 'Feeling what another person feels', wrong: ['Feeling sorry for someone', 'The study of how diseases work', 'Having no feelings at all'],
            explain: 'Em (in) + path (feeling): feeling what someone else feels, from the inside. Feeling sorry for someone is <em>sympathy</em> (sym = with): you care, but from the outside. Having no feeling is <em>apathy</em> (a = without), and the study of disease is <em>pathology</em>, which uses the other meaning of path.' }),
          rng => C(rng, { prompt: 'A local <strong>philanthropist</strong> paid for the new marae kitchen. What is a philanthropist?',
            right: 'Someone who gives to help other people', wrong: ['Someone who studies human cultures and history', 'Someone who is afraid of large crowds of people', 'Someone who loves collecting rare stamps'],
            explain: 'Phil (love) + anthrop (human): someone who loves humankind, and shows it by giving. Someone who studies humans is an <em>anthropologist</em>; a stamp collector is a <em>philatelist</em>, which has phil but not anthrop.' }),
          rng => C(rng, { prompt: '<strong>Pedestrian</strong> contains the Latin root ped (foot). A <strong>paediatrician</strong> is a doctor for children. Why do the two words start alike?',
            right: 'Paed is a different root: Greek for child', wrong: ['Ped and paed are the same root, meaning foot', 'Paediatricians first treated children’s feet', 'Doctors once walked to visit sick children'],
            explain: 'They are false friends. Ped (Latin, foot) gives pedestrian and pedal; paed (Greek, child) gives paediatrician. Check the meaning before trusting a look-alike root.' }),
          rng => C(rng, { prompt: 'In the legend, the hero’s sword made him <strong>immortal</strong>. What does this mean?',
            right: 'He could not die', wrong: ['He could not be seen', 'He could not be believed', 'He could not be beaten in a fight'],
            explain: 'Im (not) + mort (death): not subject to death. “Could not be believed” would be <em>incredible</em>, from cred.' })
        ] },

      // 12 · Roots in science and social studies.
      { name: 'Year 9: subject words', learn: 'subjectwords', challenge: 'only',
        items: [
          // Each set pairs words that share a root, so the other part decides the match.
          rng => Sci.match(rng, 'Science words: match each word to its meaning.', [
            ['herbivore', 'An animal that eats only plants'], ['carnivore', 'An animal that eats only meat'],
            ['omnivore', 'An animal that eats plants and animals'], ['insectivore', 'An animal that eats mainly insects']],
            'All four end in vor (eat), so the first part decides: herb (plant), carn (flesh, as in chilli con carne), omni (all), insect.'),
          rng => Sci.match(rng, 'Social studies words: match each word to its meaning.', [
            ['democracy', 'Rule by the people, through voting'], ['autocracy', 'Rule by one person with total power'],
            ['demographics', 'Data about the people in a population'], ['autobiography', 'The story of your own life, written by you']],
            'Demo (people) + cracy (rule); auto (self) + cracy (rule); demo (people) + graph (write); auto (self) + bio (life) + graph (write).'),
          rng => Sci.match(rng, 'Match each word to its meaning.', [
            ['hydroelectric', 'Making electricity from moving water'], ['dehydrated', 'Having lost too much water'],
            ['geothermal', 'Using heat from inside the Earth'], ['thermometer', 'An instrument that measures heat']],
            'Hydro (water) + electric; de (remove) + hydro (water); geo (earth) + therm (heat); therm (heat) + meter (measure).'),
          rng => Sci.match(rng, 'Match each word to its meaning.', [
            ['credible', 'Able to be believed'], ['incredible', 'Impossible to believe'],
            ['mortal', 'Certain to die one day'], ['immortal', 'Never able to die']],
            'Cred (believe) + ible (able to be); in (not) + cred + ible; mort (death); im (not) + mort (death).'),
          rng => Sci.match(rng, 'Match each word to its meaning.', [
            ['pathology', 'The study of disease'], ['zoology', 'The study of animals'],
            ['sympathy', 'Feeling sorry for someone else'], ['malfunction', 'Failure to work properly']],
            'Path (disease) + logy (study of); zoo (animal) + logy (study of); sym (with) + path (feeling); mal (badly) + function (work).')
        ] },

      // 13 · Suffixes and word class.
      { name: 'Year 9: suffixes and word class', learn: 'wordclass', challenge: 'only',
        items: [
          ['creation', 'happiness', 'movement', 'simplify', 'strengthen', 'modernise', 'dangerous', 'careful', 'comfortable'],
          ['pollution', 'kindness', 'agreement', 'purify', 'widen', 'organise', 'poisonous', 'fearless', 'expensive'],
          ['curiosity', 'darkness', 'enjoyment', 'classify', 'shorten', 'criticise', 'famous', 'powerful', 'readable'],
          ['ability', 'weakness', 'payment', 'justify', 'sharpen', 'apologise', 'nervous', 'thoughtful', 'attractive']
        ].map(words => rng => Sci.sort(rng, {
          prompt: 'Use the suffix to sort each word by its word class.', bins: ['Noun', 'Verb', 'Adjective'],
          items: words.map((text, i) => ({ text, bin: Math.floor(i / 3) })), pick: 6,
          explain: 'Nouns: -tion, -ness, -ment, -ity. Verbs: -ify, -ise, -en. Adjectives: -ous, -ful, -less, -able, -ive. ' +
                   'These are usual patterns, not rules: <em>wooden</em> is an adjective and <em>handful</em> a noun, so check how the word works in a sentence.'
        })) },

      // 14 · Word families in context.
      { name: 'Year 9: word families', learn: 'wordclass', challenge: 'only',
        items: [
          ['The ▢ of the new bridge took two years.', 'construction', ['construct', 'constructive', 'constructively'],
            'After “The” and before “of”, the sentence needs a noun: <strong>construction</strong> (-tion).'],
          ['Kiri gave a very ▢ answer in the debate.', 'persuasive', ['persuade', 'persuasion', 'persuasively'],
            'The gap describes the noun “answer”, so it needs an adjective: <strong>persuasive</strong> (-ive).'],
          ['The rangers hope to ▢ the wetland by planting harakeke.', 'restore', ['restoration', 'restorative', 'restorer'],
            'After “to”, the sentence needs a verb: <strong>restore</strong>.'],
          ['Tama worked ▢ all afternoon on his speech.', 'carefully', ['careful', 'carefulness', 'cared'],
            'The gap describes how he worked (a verb), so it needs an adverb: <strong>carefully</strong> (-ly).'],
          ['The council will ▢ the rules so they are easier to follow.', 'simplify', ['simple', 'simplicity', 'simply'],
            'After “will”, the sentence needs a verb: <strong>simplify</strong> (-ify).'],
          ['There was a buzz of ▢ in the crowd before the final.', 'excitement', ['excite', 'exciting', 'excitedly'],
            'After “of”, the sentence needs a noun: <strong>excitement</strong> (-ment).'],
          ['Her ▢ to keep going after the injury impressed everyone.', 'determination', ['determine', 'determined', 'determinedly'],
            'After “Her”, the sentence needs a noun: <strong>determination</strong> (-tion).']
        ].map(([s, right, wrong, why]) => rng => C(rng, {
          prompt: `Which word completes the sentence? <em>${s}</em>`, right, wrong, wide: false, explain: why })) },

      // 15 · Antonyms.
      { name: 'Year 9: antonyms', learn: 'antonyms', challenge: 'only',
        items: [
          [['generous / mean', 'ancient / modern', 'famous / well-known', 'expand / contract'], 2,
            '<em>Famous</em> and <em>well-known</em> are synonyms: they mean nearly the same thing.'],
          [['visible / invisible', 'valuable / invaluable', 'legal / illegal', 'honest / dishonest'], 1,
            '<em>Invaluable</em> means so valuable it cannot be measured, so it is not the opposite of <em>valuable</em>. The opposite is <em>worthless</em>.'],
          [['flammable / inflammable', 'possible / impossible', 'agree / disagree', 'mature / immature'], 0,
            '<em>Inflammable</em> means the same as <em>flammable</em>: easily set on fire. The opposite is <em>non-flammable</em>.'],
          [['benefit / harm', 'optimist / pessimist', 'scarce / plentiful', 'reluctant / unwilling'], 3,
            '<em>Reluctant</em> and <em>unwilling</em> are synonyms. The prefix un- does not make them opposites.'],
          [['accept / reject', 'vacant / empty', 'arrive / depart', 'include / exclude'], 1,
            '<em>Vacant</em> and <em>empty</em> are synonyms.']
        ].map(([lines, at, why]) => rng => Sci.spot(rng, {
          prompt: 'Three of these pairs are antonyms (opposites).', lines, wrong: at,
          cue: 'Click the pair that are not antonyms.', find: 'are not antonyms', explain: why })) },

      // 16 · Idiomatic expressions.
      { name: 'Year 9: idioms', learn: 'idioms', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'Which sentence uses an <strong>idiom</strong>?',
            right: 'It’s raining cats and dogs out there.',
            wrong: ['The rain fell as hard as a waterfall.', 'It rained for a thousand years.', 'The rain fell heavily all day.'],
            explain: 'No animals fall: “raining cats and dogs” is a fixed phrase whose meaning, heavy rain, cannot be worked out from its words. “As hard as a waterfall” is a simile, “a thousand years” is hyperbole, and “fell heavily” means just what it says.' }),
          rng => C(rng, { prompt: '<em>After weeks of keeping quiet, Tama finally spilled the beans about the surprise party.</em> What did Tama do?',
            right: 'He told people the secret', wrong: ['He dropped food at the party', 'He cancelled the party', 'He cooked for the party'],
            explain: '“Spill the beans” means reveal a secret. Read literally, it makes no sense in this sentence.' }),
          rng => C(rng, { prompt: '<em>Mere has been under the weather all week, so she missed netball training.</em> What does this mean?',
            right: 'She has been feeling unwell', wrong: ['She was caught in the rain', 'She has been very busy', 'She dislikes training outside'],
            explain: '“Under the weather” means slightly ill.' }),
          rng => C(rng, { prompt: '<em>Liam decided to bite the bullet and tell his coach he was leaving the team.</em> What does this mean?',
            right: 'He made himself face something hard', wrong: ['He lost his temper with the coach', 'He changed his mind about leaving', 'He hurt himself at practice'],
            explain: '“Bite the bullet” means face a difficult or unpleasant task bravely. He still tells the coach, so he did not change his mind.' }),
          rng => C(rng, { prompt: '<em>After his final warning, Sione promised to turn over a new leaf.</em> What did he promise?',
            right: 'To change his behaviour for the better', wrong: ['To read more books in his spare time', 'To start helping in the school garden', 'To leave the school at the end of term'],
            explain: '“Turn over a new leaf” means make a fresh start and behave better. A leaf is a sheet of a book: turn to a fresh, clean page. Read literally, as reading or gardening, it misses the point of a final warning.' }),
          rng => C(rng, { prompt: '<em>“We only have ten minutes,” said Priya. “Let’s cut to the chase.”</em> What does Priya want?',
            right: 'To get straight to the main point', wrong: ['To run faster', 'To end the meeting at once', 'To skip the main point'],
            explain: '“Cut to the chase” means skip the less important details and get to what matters.' }),
          rng => C(rng, { prompt: '<em>“Don’t stress about the leaky tent,” said Dad. “She’ll be right.”</em> What does Dad mean?',
            right: 'It will be fine', wrong: ['The tent belongs to a woman', 'Someone else will fix the tent', 'They should go home'],
            explain: '“She’ll be right” is a New Zealand and Australian idiom for “it will be fine”. It is sometimes used of people who are too relaxed about a real problem.' })
        ] },

      // 17 · Borrowed words.
      { name: 'Year 9: borrowed words', learn: 'borrowed', challenge: 'only',
        items: [
          rng => Sci.match(rng, 'Match each word to the language English borrowed it from.', [
            ['ballet', 'French'], ['piano', 'Italian'], ['tsunami', 'Japanese'], ['kūmara', 'Te reo Māori']],
            'Words often arrive with the thing they name: an art form from France, an instrument from Italy, a natural event named in Japan, and a food crop grown in Aotearoa.'),
          rng => Sci.match(rng, 'Match each word to the language English borrowed it from.', [
            ['shampoo', 'Hindi'], ['mosquito', 'Spanish'], ['kindergarten', 'German'], ['haka', 'Te reo Māori']],
            'Shampoo came from Hindi, mosquito from Spanish (“little fly”), kindergarten from German (“children’s garden”), and haka from te reo Māori.'),
          rng => Sci.match(rng, 'Match each word to the language English borrowed it from.', [
            ['algebra', 'Arabic'], ['karaoke', 'Japanese'], ['café', 'French'], ['whānau', 'Te reo Māori']],
            'Algebra came from Arabic, karaoke from Japanese, café from French, and whānau into New Zealand English from te reo Māori.'),
          rng => Sci.match(rng, 'Match each word to the language English borrowed it from.', [
            ['sky', 'Old Norse'], ['spaghetti', 'Italian'], ['canyon', 'Spanish'], ['mana', 'Te reo Māori']],
            'Sky came from the Old Norse of Viking settlers in England, spaghetti from Italian, canyon from Spanish, and mana into New Zealand English from te reo Māori.')
        ] },

      // 18 · Typed: the prefix from its meaning (normal set; placed last so the
      // other slots keep their positions).
      { name: 'Type the prefix', learn: 'prefixes',
        items: [Sci.gen(rng => {
          const [p, m, e] = rng.pick(PREFIXES);
          const bare = p.replace('-', ''), first = e.split(', ')[0];
          return Sci.word(rng, { prompt: `Type the prefix that means <em>${m.replace(', ', ' or ')}</em>, as in <strong>▢${first.slice(bare.length)}</strong>.`,
            answer: [bare, p], placeholder: 'type the prefix', explain: `<strong>${p}</strong> means “${m}”: ${e}.` });
        })] },

      // 19 · Year 9: make the noun yourself, spelling and all.
      { name: 'Year 9: make the word', learn: 'wordclass', challenge: 'only',
        items: [
          ['The river was brown with ▢ from the factory.', 'pollute', 'pollution', 'pollute drops its e before -ion'],
          ['Mere could not hide her ▢ when the bus left without her.', 'disappoint', 'disappointment', 'disappoint + -ment, with no change'],
          ['The teacher gave us an ▢ of the new rules.', 'explain', 'explanation', 'explain becomes explan- before -ation: the i drops out'],
          ['We need your ▢ before we can go on the trip.', 'permit', 'permission', 'permit becomes permiss- before -ion: t changes to ss'],
          ['The council’s ▢ to build a new playground pleased everyone.', 'decide', 'decision', 'decide becomes decis- before -ion: d changes to s'],
          ['Her face shone with ▢ when she saw the puppy.', 'happy', 'happiness', 'happy + -ness: y changes to i'],
          ['After a long ▢, the two teams shook hands.', 'argue', 'argument', 'argue drops its e before -ment, unlike agreement']
        ].map(([s, base, ans, how]) => rng => Sci.word(rng, {
          prompt: `Make a noun from <strong>${base}</strong> to fill the gap: <em>${s}</em>`, answer: ans,
          explain: `The gap needs a noun: <strong>${ans}</strong>. ${how[0].toUpperCase() + how.slice(1)}.` })) }
    ]
  });


  // ═══ R3 Text forms, purpose and audience ═══════════════════════════════════
  // Reading › Comprehension › Text form, structure, style, and features
  // (Years 7–8): the same topic in different forms; characterisation, setting
  // and plot; structural parts; features shaped by purpose and audience;
  // visual features (angles, shots, framing, contrast, symbolism, emanata);
  // texts that blend forms or purposes (Year 8); context shapes texts.
  // Extension: tropes (Year 9 Text Studies).

  Sci.topic({
    id: 'er3', unit: 'reading',
    title: 'Text Forms, Purpose and Audience',
    blurb: 'Why a text takes the form it does, and what its parts and features are doing.',
    hint: 'Ask what the text is for (inform, persuade, entertain) and who it is for. The form follows: a speech uses rhetorical questions and “we”; ' +
          'a news report a headline and the five Ws; a poem stanzas and imagery; a narrative characters, setting and plot.',

    learn: [
      { id: 'forms', title: 'Forms and their features', wide: true,
        text: Sci.table(['Form', 'Typical features'], [
          ['Speech', 'addresses the audience, rhetorical questions, inclusive “we”'], ['News article', 'headline, who/what/when/where/why first, quotes'],
          ['Poem', 'lines and stanzas, imagery, rhythm'], ['Narrative', 'characters, setting, plot, dialogue'],
          ['Instructions', 'numbered steps, commands (“Mix the flour”)'], ['Letter to the editor', 'a position, reasons, a sign-off']]) },
      { id: 'elements', title: 'Characterisation, setting, plot',
        text: '<ul><li><strong>Characterisation:</strong> how a writer shows what a character is like (actions, speech, thoughts)</li>' +
              '<li><strong>Setting:</strong> where and when</li><li><strong>Plot:</strong> the sequence of events</li></ul>' },
      { id: 'parts', title: 'Structural parts',
        text: Sci.table(['Form', 'Parts'], [['Novel', 'chapters'], ['Poem', 'stanzas (verses)'], ['Play or film', 'scenes, acts'], ['Report', 'sections with headings']]) +
              '<p>Each part contributes to the meaning of the whole.</p>' },
      { id: 'audience', title: 'Audience',
        text: '<p>The same information is written differently for different readers: simple words and short sentences for young children; technical words for experts; formal language for officials.</p>' },
      { id: 'visual', title: 'Visual features',
        text: Sci.table(['Feature', 'Effect'], [['Low-angle shot', 'makes the subject look powerful'], ['High-angle shot', 'makes the subject look small or weak'],
          ['Close-up', 'shows emotion and detail'], ['Framing', 'what is included or left out'], ['Symbolism', 'an object stands for an idea'],
          ['Emanata', 'lines or marks around a comic character showing what they feel (sweat drops, little hearts, a jagged speech bubble for shouting)'],
          ['Speed lines', 'lines trailing behind something in a comic to show fast movement'],
          ['Colour', 'cold blues and greys can create a sad or lonely mood; warm reds and yellows a lively one']]) },
      { id: 'blend', title: 'Blended forms (Year 8)',
        text: '<p>Texts can combine forms or purposes: a <strong>poem that persuades</strong>, a <strong>historical novel</strong> (a story built on real events), a <strong>biography</strong> told like a story.</p>' },
      { id: 'tropes', title: 'Extension: tropes',
        text: '<p>A <strong>trope</strong> is a recurring feature of stories that readers recognise: the wise mentor, the chosen one, the journey home, good versus evil.</p>' +
              '<p>Writers use tropes to set expectations, then sometimes break them to surprise us.</p>' },
      { id: 'perspective', title: 'Narrative perspective', years: '9', wide: true,
        text: '<p>Ask: whose eyes are we seeing through, and how much do they know?</p>' +
              Sci.table(['Perspective', 'Clue', 'Effect'], [
                ['<strong>First person</strong>', '“I”, “we”: a character tells the story', 'Close to the narrator’s thoughts, but we only know what they know, and they may be <strong>unreliable</strong>.'],
                ['<strong>Second person</strong>', '“you”', 'Puts the reader inside the story. Unusual and very immediate.'],
                ['<strong>Third person limited</strong>', '“he”, “she”, “they”; inside one character’s head', 'Close to one character, with a little distance. We learn things as they do.'],
                ['<strong>Third person omniscient</strong>', '“he”, “she”, “they”; inside many heads', 'An all-knowing narrator who can move between characters and reveal what each thinks.']]) },
      { id: 'drama', title: 'Drama: reading a script', years: '9', wide: true,
        text: '<p>A play is written to be <strong>performed</strong>.</p>' +
              '<ul><li><strong>Dialogue:</strong> the characters’ words, the main way we learn what they are like.</li>' +
              '<li><strong>Stage directions:</strong> in italics or brackets, and not spoken. They set the scene and show movement, tone and silence: <em>(She turns away.)</em></li>' +
              '<li><strong>Conflict:</strong> <em>external</em> (between characters, or a character and the world) or <em>internal</em> (inside one character’s mind).</li>' +
              '<li><strong>Tension</strong> builds while a conflict stays unresolved.</li></ul>' },
      { id: 'film', title: 'Film: camera shots', years: '9', wide: true,
        text: Sci.table(['Shot', 'What we see', 'Often suggests'], [
                ['<strong>Establishing shot</strong>', 'a wide view at the start of a scene', 'where and when the scene takes place'],
                ['<strong>Long (wide) shot</strong>', 'a whole figure in its surroundings', 'the setting, or how small or alone someone is'],
                ['<strong>Close-up</strong>', 'a face, or one object, filling the frame', 'emotion, or importance'],
                ['<strong>Extreme close-up</strong>', 'one small detail: an eye, a key', 'intense focus or tension'],
                ['<strong>Point-of-view shot</strong>', 'what a character sees, through their eyes', 'puts us in the character’s place'],
                ['<strong>Low angle</strong>', 'the camera looks up', 'power or threat'],
                ['<strong>High angle</strong>', 'the camera looks down', 'weakness or vulnerability'],
                ['<strong>Tracking shot</strong>', 'the camera moves along with the subject', 'movement and energy; we travel with them']]) },
      { id: 'shortstory', title: 'The short story', years: '9', wide: true,
        text: '<p>A short story has little space, so its structure is <strong>compressed</strong>:</p>' +
              '<ul><li>it often starts in the middle of the action;</li><li>few characters, one main setting, one main conflict, a short span of time;</li>' +
              '<li>every detail has to count;</li><li><strong>pacing</strong>: it slows down the moment that matters and summarises the rest;</li>' +
              '<li>it often ends with an <strong>epiphany</strong> (a sudden realisation) or an <strong>open ending</strong> that leaves the reader thinking.</li></ul>' },
      { id: 'discursive', title: 'Discursive or persuasive; adapting forms', years: '9', wide: true,
        text: Sci.table(['', 'Persuasive', 'Discursive'], [
                ['Aim', 'argues for one position', 'explores an issue from several sides'],
                ['Clues', '“we must”, commands, rhetorical questions, one side only', '“some argue … while others …”, “on the other hand”, balanced language'],
                ['Ending', 'a call to act or agree', 'a balanced view, or leaves the reader to decide']]) +
              '<p>Writers <strong>select</strong> a form for their purpose and audience, and often <strong>adapt</strong> it: a story told as text messages, a speech written as a poem, a pūrākau retold as a short story.</p>' },
      { id: 'tradition', title: 'Context and literary tradition', years: '9', wide: true,
        text: '<p><strong>Context</strong>: the historical, cultural and social setting a text comes from. Texts often reflect the values of their time, and a reader’s own background shapes how they interpret a text.</p>' +
              '<p>A <strong>literary tradition</strong> is a body of works, styles and conventions that grows up within a culture or period. New Zealand has its own, reflecting our people and places and connecting with traditions around the world. Katherine Mansfield and Patricia Grace are well-known New Zealand short story writers.</p>' +
              '<p><strong>Pūrākau</strong> are traditional Māori narratives, passed down through generations, often orally, that carry knowledge, values and whakapapa. Different iwi may hold different versions. Writers who draw on pūrākau research them carefully and acknowledge where they come from.</p>' }
    ],

    examples: [
      {
        title: 'Example 1: one topic, three forms',
        steps: ['<strong>Article:</strong> <em>Kākāpō numbers have more than tripled since the 1990s.</em> (to inform)',
                '<strong>Speech:</strong> <em>Will we be the generation that saved the kākāpō?</em> (to persuade)',
                '<strong>Poem:</strong> <em>Green as moss, heavy as night, / you wander where no wings take flight.</em> (to entertain and move)']
      },
      {
        title: 'Example 2: reading a visual feature',
        steps: ['A film shows the villain from a low angle, looming over the camera.', 'Low angles make a subject look powerful and threatening.',
                'The shot tells us how to feel about the character before anyone speaks.']
      }
    ],

    slots: [
      { name: 'Which form?', learn: 'forms',
        items: [
          ['Ladies and gentlemen, have you ever wondered what our town would look like without its river?', 'A speech'],
          ['FLOODWATERS RISE: Residents evacuated as river breaks its banks on Tuesday night', 'A news article'],
          ['1. Preheat the oven to 180 °C. 2. Mix the flour and butter.', 'Instructions'],
          ['The wind combs the tussock / and the mountain holds its breath', 'A poem'],
          ['Dear Editor, I am writing to object to the proposed closure of our library.', 'A letter to the editor'],
          ['Aroha pushed open the door of the old shed. Something inside was breathing.', 'A narrative']
        ].map(([extract, right]) => rng => C(rng, { prompt: `What form is this extract from? <em>${extract}</em>`, right,
          wrong: rng.sample(['A speech', 'A news article', 'Instructions', 'A poem', 'A letter to the editor', 'A narrative'].filter(x => x !== right), 3), wide: false,
          explain: {
            'A speech': '“Ladies and gentlemen” addresses a listening audience, and the question invites them to think along: features of a speech.',
            'A news article': 'A headline in capitals, then who, what, where and when (residents, the river, Tuesday night): a news article.',
            'Instructions': 'Numbered steps that begin with commands (“Preheat”, “Mix”): instructions.',
            'A poem': 'The slash marks a line break, and “the wind combs the tussock” is imagery: a poem.',
            'A letter to the editor': '“Dear Editor” and a stated objection open a letter to the editor.',
            'A narrative': 'A named character, a setting and a moment of suspense: the opening of a narrative.'
          }[right] })) },
      { name: 'Features and forms', learn: 'forms',
        items: [Sci.gen(rng => {
          const rows = rng.sample([['Speech', 'Inclusive “we” and rhetorical questions'], ['News article', 'A headline and the five Ws'], ['Poem', 'Lines, stanzas and imagery'],
                                   ['Narrative', 'Characters, setting and plot'], ['Instructions', 'Numbered steps and commands'], ['Letter to the editor', 'A position, reasons and a sign-off']], 4);
          return Sci.match(rng, 'Match each form to its typical features.', rows, 'Form follows purpose: each set of features helps the text do its job.');
        }), Sci.gen(rng => {
          const rows = rng.sample([['A rhetorical question in a speech', 'Gets listeners thinking along with the speaker'], ['A headline on a news article', 'Sums up the story and grabs attention'],
                                   ['Numbered steps in instructions', 'Keeps the reader doing things in the right order'], ['Dialogue in a narrative', 'Shows what characters are like through what they say'],
                                   ['Imagery in a poem', 'Helps the reader see and feel the moment'], ['Reasons in a letter to the editor', 'Back up the writer’s position']], 4);
          return Sci.match(rng, 'Match each feature to the job it does in its text.', rows, 'Each feature is there because it helps that form do its job: speeches win over listeners, news informs fast, instructions get things done, stories and poems make us feel, letters argue.');
        })] },
      { name: 'Characterisation, setting or plot?', learn: 'elements',
        items: [rng => Sci.sort(rng, { prompt: 'Is each sentence mainly about characterisation, setting or plot?', bins: ['Characterisation', 'Setting', 'Plot'],
          items: [
            { text: 'Hemi always gave away his lunch, even when he was hungry.', bin: 0 }, { text: 'Mere bit her nails whenever she lied.', bin: 0 }, { text: '“I’m not scared,” Ana said, her voice shaking.', bin: 0 },
            { text: 'The lighthouse stood alone on a rocky point, battered by winter storms.', bin: 1 }, { text: 'It was 1953, and the town had no electricity yet.', bin: 1 }, { text: 'Mist hung over the swamp at dawn.', bin: 1 },
            { text: 'Then the bridge collapsed, cutting them off.', bin: 2 }, { text: 'After the storm, they set out to find the missing boat.', bin: 2 }, { text: 'Finally, the letter arrived.', bin: 2 },
            { text: 'Mere slammed the door without a word.', bin: 0 }, { text: 'The old house smelled of damp wool and woodsmoke.', bin: 1 }, { text: 'By morning, the river had swallowed the road.', bin: 2 }
          ], pick: 6,
          explain: 'Characterisation shows what someone is like (an action or a way of speaking that reveals them); setting is where and when, including what a place looks, sounds and smells like; plot is what happens next.' })] },
      { name: 'Structural parts', learn: 'parts',
        items: [Sci.gen(rng => {
          const rows = rng.sample([['Novel', 'Chapters'], ['Poem', 'Stanzas'], ['Play', 'Acts and scenes'], ['Report', 'Sections with headings'], ['Speech', 'An opening, points and a conclusion']], 4);
          return Sci.match(rng, 'Match each form to the parts it is organised into.', rows, 'Structural parts help readers follow how the meaning builds.');
        }), Sci.gen(rng => {
          const rows = rng.sample([['A chapter break in a novel', 'Moves the story to a new time, place or event'], ['A stanza break in a poem', 'Marks a shift to a new thought or image'],
                                   ['A scene change in a play', 'Moves the action to a new place or time on stage'], ['A heading in a report', 'Tells the reader what the next section covers'],
                                   ['The conclusion of a speech', 'Sums up and leaves the audience with the main point']], 4);
          return Sci.match(rng, 'Match each structural part to the job it does.', rows, 'Every part is a signal to the reader: something new is starting, or the whole is being drawn together.');
        })] },
      { name: 'Written for whom?', learn: 'audience',
        items: [
          ['Which version suits five-year-olds?', 'The kākāpō is a big green parrot. It cannot fly!', ['The kākāpō is a nocturnal, flightless parrot found only in Aotearoa.', 'Kākāpō numbers have risen to over 200 since 1995.', 'Save the kākāpō: every donation counts!'],
            'Short sentences and everyday words (big, green, cannot fly) suit five-year-olds. “Nocturnal”, dates and numbers suit older readers, and a donation appeal is aimed at adults.'],
          ['Which version suits a scientific report?', 'Water samples were collected at three sites and tested for nitrate levels.', ['We waded into the creek to fill our sample bottles, and the water was freezing!', 'Help keep our creek clean: take your rubbish home.', 'Our stream is sick, and we must act now.'],
            'A scientific report is formal and precise: what was done, where, and what was measured. The others are a lively recount, a sign for visitors and a persuasive speech.'],
          ['Which version suits a sign for tourists?', 'Please keep to the track to protect nesting birds.', ['Nesting avifauna require minimal disturbance during the breeding season.', 'Keep to the track on Saturday’s walk, team: the dotterels have chicks this month.', 'In spring, volunteers counted fourteen dotterel nests along this beach.'],
            'A sign must be read at a glance by anyone: short, polite, an instruction and a reason. The technical version suits scientists, “team” and “Saturday’s walk” speak to a club, and the nest count belongs in a report.'],
          ['Which version suits a club newsletter that wants members to come and support the team?', 'Great news: our team made the regional final! Come and cheer us on Saturday.', ['Kāpiti United qualified for the regional final with a 3–1 win over Tawa.', 'Players must arrive by 1 pm on Saturday wearing the away strip.', 'Dear Principal, may the team leave school early on Friday?'],
            '“Our team” and “Come and cheer us on” speak to members as part of the club. The others are a news report for the public, an instruction to players and a letter to a principal.'],
          ['Which version suits a formal invitation?', 'You are warmly invited to the opening of our new library on Friday 12 March.', ['Hey! New library opens Friday. Who’s keen?', 'The new library opened on Friday 12 March, with 300 people attending.', 'Library hours from 12 March: 9 am to 5 pm, Monday to Saturday.'],
            '“You are warmly invited” is the polite, formal wording of an invitation, with the date in full. The others are a text to friends, a news report after the event and a notice of opening hours.'],
          ['Which version suits a children’s quiz?', 'Which bird is New Zealand’s heaviest parrot?', ['Identify the heaviest extant psittacine in New Zealand.', 'State the mass of an adult kākāpō in kilograms.', 'Discuss the taxonomy of New Zealand parrots.'],
            'A children’s quiz asks a short, friendly question in everyday words. “Extant”, “psittacine”, “state the mass” and “discuss the taxonomy” belong to exams and experts.']
        ].map(([prompt, right, wrong, explain]) => rng => C(rng, { prompt, right, wrong, explain })) },
      { name: 'Visual features', learn: 'visual',
        items: [Sci.gen(rng => {
          const rows = rng.sample([['Low-angle shot', 'Makes the subject look powerful'], ['High-angle shot', 'Makes the subject look small or weak'], ['Close-up', 'Shows emotion and detail'],
                                   ['Framing', 'Decides what is included or left out'], ['Symbolism', 'An object stands for an idea'], ['Emanata', 'Marks around a comic character showing what they feel'],
                                   ['Speed lines', 'Show that something is moving fast']], 4);
          return Sci.match(rng, 'Match each visual feature to what it is or does.', rows, 'Visual features shape how the audience reads an image, just as language features shape how they read words.');
        }), Sci.gen(rng => {
          const rows = rng.sample([['The whole page is washed in cold blues and greys', 'A sad, lonely mood'], ['A girl is drawn tiny in the corner of a huge, empty page', 'She seems isolated'],
                                   ['Speed lines trail behind a bike', 'It is moving fast'], ['We look up at the giant from below', 'He seems powerful'],
                                   ['A character’s speech bubble has jagged edges', 'He is shouting'], ['Little hearts float around a character’s head', 'She is in love'],
                                   ['A wilted flower sits on the windowsill of an empty room', 'Something has been lost or neglected']], 4);
          return Sci.match(rng, 'Match each choice in a picture book or comic to what it most likely suggests.', rows,
            'Colour sets mood, size and empty space can isolate a figure, speed lines show motion, the camera angle gives or takes away power, emanata show feelings, and an object can stand for an idea.');
        })] },
      { name: 'Year 8: blended forms', learn: 'blend',
        items: [
          rng => C(rng, { tag: 'Year 8', prompt: 'A novel follows a fictional girl through the real 1931 Napier earthquake. What blended form is this?', right: 'A historical novel', wrong: ['A biography', 'A news report', 'A fantasy novel'], explain: 'It blends a made-up character with real historical events. A biography is a true life; a fantasy novel invents its world; a news report covers events as they happen.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'A poem urges readers to stop dropping litter on the beach. What does it blend?', right: 'Poetry with a persuasive purpose', wrong: ['Poetry with an informative purpose', 'A narrative with a persuasive purpose', 'A speech with an informative purpose'], explain: 'The form is a poem, and “urges” tells you the purpose: to persuade. It is not mainly giving facts, and it is neither a story nor a speech.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'A book tells the true life of a famous athlete, using scenes and dialogue like a story. What is it?', right: 'A biography written in a narrative style', wrong: ['A historical novel about an athlete', 'A news report written in a narrative style', 'A fantasy novel about an athlete'], explain: 'The life is true, so it is a biography, not a novel; scenes and dialogue are narrative techniques. A news report covers one event, not a whole life.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'A comic explains how volcanoes work, with characters asking questions. What does it blend?', right: 'An informative purpose with a comic form', wrong: ['A persuasive purpose with a comic form', 'An informative purpose with a report form', 'A narrative purpose with a poem form'], explain: 'Its job is to explain how volcanoes work (informative), and the form is a comic, with characters and speech bubbles. It is not trying to persuade, and it is not set out as a report.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'An advert tells a short story about a family road trip in a new car. What is its main purpose?', right: 'To persuade', wrong: ['To inform', 'To instruct', 'To report news'], explain: 'It uses a story to make people want the car. It may give facts, but its main job is to sell.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'Why might a writer tell factual information as a story?', right: 'It can make the facts engaging and memorable.', wrong: ['It makes the facts more accurate.', 'It lets the writer skip the facts.', 'Only stories can reach young readers.'], explain: 'Characters and events give readers a reason to care, so the facts stick. A story does not make facts more accurate, and it is not the only way to reach readers.' })
        ] },
      { name: 'Same topic, different form', learn: 'forms',
        items: [
          ['The writer wants to persuade the council to save the local stream.', 'A speech at a council meeting', ['An information report on stream insects', 'A poem about the stream', 'A news report on the stream'],
            'Only the speech is aimed at the council and built to persuade. A report and a news story inform; a poem may move readers, but it does not put a case to the council.'],
          ['The writer wants to share the facts about kākāpō with students.', 'An information report', ['A persuasive speech about kākāpō', 'A poem about a kākāpō at night', 'A made-up story about a kākāpō chick'],
            'An information report sets out facts clearly, often under headings. A speech argues, a poem creates feeling, and a made-up story mixes in fiction.'],
          ['The writer wants readers to feel the beauty of the bush at dawn.', 'A poem', ['A field guide to bush birds', 'A news report on bush tracks', 'A safety notice for trampers'],
            'A poem uses imagery and rhythm to make readers feel. A field guide and a news report inform; a safety notice instructs.'],
          ['The writer wants to tell people what happened at a game on Saturday.', 'A match report', ['A speech to the team before the game', 'A poem about winning', 'A letter asking for new uniforms'],
            'A match report recounts what happened, in order, with the key facts. A speech before the game cannot say what happened; a poem gives feelings, not the facts of the game; the letter is about something else.'],
          ['The writer wants readers to cook a hāngī safely.', 'Step-by-step instructions', ['A recount of last year’s hāngī', 'A report on the history of the hāngī', 'A speech about why hāngī matter'],
            'Readers need to do something, in order and safely: numbered steps and commands. A recount tells what happened once, a report gives history, and a speech argues.'],
          ['The writer wants to entertain young children at bedtime.', 'A picture book story', ['An information report on children’s sleep', 'A letter to parents about bedtimes', 'A ghost story for teenagers'],
            'Young children at bedtime need a simple, gentle story with pictures. The report and the letter are for adults, and a ghost story for teenagers is the wrong audience and the wrong mood.']
        ].map(([goal, right, wrong, explain]) => rng => C(rng, { prompt: `${goal} Which form suits this best?`, right, wrong, explain })) },
      { name: 'True or false', learn: 'forms',
        items: [
          rng => TF(rng, { statement: 'A text that opens “Ladies and gentlemen” is most likely meant to be heard, not just read.', answer: true, explain: 'It addresses a listening audience directly, which is a feature of speeches.' }),
          rng => TF(rng, { statement: 'A text about kākāpō for five-year-olds and one for scientists would use much the same words.', answer: false, learn: 'audience', explain: 'Audience changes the words: “a big green parrot that cannot fly” for children; “nocturnal, flightless” and population figures for scientists.' }),
          rng => TF(rng, { statement: 'Setting means the sequence of events in a story.', answer: false, learn: 'elements', explain: 'That is plot. Setting is where and when.' }),
          rng => TF(rng, { statement: 'A close-up shot can show a character’s emotion.', answer: true, learn: 'visual', explain: 'It brings the audience near the face.' }),
          rng => TF(rng, { statement: 'A funny TV advert for a bank has entertainment as its main purpose.', answer: false, learn: 'blend', explain: 'It entertains in order to persuade: the humour is there to make you remember the bank and choose it. A text can have more than one purpose, but one is usually the main job.' }),
          rng => TF(rng, { statement: 'The time and place a text was written in has no effect on it.', answer: false, explain: 'Social, historical and cultural context influence what a text says and how.' })
        ] },
      { name: 'Extension: tropes', learn: 'tropes', challenge: 'also',
        items: [
          rng => C(rng, { tag: EXT, prompt: 'An old, wise character guides a young hero and then disappears. Which trope is this?', right: 'The wise mentor', wrong: ['The unreliable narrator', 'The happy ending', 'The red herring'], explain: 'The mentor appears in countless stories, from myths to films.' }),
          rng => C(rng, { tag: EXT, prompt: 'An ordinary teenager discovers they alone can save the world. Which trope is this?', right: 'The chosen one', wrong: ['The wise mentor', 'The comic sidekick', 'The locked room'], explain: 'A familiar pattern in fantasy and adventure stories.' }),
          rng => C(rng, { tag: EXT, prompt: 'Why do writers use tropes?', right: 'They set up expectations that readers recognise.', wrong: ['Every story must contain at least one.', 'They tell readers exactly how a story will end.', 'They let writers skip planning a plot.'], explain: 'Readers recognise a trope and expect what usually follows. Writers can meet that expectation or break it, so a trope hints at an ending without fixing it; no story has to use one.' }),
          rng => C(rng, { tag: EXT, prompt: 'A story sets up the wise mentor, who then turns out to be the villain. What is the writer doing?', right: 'Subverting a trope', wrong: ['Using a cliché', 'Planting a red herring', 'Using an unreliable narrator'], explain: 'It sets up a familiar pattern (the wise mentor), then breaks it to surprise us. A cliché would use the pattern unchanged; a red herring is a false clue; an unreliable narrator is a storyteller we cannot trust.' }),
          rng => C(rng, { tag: EXT, prompt: 'A hero leaves home, faces trials, and returns changed. Which trope is this?', right: 'The journey (quest)', wrong: ['The love triangle', 'The ticking clock', 'The twin swap'], explain: 'The journey is one of the oldest story patterns.' }),
          rng => C(rng, { tag: EXT, prompt: 'Many cultures have stories of a trickster who outwits more powerful beings, such as Māui. What is this?', right: 'A trope found across cultures', wrong: ['A story told only in Aotearoa', 'A recent invention of film-makers', 'A cliché writers should avoid'], explain: 'The trickster turns up in many cultures (Māui, Anansi, Coyote) and in very old stories. A trope is a pattern, not a fault: writers use it with fresh detail.' })
        ] },

      // Purpose and audience read from the text itself.
      { name: 'Purpose and audience from an extract', learn: 'audience',
        items: [
          rng => C(rng, { prompt: '<em>“Every plastic bag you refuse is one less in the sea. Say no today.”</em> What is the main purpose of this text?', learn: 'forms',
            right: 'To persuade', wrong: ['To inform', 'To entertain', 'To describe'], wide: false,
            explain: 'The command “Say no today” pushes the reader to act. The claim about the sea is there as a reason to act, not just as information.' }),
          rng => C(rng, { prompt: '<em>“Kākāpō breed only when rimu trees fruit heavily, which happens every two to four years.”</em> What is the main purpose of this text?', learn: 'forms',
            right: 'To inform', wrong: ['To persuade', 'To entertain', 'To instruct'], wide: false,
            explain: 'It states facts in neutral language: no command, no opinion, no story. Its job is to inform.' }),
          rng => C(rng, { prompt: '<em>“Fish and chips $9.50. Open 7 days, 11 am till late. Family packs available!”</em> What is the main purpose of this text?', learn: 'forms',
            right: 'To persuade people to buy', wrong: ['To entertain', 'To tell a story', 'To describe a place'], wide: false,
            explain: 'It gives prices and hours, but the exclamation and “family packs available” are there to bring customers in: an advert persuades.' }),
          rng => C(rng, { prompt: '<em>“Once upon a time, a little kiwi lost his torch and had to find his way home by starlight.”</em> Who is this most likely written for?',
            right: 'Young children', wrong: ['Scientists', 'Council members', 'Teenagers revising for an exam'], wide: false,
            explain: '“Once upon a time”, a kiwi with a torch, and one simple sentence are all signs of a story for young children.' }),
          rng => C(rng, { prompt: '<em>“The proposed cycleway would cut peak-hour traffic by an estimated 12%, at a cost of $2.1 million.”</em> Who is this most likely written for?',
            right: 'Councillors deciding on the cycleway', wrong: ['Young children', 'Friends in a group chat', 'Fans of a comedy podcast'], wide: false,
            explain: 'Formal wording, an estimate and a cost are what decision-makers need. Children, friends and comedy fans would be spoken to quite differently.' }),
          rng => C(rng, { prompt: '<em>“Hey team! Bring your togs and a towel on Friday, it’s pool day!”</em> Who is this most likely written for?',
            right: 'Students in a class or sports team', wrong: ['A government department', 'Readers of a science journal', 'A job interview panel'], wide: false,
            explain: '“Hey team!”, togs and pool day: chatty, friendly words for a group the writer knows. The others would need formal language.' })
        ] },

      // ── Year 9 challenge: these positions appear only in the challenge set.

      // 11 · Narrative perspective.
      { name: 'Year 9: narrative perspective', learn: 'perspective', challenge: 'only',
        items: [
          ...[
            ['I knew the moment I saw the envelope that something was wrong. My hands would not stop shaking.', 'First person',
              'The narrator is a character telling their own story: “I knew”, “my hands”.'],
            ['You step out onto the ice. It creaks beneath your boots. You hold your breath and take another step.', 'Second person',
              'The story is told to “you”, putting the reader in the main character’s place.'],
            ['Ana watched the bus pull away. She wondered whether Tama had seen her wave, and decided she did not care.', 'Third person limited',
              'The narrator uses “she”, and we see inside only Ana’s head. We do not learn what Tama thinks.'],
            ['Hemi was sure he would win. Behind him, Losa was quietly planning to pass him on the final bend, and their coach was already worrying that neither of them had warmed up.', 'Third person omniscient',
              'The narrator moves inside three heads (Hemi, Losa and the coach), so it is all-knowing.']
          ].map(([s, right, why]) => rng => C(rng, {
            prompt: `<em>“${s}”</em> Which narrative perspective is used?`, right, wide: false,
            wrong: ['First person', 'Second person', 'Third person limited', 'Third person omniscient'].filter(x => x !== right),
            explain: why })),
          rng => C(rng, { prompt: 'A mystery is told in the first person by a narrator who may be hiding something. What does this perspective allow the writer to do?',
            right: 'Mislead the reader', wrong: ['Show every character’s secret thoughts', 'Prove the narrator is telling the truth', 'Tell the story without a main character'],
            explain: 'We only know what a first-person narrator chooses to tell us, so they can be unreliable and lead us astray. Showing every character’s thoughts needs an omniscient narrator.' }),
          rng => C(rng, { prompt: 'A writer is telling the story of a whole town during a flood, following many families. Why might they choose a third person omniscient narrator?',
            right: 'It can reveal what many characters think', wrong: ['It keeps the reader inside one character’s head', 'It makes the reader the main character', 'It hides what every character is thinking'],
            explain: 'An all-knowing narrator suits a story with many viewpoints. Staying inside one head would be third person limited.' }),
          rng => C(rng, { prompt: 'Why might a writer use second person (“you”) in a choose-your-own-adventure story?',
            right: 'It puts the reader in the main character’s place', wrong: ['It lets the writer reveal every character’s thoughts', 'It makes the story sound more formal', 'It shows that the narrator is lying'],
            explain: '“You” makes the reader the one making the choices, which is the point of the form.' })
        ] },

      // 12 · Drama.
      { name: 'Year 9: drama', learn: 'drama', challenge: 'only',
        items: [
          rng => Sci.spot(rng, {
            prompt: '<p><strong>MERE:</strong> Where were you last night?<br><em>(TAMA looks away and fiddles with his phone.)</em><br><strong>TAMA:</strong> Nowhere. Just out.</p>A student analyses this extract.',
            lines: ['The words in brackets are a stage direction.', 'The audience hears Tama say the stage direction aloud.', 'Tama looking away suggests he is hiding something.', 'This builds conflict between Mere and Tama.'],
            wrong: 1, explain: 'Stage directions are not spoken. The audience sees them acted out: here, Tama’s guilty body language.' }),
          rng => Sci.spot(rng, {
            prompt: '<p><em>(A kitchen, late at night. A single lamp is on. DAD sits at the table, staring at a pile of bills.)</em><br><strong>SIONE:</strong> <em>(entering)</em> Dad? You’re still up?<br><strong>DAD:</strong> <em>(quickly turning the bills over)</em> Just finishing the crossword.</p>A student analyses this extract.',
            lines: ['The opening stage direction sets the scene: the time, the place and the lighting.', 'Dad turning the bills over shows he is hiding his money worries from Sione.', 'Dad’s line about the crossword is the plain truth.', 'The audience knows more than Sione here, which builds tension.'],
            wrong: 2, explain: 'The stage direction shows Dad hiding the bills, so his line is a cover story, not the truth.' }),
          rng => Sci.spot(rng, {
            prompt: '<p><strong>KIRI:</strong> <em>(alone, holding the team list)</em> If I tell Coach that Aroha cheated, we lose the final. If I don’t …<br><em>(She screws up the list, then smooths it out again.)</em></p>A student analyses this extract.',
            lines: ['Kiri is alone on stage, sharing her thoughts with the audience.', 'With nobody else on stage to argue with, this scene has no conflict.', 'Screwing up the list and smoothing it out shows her changing her mind back and forth.', 'Her choice between loyalty to the team and honesty is what holds the audience.'],
            wrong: 1, explain: 'Conflict does not need two people. Kiri’s struggle with her own choice is an internal conflict.' }),
          rng => Sci.spot(rng, {
            prompt: '<p><strong>GRAN:</strong> Sit. Eat. You’re too thin.<br><strong>LIAM:</strong> Gran, I’ve just had lunch.<br><strong>GRAN:</strong> <em>(already filling a second plate)</em> That wasn’t lunch. That was a snack.</p>A student analyses this extract.',
            lines: ['Gran speaks in long, formal sentences, which shows she is shy.', 'The stage direction shows she ignores what Liam says.', 'Her bossy care for Liam is warm, and adds humour.', 'In a play, dialogue and stage directions do the work that description does in a novel.'],
            wrong: 0, explain: 'Gran’s lines are short commands (“Sit. Eat.”), which show she is used to being in charge, not shy.' }),
          rng => Sci.spot(rng, {
            prompt: '<p><strong>ANA:</strong> You promised you’d be there.<br><strong>JACK:</strong> I know.<br><em>(A long silence. Neither of them moves.)</em><br><strong>ANA:</strong> Say something.</p>A student analyses this extract.',
            lines: ['Ana is angry that Jack broke a promise.', 'Jack’s short reply avoids explaining himself.', 'The silence in the stage direction means nothing is happening, so it does not matter.', 'Ana’s “Say something” shows the silence has become unbearable for her.'],
            wrong: 2, explain: 'A silence on stage is full of meaning. It holds the tension, which Ana’s line then breaks.' })
        ] },

      // 13 · Camera shots.
      { name: 'Year 9: camera shots', learn: 'film', challenge: 'only',
        items: [
          rng => Sci.match(rng, 'Match each moment in a film to the shot being used.', [
            ['The film opens high above a small coastal town at dawn, showing the harbour, streets and hills.', 'Establishing shot'],
            ['The screen is filled by a single eye, its pupil widening.', 'Extreme close-up'],
            ['The camera looks up at the bully from below, so he towers over the screen.', 'Low-angle shot'],
            ['We see the dark hallway exactly as the frightened girl sees it.', 'Point-of-view shot']],
            'The establishing shot shows where we are; the extreme close-up isolates one detail; the low angle makes the bully powerful; the point-of-view shot puts us in the girl’s place.'),
          rng => Sci.match(rng, 'Match each moment in a film to the shot being used.', [
            ['The camera looks down on a small boy alone in a huge, empty hall.', 'High-angle shot'],
            ['The camera holds on Mere’s face as tears start to form.', 'Close-up'],
            ['A tiny figure crosses a vast snowy plain, with the whole landscape around him.', 'Long (wide) shot'],
            ['The camera moves alongside the runner, keeping pace with her.', 'Tracking shot']],
            'Looking down makes the boy seem vulnerable; the close-up shows emotion; the long shot shows how small he is in the landscape; the tracking shot travels with the runner.'),
          rng => Sci.match(rng, 'Match each moment in a film to the shot being used.', [
            ['The first shot shows the whole city skyline at night, before we cut inside one apartment.', 'Establishing shot'],
            ['The camera looks down on the beaten team slumped on the bench.', 'High-angle shot'],
            ['We see the exam paper shaking, as if looking down through the student’s own eyes.', 'Point-of-view shot'],
            ['The camera holds on the coach’s face, catching a small, proud smile.', 'Close-up']],
            'The skyline sets the scene; looking down shows defeat; seeing through the student’s eyes is point of view; holding on a face shows emotion.'),
          rng => Sci.match(rng, 'Match each moment in a film to the shot being used.', [
            ['The camera looks up at the statue, making it seem huge and powerful.', 'Low-angle shot'],
            ['The screen fills with a fingertip hovering over a red button.', 'Extreme close-up'],
            ['The camera glides along the coast road, moving with the car.', 'Tracking shot'],
            ['The whole climber is visible, small against a huge cliff face.', 'Long (wide) shot']],
            'Looking up gives power; one tiny detail filling the screen builds tension; moving with the car is tracking; a whole figure in a large space is a long shot.')
        ] },

      // 14 · The short story.
      { name: 'Year 9: the short story', learn: 'shortstory', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'A short story opens: <em>“The second time the waka tipped over, Tavita stopped laughing.”</em> Why might a short story begin in the middle of the action like this?',
            right: 'It hooks the reader at once, with no long introduction', wrong: ['Short stories must never have introductions', 'It warns the reader that the story is a comedy', 'It means the setting never needs describing'],
            explain: 'Compression: a short story cannot afford a slow build-up, so it often starts late in the action. Starting there is a choice, not a rule. “Stopped laughing” signals trouble, not comedy, and the setting can still be filled in as the story goes.' }),
          rng => C(rng, { prompt: 'Which is most typical of a short story, compared with a novel?',
            right: 'Few characters, one conflict, a short span of time', wrong: ['Many subplots across several generations', 'A large cast of main characters', 'Dozens of chapters, each with a new setting'],
            explain: 'A short story focuses tightly. The other options describe the room a novel has.' }),
          rng => C(rng, { prompt: 'At the end of a short story, Hana suddenly realises that her brother’s teasing was his way of looking after her. What is a sudden realisation like this called?',
            right: 'An epiphany', wrong: ['A climax', 'A flashback', 'A resolution'],
            explain: 'An epiphany is a character’s sudden understanding. A climax is the high point of the conflict, a flashback jumps back in time, and a resolution ties up events. A realisation can come at a climax or a resolution, but the realisation itself is the epiphany.' }),
          rng => C(rng, { prompt: 'A short story ends before we find out whether Sione accepts a job overseas. Why might the writer choose this open ending?',
            right: 'It leaves readers to weigh up the choice themselves', wrong: ['It hints that Sione has already turned the job down', 'It sets up a sequel that will give the answer', 'It shows the choice did not matter to Sione'],
            explain: 'An open ending hands the decision to the reader, so the story’s question stays with them. Nothing settles what Sione chose, and leaving it open makes the choice matter more, not less.' }),
          rng => C(rng, { prompt: 'A short story spends a whole page on the ten seconds when a dog runs onto the road, then covers the next three years in one sentence. What is the writer doing?',
            right: 'Controlling the pace', wrong: ['Giving every event equal space', 'Using a flashback to the accident', 'Starting in the middle of the action'],
            explain: 'Pacing tells the reader what matters: the writer slows down the moment that counts and summarises the rest. The events are told in order, so this is not a flashback.' }),
          rng => C(rng, { prompt: 'Why does every detail matter so much in a short story?',
            right: 'With so little room, each detail must do a job', wrong: ['Short stories describe everything in full', 'Readers expect more detail than in a novel', 'Details are what make a story long enough'],
            explain: 'There is no room for padding, so each detail must build character, setting or the main idea, and often several at once.' })
        ] },

      // 15 · Discursive or persuasive.
      { name: 'Year 9: discursive or persuasive?', learn: 'discursive', challenge: 'only',
        items: [
          [['Some families say uniforms save money; others find them expensive to buy new.', 'Opinions on uniforms differ, and both sides raise fair points.', 'Supporters argue uniforms build belonging, while critics say they limit self-expression.'],
           ['Uniforms must go, and they must go now.', 'Every student deserves to dress as themselves, so scrap the uniform.', 'Who could possibly defend forcing teenagers into itchy blazers?']],
          [['A four-day school week could give students more rest, but it might also make each day longer.', 'Teachers are divided on the idea, for a range of reasons.', 'Before deciding, it is worth weighing the benefits against the costs.'],
           ['A four-day week is the obvious answer, and anyone who disagrees has not thought it through.', 'Imagine a free Friday to rest and explore. We need this change.', 'The evidence is clear: the five-day week is broken.']],
          [['Phones can distract students, yet they can also be useful learning tools.', 'There are strong arguments on both sides of the phone debate.', 'Some schools ban phones, while others teach students to manage them.'],
           ['Ban phones in class. Our learning depends on it.', 'Every minute on a phone is a minute stolen from learning.', 'Surely no one believes phones belong in a classroom?']],
          [['Dog owners want space to exercise their pets, while others worry about nesting birds.', 'Councils around New Zealand have taken different approaches to dogs on beaches.', 'Each option has costs: for dog owners, for families and for wildlife.'],
           ['Keep dogs off our beaches, or watch our dotterels disappear.', 'Dogs belong on beaches, and these rules are a disgrace.', 'Any council that cares about wildlife must ban dogs this summer.']]
        ].map(([disc, pers]) => rng => Sci.sort(rng, {
          prompt: 'Is each sentence from a discursive text or a persuasive text?', bins: ['Discursive', 'Persuasive'],
          items: disc.map(text => ({ text, bin: 0 })).concat(pers.map(text => ({ text, bin: 1 }))), pick: 6,
          explain: 'Discursive sentences weigh up more than one side (“some say … others …”). Persuasive sentences push one side, with commands, certainty and rhetorical questions.'
        })) },

      // 16 · Context, tradition and pūrākau.
      { name: 'Year 9: context and tradition', learn: 'tradition', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'Which best describes <strong>pūrākau</strong>?',
            right: 'Traditional Māori narratives passed down through generations', wrong: ['Traditional Māori songs, often sung at gatherings', 'Traditional Māori proverbs: short sayings with a lesson', 'The line of descent linking people to their ancestors'],
            explain: 'Pūrākau are traditional narratives, passed down, often orally, that carry knowledge, values and whakapapa. Songs are waiata; proverbs are whakataukī; the line of descent is whakapapa.' }),
          rng => C(rng, { prompt: 'A writer wants to retell a pūrākau in a short story. Which approach is most respectful?',
            right: 'Research it, acknowledge its source, and seek guidance', wrong: ['Change key details to make it funnier, without checking', 'Present the story as their own invention', 'Blend several iwi’s versions into one “true” version'],
            explain: 'Pūrākau are taonga, and different iwi may hold different versions. Careful research and acknowledgement respect that; claiming one true version erases the others.' }),
          rng => C(rng, { prompt: 'A New Zealand short story draws on a pūrākau about Māui, but sets it in a modern city with a teenage main character. What is the writer doing?',
            right: 'Joining a Māori tradition with the short story form', wrong: ['Retelling the pūrākau exactly as first told', 'Writing a modern story unconnected to tradition', 'Turning the pūrākau into a factual report'],
            explain: 'The pūrākau is changed (a modern city, a teenager) but still drawn on, so the writer joins two literary traditions to explore life today.' }),
          rng => C(rng, { prompt: 'A children’s book from the 1950s shows only boys playing sport and only girls helping in the kitchen. What is the best explanation?',
            right: 'It reflects the social expectations of its time', wrong: ['The book was written only for boys', 'Girls did not play sport at all in the 1950s', 'The writer was describing a single real family'],
            explain: 'Texts often reflect the values of their time. Girls did play sport in the 1950s; the book shows what people then expected, not the whole truth. Reading with context in mind helps us notice who is included or left out.' }),
          rng => C(rng, { prompt: 'Why can knowing when and where a text was written help a reader?',
            right: 'Context can explain its ideas, attitudes and purpose', wrong: ['It tells the reader the one correct meaning', 'It proves whether the writer’s views were right', 'It means the reader can skip the text itself'],
            explain: 'Context gives deeper insight, but it does not settle the meaning or prove anyone right: readers still need evidence from the text itself.' }),
          rng => C(rng, { prompt: 'Two students read the same poem about leaving home. One has just moved from another country; the other has never moved. They interpret it differently. What best explains this?',
            right: 'A reader’s background shapes how they read a text', wrong: ['One of them must have misread the poem', 'Only the student who moved can understand it', 'Poems can only ever have one meaning'],
            explain: 'Different readers bring different experiences, so both readings can be reasonable. Strong interpretations are still backed by evidence from the text.' }),
          rng => C(rng, { prompt: 'Which best describes a <strong>literary tradition</strong>, such as New Zealand’s?',
            right: 'Works, styles and conventions built up in a culture over time', wrong: ['A rule about what writers in a country may write', 'A list of books every student must read', 'Any book printed in that country'],
            explain: 'A tradition grows from many writers’ works and shapes how new texts are written and read.' })
        ] },

      // 17 · True or false.
      { name: 'Year 9: true or false', learn: 'discursive', challenge: 'only',
        items: [
          rng => TF(rng, { statement: 'A third person omniscient narrator can reveal the thoughts of more than one character.', answer: true, learn: 'perspective',
            explain: 'Omniscient means all-knowing: the narrator can move between characters’ minds.' }),
          rng => TF(rng, { statement: 'A first-person narrator always tells the reader the whole truth.', answer: false, learn: 'perspective',
            explain: 'A first-person narrator can be unreliable: mistaken, or hiding something.' }),
          rng => TF(rng, { statement: 'In a play, stage directions are usually spoken aloud by the actors.', answer: false, learn: 'drama',
            explain: 'Stage directions are acted out or used to set the scene, not spoken.' }),
          rng => TF(rng, { statement: 'A discursive text explores several viewpoints rather than pushing one position.', answer: true,
            explain: 'That is the difference from a persuasive text, which argues for one side.' }),
          rng => TF(rng, { statement: 'An establishing shot usually comes at the start of a scene to show where it takes place.', answer: true, learn: 'film',
            explain: 'It orients the audience before the action begins.' }),
          rng => TF(rng, { statement: 'Writers sometimes adapt a familiar form, such as telling a story through text messages, to suit their purpose.', answer: true,
            explain: 'Forms are selected and adapted: the text-message form can make a story feel immediate and private.' }),
          rng => TF(rng, { statement: 'A short story usually has room for many subplots and a large cast of main characters.', answer: false, learn: 'shortstory',
            explain: 'A short story is compressed: few characters and one main conflict.' })
        ] },

      // 18 · Name the term (typed; a small slip of spelling is forgiven).
      { name: 'Year 9: name the term', learn: 'shortstory', challenge: 'only',
        items: [
          rng => Sci.recall(rng, { prompt: 'Near the end of a short story, a character suddenly understands something important about her life. What is this moment of sudden realisation called?',
            answer: 'epiphany', near: ['climax', 'resolution', 'flashback'], hints: ['It starts with “e”.'],
            explain: 'An <strong>epiphany</strong> is a sudden realisation. Many short stories build towards one.' }),
          rng => Sci.recall(rng, { prompt: 'The wise mentor, the chosen one, the journey home: what is the word for a familiar story pattern like these that readers recognise?', learn: 'tropes',
            answer: 'trope', also: ['tropes'], near: ['theme', 'cliché', 'cliche', 'plot'], hints: ['It starts with “t”.'],
            explain: 'A <strong>trope</strong> is a recurring story pattern. Writers use tropes to set up expectations.' }),
          rng => Sci.recall(rng, { prompt: 'A writer sets up a familiar trope, then deliberately breaks it to surprise the reader. What verb names what the writer does to the trope?', learn: 'tropes',
            answer: ['subvert', 'subverts', 'subverting'], also: ['subverted'], hints: ['It starts with “sub”.'],
            explain: 'To <strong>subvert</strong> a trope is to set up the familiar pattern and then overturn it.' })
        ] }
    ]
  });

  // ═══ R4 Reading closely ════════════════════════════════════════════════════
  // Reading › Comprehension › Comprehension strategies (Years 7–8): monitor
  // understanding (annotating, rereading, reading ahead, questioning,
  // visualising); make inferences about settings, characters, themes and
  // ideas and justify them with explicit and implicit evidence; summarise key
  // ideas and themes; draw conclusions about the author’s purpose, message or
  // viewpoint. Passages are original, written for this site.
  // Extension: synthesising across two texts (Year 8 and beyond).

  // Each passage has a question of every kind, so a slot can draw any
  // passage and ask the same kind of question about it.
  const PASSAGES = [
    {
      title: 'Before the tide', kind: 'story',
      text: '<p>Koro was already on the rocks when Aroha arrived, his line out over the water. The sun had not cleared the hill yet, and the sea was the colour of pewter.</p>' +
            '<p>“You’re late,” he said, without turning. But he was smiling.</p>' +
            '<p>She watched him thread the bait. His fingers, which had once tied knots faster than she could follow, fumbled the hook twice. On the third try he gave up and held it out to her without a word.</p>' +
            '<p>Aroha took it. Her hands were steady. She baited the hook and passed it back, and neither of them said anything about it.</p>' +
            '<p>They fished until the tide turned. When they walked home, she carried the bucket.</p>',
      main: ['Aroha sees Koro ageing and quietly starts to look after him.', ['Koro fumbles the hook twice while they are out fishing one morning.', 'Aroha and Koro go fishing early one morning.', 'Old people should not go fishing alone.'],
        'The fumbled hook is one detail, and going fishing is only the plot. The whole passage is about the change between them: Aroha quietly takes over. Nothing suggests old people should not fish alone.'],
      infer: ['What can you infer about Koro from his hands fumbling the hook?', 'He is ageing, and small tasks are getting harder.', ['He has never baited a hook before.', 'He is angry with Aroha for being late.', 'The hook is too small for anyone to bait.'],
        'His fingers “had once tied knots faster than she could follow”, so the fumbling is new: he is getting older. He has clearly fished for years, he was smiling when he said “You’re late”, and Aroha baits the same hook with steady hands.'],
      evidence: ['Which detail best shows that Aroha is taking on a caring role?', '“When they walked home, she carried the bucket.”', ['“She watched him thread the bait. His fingers … fumbled the hook twice.”', '“You’re late,” he said, without turning.', '“They fished until the tide turned.”'],
        'Carrying the bucket is a job Koro once did, and she takes it on without being asked. Watching him fumble shows Koro ageing, but she is not yet doing anything for him, and the other two lines are about time, not care.'],
      theme: ['Caring for those who once cared for us', ['Fishing teaches patience', 'Koro can no longer bait a hook', 'Being on time shows respect for your elders'],
        'A theme is a bigger idea readers can apply to their own lives: the young starting to look after the old. Koro’s hook is plot, “You’re late” is a joke he smiles at, and nothing in the story is about patience.'],
      vocab: ['fumbled', 'handled clumsily', ['tied quickly', 'held out', 'threw into the sea'],
        'He fumbled the hook “twice”, and “on the third try he gave up”, so he kept failing. The contrast with fingers that “once tied knots faster than she could follow” confirms it: fumbled means handled clumsily. “Held it out” is what he did next.'],
      purpose: [
        ['Why does the writer have neither character “say anything about it”?', 'To show they both understand the change without naming it.', ['To show they are angry with each other.', 'To show Aroha has not noticed anything.', 'To show that Koro had not noticed he fumbled the hook twice.'],
          'Both clearly know: Koro gives up and holds the hook out, and Aroha takes it. Their silence is understanding, not anger, and it spares Koro’s pride.'],
        ['Why is “Aroha took it.” such a short sentence?', 'It makes the moment she takes over stand out.', ['It shows Aroha is in a hurry to start fishing.', 'It shows that nothing important happens here.', 'It shows Aroha is unsure what to do.'],
          'A short sentence after longer ones jolts the reader to a stop, so this small action lands as the turning point. The next sentence, “Her hands were steady”, shows she is not unsure.'],
        ['What mood does the last paragraph create?', 'Calm and tender', ['Tense and frightening', 'Sad and hopeless', 'Excited and noisy'],
          'They fish until the tide turns and walk home together, and she carries the bucket. Nothing is rushed or loud, and the care is shown quietly. There is a hint of sadness about Koro ageing, but nothing hopeless.']
      ]
    },
    {
      title: 'The top platform', kind: 'story',
      text: '<p>The high ropes course looked easy from the ground. From the top platform, it looked like a very good way to die.</p>' +
            '<p>Liam gripped the pole. Below, the rest of the class were small, upturned faces. Someone shouted his name. His legs had stopped belonging to him.</p>' +
            '<p>“You don’t have to,” said the instructor quietly. “Plenty of people climb down.”</p>' +
            '<p>Liam thought about climbing down. It would be easy. Nobody would really mind.</p>' +
            '<p>He thought about it for a long time. Then he clipped on, looked at the far platform instead of the ground, and stepped out onto the wire.</p>',
      main: ['Liam is terrified at the top but chooses to keep going.', ['Liam climbs to the top platform of a ropes course.', 'The instructor tells Liam he can climb down.', 'Everyone is afraid on a high ropes course.'],
        'Climbing up is only where the story starts, and the instructor’s offer is one detail. The passage is about Liam’s fear and his choice to go on. It says nothing about everyone else.'],
      infer: ['What does “His legs had stopped belonging to him” suggest?', 'He is so scared he cannot control his legs.', ['He has hurt his legs on the long climb up to the platform.', 'He is worn out from climbing.', 'He has decided to climb back down.'],
        'The line comes just after the course “looked like a very good way to die”, so fear has taken over his body. Nothing mentions an injury or tiredness, and in the end he does not climb down.'],
      evidence: ['Which line shows that crossing the wire was not compulsory?', '“You don’t have to,” said the instructor quietly.', ['“Someone shouted his name.”', '“Below, the rest of the class were small, upturned faces.”', '“He thought about it for a long time.”'],
        'The instructor says it outright, and adds “Plenty of people climb down.” The other lines show the class watching, Liam’s fear and his thinking, but not whether he had a choice.'],
      theme: ['Courage means acting despite fear', ['Heights are frightening for everyone', 'Liam crosses the wire in the end', 'Always do what your class expects'],
        'Liam is terrified and goes anyway: that is the bigger idea. “Crosses the wire” is plot, the story is about one boy, not everyone, and the instructor says plainly that climbing down is fine.'],
      vocab: ['upturned', 'turned upwards', ['turned upside down', 'upset', 'frowning'],
        'The class are “below” him, so their faces tilt up to watch. “Upturned” can mean upside down (an upturned boat), but faces looking up from the ground are turned upwards.'],
      purpose: [
        ['Why does the writer say the course “looked like a very good way to die”?', 'To show, with humour, how much scarier it is up there.', ['To warn readers that high ropes courses are deadly for beginners.', 'To show that the course is badly built.', 'To show Liam wants to give up climbing.'],
          'It is a deliberate exaggeration, set against “looked easy from the ground”. The joke shows how the view changes his feelings; it is not a real warning, and Liam does not give up.'],
        ['The last sentence is long: “Then he clipped on, looked at the far platform instead of the ground, and stepped out onto the wire.” What is the effect?', 'It stretches the moment, step by step, as he commits.', ['It shows he rushes across without thinking.', 'It shows he is still too scared to move.', 'It lists the safety rules of the course.'],
          'A long sentence stretches a moment: we follow each small action (clip, look, step) as he makes up his mind. He thought “for a long time” first, so this is not rushing, and he does move.']
      ]
    },
    {
      title: 'Mrs Patel’s torch', kind: 'story',
      text: '<p>The power had been out for two hours when someone knocked. Mum opened the door, and there was Mrs Patel from next door, rain streaming off her coat, holding a torch and a thermos.</p>' +
            '<p>“I thought you might not have a torch,” she said. “And the soup was getting cold anyway.”</p>' +
            '<p>We had lived next to Mrs Patel for three years. Before that night, I could not have told you her first name.</p>' +
            '<p>By the time the lights came back, we knew it was Priya, that she had grown up in Fiji, and that her soup was the best thing I had ever eaten in the dark.</p>',
      main: ['A power cut brings a family and their neighbour together.', ['Mrs Patel brings a torch and soup on a stormy night.', 'The family learns that Mrs Patel grew up in Fiji.', 'Neighbours should always share food in a storm.'],
        'The torch, the soup and Fiji are details of the night. The passage is about the change: strangers for three years, friends by the time the lights came back. It does not tell everyone what they should do.'],
      infer: ['What can you infer about the family before the storm?', 'They had not really got to know their neighbour.', ['They had only just moved in next door.', 'They had fallen out with Mrs Patel over something in the past.', 'They had no torch or food in the house.'],
        'They had lived next door “for three years”, yet the narrator “could not have told you her first name”. So they had not just moved in, and nothing suggests a quarrel. Mrs Patel only guessed they “might not have a torch”.'],
      evidence: ['Which line best supports the idea that the family had not known Mrs Patel well?', '“Before that night, I could not have told you her first name.”', ['“We had lived next to Mrs Patel for three years.”', '“I thought you might not have a torch,” she said.', '“The power had been out for two hours when someone knocked.”'],
        'Not knowing a neighbour’s first name shows directly that they did not know her. “Three years” on its own only says how long they had been neighbours; it makes the point stronger, but does not prove it.'],
      theme: ['Small acts of kindness can build community', ['Everyone should keep a torch for power cuts', 'Mrs Patel brings soup in a storm', 'Neighbours are usually unfriendly'],
        'One kind visit turns strangers into neighbours who know each other: a bigger idea readers can apply to their own lives. The torch advice is a practical tip, the soup is plot, and Mrs Patel is anything but unfriendly.'],
      vocab: ['thermos', 'a flask that keeps drinks or soup hot', ['a battery-powered torch', 'a waterproof raincoat with a hood', 'a kind of thick vegetable soup'],
        'She holds “a torch and a thermos”, so it is something other than the torch, and the soup comes from it and was “getting cold anyway”. A thermos is a flask that keeps its contents hot.'],
      purpose: [
        ['Why might Mrs Patel say “the soup was getting cold anyway”?', 'To make her kindness sound casual, so they owe her nothing.', ['To complain that her soup was ruined.', 'To ask the family to heat it up for her.', 'To show she had made far too much soup that evening by mistake.'],
          '“Anyway” turns a generous visit into something that sounds like no trouble. She has walked through the rain with it, so the soup is a gift, not a complaint or a leftover.'],
        ['Why does the story end with “the best thing I had ever eaten in the dark”?', 'It ends on a warm, funny note that shows how much the night meant.', ['It shows the narrator could not see what they were eating.', 'It shows the family had no food of their own.', 'It complains that the lights were off for too long.'],
          '“In the dark” is a gentle joke, but “the best thing I had ever eaten” shows how much the evening meant. Nothing says the family had no food, and the tone is warm, not complaining.']
      ]
    },
    {
      title: 'Bringing back the kākāpō', kind: 'report',
      text: '<p>The kākāpō is a flightless, nocturnal parrot found only in Aotearoa New Zealand: it sleeps through the day and feeds after dark. It is the heaviest parrot in the world, and one of the rarest.</p>' +
            '<p>Introduced predators such as stoats, cats and rats almost wiped it out. By the 1990s, fewer than 60 birds were left.</p>' +
            '<p>Since then, conservation workers have moved kākāpō to predator-free islands and fenced sanctuaries. Each bird has a name and wears a small transmitter, so rangers can track its health. Kākāpō breed only in years when rimu trees produce plenty of fruit, so rangers sometimes give the birds extra food to help.</p>' +
            '<p>The work has paid off. Today there are more than 200 kākāpō, though the species is still critically endangered.</p>',
      main: ['Conservation has helped kākāpō recover, but they are still at risk.', ['Introduced predators such as stoats and rats nearly wiped out the kākāpō.', 'The kākāpō is a heavy, flightless, nocturnal parrot.', 'Kākāpō have been saved and are out of danger.'],
        'The predators and the description are each one paragraph. The report as a whole tells a recovery story with a warning at the end: “still critically endangered”, so they are not out of danger.'],
      infer: ['What does the detail “Each bird has a name” suggest?', 'So few kākāpō are left that each can be known.', ['Kākāpō are kept as pets by the rangers.', 'Schoolchildren chose the birds’ names.', 'Kākāpō come to the rangers when their names are called.'],
        'With only a few hundred birds, each wearing a transmitter, rangers can know every one. The report never says they are pets, who named them, or that they answer to their names.'],
      evidence: ['Which sentence best supports the claim that the conservation work has succeeded?', '“Today there are more than 200 kākāpō.”', ['“By the 1990s, fewer than 60 birds were left.”', '“Each bird … wears a small transmitter.”', '“Rangers sometimes give the birds extra food.”'],
        'Success means numbers going up, and only the 200 shows the result. The 60 is the starting point, and the transmitters and extra food show the work being done, not that it worked.'],
      theme: ['Human effort can help to save a species', ['Kākāpō rose from under 60 birds to over 200', 'Every parrot species is in danger', 'Islands are the only safe places for birds'],
        'The main message is the bigger idea behind the facts. The numbers are a fact from the report, not its message, and it says nothing about every parrot or every island.'],
      vocab: ['nocturnal', 'active at night', ['unable to fly', 'very heavy', 'found only in one place'],
        'The same sentence explains it: “it sleeps through the day and feeds after dark”. “Flightless” is the word for unable to fly, and “found only in Aotearoa” and “heaviest” are separate facts.'],
      purpose: [
        ['What is the writer’s main purpose?', 'To inform readers about the kākāpō and its recovery', ['To persuade readers to donate to kākāpō recovery', 'To entertain readers with a story about one kākāpō', 'To instruct readers on trapping predators'],
          'It sets out facts and numbers in neutral language. It never asks for money, follows no single bird as a story, and gives no steps to follow.'],
        ['Why does the report end with “though the species is still critically endangered”?', 'To show the job is not finished, so the good news is not overstated.', ['To suggest that the conservation work has failed.', 'To persuade readers that kākāpō cannot be saved.', 'To start a new topic about predators.'],
          '“The work has paid off” comes first, so the work has not failed. The ending adds a careful balance: better, but still at risk.']
      ]
    },
    {
      title: 'Our town needs a skate park', kind: 'opinion',
      text: '<p>Every afternoon, young people in our town skate in the supermarket car park. Every afternoon, they are moved on. Where are they supposed to go?</p>' +
            '<p>A skate park would give them a safe place to be active and to meet friends. Towns that have built one, such as our neighbours twenty minutes up the road, now have a place that is busy from after school until dark.</p>' +
            '<p>Some people worry that a skate park would attract trouble. But a park that is busy, well lit and close to the sports field is far safer than a car park full of moving cars.</p>' +
            '<p>Our young people are asking for somewhere to belong. Let’s give it to them.</p>',
      main: ['The town should build a skate park so young people have a safe place.', ['Young skaters are moved on from the supermarket car park every afternoon.', 'A nearby town has a busy skate park.', 'Skate parks never attract trouble.'],
        'The car park and the nearby town are reasons the writer gives. The whole piece argues for one thing: build the skate park. The writer says a park is “far safer”, not that trouble never happens.'],
      infer: ['What can you infer about the writer’s view of the young skaters?', 'The writer is on their side and wants them treated fairly.', ['The writer thinks they cause trouble in the car park.', 'The writer thinks they should give up skating.', 'The writer mainly cares about the supermarket.'],
        '“Where are they supposed to go?” and “Let’s give it to them” take the skaters’ side. The trouble worry belongs to “some people”, and the writer answers it.'],
      evidence: ['Which sentence answers an opposing view?', '“But a park that is busy, well lit and close to the sports field is far safer …”', ['“Some people worry that a skate park would attract trouble.”', '“Towns that have built one … now have a place that is busy from after school until dark.”', '“Where are they supposed to go?”'],
        '“But” signals the reply. The “Some people worry” sentence states the opposing view; it does not answer it. The nearby town supports the writer’s own case, and the question sets up the problem.'],
      theme: ['Young people need places where they belong', ['Car parks are dangerous for everyone', 'Every town in the country should build a skate park', 'Skating is the best sport for teenagers'],
        'The argument rests on a bigger idea, spelt out at the end: “somewhere to belong”. The piece is about one town, not every town, and it never compares sports.'],
      vocab: ['moved on', 'told to leave', ['allowed to stay', 'cheered on', 'given a lift home'],
        'The next question, “Where are they supposed to go?”, shows they are sent away each time. So “moved on” means told to leave, not allowed to stay.'],
      purpose: [
        ['What is the writer’s main purpose?', 'To persuade readers to support a skate park', ['To inform readers about skating in the town', 'To entertain with a story about local skaters', 'To report on a council decision'],
          'It gives some information, but only as reasons; “Let’s give it to them” calls readers to act. There is no story and no council decision.'],
        ['Why does the piece begin “Every afternoon … Every afternoon …”?', 'The repetition stresses that it happens day after day.', ['To show the writer skates every afternoon.', 'To show the skaters are only there now and then.', 'To list when the car park is open.'],
          'Repeating the opening words hammers home how regular it is: they skate there, and are moved on, every single day.']
      ]
    },
    {
      title: 'Nan’s garden (a poem)', kind: 'poem',
      text: '<p class="poem">Nan’s garden does not do rows.<br>Silverbeet leans on the fence like an old friend,<br>tomatoes sprawl wherever they like,<br>and the kūmara hide, as they always have,<br>until she calls them up.</p>' +
            '<p class="poem">She says the garden knows her.<br>I think it is the other way round:<br>forty summers of kneeling<br>have taught her every breath of the soil.</p>' +
            '<p class="poem">When I am old, I want to know<br>one place as well as that.</p>',
      main: ['The speaker admires Nan’s bond with her garden and wants one like it.', ['Nan’s garden is untidy and has no rows.', 'Nan has spent forty summers kneeling in a garden that does not do rows.', 'Everyone should grow their own vegetables.'],
        'The missing rows and the forty summers are details. The whole poem builds to the last lines: the speaker wants “to know one place as well as that”. It never tells readers what to grow.'],
      infer: ['What does “forty summers of kneeling” suggest?', 'Nan has worked this garden for much of her life.', ['Nan is forty years old.', 'Nan only works in her garden during the summer months.', 'Nan has only just started gardening.'],
        '“Summers” counts years, as in “forty years of kneeling” in the soil. Forty years in one garden shows a lifetime of work there, not Nan’s age or a summer-only habit.'],
      evidence: ['Which line best shows that the garden is not neat?', '“Nan’s garden does not do rows.”', ['“She says the garden knows her.”', '“the kūmara hide, as they always have”', '“forty summers of kneeling”'],
        'Rows are how a neat garden is planted, so “does not do rows” says outright it is not neat. Kūmara grow underground, so “hide” is about that, not mess.'],
      theme: ['A deep bond with a place, built over a lifetime', ['Neat gardens grow the best food', 'Nan’s tomatoes grow wherever they like', 'Old people should slow down and leave the hard work to others'],
        'The bigger idea is knowing a place deeply after years of care. The tomatoes are one detail, the poem celebrates a garden with no rows, and nothing says Nan should rest.'],
      vocab: ['sprawl', 'spread out untidily', ['grow very tall', 'turn red', 'stand in straight lines'],
        'The garden “does not do rows”, and the tomatoes go “wherever they like”, so they spread out untidily. Standing in straight lines is the opposite.'],
      purpose: [
        ['Why does the poet describe the silverbeet as leaning “like an old friend”?', 'To make the garden feel relaxed, familiar and alive.', ['To show that the silverbeet is dying.', 'To show that the fence is about to fall down under the weight.', 'To show that Nan talks to her plants.'],
          'An old friend leans on you comfortably. The simile gives the plant a relaxed, familiar personality; nothing suggests it is dying or that the fence is failing.'],
        ['Why does the speaker write “I think it is the other way round”?', 'To suggest it is really Nan who knows the garden.', ['To disagree that Nan is a good gardener.', 'To say the rows should be planted the other way.', 'To show the speaker has never seen the garden.'],
          'Nan says “the garden knows her”; the speaker turns it round: Nan knows the garden, “every breath of the soil”. It is admiration, not disagreement.']
      ]
    }
  ];
  const show = p => `<div class="passage"><p class="passage-title"><strong>${p.title}</strong></p>${p.text}</div>`;
  const byTitle = t => PASSAGES.find(p => p.title.startsWith(t));
  /** Passages a question refers to, folded behind toggles so the question stays visible. */
  const fold = (...titles) => titles.map(t => { const p = byTitle(t);
    return `<details class="passage-again"><summary>Read “${p.title}”</summary>${show(p)}</details>`; }).join('');
  /** A passage question, tagged so a passage already shown folds away. */
  const onPassage = (p, q) => Object.assign(q, { passage: p.title });
  /** A sort whose feedback explains only the statements actually drawn: each item can carry `why`. */
  const sortWhy = (rng, o) => {
    const q = Sci.sort(rng, o);
    const why = new Map(o.items.map(it => [it.text, it.why]));
    q.explain = [o.explain].concat(q.input.items.map(it => why.get(it.html))).filter(Boolean).join(' ');
    return q;
  };

  // Year 9 challenge passages: one story and one imagined historical editorial.
  // They sit outside PASSAGES so the six linked slots above never draw them.
  // Every challenge question tags its passage with onPassage, so the engine
  // prints it in full the first time and folds it on later cards.
  const DAIRY = {
    title: 'The last day at Lal’s Dairy', kind: 'story',
    text: '<p>On the last morning, Dad let me turn the sign to OPEN myself. Neither of us mentioned that it would be the last time.</p>' +
          '<p>The new supermarket had opened on the main road in March. It had forty checkouts, free parking and a bakery you could smell from the car park. Our dairy had one counter, a bell above the door, and Dad.</p>' +
          '<p>People still came in that day. Mrs Hōhaia bought her paper, as she had every morning for nineteen years, and stayed to talk about her grandson’s rugby. Two boys from the intermediate counted out coins for a bag of mixed lollies, and Dad, as always, pretended not to notice they were twenty cents short. Old Mr Brennan asked if we would get his magazine in next month. Dad said, “We’ll see,” and smiled at the floor.</p>' +
          '<p>At six, Dad swept the floor, though nobody would walk on it again. He wiped the counter. He straightened the rack of birthday cards so that they faced the door.</p>' +
          '<p>Then he handed me the sign. I turned it over. CLOSED looked smaller than OPEN, somehow, though the letters were the same size.</p>' +
          '<p>The bell rang once as we left, the way it always had. Dad stood in the doorway a moment, listening, as if it might ring again.</p>'
  };
  const COLLEGE = {
    title: 'A school fit for the future', kind: 'editorial',
    text: '<p><em>An imagined editorial from a small-town New Zealand newspaper in 1958, written for this site.</em></p>' +
          '<p>Tomorrow the doors of Riverbend College open, and our town takes a great step into the modern age.</p>' +
          '<p>The new buildings are a credit to the Department of Education. The boys’ wing has a fully equipped engineering workshop and a woodwork room, where our lads will learn the skills of the trades and professions they will one day enter. The girls’ wing boasts a modern kitchen and a sewing room, so that our young ladies will be well prepared for the homes they will one day run.</p>' +
          '<p>The headmaster, Mr G. Fairweather, has assured parents that standards will be high. Uniforms will be worn correctly at all times, and pupils will be expected to speak good English in the classroom and the playground alike.</p>' +
          '<p>Several Māori families in the district have asked whether the college will teach the Māori language. Mr Fairweather has replied that the timetable is already full, and that English is the language of opportunity.</p>' +
          '<p>This newspaper has no doubt that Riverbend College will produce fine young citizens, and every parent in the district can be proud.</p>' +
          '<p>The college has been built for one purpose: to prepare the young people of this town for the world as it will be.</p>'
  };
  /** A challenge question on one of the two passages above: printed once, folded after. */
  const onY9 = (p, q) => onPassage(p, Object.assign(q, { prompt: show(p) + q.prompt }));

  Sci.topic({
    id: 'er4', unit: 'reading',
    title: 'Reading Closely',
    // The six passage questions share one or two passages per set, grouped.
    together: { slots: [0, 1, 2, 3, 4, 5], max: 2 },
    blurb: 'Short passages to read carefully: the main idea, what is hinted at, and the evidence for it.',
    hint: 'Read the passage twice. The main idea is what the whole passage is about. An inference is what the writer suggests without saying it outright; ' +
          'back it with evidence from the text. A theme is the bigger idea behind the story. Use the words around a new word to work out its meaning.',

    learn: [
      { id: 'main', title: 'Main idea',
        text: '<p>The <strong>main idea</strong> is what the whole passage is about, not just one detail.</p><p>Test: would the writer agree that your sentence sums up the passage?</p>' },
      { id: 'infer', title: 'Making inferences',
        text: '<p>An <strong>inference</strong> is a conclusion drawn from clues the writer gives but does not state.</p>' +
              '<p><em>His fingers fumbled the hook twice.</em> → he is finding small tasks harder, perhaps because he is ageing.</p>' },
      { id: 'evidence', title: 'Using evidence',
        text: '<p>Support every inference with <strong>evidence</strong>: a quote or detail from the text.</p>' +
              '<p><strong>Explicit</strong> evidence states it directly; <strong>implicit</strong> evidence hints at it. Choose the detail that supports your point most directly.</p>' },
      { id: 'theme', title: 'Theme',
        text: '<p>A <strong>theme</strong> is the deeper idea or message that many people can relate to: courage, kindness, belonging, growing up.</p>' +
              '<p>It is bigger than the plot: not “Liam crosses a wire” but “courage means acting despite fear”.</p>' +
              '<p>“Theme” is used for stories and poems. For a report, say its <strong>main message</strong>; for an opinion piece, its <strong>main argument</strong>.</p>' },
      { id: 'vocab', title: 'Words in context',
        text: '<p>Use the words around an unfamiliar word as clues, then check that your meaning makes sense in the sentence.</p>' },
      { id: 'purpose', title: 'Purpose and viewpoint',
        text: '<p>Ask: <strong>why</strong> did the writer include this, or write it this way? What do they want the reader to think or feel?</p>' +
              '<p>Purpose can be to inform, persuade or entertain, or to move the reader.</p>' },
      { id: 'strategies', title: 'When you get stuck',
        text: '<ul><li><strong>Reread</strong> the confusing part slowly</li><li><strong>Read ahead</strong>: the next sentence may explain</li><li><strong>Ask questions</strong>: who, what, why?</li>' +
              '<li><strong>Visualise</strong>: picture the scene</li><li><strong>Annotate</strong>: underline key words, note questions</li><li><strong>Look it up</strong> in a glossary or dictionary</li></ul>' },
      { id: 'synth', title: 'Extension: across texts',
        text: '<p>Reading two texts together lets you <strong>compare</strong> (how are they alike or different?) and <strong>synthesise</strong> (what do they show together?).</p>' },
      { id: 'craft', title: 'Purpose from the writer’s choices', years: '9', wide: true,
        text: '<p>A writer’s <strong>purpose</strong> shows in the choices they make. Look at four things and ask <em>why this?</em></p>' +
              Sci.table(['Look at', 'Ask', 'Example'], [
                ['<strong>Content</strong>', 'What has the writer chosen to include?', 'A neighbour arriving with soup in a storm shows kindness without the writer having to name it.'],
                ['<strong>Structure</strong>', 'How does it begin and end? What sits next to what?', 'A story that begins and ends on the same beach invites readers to notice how the character has changed.'],
                ['<strong>Language</strong>', 'Which words were chosen over plainer ones?', '“The park <em>boasts</em> a new playground” praises; “has a new playground” just informs.'],
                ['<strong>Style</strong>', 'Is it formal, chatty, spare, grand?', 'A confident, formal editorial sounds like the voice of authority.']]) +
              '<p>Then draw a conclusion: “The writer wants readers to feel / think … because …”</p>' },
      { id: 'portray', title: 'Perspectives and portrayals', years: '9', wide: true,
        text: '<p>A <strong>perspective</strong> is the point of view a text comes from.</p>' +
              '<p>It can be <strong>explicit</strong> (stated outright: <em>“We believe the council has made a mistake.”</em>) or <strong>implicit</strong> (shown through choices: who tells the story, which words describe people, whose side we see first).</p>' +
              '<p>A <strong>portrayal</strong> is how a group of people is shown: as heroes or troublemakers, as individuals with names, or as a faceless crowd. Ask: would that group recognise themselves?</p>' },
      { id: 'omit', title: 'Who is in, who is left out', years: '9',
        text: '<p>Notice whose voices a text <strong>quotes</strong>, whose it only <strong>describes</strong>, and who is <strong>missing</strong>.</p>' +
              '<p>Leaving people out has an effect: one view can seem like the only view, and a group with no voice is easy to ignore.</p>' +
              '<p><em>A story about a new road quotes the mayor and the builder, but nobody who lives on the street.</em> → readers hear only the people in favour, and the residents’ concerns stay invisible.</p>' },
      { id: 'values', title: 'A text and its time', years: '9',
        text: '<p>Every text is written in a time and place with its own common <strong>values</strong> (beliefs about what is normal or right).</p>' +
              '<p>A text can <strong>reflect</strong> those values (simply show them), <strong>reinforce</strong> them (present them as natural, or praise them), or <strong>challenge</strong> them (question them).</p>' +
              '<p>Meanings shift over time: a line that sounded hopeful when it was written can read as ironic decades later, because today’s readers know what happened next.</p>' },
      { id: 'interpret', title: 'Judging interpretations', years: '9',
        text: '<p>Readers can interpret the same text differently, because of their own background, experience and time.</p>' +
              '<p>But not every reading is equally good. The best-supported interpretation:</p>' +
              '<ul><li>can point to specific words in the text</li><li>fits the whole text, not just one line</li><li>is not contradicted by anything in the text</li></ul>' },
      { id: 'strongest', title: 'Choosing the strongest evidence', years: '9',
        text: '<p>Strong evidence supports the claim <strong>directly</strong> and <strong>specifically</strong>. A quote that is only about the same topic is weak.</p>' +
              '<p>Claim: <em>Liam is terrified at the top of the ropes course.</em></p>' +
              '<p>Weak: <em>“The high ropes course looked easy from the ground.”</em> (about the course, not his fear)<br>Strong: <em>“His legs had stopped belonging to him.”</em></p>' }
    ],

    examples: [
      {
        title: 'Example 1: from clue to inference',
        steps: ['Clue: <em>His fingers, which had once tied knots faster than she could follow, fumbled the hook twice.</em>',
                'What it suggests: something has changed; small tasks are now hard for him.', 'Inference: Koro is getting older. Evidence: the contrast between “once” and “fumbled”.']
      },
      {
        title: 'Example 2: plot or theme?',
        steps: ['Plot: <em>Liam is scared at the top of the ropes course, then crosses the wire.</em>',
                'Theme: <em>courage means acting despite fear.</em>', 'The theme is the idea a reader could apply to their own life.']
      }
    ],

    slots: [
      { name: 'Main idea', learn: 'main',
        items: PASSAGES.map(p => rng => onPassage(p, C(rng, { prompt: show(p) + 'What is the main idea of this passage?', right: p.main[0], wrong: p.main[1],
          explain: p.main[2] }))) },
      { name: 'Inference', learn: 'infer',
        items: PASSAGES.map(p => rng => onPassage(p, C(rng, { prompt: show(p) + p.infer[0], right: p.infer[1], wrong: p.infer[2],
          explain: p.infer[3] }))) },
      { name: 'Evidence', learn: 'evidence',
        items: PASSAGES.map(p => rng => onPassage(p, C(rng, { prompt: show(p) + p.evidence[0], right: p.evidence[1], wrong: p.evidence[2],
          explain: p.evidence[3] }))) },
      // "Theme" for stories and poems; a report has a main message, an opinion piece a main argument.
      { name: 'Theme or main message', learn: 'theme',
        items: PASSAGES.map(p => rng => onPassage(p, C(rng, {
          prompt: show(p) + { story: 'Which is the best statement of a theme?', poem: 'Which is the best statement of a theme?',
                              report: 'Which best states the report’s main message: the bigger idea behind its facts?',
                              opinion: 'Which bigger idea is the writer’s main argument built on?' }[p.kind],
          right: p.theme[0], wrong: p.theme[1], explain: p.theme[2] }))) },
      { name: 'Words in context', learn: 'vocab',
        items: PASSAGES.map(p => rng => onPassage(p, C(rng, { prompt: show(p) + `As used in the passage, what does <strong>${p.vocab[0]}</strong> mean?`, right: p.vocab[1], wrong: p.vocab[2], wide: false,
          explain: p.vocab[3] }))) },
      { name: 'Purpose and viewpoint', learn: 'purpose',
        items: PASSAGES.map(p => rng => { const [q, right, wrong, explain] = rng.pick(p.purpose);
          return onPassage(p, C(rng, { prompt: show(p) + q, right, wrong, explain })); }) },
      { name: 'Stated or inferred?', learn: 'infer',
        items: [
          rng => onPassage(byTitle('Before the tide'), sortWhy(rng, { prompt: show(byTitle('Before the tide')) + 'Is each idea stated directly in the passage, or inferred?', bins: ['Stated', 'Inferred'],
            items: [
              { text: 'Koro was already fishing when Aroha arrived.', bin: 0 }, { text: 'They fished until the tide turned.', bin: 0 },
              { text: 'Aroha carried the bucket home.', bin: 0 }, { text: 'Koro fumbled the hook twice.', bin: 0 },
              { text: 'Koro is getting older.', bin: 1, why: 'Koro’s age is never stated: the fumbled hook suggests it.' },
              { text: 'Aroha is starting to look after Koro.', bin: 1, why: 'Looking after him is inferred from her baiting the hook and carrying the bucket.' },
              { text: 'Koro is not really annoyed that Aroha was late.', bin: 1, why: 'His smile suggests he is not annoyed; the text never says so.' },
              { text: 'They both notice the change but choose not to mention it.', bin: 1, why: '“Neither of them said anything about it” suggests a shared choice.' }
            ], pick: 6,
            explain: 'Stated ideas are written in the text, almost word for word. Inferred ideas are what the details suggest.' })),
          rng => onPassage(byTitle('Mrs Patel'), sortWhy(rng, { prompt: show(byTitle('Mrs Patel')) + 'Is each idea stated directly in the passage, or inferred?', bins: ['Stated', 'Inferred'],
            items: [
              { text: 'The power had been out for two hours.', bin: 0 }, { text: 'The family had lived next to Mrs Patel for three years.', bin: 0 },
              { text: 'Mrs Patel grew up in Fiji.', bin: 0 }, { text: 'Mrs Patel brought a torch and a thermos.', bin: 0 },
              { text: 'Mrs Patel is generous.', bin: 1, why: 'Generosity is never named: we infer it from her walking through the rain with soup.' },
              { text: 'The family will see more of Mrs Patel from now on.', bin: 1, why: 'The story ends that night; a closer friendship is only suggested by how warmly it ends.' },
              { text: 'Mrs Patel was worried about her neighbours.', bin: 1, why: '“I thought you might not have a torch” suggests concern without stating it.' },
              { text: 'The narrator enjoyed the evening.', bin: 1, why: '“The best thing I had ever eaten” suggests it; enjoyment is not stated.' }
            ], pick: 6,
            explain: 'Stated ideas are written in the text, almost word for word. Inferred ideas are what the details suggest.' })),
          rng => onPassage(byTitle('The top platform'), sortWhy(rng, { prompt: show(byTitle('The top platform')) + 'Is each idea stated directly in the passage, or inferred?', bins: ['Stated', 'Inferred'],
            items: [
              { text: 'The instructor told Liam he did not have to cross.', bin: 0 }, { text: 'Liam thought about climbing down.', bin: 0 },
              { text: 'Liam looked at the far platform, not the ground.', bin: 0 }, { text: 'Someone shouted Liam’s name.', bin: 0 },
              { text: 'Liam is terrified of the height.', bin: 1, why: 'His fear is shown (legs “stopped belonging to him”), not named.' },
              { text: 'Looking at the far platform helps Liam manage his fear.', bin: 1, why: 'The text says where he looked, but not why: we infer it.' },
              { text: 'The instructor is kind and patient.', bin: 1, why: 'Speaking “quietly” and offering a way out suggest kindness.' },
              { text: 'Crossing the wire took real courage.', bin: 1, why: 'Courage is never named: we infer it from his fear and his choice.' }
            ], pick: 6,
            explain: 'Stated ideas are written in the text, almost word for word. Inferred ideas are what the details suggest.' }))
        ] },
      { name: 'When reading gets hard', learn: 'strategies',
        items: [
          rng => C(rng, { prompt: 'You read a paragraph and realise you took nothing in. What is the best first step?', right: 'Reread it slowly, asking what each sentence adds.', wrong: ['Look up every long word in the paragraph in a dictionary.', 'Read on, hoping the next page explains it.', 'Skip ahead to the next chapter.'], explain: 'When nothing went in, the problem is attention, not one word or one missing fact: reread slowly, sentence by sentence. Reading on or skipping leaves a gap behind you.' }),
          rng => C(rng, { prompt: 'You meet an unfamiliar word. Which strategy should you try first?', right: 'Use the words around it as clues.', wrong: ['Skip the paragraph it is in.', 'Ask a friend what the chapter is about.', 'Picture the whole scene in your mind.'], explain: 'The sentence around a word often gives its meaning; a dictionary can then confirm it. Skipping loses the paragraph, and picturing the scene helps with description, not single words.' }),
          rng => C(rng, { prompt: 'A description of a setting is hard to follow. What can help?', right: 'Visualise: picture the scene in your mind.', wrong: ['Skip to the next piece of dialogue.', 'Read the last page to see how it ends.', 'Look up the author’s life story.'], explain: 'Building the scene in your head, piece by piece, makes description easier to follow. Skipping it loses the setting, and the ending and the author’s life do not explain this paragraph.' }),
          rng => C(rng, { prompt: 'A passage mentions something you do not understand yet. What might help?', right: 'Read ahead: the next sentences may explain it.', wrong: ['Stop and reread the title.', 'Skip that part and never come back.', 'Assume it does not matter to the story.'], explain: 'Writers often explain an idea just after introducing it, so read on a little, then come back if it is still unclear.' }),
          rng => C(rng, { prompt: 'Why might you annotate a text while reading it?', right: 'To mark key ideas and questions to come back to.', wrong: ['To copy out the whole text, word for word, by hand.', 'To correct the writer’s mistakes.', 'To get through the text faster.'], explain: 'Underlining and short notes keep your thinking active and make it easy to find the important parts again.' }),
          rng => C(rng, { prompt: 'Which question helps you find the author’s purpose?', right: 'Why did the writer include this detail?', wrong: ['What happens next in the story?', 'Which words do I not know?', 'Who is the main character?'], explain: 'All four are useful questions, but only “why did the writer include this?” is about purpose. The others help with plot, vocabulary and characters.' }),
          rng => C(rng, { prompt: 'You are not sure who “she” refers to in a sentence. What should you try first?', right: 'Reread the sentence before to find who “she” is.', wrong: ['Look up “she” in a dictionary.', 'Skip ahead to the next chapter and hope it becomes clear.', 'Picture the scene in your mind.'], explain: '“She” points back to someone already named, usually just before. A dictionary only says “she” means a female person.' })
        ] },
      { name: 'True or false', learn: 'infer',
        items: [
          rng => TF(rng, { statement: 'A story says: <em>“You’re late,” he said, without turning. But he was smiling.</em> “He was smiling” is an inference.', answer: false, learn: 'infer', explain: 'It is stated in the text. The inference is what the smile suggests: he is not really cross.' }),
          rng => TF(rng, { statement: 'A neighbour walks through the rain to bring soup in a power cut. “She is generous” is an inference.', answer: true, learn: 'infer', explain: 'The text shows what she does; “generous” is the conclusion a reader draws from it.' }),
          rng => TF(rng, { statement: '“Liam crosses the wire” is a theme of the story.', answer: false, learn: 'theme', explain: 'That is plot: what happens. A theme is the bigger idea, such as “courage means acting despite fear”.' }),
          rng => TF(rng, { statement: 'In a story about a girl who starts carrying her grandfather’s bucket, “they fished until the tide turned” is the main idea.', answer: false, learn: 'main', explain: 'It is one detail. The main idea sums up the whole passage: she is starting to look after him.' }),
          rng => TF(rng, { statement: 'An inference with no evidence from the text behind it is just a guess.', answer: true, learn: 'evidence', explain: 'Evidence is what turns a guess into an inference you can defend.' }),
          rng => TF(rng, { statement: 'Writers always state their message plainly.', answer: false, learn: 'purpose', explain: 'Many leave the reader to infer it from details: Before the tide never says “Koro is getting old”.' })
        ] },
      { name: 'Extension: across two texts', learn: 'synth', challenge: 'also',
        items: [
          rng => C(rng, { tag: EXT, prompt: fold('Before the tide', 'Nan’s garden') + '<em>Before the tide</em> and <em>Nan’s garden</em> both involve a grandparent. What idea do they share?', right: 'A younger person paying close, loving attention to an elder', wrong: ['A grandparent patiently teaching a lifelong skill to a grandchild', 'Old age making familiar tasks harder', 'Living off the land and the sea'], explain: 'Aroha watches Koro thread the bait; the speaker watches Nan and wants “to know one place as well as that”. Neither elder teaches a skill, and only Koro finds tasks harder: Nan’s poem shows no sign of it.' }),
          rng => C(rng, { tag: EXT, prompt: fold('The top platform', 'Mrs Patel') + '<em>The top platform</em> and <em>Mrs Patel’s torch</em> are both about a small act. How do they differ?', right: 'One is about personal courage; the other about kindness to others.', wrong: ['One is about winning a race; the other about losing power.', 'One is a factual report; the other is a story.', 'One is about friendship; the other about fear of storms.'], explain: 'Liam’s act is facing his own fear; Mrs Patel’s is a kindness to her neighbours. Liam is not racing, both texts are stories, and no one in Mrs Patel’s torch is afraid of the storm.' }),
          rng => C(rng, { tag: EXT, prompt: fold('Bringing back', 'Our town') + 'The kākāpō report and the skate park opinion piece both use facts. How do they use them differently?', right: 'The report informs with facts; the opinion piece persuades with them.', wrong: ['Both use facts to persuade readers to act.', 'The opinion piece uses more facts than the report.', 'The report uses facts to persuade; the opinion piece uses them to inform.'], explain: 'The kākāpō report lays out numbers neutrally; the skate park piece picks facts (a busy park up the road) as reasons for its case. The report has far more facts, and never asks readers to act.' }),
          rng => C(rng, { tag: EXT, prompt: fold('Our town', 'Mrs Patel') + 'What idea do <em>Our town needs a skate park</em> and <em>Mrs Patel’s torch</em> share?', right: 'People need a place and a community to belong to', wrong: ['Kindness to strangers in an emergency', 'Keeping young people safe from traffic', 'Councils should spend more on communities'], explain: 'One argues young people need “somewhere to belong”; the other shows neighbours becoming a community. The emergency fits only Mrs Patel, and traffic and council spending fit only the skate park.' }),
          rng => C(rng, { tag: EXT, prompt: 'What does it mean to synthesise ideas from two texts?', right: 'To build one new idea from what both texts show', wrong: ['To list how the two texts are different', 'To summarise each text in turn, one after the other', 'To decide which text is better'], explain: 'Listing differences is comparing, summarising each text keeps them apart, and judging is evaluating. Synthesis builds one new idea from both.' }),
          rng => C(rng, { tag: EXT, prompt: fold('Before the tide', 'Nan’s garden') + 'Which statement synthesises <em>Before the tide</em> and <em>Nan’s garden</em>?', right: 'Both suggest love between generations shows in quiet attention, not words.', wrong: ['Both show that older people need looking after.', 'Both show grandparents teaching their skills.', 'Before the tide is about fishing; Nan’s garden is about growing vegetables.'], explain: 'Aroha and Koro say nothing “about it”, yet she baits his hook and carries the bucket; the speaker watches Nan closely enough to see that “forty summers of kneeling” taught her the soil. Nan needs no looking after, nobody is taught, and listing topics is not a synthesis.' })
        ] },

      // Click the line of the passage that is the evidence.
      { name: 'Find the evidence', learn: 'evidence',
        items: [
          ['Mrs Patel', 'Click the sentence that shows the family and Mrs Patel had been almost strangers.', [
            'The power had been out for two hours when someone knocked.', '“I thought you might not have a torch,” she said.',
            'We had lived next to Mrs Patel for three years.', 'Before that night, I could not have told you her first name.',
            'By the time the lights came back, we knew it was Priya.'], 3, 'shows they had been almost strangers',
            'Not knowing a neighbour’s first name after three years shows they were almost strangers. “Three years” alone only says how long they had lived there.'],
          ['Before the tide', 'Click the sentence that shows Koro is not really cross that Aroha is late.', [
            'Koro was already on the rocks when Aroha arrived.', '“You’re late,” he said, without turning.', 'But he was smiling.',
            'She watched him thread the bait.', 'They fished until the tide turned.'], 2, 'shows Koro is not really cross',
            '“But” turns the line round: he says “You’re late”, yet he is smiling, so it is teasing, not anger.'],
          ['The top platform', 'Click the sentence that shows Liam has made his choice.', [
            'The high ropes course looked easy from the ground.', 'Liam gripped the pole.', '“You don’t have to,” said the instructor quietly.',
            'Liam thought about climbing down.', 'Then he clipped on, looked at the far platform instead of the ground, and stepped out onto the wire.'], 4, 'shows Liam has made his choice',
            'Thinking about climbing down is still deciding; clipping on and stepping out is the choice made.'],
          ['Bringing back', 'Click the sentence that shows the kākāpō is still at risk today.', [
            'Introduced predators such as stoats, cats and rats almost wiped it out.', 'By the 1990s, fewer than 60 birds were left.',
            'Each bird has a name and wears a small transmitter, so rangers can track its health.',
            'Today there are more than 200 kākāpō, though the species is still critically endangered.'], 3, 'shows the kākāpō is still at risk today',
            '“Today” and “still critically endangered” put the risk in the present. The predators and the 60 birds describe the past.'],
          ['Our town', 'Click the sentence in which the writer answers people who disagree.', [
            'Every afternoon, young people in our town skate in the supermarket car park.', 'Where are they supposed to go?',
            'Some people worry that a skate park would attract trouble.', 'But a park that is busy, well lit and close to the sports field is far safer than a car park full of moving cars.',
            'Let’s give it to them.'], 3, 'answers people who disagree',
            '“Some people worry” only states the opposing view; the next sentence, starting “But”, answers it.'],
          ['Nan’s garden', 'Click the line that shows what the speaker wants for their own future.', [
            'Nan’s garden does not do rows.', 'She says the garden knows her.', 'I think it is the other way round:',
            'forty summers of kneeling / have taught her every breath of the soil.', 'When I am old, I want to know / one place as well as that.'], 4, 'shows the speaker’s wish for the future',
            '“When I am old, I want …” looks ahead to the speaker’s own life. The other lines are about Nan.']
        ].map(([t, prompt, lines, at, find, explain]) => rng => onPassage(byTitle(t), Sci.spot(rng, { prompt: show(byTitle(t)) + prompt,
          lines, wrong: at, find, cue: 'Click the sentence.', explain }))) },

      // Type the word: spelling counts, because it is copied from the passage.
      { name: 'Find the word', learn: 'vocab',
        items: [
          ['Nan’s garden', 'Which word in the second stanza means <em>resting on your knees</em>?', 'kneeling', '“Forty summers of kneeling”: Nan has spent years on her knees in the soil.'],
          ['Before the tide', 'Which word in the fourth paragraph means <em>firm, not shaking</em>?', 'steady', '“Her hands were steady”: set against Koro’s fumbling fingers.'],
          ['The top platform', 'Which word in the second paragraph means <em>held on tightly</em>?', 'gripped', '“Liam gripped the pole”: holding tight because he is afraid.'],
          ['Mrs Patel', 'Which word in the first paragraph means <em>pouring in a steady flow</em>?', 'streaming', '“Rain streaming off her coat”: she had come through heavy rain.'],
          ['Bringing back', 'Which word in the second paragraph means <em>brought in from somewhere else</em>?', 'Introduced', '“Introduced predators”: stoats, cats and rats were brought to Aotearoa by people.'],
          ['Our town', 'Which word in the last paragraph means <em>to be accepted as part of a place or group</em>?', 'belong', '“Somewhere to belong”: a place where they are wanted.']
        ].map(([t, prompt, answer, explain]) => rng => onPassage(byTitle(t), Sci.word(rng, { prompt: show(byTitle(t)) + prompt,
          answer: [answer, answer.toLowerCase()], placeholder: 'type the word', explain }))) },

      // ── Year 9 challenge: these positions appear only in the challenge set.
      // Each item is on one of two Year 9 passages (DAIRY, COLLEGE); the first
      // card to use a passage prints it, later ones fold it away.

      // 11 · The writer’s purpose, from content, structure, language and style.
      {
        name: 'Year 9: the writer’s purpose', learn: 'craft', challenge: 'only',
        items: [
          rng => onY9(DAIRY, C(rng, { prompt: 'The story opens with the narrator turning the sign to OPEN and ends with them turning it to CLOSED. Why might the writer have structured it this way?',
            right: 'Matching the start and end frames the day, so the final turn feels like a loss.',
            wrong: ['To show that the dairy kept its normal opening hours that day.', 'To explain to readers how a shop sign works.', 'To show that the narrator is now old enough to be trusted with running the shop.'],
            explain: 'Structure carries meaning: the sign that starts the day also ends the dairy’s life. The other options describe what happens without asking why the writer placed it at the start and the end.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'The writer lists the supermarket’s “forty checkouts, free parking and a bakery”, then the dairy’s “one counter, a bell above the door, and Dad”. What is the main purpose of this contrast?',
            right: 'To show the dairy is small but has something the supermarket lacks.',
            wrong: ['To show that the supermarket is better in every way.', 'To suggest Dad matters no more than the counter and the bell.', 'To show that Dad also worked at the supermarket.'],
            explain: 'Listing Dad alongside the counter and the bell makes him part of the shop. The supermarket wins on size; the dairy’s value is the person behind the counter.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'Why does the writer include the detail that Dad “pretended not to notice” the boys were twenty cents short?',
            right: 'To show his quiet kindness to regular customers.',
            wrong: ['To show that Dad was bad at counting money.', 'To suggest the boys were stealing from the dairy.', 'To explain why the dairy lost money and closed.'],
            explain: '“Pretended” tells us he did notice, and chose to let it go. “As always” shows this kindness was a habit: personal care a supermarket checkout would not offer. Twenty cents did not close the dairy; the supermarket did.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'What is the writer’s main purpose in this editorial?',
            right: 'To celebrate the new college and make parents proud of it',
            wrong: ['To report neutrally on the opening of the new college for readers', 'To question the headmaster’s decisions', 'To inform parents of the uniform rules'],
            explain: 'Praise runs all the way through (“a great step”, “a credit to”, “fine young citizens”), and it ends by telling parents they “can be proud”. It is not neutral: the families’ side is never put. Uniforms get one sentence, as part of the praise for high standards.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'The editorial uses phrases such as “a great step into the modern age”, “a credit to” and “boasts”. What does this language show about the writer’s purpose?',
            right: 'The writer wants readers to see only the good in the college.',
            wrong: ['The writer is warning readers about the college’s problems.', 'The writer is trying to sound neutral and balanced.', 'The writer is describing the buildings in technical detail.'],
            explain: 'These are words of praise. A neutral writer would say the wing “has” a kitchen, not that it “boasts” one.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'The editorial ends with a one-sentence paragraph: “The college has been built for one purpose …”. Why end this way?',
            right: 'A short, certain last line sends readers away convinced.',
            wrong: ['To introduce a new topic for the next editorial.', 'To admit the writer is unsure what the college is for.', 'To list the subjects the college will teach.'],
            explain: 'A short final paragraph stands out. Its certain tone (“one purpose”) sends readers away convinced.' }))
        ]
      },

      // 12 · Perspectives and portrayals of groups.
      {
        name: 'Year 9: perspectives and portrayals', learn: 'portray', challenge: 'only',
        items: [
          rng => onY9(DAIRY, C(rng, { prompt: 'From whose perspective is the story told, and how does that shape the reader’s sympathy?',
            right: 'From the owner’s child, so readers feel the closure as the family’s loss.',
            wrong: ['From the supermarket manager, so readers celebrate the new store.', 'From the owner’s child, who wants readers to blame the supermarket.', 'From a neutral outsider who gives every side equally.'],
            explain: 'The narrator says “Dad” and “our dairy”, so we see everything from inside the family. That is why the story feels like a loss. The narrator never blames anyone: the supermarket is simply described.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'How does the story portray the dairy’s customers?',
            right: 'As named regulars with lives of their own',
            wrong: ['As strangers who rarely visit', 'As loyal shoppers who will keep the dairy open', 'As shoppers who care only about low prices'],
            explain: 'Mrs Hōhaia, the two boys and Mr Brennan each get a small, human detail: rugby, lollies, a magazine. They are people, not just customers, but their loyalty cannot keep the dairy open: this is its last day.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'How is the supermarket portrayed?',
            right: 'Through its size and features only, so it feels impersonal.',
            wrong: ['As a friendly place full of named characters', 'As a villain that the narrator openly blames for the closure', 'It is not mentioned at all.'],
            explain: 'We learn about checkouts, parking and a bakery, but meet no one. Compare the dairy, where everyone has a name.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'How does the editorial portray girls?',
            right: 'As future homemakers, not workers in trades',
            wrong: ['As future engineers and professionals', 'As pupils who will learn the same skills as boys', 'It does not mention girls at all.'],
            explain: 'Boys will enter “trades and professions”; girls will run “the homes they will one day run”. The editorial treats this as natural.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'Which sentence states the newspaper’s perspective <strong>explicitly</strong>, rather than implying it?',
            right: '“This newspaper has no doubt that Riverbend College will produce fine young citizens.”',
            wrong: ['“The boys’ wing has a fully equipped engineering workshop and a woodwork room.”', '“Uniforms will be worn correctly at all times.”', '“The headmaster, Mr G. Fairweather, has assured parents that standards will be high.”'],
            explain: 'The newspaper names itself and states its view outright. The others report facts or someone else’s words; any perspective in them is implied.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'The editorial calls the boys “<strong>our</strong> lads” and the girls “<strong>our</strong> young ladies”. What does “our” suggest about the writer’s perspective?',
            right: 'The writer speaks as one of the town, so the pupils are everyone’s.',
            wrong: ['The writer is an outsider who disapproves of the town.', 'The writer’s own sons and daughters will be pupils at the new college.', 'The writer is speaking directly to the pupils.'],
            explain: '“Our” puts the writer and reader on the same side, as proud members of one community. Nothing says the writer has children there: “our” is the whole town’s.' }))
        ]
      },

      // 13 · Who is included and who is left out.
      {
        name: 'Year 9: who is left out', learn: 'omit', challenge: 'only',
        items: [
          rng => onY9(COLLEGE, C(rng, { prompt: 'Several Māori families asked whether the college would teach the Māori language. Whose voice does the editorial include on this question?',
            right: 'Only the headmaster’s: we hear his reasons, not the families’.',
            wrong: ['Only the families’: the headmaster does not reply.', 'Both sides equally, with each side’s reasons given in full detail.', 'Neither: the request is not mentioned.'],
            explain: 'We learn what the headmaster replied and why. We never hear the families’ reasons.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'What is the effect of reporting the headmaster’s reply, but not the families’ reasons for asking?',
            right: 'It makes the matter seem settled, not worth questioning.',
            wrong: ['Readers learn the families’ reasons in full.', 'It makes the editorial balanced.', 'It shows that the newspaper quietly supports the families’ request.'],
            explain: 'Leaving a group’s voice out makes the official view look like the only sensible one.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'Which of these does the editorial leave out?',
            right: 'That girls might train for a trade',
            wrong: ['What the boys’ wing contains', 'What the headmaster expects of uniforms', 'When the college opens'],
            explain: 'Trades and professions are mentioned only for boys. The other three are all in the editorial.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'The story never shows anyone from the supermarket: no staff and no shoppers. What is the effect of leaving them out?',
            right: 'The supermarket stays faceless, so sympathy rests with the dairy.',
            wrong: ['It proves the supermarket has no staff.', 'It makes the story balanced between the two shops.', 'It shows that the supermarket is closing too.'],
            explain: 'People we never meet are hard to care about. Everyone with a name in the story belongs to the dairy’s world.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'The narrator never says outright why the dairy is closing. What is the effect of leaving this unsaid?',
            right: 'Readers work it out from the supermarket, without complaint.',
            wrong: ['Readers have no way of knowing why it closes.', 'It shows the dairy is closing only for repairs.', 'It suggests that Dad is retiring because he has become ill.'],
            explain: 'The supermarket opening “in March” sits right before the last day, so readers infer the link. The quiet telling makes the story sadder, not angrier.' }))
        ]
      },

      // 14 · How a text reflects, reinforces or challenges the values of its time.
      {
        name: 'Year 9: a text and its time', learn: 'values', challenge: 'only',
        items: [
          rng => onY9(COLLEGE, C(rng, { prompt: 'Many people in 1958 believed boys and girls should prepare for different roles in life. What does the editorial do with this belief?',
            right: 'It reinforces it, praising separate futures as natural.',
            wrong: ['It challenges it, arguing that girls should learn engineering.', 'It simply reflects it, neither praising nor questioning it.', 'It mocks the belief as old-fashioned.'],
            explain: 'Reflecting would just show the belief. The editorial goes further: it praises the separate wings (“boasts”, “well prepared”), which strengthens the belief, so it reinforces it.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'The headmaster says that “English is the language of opportunity.” Which belief of its time does this reflect?',
            right: 'That success meant English, with little room for te reo Māori',
            wrong: ['That every pupil in the country should learn several languages', 'That te reo Māori should be taught in every school', 'That schools should not teach any languages'],
            explain: 'The reply treats English as the only language that matters for success, which is why the request is turned down. Pupils are even expected to speak English in the playground.' })),
          rng => onY9(COLLEGE, C(rng, { learn: 'interpret', prompt: 'Why might a reader today read the final line, “for the world as it will be”, differently from a reader in 1958?',
            right: 'Today’s reader knows the world changed in ways the writer did not expect.',
            wrong: ['The writer meant the line ironically in 1958.', 'The line means exactly the same to every reader in every time and place.', 'Readers today cannot understand old newspapers.'],
            explain: 'Meanings shift over time. Women now work in every field and te reo Māori is taught in many schools, so the confident prediction now reads as ironic. The irony belongs to today’s reader: in 1958 the writer meant it sincerely.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'Which detail would a 1958 reader most likely have seen as ordinary, but a reader today is likely to question?',
            right: 'Girls learning cooking and sewing to run homes',
            wrong: ['The college opening on a set day', 'A newspaper writing about a local event', 'The town having a new school building'],
            explain: 'Assumptions about gender roles have changed a great deal since 1958. The other details would seem ordinary in either time.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'Which common value does the story challenge?',
            right: 'That bigger, cheaper and more convenient is always better',
            wrong: ['That neighbours should look after one another', 'That small acts of kindness matter', 'That it is worth knowing the people in your community'],
            explain: 'The supermarket has every practical advantage, yet the story makes us feel what is lost. The other three are values the story supports.' }))
        ]
      },

      // 15 · Which interpretations are supported by the text.
      {
        name: 'Year 9: which readings hold up?', learn: 'interpret', challenge: 'only',
        items: [
          rng => onY9(DAIRY, sortWhy(rng, { prompt: 'Which interpretations of Dad are supported by the story?', bins: ['Supported', 'Not supported'],
            items: [
              { text: 'Dad finds it hard to let the dairy go.', bin: 0, why: 'He lingers in the doorway, listening “as if it might ring again”.' },
              { text: 'Dad takes pride in the shop, even on its last day.', bin: 0, why: 'He sweeps a floor “nobody would walk on again” and straightens the cards.' },
              { text: 'Dad is kind to his customers.', bin: 0, why: 'He “pretended not to notice” the boys were twenty cents short.' },
              { text: 'Dad keeps his sadness to himself.', bin: 0, why: '“We’ll see,” he says, and smiles “at the floor”.' },
              { text: 'Dad is relieved that the long hours are over.', bin: 1, why: 'Nothing suggests relief: he lingers, as if he does not want to go.' },
              { text: 'Dad is angry with his customers for leaving.', bin: 1, why: 'He is gentle with every customer who comes in.' },
              { text: 'Dad plans to open a bigger shop.', bin: 1, why: 'No plans are mentioned at all.' },
              { text: 'Dad no longer cares about the dairy.', bin: 1, why: 'His careful sweeping and wiping on the last day show he still cares.' }
            ], pick: 6,
            explain: 'A supported reading can point to words in the text.' })),
          rng => onY9(DAIRY, sortWhy(rng, { prompt: 'Which readings of these details are supported by the story?', bins: ['Supported', 'Not supported'],
            items: [
              { text: '“CLOSED looked smaller than OPEN” shows the narrator’s feelings changing what they see.', bin: 0, why: 'The letters “were the same size”, so the smaller look is a feeling.' },
              { text: 'The bell ringing “the way it always had” links the last moment to years of routine.', bin: 0, why: '“Always” ties this last ring to every ring before it.' },
              { text: 'Mrs Hōhaia’s “nineteen years” show how long the dairy has been part of people’s lives.', bin: 0, why: 'She has come in “every morning for nineteen years”.' },
              { text: 'Straightening the cards to face the door shows Dad still caring for the shop as if customers will come.', bin: 0, why: 'Cards facing the door are for customers, though none will come.' },
              { text: '“CLOSED looked smaller than OPEN” means the sign was badly printed.', bin: 1, why: 'The text says the letters “were the same size”.' },
              { text: 'The bell rings at the end because a customer walks in.', bin: 1, why: 'The bell rings “as we left”, not for a customer.' },
              { text: 'The supermarket’s bakery shows the narrator wants to work there.', bin: 1, why: 'Nothing links the narrator to a job at the supermarket.' },
              { text: 'Mr Brennan’s magazine shows he is moving away next month.', bin: 1, why: 'He asks about next month’s magazine; nothing says he is moving.' }
            ], pick: 6,
            explain: 'A supported reading can point to words in the text.' })),
          rng => onY9(COLLEGE, sortWhy(rng, { prompt: 'Which readings of the editorial are supported by the text?', bins: ['Supported', 'Not supported'],
            items: [
              { text: 'The writer assumes boys and girls will have different futures.', bin: 0, why: 'Separate wings prepare boys for trades and girls for “homes they will one day run”.' },
              { text: 'The writer trusts the headmaster’s judgement.', bin: 0, why: 'His reply is reported without a word of question.' },
              { text: 'The writer treats the families’ request as already answered.', bin: 0, why: 'The reply is given and the editorial moves straight on.' },
              { text: 'The writer wants parents to feel proud of the college.', bin: 0, why: '“Every parent in the district can be proud.”' },
              { text: 'The writer thinks girls should study engineering.', bin: 1, why: 'The workshop is in the boys’ wing; girls get a kitchen and sewing room.' },
              { text: 'The writer quotes the Māori families to explain their reasons.', bin: 1, why: 'The families’ reasons are never given.' },
              { text: 'The writer is worried that standards will be low.', bin: 1, why: 'Standards “will be high”, the editorial says.' },
              { text: 'The writer criticises the Department of Education.', bin: 1, why: 'The buildings are “a credit to” the Department: praise.' }
            ], pick: 6,
            explain: 'A supported reading can point to words in the text, and nothing in the text contradicts it.' })),
          rng => onY9(COLLEGE, sortWhy(rng, { prompt: 'A modern reader makes these claims about the editorial. Which are supported by its words?', bins: ['Supported', 'Not supported'],
            items: [
              { text: 'Te reo Māori had no place on this college’s timetable.', bin: 0, why: 'The headmaster said the timetable was “already full”.' },
              { text: 'The editorial presents different futures for boys and girls as normal.', bin: 0, why: 'It describes the separate wings with pride and no question.' },
              { text: 'The editorial gives the headmaster’s view but not the families’.', bin: 0, why: 'We hear his reply and reasons; theirs are never given.' },
              { text: 'Pupils were expected to speak English even in the playground.', bin: 0, why: '“In the classroom and the playground alike.”' },
              { text: 'The editorial says Māori pupils could not enrol.', bin: 1, why: 'Nothing says Māori pupils were refused a place.' },
              { text: 'The editorial shows that every family in the town agreed with the headmaster.', bin: 1, why: 'Some families asked for te reo Māori and did not get it.' },
              { text: 'The editorial says the college had no kitchen.', bin: 1, why: 'The girls’ wing “boasts a modern kitchen”.' },
              { text: 'The editorial was written to criticise the college.', bin: 1, why: 'The tone is praise from start to finish.' }
            ], pick: 6,
            explain: 'A reader’s own time can sharpen what they notice, but a claim still needs words in the text.' }))
        ]
      },

      // 16 · Choosing the strongest evidence.
      {
        name: 'Year 9: the strongest evidence', learn: 'strongest', challenge: 'only',
        items: [
          rng => onY9(DAIRY, C(rng, { prompt: 'Claim: <em>the dairy was part of its customers’ daily lives.</em> Which quotation is the strongest evidence?',
            right: '“Mrs Hōhaia bought her paper, as she had every morning for nineteen years.”',
            wrong: ['“It had forty checkouts, free parking and a bakery you could smell from the car park.”', '“He wiped the counter.”', '“Then he handed me the sign.”'],
            explain: '“Every morning for nineteen years” is daily routine, stated directly. The others are about the supermarket or Dad, not about customers at all.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'Claim: <em>Dad finds it hard to accept that the dairy is closing.</em> Which quotation is the strongest evidence?',
            right: '“Dad stood in the doorway a moment, listening, as if it might ring again.”',
            wrong: ['“Our dairy had one counter, a bell above the door, and Dad.”', '“Two boys from the intermediate counted out coins for a bag of mixed lollies.”', '“It had forty checkouts, free parking and a bakery you could smell from the car park.”'],
            explain: 'Lingering and listening for the bell shows he is not ready to leave. The others describe the shops or customers, not Dad’s feelings about closing.' })),
          rng => onY9(DAIRY, C(rng, { prompt: 'Claim: <em>both the narrator and Dad know it is the last day, but neither says so.</em> Which quotation is the strongest evidence?',
            right: '“Neither of us mentioned that it would be the last time.”',
            wrong: ['“People still came in that day.”', '“He straightened the rack of birthday cards so that they faced the door.”', '“The bell rang once as we left, the way it always had.”'],
            explain: 'This sentence states the claim almost exactly: they both know, and neither says it.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'Claim: <em>the editorial expects girls’ futures to be in the home.</em> Which quotation is the strongest evidence?',
            right: '“… so that our young ladies will be well prepared for the homes they will one day run.”',
            wrong: ['“The headmaster, Mr G. Fairweather, has assured parents that standards will be high.”', '“Uniforms will be worn correctly at all times.”', '“Tomorrow the doors of Riverbend College open …”'],
            explain: 'It names girls and homes directly. The others say nothing about girls’ futures.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'Claim: <em>the college was not willing to teach te reo Māori.</em> Which quotation is the strongest evidence?',
            right: '“Mr Fairweather has replied that the timetable is already full …”',
            wrong: ['“The new buildings are a credit to the Department of Education.”', '“This newspaper has no doubt that Riverbend College will produce fine young citizens.”', '“Uniforms will be worn correctly at all times.”'],
            explain: 'This is the college’s direct answer to the request, and it turns it down. The others are about buildings, the newspaper’s opinion and uniforms.' })),
          rng => onY9(COLLEGE, C(rng, { prompt: 'Two students argue that the editorial is one-sided. Which reason is the stronger support for their claim?',
            right: 'It gives the headmaster’s reply, but not the families’ reasons.',
            wrong: ['It is quite short for an editorial, with only a handful of paragraphs.', 'It was written a long time ago.', 'It mentions the Department of Education.'],
            explain: 'One-sided means only one view is given. The strongest support points to the missing side. Length, age and mentioning a department do not make a text one-sided.' }))
        ]
      },

      // 17 · Details and what they suggest.
      {
        name: 'Year 9: details and what they suggest', learn: 'craft', challenge: 'only',
        items: [
          rng => onY9(DAIRY, match(rng, 'Match each detail to what it suggests.', [
            ['“one counter, a bell above the door, and Dad”', 'Dad is as much a part of the dairy as its fittings.'],
            ['“every morning for nineteen years”', 'The dairy is part of a customer’s routine.'],
            ['“Dad said, ‘We’ll see,’ and smiled at the floor”', 'Dad hides his sadness behind politeness.'],
            ['“CLOSED looked smaller than OPEN”', 'The narrator’s grief shapes how things look.']
          ], 'Each detail is small, but each one carries feeling. Close reading asks what a detail suggests, not just what it says.')),
          rng => onY9(DAIRY, match(rng, 'Match each detail to what it suggests.', [
            ['“pretended not to notice”', 'Dad’s quiet generosity'],
            ['“though nobody would walk on it again”', 'Care for the shop beyond any practical need'],
            ['“forty checkouts, free parking”', 'The supermarket’s size and convenience'],
            ['“as if it might ring again”', 'A hope that the dairy’s life is not quite over']
          ], 'The writer lets details do the work instead of telling us how the characters feel.')),
          rng => onY9(COLLEGE, match(rng, 'Match each phrase to what it suggests.', [
            ['“a great step into the modern age”', 'The college means progress for the town.'],
            ['“our lads”', 'The pupils belong to the whole community.'],
            ['“the homes they will one day run”', 'Girls are expected to become homemakers.'],
            ['“the language of opportunity”', 'English is seen as the key to success.']
          ], 'Word choices reveal the values behind a text, even when they are not stated as opinions.')),
          rng => onY9(COLLEGE, match(rng, 'Match each phrase to what it suggests.', [
            ['“a credit to the Department of Education”', 'Praise for the officials who built it'],
            ['“the timetable is already full”', 'A practical-sounding reason for saying no'],
            ['“in the classroom and the playground alike”', 'English is expected everywhere at school, not just in lessons.'],
            ['“every parent in the district can be proud”', 'Readers are invited to share the newspaper’s view.']
          ], 'Each phrase steers the reader towards approving of the college.'))
        ]
      },

      // 18 · Name the term (typed; a small slip of spelling is forgiven).
      {
        name: 'Year 9: name the term', learn: 'synth', challenge: 'only',
        items: [
          rng => Sci.recall(rng, { prompt: 'Reading two texts and combining what they show into one new, bigger idea: what verb names this?',
            answer: ['synthesise', 'synthesize', 'synthesising', 'synthesizing'], also: ['synthesis'], near: ['summarise', 'summarize', 'compare'],
            explain: 'To <strong>synthesise</strong> is to build one new idea from both texts. Comparing only sets them side by side.' }),
          rng => Sci.recall(rng, { prompt: 'A conclusion you draw from clues the writer gives but does not state outright is called an …', learn: 'infer',
            answer: 'inference', also: ['inferences'], near: ['evidence', 'influence'],
            explain: 'An <strong>inference</strong> is read between the lines, and backed with evidence.' }),
          rng => Sci.recall(rng, { prompt: 'Evidence that hints at an idea, rather than stating it directly, is called … evidence.', learn: 'evidence',
            answer: 'implicit', near: ['explicit'],
            explain: '<strong>Implicit</strong> evidence suggests; <strong>explicit</strong> evidence states it outright.' }),
          rng => Sci.recall(rng, { prompt: 'Evidence that states an idea directly, in so many words, is called … evidence.', learn: 'evidence',
            answer: 'explicit', near: ['implicit'],
            explain: '<strong>Explicit</strong> evidence states it outright; <strong>implicit</strong> evidence only hints.' })
        ]
      }
    ]
  });

  // ═══ R5 Media and digital texts ════════════════════════════════════════════
  // Reading › Critical Analysis › Context and purpose; Writing › Writing to
  // inform (trustworthiness, checking sources, Creative Commons) (Years 7–8):
  // media texts present people, ideas and events from perspectives shaped by
  // purpose, audience and platform; digital texts use navigation, hyperlinks
  // and embedded media; check who made a text, its evidence and sources;
  // Year 8: signs of bias, comparing how texts present the same issue.
  // Extension: misinformation, disinformation and malinformation (Year 9).

  Sci.topic({
    id: 'er5', unit: 'reading',
    title: 'Media and Digital Texts',
    blurb: 'Who made it, why, and whether to trust it: reading news, ads, posts and websites with care.',
    hint: 'Ask four questions: Who made this? Why (to inform, persuade, entertain, sell)? What evidence does it give? Can I check it somewhere else? ' +
          'Watch for one-sided information, emotional wording without evidence, and missing sources.',

    learn: [
      { id: 'trust', title: 'Can I trust it?',
        text: '<ol class="learn-steps"><li><strong>Who</strong> made it? Are they an expert, a business, an anonymous account?</li><li><strong>Why</strong>? To inform, persuade, entertain or sell?</li>' +
              '<li><strong>Evidence</strong>: does it give facts, sources, data?</li><li><strong>Check</strong>: do other reliable sources say the same?</li></ol>' },
      { id: 'purpose', title: 'Media and their purposes',
        text: Sci.table(['Text', 'Usual purpose'], [['News report', 'to inform about events'], ['Opinion column', 'to persuade'], ['Advertisement', 'to persuade people to buy or do something'],
          ['Social media post', 'to share, entertain or persuade'], ['Documentary', 'to inform, often with a viewpoint']]) },
      { id: 'bias', title: 'Signs of bias',
        text: '<ul><li>Only one side of an issue is given</li><li>Loaded or emotional words with no evidence</li><li>Facts that would weaken the argument are left out</li><li>The creator gains from you believing it</li></ul>' },
      { id: 'perspective', title: 'Same event, different angle',
        text: '<p>Two outlets can report the same event differently: what they put first, the words they choose, the photos, and who they quote.</p>' +
              '<p><em>Council approves new motorway</em> vs <em>Council bulldozes wetland for motorway</em></p>' },
      { id: 'digital', title: 'Digital features',
        text: Sci.table(['Feature', 'Job'], [['Navigation menu', 'helps users find their way around a site'], ['Hyperlink', 'connects to another page or source'],
          ['Embedded video', 'shows rather than tells'], ['Caption', 'explains what an image shows'], ['Headline', 'grabs attention and sums up the story'],
          ['Hashtag', 'groups posts on the same topic'], ['Alt text', 'describes an image for people using screen readers'], ['Comments section', 'lets readers respond']]) },
      { id: 'adtech', title: 'Advertising techniques',
        text: Sci.table(['Technique', 'Example'], [['Bandwagon', '“Join the 50,000 Kiwis who already have one!”'], ['Celebrity endorsement', 'a famous athlete smiling with the product'],
          ['Urgency', '“Sale ends at midnight!”'], ['Expert opinion and statistics', '“9 out of 10 dentists recommend it.”'], ['Emotional appeal', '“Keep your family safe and warm this winter.”']]) +
          '<p>Each technique gives you a feeling or a shortcut instead of a reason. Ask: what is the actual evidence?</p>' },
      { id: 'cite', title: 'Using others’ work',
        text: '<p>Always <strong>cite your sources</strong>: say where information came from.</p>' +
              '<p><strong>Creative Commons</strong> content can be used if you name the creator and follow its rules. Otherwise, ask permission.</p>' },
      { id: 'mdm', title: 'Extension: three kinds of false information',
        text: Sci.table(['Term', 'Meaning'], [['Misinformation', 'false information shared by mistake'], ['Disinformation', 'false information shared deliberately to mislead'],
          ['Malinformation', 'true information shared to cause harm']]) },
      { id: 'mdmcases', title: 'Mis, dis or mal? Harder cases', years: '9', wide: true,
        text: '<p>Ask two questions: <strong>Is it true?</strong> and <strong>What did the person sharing it intend?</strong></p>' +
              Sci.table(['The information is …', 'Shared …', 'So it is'], [
                ['false', 'believing it is true', '<strong>misinformation</strong>'],
                ['false', 'knowing it is false, to mislead', '<strong>disinformation</strong>'],
                ['true', 'to cause harm (often private details)', '<strong>malinformation</strong>']]) +
              '<p>The same false story can be <em>disinformation</em> when someone invents it, and <em>misinformation</em> when people who believe it pass it on.</p>' +
              '<p>Clearly labelled satire is a joke, not disinformation. It becomes misinformation when someone shares it believing it is real.</p>' },
      { id: 'context', title: 'Missing or twisted context', years: '9', wide: true,
        text: '<p>Real material can mislead when its <strong>context</strong> is removed or changed:</p>' +
              Sci.table(['Trick', 'Example'], [
                ['Old photo, new story', 'A photo of a 2019 snowstorm shared as “today”'],
                ['Cropping', 'Cutting the rubbish bins out of a photo of a “spotless” beach'],
                ['Quote out of context', 'Quoting “the pool should close” from “Some say the pool should close. I disagree.”'],
                ['False caption', 'A real video labelled as a different event']]) +
              '<p>Check: a <strong>reverse image search</strong> shows where and when a picture first appeared; find the <strong>full quote</strong> or the original video.</p>' },
      { id: 'lateral', title: 'Reading laterally', years: '9', wide: true,
        text: '<p>Fact-checkers do not just read <em>down</em> a page. They read <strong>laterally</strong>: they open new tabs to find out what others say about the source.</p>' +
              '<ul><li><strong>Author</strong>: who are they, and do they know this field?</li><li><strong>Date</strong>: is it current?</li>' +
              '<li><strong>Evidence</strong>: can you follow its sources?</li><li><strong>Purpose</strong>: who runs it, and who gains if you believe it?</li></ul>' +
              '<p>A site’s own “About us” page tells you how it <em>wants</em> to be seen. A professional look is not evidence.</p>' },
      { id: 'framing', title: 'Headlines, framing and positioning', years: '9', wide: true,
        text: '<p><strong>Clickbait</strong> holds back the key fact to make you click: <em>“You won’t believe what she found …”</em></p>' +
              '<p><strong>Framing</strong> is choosing words, order and numbers to steer the reader:</p>' +
              '<ul><li>Active or passive: <em>“Driver hits cyclist”</em> names who did it; <em>“Cyclist hit”</em> hides it.</li>' +
              '<li>Same fact, different frame: <em>“80% of trains on time”</em> or <em>“1 in 5 trains late”</em>.</li>' +
              '<li>Loaded labels: <em>“youth”</em> or <em>“yobbos”</em>.</li></ul>' +
              '<p>Together these <strong>position the audience</strong>: they invite readers to see an issue from one side, often without noticing.</p>' },
      { id: 'hooks', title: 'Emotional hooks', years: '9',
        text: '<p>False and misleading posts often aim at feelings, so you share before you think:</p>' +
              '<ul><li><strong>Urgency</strong>: “Share before it’s deleted!”</li><li><strong>Fear</strong>: “The hidden danger in your kitchen”</li>' +
              '<li><strong>Outrage</strong>: “This should make you furious”</li><li><strong>Bandwagon</strong>: “Everyone is sharing this”</li>' +
              '<li><strong>Us and them</strong>: “They don’t want people like us to know”</li></ul>' +
              '<p>A strong feeling is a signal to pause and check.</p>' },
      { id: 'ethics', title: 'Using media ethically', years: '9',
        text: '<ul><li><strong>Intellectual property</strong>: songs, photos, videos and writing belong to their creators. Crediting is not the same as permission: use licensed material (such as Creative Commons) or ask.</li>' +
              '<li><strong>Quote accurately</strong>: keep a quote’s meaning and its context.</li>' +
              '<li><strong>Represent people fairly</strong>: give the strongest version of a view you disagree with, and include the voices of those affected.</li>' +
              '<li><strong>Think before posting</strong> about real people.</li></ul>' }
    ],

    examples: [
      {
        title: 'Example 1: checking a claim',
        steps: ['A post says: <em>Drinking cold water causes colds!</em> It has thousands of shares.', 'Who made it? An anonymous account. Evidence? None. Other sources? Health websites do not agree.',
                'Shares are not evidence. Treat the claim as unreliable.']
      },
      {
        title: 'Example 2: two headlines, one event',
        steps: ['<em>Students march for climate action</em> focuses on the students’ cause.', '<em>Students skip school to protest</em> focuses on missed school.',
                'Both may be true; each shows the event from a different perspective.']
      }
    ],

    slots: [
      { name: 'Most trustworthy source', learn: 'trust',
        items: [
          ['You need up-to-date facts about kākāpō numbers. Which source is most trustworthy?', 'The Department of Conservation website', ['A popular wildlife blog with no sources listed', 'A tour company’s page about kākāpō island trips', 'A detailed newspaper article from 2005'],
            'DOC runs the kākāpō recovery programme and updates its counts. A blog without sources cannot be checked, a tour company wants your booking, and a 2005 article is out of date.'],
          ['You want to know if a new medicine is safe. Which source is most trustworthy?', 'A health authority’s page, citing research', ['The medicine company’s own website, citing its own study', 'A doctor’s personal blog that gives no sources', 'A nurse with a large following, paid to promote it'],
            'A health authority has expertise and nothing to sell. The company gains from sales even when it cites a study, a doctor’s blog with no sources cannot be checked, and a paid promoter is paid to be positive.'],
          ['You need the weather for tomorrow’s trip. Which source is most trustworthy?', 'The MetService forecast', ['Last week’s forecast for the same area', 'A tramping group’s post about yesterday’s weather', 'A long-range guess on a fishing forum'],
            'MetService forecasts are made by experts and updated often. Last week’s forecast and yesterday’s weather are out of date for tomorrow, and a forum guess has no expertise behind it.'],
          ['You are researching the history of your town. Which source is most trustworthy?', 'The local museum or library archive', ['A real-estate site’s “About the area” page', 'An anonymous local history blog with no sources', 'A social media group where residents share memories'],
            'Archives keep original records that others can check. A real-estate site wants to sell houses, an anonymous blog cannot be checked, and memories are useful leads but need checking against records.'],
          ['You want to compare phones. Which source is least likely to be biased?', 'An independent consumer testing organisation', ['One phone maker’s comparison of its own models', 'A paid influencer’s video', 'A shop pushing its own brand'],
            'The independent tester sells no phones, so it gains nothing from your choice. The maker, the paid influencer and the shop all profit if you buy what they promote.'],
          ['You need to check a viral claim. What is the best way?', 'See whether several reliable sources report it', ['Check how many people have shared and liked it', 'Check whether it includes a photo or a video', 'Read the comments under the post'],
            'Several independent, reliable sources agreeing makes a claim far more likely to be true. Shares, photos and comments can all spread a false claim just as easily.']
        ].map(([prompt, right, wrong, explain]) => rng => C(rng, { prompt, right, wrong, explain })) },
      { name: 'Questions to ask', learn: 'trust',
        items: [
          rng => C(rng, { prompt: 'Which question best checks whether a website is reliable?', right: 'Who created this, and what evidence do they give?', wrong: ['Does it look professional and modern?', 'Is it the first result in my search?', 'Does it agree with what I already think about the topic?'], explain: 'Who made it and what evidence they give are the key checks. A smart design, a high search ranking and agreeing with you say nothing about accuracy.' }),
          rng => C(rng, { prompt: 'A video makes a big claim but gives no sources. What should you do?', right: 'Check the claim against other reliable sources.', wrong: ['Trust it if the video has millions of views.', 'Share it, adding that you are not sure it is true.', 'Read the comments to see whether people agree.'], explain: 'Claims without sources need checking before you trust or share them. Views and comments measure popularity, not truth, and sharing spreads the claim even with a warning.' }),
          rng => C(rng, { prompt: 'Why does it matter when a text was published?', right: 'Information can go out of date.', wrong: ['Older texts are always wrong.', 'Newer texts are always right.', 'The date tells you who wrote it.'], explain: 'Facts such as population numbers or records change over time. Age alone does not make a text right or wrong; it tells you to check whether things have changed.' }),
          rng => C(rng, { prompt: 'A site selling sunscreen says sunscreen is the most important health product. Why be careful?', right: 'The creator profits if you believe it.', wrong: ['Sunscreen sellers always give false information.', 'Health claims should only come from doctors.', 'Shops are not allowed to give health advice.'], explain: 'A seller may well be accurate, but it gains if you believe it, so check the claim somewhere independent.' }),
          rng => C(rng, { prompt: 'Which detail makes an article more trustworthy?', right: 'It names its sources and quotes experts.', wrong: ['It has a large, eye-catching headline.', 'It has been shared thousands of times.', 'It says “everyone knows this”.'], explain: 'Named sources let readers check the information. Headlines and shares measure attention, and “everyone knows” replaces evidence with pressure.' }),
          rng => C(rng, { prompt: 'Lots of people have shared a post. Does that make it true?', right: 'No: popularity is not evidence.', wrong: ['Yes, if over a thousand people shared it.', 'Yes, if your friends shared it.', 'Yes, if it was shared today.'], explain: 'False information can spread faster than true information.' })
        ] },
      { name: 'Fact or opinion?', learn: 'bias',
        items: [rng => Sci.sort(rng, { prompt: 'Is each statement a fact (it can be checked) or an opinion?', bins: ['Fact', 'Opinion'],
          items: [
            { text: 'Wellington is the capital of New Zealand.', bin: 0 }, { text: 'The kākāpō is a flightless parrot.', bin: 0 },
            { text: 'Water boils at 100 °C at sea level.', bin: 0 }, { text: 'The match finished 24–18.', bin: 0 }, { text: 'The library opens at 9 am.', bin: 0 },
            { text: 'Rugby is the best sport in the world.', bin: 1 }, { text: 'This is the most delicious pie ever made.', bin: 1 },
            { text: 'Homework is a waste of time.', bin: 1 }, { text: 'Winter is the most beautiful season.', bin: 1 }, { text: 'That film was boring.', bin: 1 }
          ], pick: 6,
          explain: 'A fact can be checked and proven. An opinion expresses what someone thinks or feels.' }),
          rng => sortWhy(rng, { prompt: 'Some opinions sound like facts, and some facts sound like opinions. Is each statement a fact (it can be checked) or an opinion?', bins: ['Fact', 'Opinion'],
            items: [
              { text: 'Most students surveyed said lunchtime was too short.', bin: 0, why: '“Lunchtime is too short” is an opinion, but whether most students said it can be checked in the survey.' },
              { text: 'The film received mostly negative reviews.', bin: 0, why: 'The reviews can be counted, even though each review is an opinion.' },
              { text: 'Ninety percent of visitors rated the museum as excellent.', bin: 0, why: 'The visitors’ ratings are recorded and can be checked.' },
              { text: 'The coach said the team played its best game of the season.', bin: 0, why: 'Whether the coach said it can be checked; what she said is her opinion.' },
              { text: 'Kākāpō are the most important bird in New Zealand.', bin: 1, why: '“Most important” is a judgement: it sounds certain, but no test could prove it.' },
              { text: 'Experts agree that the new playground is the best in Wellington.', bin: 1, why: '“The best” is a judgement, and “experts agree” does not name anyone you could check.' },
              { text: 'It is a fact that summer is the best season.', bin: 1, why: 'Calling it “a fact” does not make it one: “best season” is a preference.' },
              { text: 'Clearly, the cycleway was a waste of money.', bin: 1, why: '“Clearly” sounds sure, but “a waste” is a judgement about value.' }
            ], pick: 6,
            explain: 'Ask: could this be checked, by counting, measuring or looking it up? Words like “clearly”, “best” or “a fact that” do not turn an opinion into a fact.' })] },
      { name: 'Year 8: spot the bias', learn: 'bias',
        items: [
          rng => C(rng, { tag: 'Year 8', prompt: 'Which sentence shows signs of bias?', right: 'Only selfish, lazy drivers oppose the new cycleway.', wrong: ['The council will vote on the cycleway on Monday.', 'The cycleway will cost $2 million.', 'Some drivers and cyclists have raised concerns.'], explain: 'Loaded words (selfish, lazy) attack one side without evidence.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'A report on a new mine quotes only the mining company. What is missing?', right: 'Other voices, such as locals or scientists', wrong: ['The company’s reasons for wanting the mine', 'Quotes from the mining company’s boss', 'Facts about how the mine will work'], explain: 'The company’s reasons, its boss and its facts are exactly what the report already has. One-sided sourcing is a sign of bias: the people affected are missing.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'Which headline is most neutral?', right: 'Council votes 7–5 to close local pool', wrong: ['Heartless council shuts beloved pool', 'Council finally ditches money-wasting pool', 'Pool disaster: council betrays families'], explain: 'It reports the fact without loaded words.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'An article about a sports drink is written by the company that makes it. What should a reader consider?', right: 'The writer may be biased, because they profit from sales.', wrong: ['The article must be false, because companies always lie.', 'The article is reliable, because the company knows its drink best.', 'Nothing: who wrote an article makes no difference.'], explain: 'Who benefits shapes what is said. The article may be accurate, but it is not automatically false or reliable: check its claims somewhere independent.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'Which technique might a biased text use?', right: 'Leaving out facts that weaken its argument', wrong: ['Citing a range of experts', 'Including opposing views fairly, then answering them', 'Giving clear sources'], explain: 'Omission is a common sign of bias.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'Which word in this sentence shows bias? <em>The so-called experts claimed the bridge was safe.</em>', right: '“so-called”', wrong: ['“bridge”', '“safe”', '“the”'], explain: '“So-called” suggests the experts are not real experts, without giving evidence.' }),
          rng => C(rng, { tag: 'Year 8', prompt: 'Which is the most neutral rewrite of the headline <em>“Greedy developers bulldoze historic hall”</em>?', right: 'Developers demolish 1920s hall', wrong: ['Developers finally remove eyesore hall', 'Historic hall lost to greedy developers', 'Developers bulldoze much-loved hall'], explain: '“Demolish” and “1920s” state what happened and when. “Finally” and “eyesore” are loaded the other way, and “greedy”, “bulldoze” and “much-loved” keep the original slant.' })
        ] },
      { name: 'Two angles on one event', learn: 'perspective',
        items: [
          ['<em>Students march for climate action</em> and <em>Students skip school to protest</em>', 'They show the same event from different angles.', ['The first is biased; the second is neutral and factual.', 'One of them must be false.', 'Both focus on the students’ cause.'],
            '“March for climate action” frames it as a cause; “skip school” frames it as truancy. Both can be true, and both lean one way.'],
          ['<em>Council approves new motorway</em> and <em>Council bulldozes wetland for motorway</em>', 'The second focuses on the environmental cost.', ['The first is biased and the second neutral.', 'Both present the motorway as good news.', 'They report two different council decisions.'],
            '“Bulldozes wetland” puts the damage first and uses a loaded verb, so the second is the slanted one. “Approves” is the neutral word.'],
          ['<em>Record crowds at summer festival</em> and <em>Festival leaves streets littered</em>', 'They highlight different sides of one festival.', ['One of them must be exaggerating the facts.', 'Both present the festival as a failure.', 'They are about two different festivals.'],
            'Big crowds and litter can both be true of the same weekend. Each headline chooses which part to put first.'],
          ['<em>New housing to ease shortage</em> and <em>Farmland lost to housing</em>', 'Each frames the development as mainly good or bad.', ['Both are neutral reports of the same facts.', 'Both are against the new housing.', 'They are about two different developments.'],
            '“Ease shortage” frames the housing as a solution; “farmland lost” frames it as a loss. Neither is neutral.'],
          ['<em>Team crushes rivals 40–3</em> and <em>Visitors outplayed in heavy defeat</em>', 'One praises the winners; the other dwells on the losers.', ['One of the two headlines must have got the final score wrong.', 'Both headlines praise the winning team.', 'They describe two different games.'],
            '“Crushes rivals” celebrates the winners; “Visitors outplayed in heavy defeat” centres on the losing side. Nothing suggests the score differs.'],
          ['<em>Shop owner defends late opening</em> and <em>Neighbours fed up with late-night noise</em>', 'Each gives voice to a different side of the dispute.', ['Both take the shop owner’s side.', 'Both take the neighbours’ side.', 'They are about two different disputes in the same street.'],
            'The first leads with the owner’s view, the second with the neighbours’ complaint: the same dispute from each side.']
        ].map(([pair, right, wrong, explain]) => rng => C(rng, { prompt: `What do these headlines show? ${pair}`, right, wrong, explain }))
        .concat([
          rng => C(rng, { learn: 'perspective', prompt: 'A peaceful protest of about 2,000 people is reported with one photo: a tight close-up of a single man shouting. What does this photo choice do?',
            right: 'It makes the protest look angrier than it was.', wrong: ['It shows the protest fairly, because the man really was there.', 'It shows readers how big the crowd was.', 'It has no effect, because photos only illustrate the words.'],
            explain: 'The man was real, but cropping in on him leaves out 2,000 calm people. A wide shot of the crowd would give a fairer picture: choosing the photo is part of the framing.' })
        ]) },
      { name: 'Media purposes', learn: 'purpose',
        items: [rng => Sci.sort(rng, { prompt: 'What is the main purpose of each media text?', bins: ['To inform', 'To persuade', 'To entertain'],
          items: [
            { text: 'A news report on a road closure', bin: 0 }, { text: 'A weather forecast', bin: 0 }, { text: 'A museum’s guide to its exhibits', bin: 0 },
            { text: 'An advert for running shoes', bin: 1 }, { text: 'An opinion column arguing for free school lunches', bin: 1 }, { text: 'A campaign poster for class captain', bin: 1 },
            { text: 'A comedy sketch on YouTube', bin: 2 }, { text: 'A cartoon about a talking kiwi', bin: 2 }, { text: 'A podcast telling ghost stories', bin: 2 }
          ], pick: 6,
          explain: 'Ask what the creator mainly wants: for you to know something, do or believe something, or enjoy something.' }),
          rng => sortWhy(rng, { prompt: 'Some texts do more than one thing. What is the <strong>main</strong> purpose of each?', bins: ['To inform', 'To persuade', 'To entertain'],
            items: [
              { text: 'A school newsletter listing next term’s dates', bin: 0, why: 'The newsletter just tells families the dates.' },
              { text: 'A council flyer explaining the new rubbish collection days', bin: 0, why: 'The council flyer explains what changes and when.' },
              { text: 'A funny TV advert for a bank', bin: 1, why: 'The bank advert is funny so that you remember the bank and choose it.' },
              { text: 'A charity video ending “Donate now”', bin: 1, why: '“Donate now” shows the charity video’s main job: to get you to give.' },
              { text: 'A road safety advert showing a crash', bin: 1, why: 'The road safety advert shocks you so that you change how you drive.' },
              { text: 'A comic strip in the weekend paper', bin: 2, why: 'The comic strip is there to amuse.' },
              { text: 'A prank video on YouTube', bin: 2, why: 'The prank video is made for laughs.' }
            ], pick: 6,
            explain: 'A text can inform and entertain along the way; ask what the creator mainly wants you to do.' })] },
      { name: 'Digital features', learn: 'digital',
        items: [Sci.gen(rng => {
          const rows = rng.sample([['Navigation menu', 'Helps users find their way around a site'], ['Hyperlink', 'Connects to another page or source'],
                                   ['Embedded video', 'Shows rather than tells'], ['Caption', 'Explains what an image shows'], ['Headline', 'Grabs attention and sums up the story']], 4);
          return Sci.match(rng, 'Match each feature to its job.', rows, 'Digital texts combine features to guide the user and shape how messages are received.');
        }), Sci.gen(rng => {
          const rows = rng.sample([['Hashtag', 'Groups posts on the same topic'], ['Alt text', 'Describes an image for people using screen readers'],
                                   ['Comments section', 'Lets readers respond'], ['Search bar', 'Finds pages by keyword'], ['Share button', 'Sends the post on to other people']], 4);
          return Sci.match(rng, 'Match each feature to its job.', rows, 'Some features help people find and share content; alt text makes an image readable for someone who cannot see it.');
        })] },
      { name: 'Using others’ work', learn: 'cite',
        items: [
          rng => C(rng, { prompt: 'You use a photo from a Creative Commons site in your project. What should you do?', right: 'Name the creator and follow the licence rules.', wrong: ['Nothing: Creative Commons photos are free to use.', 'Say it is your own photo.', 'Crop out the creator’s name and use it.'], explain: 'Creative Commons content can be used if you credit the creator and follow its rules. “Free to use” still means crediting.' }),
          rng => C(rng, { prompt: 'Why should you cite your sources in a report?', right: 'So readers can check where information came from.', wrong: ['To show you read a lot of books.', 'So that you do not need to have any ideas of your own.', 'Because quotes make a report longer.'], explain: 'Citing shows where information came from, so readers can judge and check it. It credits others; it does not replace your own thinking.' }),
          rng => C(rng, { prompt: 'You want to share a friend’s photo on a class page. What should you do first?', right: 'Ask their permission.', wrong: ['Post it, then tell them about it later.', 'Post it, but leave their name off.', 'Post it, as long as they look good in it.'], explain: 'Ask permission before sharing someone else’s photo, especially one of them. Leaving a name off does not stop people recognising a face.' }),
          rng => C(rng, { prompt: 'Which is a correct way to show where a fact came from?', right: '(Department of Conservation, 2024)', wrong: ['(the internet)', '(Google search)', '(conservation website)'], explain: 'A citation names the specific source and date. “The internet” and “Google” are not sources, and “conservation website” does not say which one.' }),
          rng => C(rng, { prompt: 'You want to use one sentence, word for word, from a book in your report. What must you do?', right: 'Put it in quotation marks and name the source.', wrong: ['Change a few words so it is not copying.', 'Nothing, because it is only one sentence.', 'List the book at the end, with no quotation marks.'], explain: 'Exact words need quotation marks and a citation. Changing a few words is still copying, and listing the book without quotation marks passes the words off as yours.' }),
          rng => C(rng, { prompt: 'What does it mean to paraphrase a source?', right: 'To restate its ideas in your own words, and still cite it', wrong: ['To copy it exactly, but without quotation marks', 'To change a few of its words so it is not copying', 'To restate its ideas, so you no longer need to cite it'], explain: 'A paraphrase is your wording of someone else’s idea, so it still needs a citation.' })
        ] },
      { name: 'True or false', learn: 'trust',
        items: [
          rng => TF(rng, { statement: 'A company that sells sunscreen cannot give accurate information about sunscreen.', answer: false, learn: 'bias', explain: 'A seller can be accurate. The point is that it gains if you believe it, so check its claims somewhere independent.' }),
          rng => TF(rng, { statement: '<em>Students march for climate action</em> and <em>Students skip school to protest</em> could both be accurate headlines about the same event.', answer: true, learn: 'perspective', explain: 'Both can be true; each chooses a different angle on what happened.' }),
          rng => TF(rng, { statement: 'A news report that quotes only one side of a dispute may be biased.', answer: true, learn: 'bias', explain: 'Leaving out the other side is a common sign of bias, even when every quote is accurate.' }),
          rng => TF(rng, { statement: 'If three websites all copy the same original post, the claim has been confirmed by three sources.', answer: false, explain: 'Copies are one source repeated. Confirmation needs independent sources that checked for themselves.' }),
          rng => TF(rng, { statement: 'If you credit the photographer, you may use any photo you find online.', answer: false, learn: 'cite', explain: 'Crediting is not permission. Use Creative Commons or other licensed images, or ask.' }),
          rng => TF(rng, { statement: 'A website that looks professional is likely to be reliable.', answer: false, explain: 'Anyone can make a site look polished. Check who made it and what evidence it gives.' })
        ] },
      { name: 'Extension: false information', learn: 'mdm', challenge: 'also',
        items: [
          rng => C(rng, { tag: EXT, prompt: 'Your aunt shares a false health tip, believing it is true. What is this?', right: 'Misinformation', wrong: ['Disinformation', 'Malinformation', 'Clickbait'], explain: 'It is false, but she believes it, so it is shared by mistake: misinformation. Disinformation needs the intent to mislead.' }),
          rng => C(rng, { tag: EXT, prompt: 'A fake account spreads a made-up story to make people distrust an election. What is this?', right: 'Disinformation', wrong: ['Misinformation', 'Malinformation', 'Satire'], explain: 'False information shared deliberately to mislead.' }),
          rng => C(rng, { tag: EXT, prompt: 'Someone posts another person’s real home address to get them harassed. What is this?', right: 'Malinformation', wrong: ['Misinformation', 'Disinformation', 'Clickbait'], explain: 'The address is true, so it is not mis- or disinformation. True information shared to cause harm is malinformation.' }),
          rng => C(rng, { tag: EXT, prompt: 'What is the key difference between misinformation and disinformation?', right: 'Whether the sharer knows it is false', wrong: ['Whether the information is true or false', 'How many people it reaches online', 'Whether it appears online or in print'], explain: 'Both are false, so truth is not the difference: intent is. Disinformation is spread knowing it is false, to mislead; misinformation is a mistake.' }),
          rng => C(rng, { tag: EXT, prompt: 'A headline says “You won’t BELIEVE what this kid found!” What is it most likely?', right: 'Clickbait', wrong: ['Misinformation', 'Disinformation', 'Satire'], explain: 'It holds back the key fact and shouts to make you click. It may not be false at all, so you cannot call it mis- or disinformation without checking; satire is a joke that is labelled as one.' }),
          rng => C(rng, { tag: EXT, prompt: 'Why might false information spread faster than true information online?', right: 'It is often surprising or emotional, so people share fast.', wrong: ['It usually comes from experts, so people trust it without checking.', 'It is easier to check than true information.', 'Platforms label it as important news.'], explain: 'Strong emotions make people share before checking. False posts rarely come from experts and are often harder, not easier, to check.' })
        ] },

      // Typed recall; a small slip of spelling is forgiven.
      { name: 'Name the term', learn: 'cite',
        items: [
          rng => Sci.recall(rng, { prompt: 'Copying someone else’s words or ideas and presenting them as your own: what is this called?',
            answer: 'plagiarism', also: ['plagiarising', 'plagiarizing'], near: ['paraphrasing', 'paraphrase'],
            explain: '<strong>Plagiarism</strong> passes off someone else’s work as yours. Quote with quotation marks, or paraphrase, and cite the source either way.' }),
          rng => Sci.recall(rng, { prompt: 'Restating a source’s ideas in your own words, and still citing it: what is this called?',
            answer: ['paraphrasing', 'paraphrase'], near: ['plagiarism'],
            explain: 'A <strong>paraphrase</strong> is your wording of someone else’s idea, so it still needs a citation.' }),
          rng => Sci.recall(rng, { prompt: 'A note in your writing that names where a fact came from, such as (Department of Conservation, 2024): what is it called?',
            answer: 'citation', also: ['reference', 'in-text citation'], near: ['caption', 'quotation'],
            explain: 'A <strong>citation</strong> names the source, so readers can find it and check it.' }),
          rng => Sci.recall(rng, { prompt: 'A headline that holds back the key fact to make you click, such as “You won’t believe what she found …”: what is it called?', learn: 'framing',
            answer: 'clickbait', also: ['click bait', 'click-bait'], near: ['headline'],
            explain: '<strong>Clickbait</strong> trades on curiosity: it promises a surprise instead of telling you the story.' }),
          rng => Sci.recall(rng, { prompt: 'Loaded words, only one side given, and facts left out when they weaken the case: these are all signs of what?', learn: 'bias',
            answer: 'bias', also: ['biased', 'one-sided'], near: ['basis'],
            explain: 'They are signs of <strong>bias</strong>: presenting an issue so that it leans one way.' })
        ] },

      // Advertising techniques: name the shortcut each line offers instead of a reason.
      { name: 'Advertising techniques', learn: 'adtech',
        items: [Sci.gen(rng => {
          const rows = rng.sample([
            ['Bandwagon', ['“Join the 50,000 Kiwis who already have one!”', '“New Zealand’s most popular sneaker, three years running.”']],
            ['Celebrity endorsement', ['A famous netballer smiling with the drink in her hand', '“My go-to shampoo,” says a well-known singer.']],
            ['Urgency', ['“Sale ends at midnight!”', '“Only three left in stock. Order now!”']],
            ['Expert opinion and statistics', ['“9 out of 10 dentists recommend it.”', '“Clinically shown to reduce frizz by 60%.”']],
            ['Emotional appeal', ['“Keep your family safe and warm this winter.”', 'A lonely puppy gazes out of a rainy window, then a charity logo appears.']]
          ], 4).map(([tech, ex]) => [rng.pick(ex), tech]);
          return Sci.match(rng, 'Match each line from an advert to the technique it uses.', rows,
            'Each technique offers a feeling or a shortcut (everyone has one, a star uses it, hurry, a number, a pang of feeling) instead of a reason. Ask what the actual evidence is.');
        })] },

      // ── Year 9 challenge: these positions appear only in the challenge set.

      // 11 · Mis, dis or mal: harder cases.
      {
        name: 'Year 9: mis, dis or mal?', learn: 'mdmcases', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'A comedy website, clearly labelled as satire, posts a made-up story that Parliament will be painted pink. Your cousin shares it as real news. What is your cousin spreading?',
            right: 'Misinformation', wrong: ['Disinformation', 'Malinformation', 'Accurate news'],
            explain: 'The story is false, but your cousin believes it. Labelled satire is a joke, not an attempt to mislead; it becomes misinformation when someone shares it as true.' }),
          rng => C(rng, { prompt: 'A company writes fake five-star reviews of its own product and posts them under made-up names. What is this?',
            right: 'Disinformation', wrong: ['Misinformation', 'Malinformation', 'Satire'],
            explain: 'The reviews are false and were created on purpose to mislead buyers.' }),
          rng => C(rng, { prompt: 'Someone posts screenshots of a classmate’s real, private messages to embarrass them. What is this?',
            right: 'Malinformation', wrong: ['Misinformation', 'Disinformation', 'Satire'],
            explain: 'The messages are genuine, so this is not false information. Sharing true, private information to cause harm is malinformation.' }),
          rng => C(rng, { prompt: 'Someone makes a fake “School closed tomorrow” notice as a prank, knowing it is false. Hundreds of parents share it because they believe it. Which describes <strong>the parents’</strong> sharing?',
            right: 'Misinformation', wrong: ['Disinformation', 'Malinformation', 'Satire'],
            explain: 'The prankster created disinformation. The parents believed it, so when they passed it on it was misinformation. The same false story can be both, depending on who shares it.' }),
          rng => C(rng, { prompt: 'A news site reports a wrong figure by mistake, then publishes a correction the next day. Which is the best description?',
            right: 'A mistake (misinformation); correcting it shows accountability.',
            wrong: ['The error was disinformation, because any false figure must be deliberate.', 'It was malinformation, because the figure caused confusion.', 'The correction proves the site cannot be trusted at all.'],
            explain: 'A mistake is not a lie. Reliable outlets make errors too; what marks them out is that they admit and fix them.' }),
          rng => C(rng, { prompt: 'A post contains a false claim. Which fact would most help you decide whether it is misinformation or disinformation?',
            right: 'Whether the person who posted it knew it was false',
            wrong: ['How many likes and shares the post has had so far', 'Whether the post includes a photo', 'How long the post is'],
            explain: 'Both are false. The difference is intent: disinformation is deliberate, misinformation is a mistake.' })
        ]
      },

      // 12 · Missing or manipulated context.
      {
        name: 'Year 9: missing context', learn: 'context', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'A photo of a flooded street goes viral captioned “Auckland this morning”. A reverse image search finds the same photo in a 2017 news story from another country. What is the problem?',
            right: 'A real photo has been reused from another time and place.',
            wrong: ['The photo has been digitally created from nothing.', 'The photo proves the Auckland flood is worse than reported.', 'There is no problem, because the photo is real.'],
            explain: 'The photo is genuine, but the caption is false. Real images can mislead when they are attached to the wrong story.' }),
          rng => C(rng, { prompt: 'A post shows a speaker in front of a few empty chairs, captioned “Nobody came.” The uncropped photo shows the rest of the hall full. What technique has been used?',
            right: 'Cropping out context to change its meaning',
            wrong: ['Using an old photo from a different event as if it were new', 'Quoting the speaker out of context', 'Satire that is clearly labelled'],
            explain: 'Nothing in the picture is fake; what was cut out changes the story it tells.' }),
          rng => C(rng, { prompt: 'A councillor said: <em>“Some people say we should close the library. I think that would be a terrible mistake.”</em> A post quotes her as saying: <em>“we should close the library.”</em> What has happened?',
            right: 'The quote has been taken out of context, reversing her meaning.',
            wrong: ['The post has quoted her fairly, because she did say those words.', 'The councillor has changed her mind.', 'The post has paraphrased her accurately.'],
            explain: 'The words were said, but she was describing a view she disagrees with. Cutting the context turns her argument upside down.' }),
          rng => C(rng, { prompt: 'A real video of a cheering crowd is shared with the caption “Fans celebrate the coach being sacked”. It is actually from a concert two years ago. What is the problem?',
            right: 'A genuine video has been given a false caption.',
            wrong: ['The video has been digitally faked.', 'The video is malinformation, because it is true.', 'There is no problem, because the crowd really did cheer.'],
            explain: 'The footage is real, but the caption invents what it shows. The caption is where the false information is.' }),
          rng => C(rng, { prompt: 'You see a dramatic photo with a caption saying it was taken today. What is the best first step to check its context?',
            right: 'Do a reverse image search for where it first appeared.',
            wrong: ['Zoom in to see whether it is sharp.', 'Count how many times it has been shared.', 'Check whether any of your friends have shared it as well.'],
            explain: 'A reverse image search can show an older or different original. Sharpness and shares say nothing about when or where it was taken.' })
        ]
      },

      // 13 · Judging a source’s credibility.
      {
        name: 'Year 9: judging credibility', learn: 'lateral', challenge: 'only',
        items: [
          rng => sortWhy(rng, { prompt: 'You are judging a website about the health effects of energy drinks. Does each finding raise or lower its credibility?', bins: ['Raises credibility', 'Lowers credibility'],
            items: [
              { text: 'Other reliable sources describe it as an independent health charity.', bin: 0 }, { text: 'Articles name their authors and the authors’ qualifications.', bin: 0 },
              { text: 'Each claim links to research you can follow.', bin: 0 }, { text: 'Pages show when they were last updated.', bin: 0 },
              { text: 'The site is owned by an energy drink company.', bin: 1, why: 'A company judging its own product has a reason to be biased.' },
              { text: 'No author or date appears anywhere.', bin: 1, why: 'With no author or date, you cannot check who is speaking or whether it is current.' },
              { text: 'The only evidence is customer testimonials.', bin: 1, why: 'Testimonials are chosen by the site and cannot be checked.' },
              { text: 'Its “About us” page praises it, but no other site mentions it.', bin: 1, why: 'A site’s own description is how it wants to be seen; nobody independent backs it up.' }
            ], pick: 6,
            explain: 'Check author, date, evidence and purpose, and what others say about the source.' }),
          rng => sortWhy(rng, { prompt: 'An account posts a startling claim about a new school rule. Does each finding raise or lower its credibility?', bins: ['Raises credibility', 'Lowers credibility'],
            items: [
              { text: 'The post links to the official announcement.', bin: 0 }, { text: 'Several established news outlets report the same thing.', bin: 0 },
              { text: 'The account belongs to a named education reporter.', bin: 0 }, { text: 'The post gives a date and details you can check.', bin: 0 },
              { text: 'The account was created last week and has no other posts.', bin: 1, why: 'A brand-new account with no history has no track record to trust.' },
              { text: 'The post says “Share before they delete this!”', bin: 1, why: 'Pressure to share fast is an emotional hook, not evidence.' },
              { text: 'It is a screenshot with no source or date.', bin: 1, why: 'A screenshot with no source cannot be traced back to anything.' },
              { text: 'The account name copies a news outlet’s with one letter changed.', bin: 1, why: 'A copycat name is designed to borrow trust it has not earned.' }
            ], pick: 6,
            explain: 'Credible posts can be traced to a source you can check.' }),
          rng => sortWhy(rng, { prompt: 'You are judging a video about why the moa died out. Does each finding raise or lower its credibility?', bins: ['Raises credibility', 'Lowers credibility'],
            items: [
              { text: 'The presenter is an archaeologist who cites published studies.', bin: 0 }, { text: 'The description lists sources you can check.', bin: 0 },
              { text: 'Museum and university websites say the same thing.', bin: 0 }, { text: 'The presenter makes clear which parts are evidence and which are opinion.', bin: 0 },
              { text: 'It claims scientists are hiding “the real truth”.', bin: 1, why: '“Hidden truth” claims ask you to distrust every source but this one.' },
              { text: 'It gives no sources at all.', bin: 1, why: 'With no sources, nothing it says can be checked.' },
              { text: 'It relies on one unnamed “expert”.', bin: 1, why: 'An unnamed expert cannot be checked.' },
              { text: 'The thumbnail is a shocking image that has nothing to do with moa.', bin: 1, why: 'A misleading thumbnail is built to grab clicks, not to inform.' }
            ], pick: 6,
            explain: 'Expertise, checkable sources and agreement with other reliable sources raise credibility.' }),
          rng => Sci.sort(rng, { prompt: 'You read laterally about a news website: you leave it and search for what others say. Does each finding raise or lower its credibility?', bins: ['Raises credibility', 'Lowers credibility'],
            items: [
              { text: 'Fact-checking organisations rate its reporting as generally accurate.', bin: 0 }, { text: 'It publishes corrections when it gets things wrong.', bin: 0 },
              { text: 'Its reporters are named and other outlets cite their work.', bin: 0 }, { text: 'It has a long, well-documented history of reporting.', bin: 0 },
              { text: 'It turns out to be run by a company selling the products it reviews.', bin: 1 }, { text: 'Fact-checkers have found many of its stories false.', bin: 1 },
              { text: 'Its editor and address cannot be found anywhere.', bin: 1 }, { text: 'Other sites describe it as a source of made-up stories.', bin: 1 }
            ], pick: 6,
            explain: 'Lateral reading tests a source against what independent sources say about it, rather than how it describes itself.' })
        ]
      },

      // 14 · Headlines, framing and positioning the audience.
      {
        name: 'Year 9: framing and positioning', learn: 'framing', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'Which headline is clickbait?',
            right: '“She opened the box, and what happened next will shock you”',
            wrong: ['“Rescue dog reunited with owner after three weeks lost in the Tararua Range”', '“Rates to rise 6% next year”', '“Kererū numbers up in Wellington survey”'],
            explain: 'Clickbait holds back the key fact to make you click. The others tell you what the story is about.' }),
          rng => C(rng, { prompt: 'Two headlines report the same event: <em>“Police officer injures protester”</em> and <em>“Protester injured as police clear street”</em>. How does the second frame the event?',
            right: 'It leaves out who caused the injury.',
            wrong: ['It blames the protester for getting injured.', 'It gives more detail about who caused the injury.', 'It has exactly the same effect as the first.'],
            explain: '“Officer injures protester” names who did it. The passive “Protester injured” leaves the cause out, so the police seem less responsible. It does not blame the protester; it simply names no one.' }),
          rng => C(rng, { prompt: 'Two headlines report the same test results: <em>“Nine in ten students pass maths test”</em> and <em>“One in ten students fail maths test”</em>. What does this show?',
            right: 'One fact can be framed positively or negatively.',
            wrong: ['One of the two headlines must be false.', 'The two headlines report different results.', 'Only the first headline is accurate, because it is positive.'],
            explain: 'Both are true. Choosing which part to put first steers how readers feel about the results.' }),
          rng => C(rng, { prompt: 'Two people are charged over the same burglary. One headline calls the 16-year-old a “teen thug”; another calls the 40-year-old a “local man”. What does the difference in wording do?',
            right: 'It invites readers to judge the teenager more harshly.',
            wrong: ['It shows that the teenager’s part in the crime was worse.', 'It keeps both headlines neutral.', 'It uses legal terms that a court has decided.'],
            explain: 'The charge is the same, so nothing shows the teenager did worse. “Thug” is a loaded label; “local man” is neutral. This kind of wording can feed a negative portrayal of young people.' }),
          rng => C(rng, { prompt: 'A news story about a factory closing opens with a worker in tears, and gives the company’s reasons only in the last paragraph. How does this structure position readers?',
            right: 'Readers side with the workers before meeting the company’s view.',
            wrong: ['It makes readers favour the company.', 'It is neutral, because both sides appear somewhere in the story.', 'It gives readers the company’s reasons first.'],
            explain: 'What comes first shapes how we read the rest. Many readers never reach the last paragraph.' }),
          rng => C(rng, { prompt: 'What does it mean to say a media text <strong>positions</strong> its audience?',
            right: 'It nudges readers to see an issue one way.',
            wrong: ['It tells readers directly what they should think.', 'It lists the facts in order of importance.', 'It gives every side exactly equal space.'],
            explain: 'Word choice, order, images and who is quoted all nudge readers towards a view, often without their noticing. Telling readers outright what to think is stating an opinion, not positioning.' })
        ]
      },

      // 15 · Emotional hooks that push sharing.
      {
        name: 'Year 9: emotional hooks', learn: 'hooks', challenge: 'only',
        items: [Sci.gen(rng => {
          const rows = rng.sample([
            ['Urgency', ['“Share NOW before this gets taken down!”', '“Only hours left to warn your friends. Pass it on!”']],
            ['Fear', ['“The hidden danger in your child’s lunchbox”', '“This common household item could be poisoning your family”']],
            ['Outrage', ['“This disgusting decision should make every parent furious.”', '“Shameful! An insult to every hard-working family.”']],
            ['Bandwagon', ['“Everyone is sharing this. Don’t be the last to know.”', '“Two million people can’t be wrong. Join them.”']],
            ['Us and them', ['“They don’t want people like us to find out.”', '“The elites are hiding this from ordinary Kiwis.”']],
            ['Curiosity gap', ['“She opened the letter, and what she read will surprise you.”', '“Doctors were stunned by what this man did next.”']]
          ], 4).map(([hook, ex]) => [rng.pick(ex), hook]);
          return Sci.match(rng, 'Match each line from a post to the emotional hook it uses.', rows,
            'Each hook aims to make you feel before you think. A strong feeling is a signal to pause and check before sharing.');
        })]
      },

      // 16 · Using media ethically.
      {
        name: 'Year 9: ethical use', learn: 'ethics', challenge: 'only',
        items: [
          rng => C(rng, { prompt: 'Dr Kemp said: <em>“Most of the evidence points to warming, though some details are still debated.”</em> You want to use her words in a speech. Which is ethical?',
            right: 'Quote the whole sentence and name Dr Kemp.',
            wrong: ['Quote only “some details are still debated” to suggest she doubts warming.', 'Use the sentence as your own words.', 'Change it to “The evidence proves everything about warming,” said Dr Kemp.'],
            explain: 'Quoting accurately means keeping the meaning and naming the source. The others twist her meaning, take her words without credit, or invent a quote.' }),
          rng => C(rng, { prompt: 'You make a video about a local stream and post it publicly online, using a famous band’s song as background music without permission. What is the main problem?',
            right: 'The song belongs to the band: you need permission or a licence.',
            wrong: ['There is no problem as long as you name the band in the description.', 'Videos about nature are not allowed to have music.', 'There is no problem because the video is about a stream.'],
            explain: 'Crediting is not the same as permission. Use music licensed for reuse, or ask.' }),
          rng => C(rng, { prompt: 'A report on a proposed marine reserve quotes a fishing company, a scientist and the council. Who else does a fair report most need to include?',
            right: 'Those most affected, such as local hapū and fishers',
            wrong: ['More people who agree with the fishing company', 'Celebrities with large followings', 'Nobody else: three different voices are already balanced'],
            explain: 'Representing an issue fairly means including the voices of those it affects most, not just officials or the loudest group.' }),
          rng => C(rng, { prompt: 'You disagree with an opinion piece and write a reply. What is the fair way to represent the writer’s view?',
            right: 'Fairly sum up their strongest point, then reply.',
            wrong: ['Quote only their weakest sentence, since it is easiest to answer.', 'Describe the writer as ignorant.', 'Leave out their reasons entirely.'],
            explain: 'Answering a weaker, twisted version of someone’s view is unfair and also unconvincing. Engage with what they actually argued.' }),
          rng => C(rng, { prompt: 'A meme puts a made-up, mocking caption on a real photo of an ordinary person. Why is sharing it unethical, even “as a joke”?',
            right: 'It can hurt a real person who never agreed to it.',
            wrong: ['All memes are against the law.', 'Photos of people can never be shared.', 'It is only unethical if it gets a lot of shares and comments.'],
            explain: 'A real person can be hurt by words they never said. One share already spreads it.' })
        ]
      },

      // 17 · Spot the flaw in the checking.
      {
        name: 'Year 9: spot the flaw', learn: 'lateral', challenge: 'only',
        items: [
          rng => Sci.spot(rng, { learn: 'context', prompt: 'A student checks a viral photo.',
            lines: ['A post shows a shark in a flooded street, captioned “Christchurch today”.', 'The photo looks real, so the caption must be true as well.', 'A reverse image search finds it on a site from five years ago, about a different storm.', 'So the caption is false: an old photo has been reused.'],
            wrong: 1, explain: 'A real-looking photo can still be attached to a false caption. The search showed it is from a different storm, so the caption is false.' }),
          rng => Sci.spot(rng, { learn: 'lateral', prompt: 'A student checks a health website.',
            lines: ['An article claims a new diet cures asthma.', 'The website looks professional, with a doctor’s photo on every page.', 'So the website must be trustworthy.', 'I could still check what other sources say about it.'],
            wrong: 2, explain: 'A professional look is not evidence. Reading laterally means checking what independent sources say before trusting it.' }),
          rng => Sci.spot(rng, { learn: 'mdmcases', prompt: 'A student classifies a post.',
            lines: ['My uncle shared a post saying a bridge had collapsed, believing it was true.', 'The post turned out to be false.', 'Any false post is disinformation, whatever the sharer believed.', 'So before I share a post like that, I should check it first.'],
            wrong: 2, explain: 'Intent matters: he believed it, so he was spreading misinformation. Disinformation is shared knowing it is false.' }),
          rng => Sci.spot(rng, { learn: 'framing', prompt: 'A student compares two headlines.',
            lines: ['Headline A: “Council wastes $2 million on cycleway”.', 'Headline B: “Council spends $2 million on cycleway”.', 'Both report the same amount, so they are equally neutral.', 'To compare them fairly, I should look at the verbs as well as the numbers.'],
            wrong: 2, explain: '“Wastes” is a loaded word that tells readers what to think. The facts match, but the framing does not.' }),
          rng => Sci.spot(rng, { learn: 'hooks', prompt: 'A student decides whether to share a post.',
            lines: ['A post says: “Share this before it’s deleted! They don’t want you to know!”', 'It feels so urgent that it is probably important and true.', 'It gives no source for its claim.', 'So I will look for the claim on reliable sites before sharing anything.'],
            wrong: 1, explain: 'Urgency is an emotional hook, not evidence. Noticing the urge to share is the moment to stop and check.' })
        ]
      }
    ]
  });

})();
