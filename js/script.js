/* ============================================
   THE TAPPER'S APPRENTICE — Game Script
   Chapter 1: The First Challenge
   ============================================ */

const GAME_SCRIPT = {
  startScene: 'intro',

  // ─── SCENES ───────────────────────────────────────────────

  scenes: {

    // ═══════════════════════════════════════════
    // SCENE 1: THE VILLAGE WAKES
    // ═══════════════════════════════════════════
    intro: {
      nodes: [
        {
          type: 'background',
          value: 'village-morning'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The sky is still purple when Nkechi climbs out of her hammock, her bare feet finding the cool earth beneath.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Another day. Another chance to show them.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She pulls her cloth tighter and steps outside. The village of Umuobasi is just beginning to stir — a dog barks somewhere, and the smell of roasting maize drifts from a neighbor\'s hut.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Papa Obiora will be at the grove already. He always is before the sun clears the treeline.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She grabs her tapping knife from the hook by the door — the one her mother used to carry — and heads for the palm grove at the edge of the village.'
        },
        {
          type: 'background',
          value: 'palm-grove'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The grove rises around her like a cathedral. Palm trees tower upward, their trunks impossibly tall, their fronds rustling in a language she\'s been learning for three years.'
        },
        {
          type: 'character',
          name: 'papa-obiora',
          position: 'left'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'You\'re late.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'right'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I\'m not late. I\'m never late. The sun is barely—'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'The sun doesn\'t decide lateness. The palm does. The palm was ready an hour ago.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He\'s an old man — sixty, maybe more — with hands that look like gnarled roots and a back that\'s beginning to bend. But he moves up a palm tree like a man half his age.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Well? Standing there won\'t make you taller. Get up that tree and check the ferula.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'center'
        },
        {
          type: 'character',
          name: 'papa-obiora',
          position: null
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Which one, Papa?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'You tell me.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'This is his way. He never gives answers — only more questions. Nkechi has learned to read the grove the way her grandmother read the pattern in a calico cloth.'
        },
        {
          type: 'choice',
          options: [
            {
              text: 'Point to the palm on the eastern ridge — the one with the widest fronds',
              jump: 'correct_palm'
            },
            {
              text: 'Pick the nearest palm and start climbing',
              jump: 'wrong_palm'
            },
            {
              text: 'Ask Papa Obiora to show you how to identify it properly',
              jump: 'ask_guidance'
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════
    // SCENE 2A: THE RIGHT PALM (correct)
    // ═══════════════════════════════════════════
    correct_palm: {
      nodes: [
        {
          type: 'background',
          value: 'palm-close'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'That one — the eastern ridge. The fronds are broadest there, which means the roots go deepest. It\'s been raining enough this season. That one will be flowing.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Hmph.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'It\'s the closest thing to praise she\'s ever heard from him. Papa Obiora turns back to his own tree, hiding whatever expression crossed his face.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Is that — is that a smile?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Climb. The palm doesn\'t care about my face.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She climbs. The first twenty feet are the hardest — the bark is rough against her bare feet and palms, and her leg muscles burn in that familiar way. But once she finds the rhythm, it\'s like dancing.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'At the crown, she sees it: the ferula, the cut in the spadix where the palm sap will flow. It\'s pale green, slightly weeping. Ready.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'It\'s flowing. Beautiful, it\'s really flowing.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Don\'t waste breath admiring it. Make the cut clean. Three centimeters, no more. You disturb that tree wrong, it stops giving. Maybe forever.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She adjusts her tapping knife and makes the incision. A slow, amber drop forms at the tip. Then another. The sweet smell of fresh palm wine rises up to meet her.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Below, someone is calling out. Multiple voices. Unfamiliar ones.'
        },
        {
          type: 'background',
          value: 'palm-grove'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She descends quickly, the excitement of the tap forgotten. At the base of the tree, Papa Obiora is standing very still, staring at three figures who have entered the grove.'
        },
        {
          type: 'character',
          name: 'emeka',
          position: 'right'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The lead figure is a young man, maybe twenty, with the loose-limbed confidence of someone who has never been told no. He wears his cloth differently than the Umuobasi men — brighter, more carefully tied. A tapper\'s knife glints at his waist.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'Papa Obiora. It\'s been a long time.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Not long enough.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Ngozi appears at Nkechi\'s side — she\'d followed her from the village.'
        },
        {
          type: 'character',
          name: 'ngozi',
          position: 'left'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'That\'s Emeka. Emeka Nduka. From Item Village. They say he\'s the best tapper they\'ve had in a generation. They also say he\'s insufferable.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'We heard Umuobasi still produces the best palm wine in the region. My father thinks it\'s time we settled the matter — once and for all.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: '(whispering) Nkechi, something feels wrong about this.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'What do you mean, "settled"?'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'A challenge. Here. Tomorrow morning. Whoever collects the most sap before noon wins. And the losing village\'s tappers... don\'t tap. For one full season.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The grove goes very quiet. One full season without tapping — that\'s six months of income gone. Six months of wine that won\'t flow to market. Families that will go hungry.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'You came here to threaten a village that raised your father when his own rejected him.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'My father made his choices. I\'m making mine. What do you say, old man? Unless Umuobasi has gotten too old to compete.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora\'s jaw tightens. Nkechi knows that look. She\'s seen him hide it before, behind jokes and gruffness. But she also sees his right hand move to his lower back — pressing against an old pain.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'We accept.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The words leave her mouth before she can stop them. Everyone turns.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'And who are you?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Nkechi—'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I\'m his apprentice. And Umuobasi accepts your challenge.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: '(laughing) An apprentice? The great Papa Obiora sends a girl to—'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Enough. She speaks for the village. Tomorrow. Dawn.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Emeka\'s smile doesn\'t waver, but something cold flickers behind his eyes.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'Tomorrow then. We\'ll see what Umuobasi is really made of.'
        },
        {
          type: 'character',
          name: 'emeka',
          position: null
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He turns and walks away. His companions follow. The grove is silent.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Nkechi... what did you just do?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Something very brave. Or very stupid. We\'ll find out tomorrow.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'You\'re not angry?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'I\'m always angry. But anger isn\'t useful right now. What\'s useful is that we have until tomorrow dawn to prepare. Come. We have work to do.'
        },
        {
          type: 'jump',
          target: 'chapter2_start'
        }
      ]
    },

    // ═══════════════════════════════════════════
    // SCENE 2B: THE WRONG PALM (wrong choice)
    // ═══════════════════════════════════════════
    wrong_palm: {
      nodes: [
        {
          type: 'background',
          value: 'palm-close'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'This one. It\'s close, and it looks healthy enough.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'That one\'s been tapped three times this month already. You\'d bleed it dry before the sap starts flowing properly.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I... I didn\'t check.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'No. You didn\'t. The palm is not just wood and sap. It\'s a living thing with a history. You have to read it. Every scar. Every mark. Every yellowing leaf. They all mean something.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He points to the eastern ridge.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'That one. Go. And this time — look before you climb.'
        },
        {
          type: 'jump',
          target: 'correct_palm'
        }
      ]
    },

    // ═══════════════════════════════════════════
    // SCENE 2C: ASKING FOR GUIDANCE
    // ═══════════════════════════════════════════
    ask_guidance: {
      nodes: [
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Papa... I\'m not sure. Can you show me how you read them? I want to understand properly.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora stops. Turns. Studies her for a long moment. Then something in his face softens — just barely.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Come here.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He walks to a palm at the edge of the grove and gestures for her to follow.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'See this scar here? Three months old. Someone cut too deep. See how the bark is trying to grow over it? That tree is still healing. You tap it now, you hurt it. You hurt it, it stops trusting you.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Trusts us?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'My grandfather used to say — the palm chooses its tapper, not the other way around. You climb with respect, you cut with care, you take only what flows freely. Do that, and the palm gives you everything you need. Do it wrong... and you learn why some families go hungry.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He points to the eastern ridge.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'That one. Now go — and this time, tell me what you see before you touch it.'
        },
        {
          type: 'jump',
          target: 'correct_palm'
        }
      ]
    },

    // ═══════════════════════════════════════════
    // CHAPTER 2: THE NIGHT BEFORE
    // ═══════════════════════════════════════════

    // ─── SCENE 1: THE VILLAGE AT DUSK ───────────────────────
    chapter2_start: {
      nodes: [
        {
          type: 'background',
          value: 'village-morning'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The sun has gone down, but no one in Umuobasi has gone to sleep. Lamplight spills from doorways. Voices carry across the compound walls — some raised in argument, some in quiet prayer.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Nkechi sits on the edge of the well, her tapping knife in her hands, turning it over and over. The metal catches the last of the light.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What have I done?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The words don\'t help. She says them again anyway.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What have I done.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'From across the compound, she hears her name.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: '"...and that Nkechi girl — bold as hunger, stupid as—"'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The voices lower. Whoever was talking has noticed her. Nkechi doesn\'t look up. She keeps turning the knife.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'But she heard. She always hears.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'A familiar figure appears at the edge of the well — Ngozi, carrying two small cups of palm wine, her face arranged in that deliberately casual expression she wears when she\'s worried.'
        },
        {
          type: 'character',
          name: 'ngozi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'You look like someone buried your goat.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'My goat is fine.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Drink. You need something in your stomach before you make yourself sick with worry.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She hands over one of the cups. Nkechi takes it but doesn\'t drink. The wine smells too sweet tonight.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'The whole village is talking, you know. Everyone has an opinion. Half of them think you\'re a hero. The other half think you just cost us six months of income.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'And what do you think?'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'I think you didn\'t have to say anything. Papa Obiora would have handled it. But you did. And I\'ve known you since we were six years old, Nkechi. You never do anything without a reason.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I just... I couldn\'t let him talk to Papa like that. I couldn\'t stand there and watch.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'That\'s your reason. That\'s a good one.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Nkechi finally takes a sip of the wine. It\'s warm and sweet and exactly what she needed.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Ngozi... what if we lose?'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Then we lose. And we figure out what comes next. Like we always do.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'A silence settles between them. Somewhere a flute is playing — someone\'s grandfather, probably, drunk on his own palm wine, playing songs from before the war.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Your mother would have done the same thing, you know.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'My mother never spoke for the village.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'No. She spoke for the people who couldn\'t speak for themselves. That\'s different.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Nkechi looks at her friend for a long moment. Then she drinks the rest of the wine in one gulp.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I need to go see Papa Obiora.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'He\'s been in his hut all evening. Hasn\'t come out since the challenge.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'That worries me more than anything Emeka could do.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She stands, brushes off her cloth, and looks toward Papa Obiora\'s hut at the far edge of the compound. The lamplight flickers behind the door.'
        },
        {
          type: 'choice',
          options: [
            {
              text: 'Go to Papa Obiora\'s hut and knock',
              jump: 'chapter2_papa'
            },
            {
              text: 'Go to the grove alone first — to think',
              jump: 'chapter2_grove_evening'
            },
            {
              text: 'Stay with Ngozi a little longer',
              jump: 'chapter2_ngozi_night'
            }
          ]
        }
      ]
    },

    // ─── SCENE 2A: PAPA OBIORA'S HUT ─────────────────────────
    chapter2_papa: {
      nodes: [
        {
          type: 'background',
          value: 'village-morning'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She walks to Papa Obiora\'s hut. The door is closed but not latched — a small light burns inside.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She knocks.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'It\'s open.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The hut is small and perfectly ordered. Tapping knives hang on the wall in order of size. Ropes coil in a corner. A single lamp burns on a low stool.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora sits on his sleeping mat, examining his hands in the lamplight. He looks older than he did this morning.'
        },
        {
          type: 'character',
          name: 'papa-obiora',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Sit.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She sits across from him. The silence stretches. He keeps examining his hands.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Are you angry with me?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'I am angry with myself. Not you.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I shouldn\'t have spoken. I know. I just—'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'You did exactly what I would have done. I just wish I had the legs to do it myself.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He says it simply. No self-pity. Just fact.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Your back. It\'s getting worse.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'It\'s been worse for five years. I just got good at hiding it.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He sets his hands down and looks at her directly for the first time since she entered.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'There\'s something I haven\'t told you. About the competition. About Emeka\'s father.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Emeka\'s father, Chukwuemeka Nduka — we grew up together. Tapped in the same grove. Competed in our youth, same as this. He was better than me. Faster. Stronger. But he had... an impatience. A hunger to take more than the palm wanted to give.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He pauses. Takes a breath. His hand moves unconsciously to his lower back.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'There was a competition, twenty years ago. Same as tomorrow. Emeka\'s father and me. Very high stakes. He was winning. I was tired. And I made a choice — I cut a palm that hadn\'t rested. Took too much. The tree died.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Papa...'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'I won the competition. But I killed a living thing to do it. And I\'ve carried that palm tree in my back ever since. Every day. Every climb.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The lamp flickers. Outside, the flute has stopped playing.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Emeka\'s father never forgot that day. Neither did I. He left Umuobasi — went to Item Village, built his own grove. But he never stopped believing I cheated him somehow. And now his son has come to settle what he thinks his father lost.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'But you didn\'t cheat. You just... you made a choice. A bad one, but still yours.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'And that\'s exactly what makes it unforgivable. I knew better. I was supposed to know better.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He looks at her with an expression she\'s never seen on him before. Not anger. Not sadness. Something deeper — something like grief.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Tomorrow, Nkechi. Tomorrow you have to win the right way. Not because I need to prove anything — I made my peace with what I did years ago. But because if you lose to Emeka using shortcuts and tricks, you\'ll carry it the way I carry this tree. In your body. In your bones. Forever.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Shortcuts? You think Emeka will cheat?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'I think Emeka\'s father taught him that winning is the only thing that matters. I think he watched his father build a dynasty on that belief. And I think Emeka has never once climbed a palm tree without asking himself what he could take from it.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He picks up one of his tapping knives and holds it out to her. The blade is small, ancient, worn smooth at the handle from decades of use.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'This was my master\'s knife. His master\'s before him. Three generations of tappers. It\'s the only thing I have that\'s worth anything.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Papa, I can\'t—'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'You can. You will. Not to keep. Just to borrow. Tomorrow. Bring it back to me when this is over.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She takes the knife. It\'s lighter than she expected, and the handle is warm — still holding the heat of his palm.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I\'ll bring it back. I promise.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Good. Now go. Get some sleep. You\'ll need it.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What about you?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'I\'ve been tired for sixty years. One more night won\'t change that.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'A faint smile. The first real one she\'s ever seen from him. Then he turns back to his lamp, and she knows the conversation is over.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Outside, the village is quieter now. The lamplights are dimming one by one. Nkechi walks to her own hut, Papa Obiora\'s knife tucked into her cloth at her waist. She lies down in her hammock. She does not sleep.'
        },
        {
          type: 'jump',
          target: 'chapter2_midnight'
        }
      ]
    },

    // ─── SCENE 2B: THE EVENING GROVE ────────────────────────
    chapter2_grove_evening: {
      nodes: [
        {
          type: 'background',
          value: 'palm-grove'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The grove at dusk is a different world. The light filters through the canopy in long amber shafts, and the palms cast long shadows across the ground like sentinels standing watch.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Nkechi walks slowly along the path she\'s walked a thousand times. She runs her hand along the bark of the nearest palm as she passes — a greeting, the way Papa Obiora taught her.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She stops at the eastern ridge — the palm she tapped this morning. The cut is still there, and a slow amber drop is forming at the tip. Ready for tomorrow.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I hope I didn\'t hurt you.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She knows how stupid it sounds. Talking to a tree. But Papa Obiora once told her that the old tappers used to sing to the palms — old songs, lullabies almost, to keep them calm while they worked. She\'s never done it. Never known the songs.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'But she stands there anyway, one hand against the rough bark, and she hums something her mother used to sing. She doesn\'t remember all the words, but the melody comes back to her in pieces.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'And then — something strange. The sap at the tip of the ferula quickens. Not flowing faster, exactly. But... pulsing. Like a heartbeat.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What...?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She stands very still. The grove is quiet. The wind has stopped. And then, as suddenly as it started, the moment passes. The sap slows to its normal rhythm. The wind returns.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I imagined that.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She says it out loud, but she doesn\'t believe it. She looks at the palm one more time, then heads back toward the village. Her hand stays on the knife at her waist.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She doesn\'t go to Papa Obiora\'s hut. She goes to her own. She lies in her hammock. She stares at the ceiling. She does not sleep.'
        },
        {
          type: 'jump',
          target: 'chapter2_midnight'
        }
      ]
    },

    // ─── SCENE 2C: WITH NGOZI ───────────────────────────────
    chapter2_ngozi_night: {
      nodes: [
        {
          type: 'background',
          value: 'village-morning'
        },
        {
          type: 'character',
          name: 'ngozi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'You know what I keep thinking about?'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What?'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'That time we were twelve and you climbed the chief\'s palm tree to get his ripe fruit down. You got caught. Everyone said your father would beat you.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'He almost did.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'But he didn\'t. Because when the chief came to collect his fine, you offered to work his fields for a month. All month. Every morning before tapping practice.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I remember. My legs hurt for weeks.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'And the chief was so impressed he gave you the palm fruit anyway. Half of it. You shared it with the whole compound.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What\'s your point?'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'My point is — you\'ve been fixing your own mistakes since you were twelve. You take responsibility, and then you fix it. Better than most people twice your age.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Ngozi finishes her palm wine and sets the cup down.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Tomorrow you\'re going to climb those trees and you\'re going to tap them the right way. Not because Papa Obiora taught you. Because you\'ve always known — doing things right matters more than looking good while you do them.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'You sound very sure.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'I\'ve been sure about you since we were six and you punched Emeka Nduka in the face for pulling Ngozi\'s hair.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'He was a whole year older than us!'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'And you bloody his nose in three seconds. Some things never change.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'They both laugh. It feels strange — laughing the night before everything might fall apart. But it feels good too.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I should go see Papa Obiora.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Go. And Nkechi —'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Yeah?'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Win.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She heads to Papa Obiora\'s hut and knocks.'
        },
        {
          type: 'jump',
          target: 'chapter2_papa'
        }
      ]
    },

    // ─── SCENE 3: MIDNIGHT IN THE GROVE ──────────────────────
    chapter2_midnight: {
      nodes: [
        {
          type: 'background',
          value: 'night-sky'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She doesn\'t know when she decided to go. One moment she\'s staring at the ceiling of her hut. The next she\'s walking through the dark village, her feet finding the path from memory.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The grove at midnight is silver and shadow. The moon is full enough to see by, and the palms rise like dark pillars holding up the sky. Somewhere an owl calls.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Nkechi sits at the base of her palm — the eastern ridge one — and leans her back against the trunk. The bark is cool against her skin. She can hear the slow pulse of sap moving somewhere far above her.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What am I doing?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The palm doesn\'t answer. It just stands there, patient, waiting. It has been waiting for a hundred years. It will wait a hundred more.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She hears footsteps on the path. Soft. Deliberate. She knows who it is before she turns.'
        },
        {
          type: 'character',
          name: 'ngozi',
          position: 'right'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'I knew I\'d find you here.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Can\'t sleep either?'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Not for the last three hours. Kept thinking about what Mama said — about what happens if we lose.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Ngozi settles down beside her, her shoulder pressing against Nkechi\'s. For a moment neither of them speaks.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'You know what I\'m most afraid of?'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What?'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'That Emeka is right. That we are living in the past. That Umuobasi is holding on too tight to old ways while the rest of the world moves on.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'You don\'t believe that.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'I don\'t know what I believe. But I watch the market, Nkechi. I see what people pay for things now. Palm wine is not worth what it used to be. The young men leave for the city. The old ways...'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She trails off. Above them, a palm frond moves in the wind and catches the moonlight for a moment, silver-edged.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'The old ways are not about the money. They never were.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'Then what are they about?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Nkechi thinks about Papa Obiora\'s knife in her waistband. About the way the sap quickened when she touched the tree this evening. About her mother\'s knife on the hook by the door.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'They\'re about knowing where you come from. Knowing who trusted you before you were born. Knowing that the tree you climb tomorrow is the same tree your grandmother climbed. And your great-grandmother before her.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She pauses. The words are coming faster now, things she didn\'t know she thought until she said them.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Emeka\'s father left. He went to Item Village and built something new. That\'s not wrong — but it\'s not us. We\'re the people who stay. Who tend. Who come back to the same tree year after year and ask it nicely to keep giving.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'And if the tree stops giving?'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Then you ask differently. You learn. You change your approach. But you don\'t abandon it. You don\'t say the old ways are finished just because they\'re hard.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Ngozi is quiet for a long time. Then she laughs — softly, in the dark.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'When did you get so wise?'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'About three minutes ago, apparently.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'They sit together in the moonlight for a while longer. Then Ngozi stands and brushes the bark from her cloth.'
        },
        {
          type: 'dialogue',
          speaker: 'Ngozi',
          text: 'I\'m going back. You should sleep.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'In a minute.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Ngozi hesitates, then squeezes her shoulder and walks back toward the village. Nkechi leans back against the palm tree and looks up through the fronds at the stars.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She doesn\'t know when she falls asleep. But she dreams of sap flowing like water, and a voice she almost recognizes, and the feeling of a hand — not quite human, not quite bark — resting on her shoulder.'
        },
        {
          type: 'jump',
          target: 'chapter2_competition'
        }
      ]
    },

    // ─── SCENE 4: DAWN — THE COMPETITION BEGINS ─────────────
    chapter2_competition: {
      nodes: [
        {
          type: 'background',
          value: 'village-morning'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She wakes to the sound of drums.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Dawn is barely a crack of light on the horizon. Nkechi is still at the base of the palm tree — she fell asleep there, her neck stiff and her cloth damp with dew. But the drums are real. The village is already moving.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She scrambles up, brushes the leaves from her cloth, and runs. By the time she reaches the grove, a crowd has already gathered.'
        },
        {
          type: 'background',
          value: 'competition'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The grove has been transformed. Ribbons mark the competition boundary. Two gourds — enormous, traditional, carved with the patterns of each village — sit on raised platforms at opposite ends of the clearing. The whole village of Umuobasi is here, and across the path, so is a contingent from Item Village.'
        },
        {
          type: 'character',
          name: 'papa-obiora',
          position: 'left'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora catches her eye and gestures sharply: come here.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'You slept in the grove.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I... yes.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Good.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Good?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'The old tappers used to sleep in the grove the night before a competition. To listen. My master did it. His master before him. I stopped doing it when my back got too bad to lie on the ground. You kept the tradition alive.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Before she can respond, a voice cuts across the clearing.'
        },
        {
          type: 'character',
          name: 'emeka',
          position: 'right'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'The champion of Umuobasi. Still sleepy, I see.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Emeka stands at the head of the Item Village contingent. He\'s wearing white — crisp, spotless white — and his tapping knife hangs at his belt in a leather case. His two companions flank him, both tall, both watching Nkechi with the amused look of people who expect to win.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Sleepy enough.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'I look forward to our competition. I\'ve heard so much about Umuobasi\'s legendary tappers. I hope you live up to the stories.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'His voice is honey over glass — smooth and sharp underneath. Nkechi clenches her jaw.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Save your charm, boy. The palm trees don\'t care about your mouth.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'Papa Obiora. Still bitter about the decades you spent watching your own students surpass you?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The crowd murmurs. Nkechi feels her hands curl into fists. Papa Obiora\'s hand lands on her shoulder — heavy, grounding.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'The grove will judge us both. That\'s the only judge that matters. Let\'s begin.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'An elder from Umuobasi — Chief Eze — steps forward, his walking stick striking the earth with each step. The crowd falls silent.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Chief Eze speaks the traditional words — the old formulas that have been spoken before every tapping competition for as long as anyone can remember. He speaks of balance, of respect, of the palm\'s gift and the tapper\'s duty. Then he raises his hand.'
        },
        {
          type: 'dialogue',
          speaker: 'Chief Eze',
          text: 'You have until the sun reaches its peak. The village whose gourds are fullest wins. May the palm show favor to the worthy.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'A drum beats once. Deep. Final.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'See you in the trees.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He turns and strides into the grove. His team follows. The Item Village crowd cheers.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Nkechi. You\'ll go for the western palms first — the older ones near the stream. They flow slower but longer. I\'ll take the ridge. We meet at the southern boundary for the final push.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He hands her one end of an empty gourd — they\'ll split the collection between them. She takes it. His hand is trembling slightly.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Papa — your back.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Is my problem. Your problem is climbing. Go.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She goes. Into the grove. Into the trees. Into the competition.'
        },
        {
          type: 'jump',
          target: 'chapter2_tapping1'
        }
      ]
    },

    // ─── SCENE 5A: THE FIRST TAPPING CHALLENGE ──────────────
    chapter2_tapping1: {
      nodes: [
        {
          type: 'background',
          value: 'palm-grove'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The western palms rise before her, their trunks dark and ancient. She can hear Emeka somewhere to the east — the sound of a knife on bark, fast and confident. Too fast.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She stops at the first palm and does what Papa Obiora taught her. She looks. She reads.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Three palms stand together here. She studies each one carefully — the scars, the cuts from previous tappings, the color of the fronds, the angle of the crown.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'One of them is clearly overworked — fresh cuts layered over old cuts, the bark raw and stressed. One is too young — the ferula is barely formed, not yet ready to yield. But the third...'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The third is perfect. Broad fronds, deep roots, old but strong. And at the base — a small mark. A symbol. Someone has been here before. Not tapping — protecting.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She remembers Papa Obiora\'s words: the palm chooses its tapper.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She climbs. The bark is rough under her hands and feet. She finds her rhythm — hand, foot, hand, foot — and climbs. Twenty feet. Thirty. Forty. She\'s above the canopy now, and the whole grove spreads out below her like a green ocean.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'At the crown, she makes the cut. Clean. Three centimeters. Exactly right. The sap begins to flow — slow at first, then faster. Amber. Sweet. She positions the collection bowl and moves to the next palm.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'By the time she descends, the first bowl is already half full. She moves to the second palm — the perfect one — and starts climbing again.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'But as she climbs, she notices something. Movement in the underbrush below. Two figures — not from Umuobasi. They\'re moving toward the eastern ridge. Toward Papa Obiora\'s section of the grove.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Emeka\'s companions.'
        },
        {
          type: 'choice',
          options: [
            {
              text: 'Keep tapping — trust Papa Obiora to handle himself',
              jump: 'chapter2_tap1_stay'
            },
            {
              text: 'Climb down and follow them — something\'s wrong',
              jump: 'chapter2_tap1_follow'
            }
          ]
        }
      ]
    },

    // ─── SCENE 5A-i: STAY AND TAP ──────────────────────────
    chapter2_tap1_stay: {
      nodes: [
        {
          type: 'dialogue',
          speaker: null,
          text: 'She hesitates. The figures disappear into the trees. Part of her screams to follow.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Papa is the best tapper in three villages. He can handle two boys.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She climbs. The second palm yields even faster than the first — the sap practically leaps into her bowl. She\'s filling gourd after gourd now, moving with a confidence she didn\'t know she had.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Below, the Item Village figures reach the eastern ridge. She watches as one of them does something to one of the palm trees — a quick cut, deliberate, in the wrong place. Not a tapping cut. Something else. He moves something with his hands near the base of the tree, then both figures melt back into the trees and disappear.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'No. No, no, no—'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She descends faster than she should, bark tearing at her skin. She runs toward the eastern ridge, her half-filled gourd forgotten.'
        },
        {
          type: 'background',
          value: 'palm-close'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora is on his first palm, halfway up. He\'s moving slowly — too slowly — and she can see his face from here. Tight with pain. His hand presses against his back as he climbs.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'PAPA!'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He looks down. Sees her running. Sees her face.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'What is it?'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Emeka\'s boys — they\'ve done something to your palms — I saw them —'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora\'s face goes pale. He looks at the tree beneath him — really looks — and his expression changes.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'They\'ve ringed it. Look at the base — the cuts go all the way around. They\'ve girdled the tree.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'What does that mean?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'It means the sap can\'t flow. The tree will die. But more importantly — right now — we can\'t tap it. The sap is cut off from the crown. Nothing will flow.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He descends slowly, his face stone. When his feet touch the ground, he walks to the base of the tree and kneels. Examines the cuts. His jaw is tight enough to shatter.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Three cuts. Precise. Professional. They\'ve done this before.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'We have to tell Chief Eze. We have to—'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'And say what? We have no proof. No witnesses. And the sun is already climbing.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He stands, slowly, and places both hands on her shoulders.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'They wanted us distracted. They wanted you running instead of tapping. Don\'t give them what they want. Go. Fill the gourds. Whatever you can. I\'ll manage.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Your section is compromised. You can\'t tap half the grove!'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Then I tap the other half. Now go, Nkechi. Every minute you stand here is a minute Emeka is filling his gourd.'
        },
        {
          type: 'jump',
          target: 'chapter2_tapping2'
        }
      ]
    },

    // ─── SCENE 5A-ii: FOLLOW THEM ──────────────────────────
    chapter2_tap1_follow: {
      nodes: [
        {
          type: 'dialogue',
          speaker: null,
          text: 'She descends quickly, bark scraping her palms raw. The figures are already disappearing into the eastern trees — she can barely see them now.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She follows. Low, fast, staying behind cover. She\'s never tracked anyone before — but she knows this grove better than anyone. She knows every path, every hiding place.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She reaches the eastern ridge just in time to see them working on one of Papa Obiora\'s palms. Knives out. Cuts at the base of the tree. Deliberate. Precise. Not tapping — sabotaging.'
        },
        {
          type: 'character',
          name: 'papa-obiora',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora is on his first palm, climbing slowly. He hasn\'t seen them yet. They\'re behind him, hidden by the underbrush.'
        },
        {
          type: 'choice',
          options: [
            {
              text: 'Call out a warning to Papa Obiora — alert him immediately',
              jump: 'chapter2_tap1_alert'
            },
            {
              text: 'Confront Emeka\'s men directly — make them stop',
              jump: 'chapter2_tap1_confront'
            },
            {
              text: 'Stay hidden and gather proof — find Chief Eze',
              jump: 'chapter2_tap1_proof'
            }
          ]
        }
      ]
    },

    // ─── SCENE 5A-ii-A: ALERT PAPA ──────────────────────────
    chapter2_tap1_alert: {
      nodes: [
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'PAPA! Behind you!'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora freezes on the tree. One of the saboteurs looks up — young, startled — and his hand flies to his knife. The other one is already running.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora descends fast — faster than she\'s ever seen him — and lands in a crouch between the saboteur and the tree.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'What do you think you\'re doing?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The young man — barely older than Nkechi — faces Papa Obiora with a sneer that doesn\'t quite hide his fear.'
        },
        {
          type: 'dialogue',
          speaker: 'Saboteur',
          text: 'Tending the grove. Same as you, old man.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Tending. Is that what we\'re calling it? Step away from the tree.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The young man hesitates. Looks around — looking for his companion, for Emeka, for backup. Finds none. The grove is very quiet.'
        },
        {
          type: 'dialogue',
          speaker: 'Saboteur',
          text: 'This competition is rigged anyway. Your village is finished. Just accept it.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Perhaps. But not because of sabotage. Move. Now.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The young man moves. Slowly. With the arrogant walk of someone who knows he\'s been caught but doesn\'t believe it matters. He disappears into the trees toward the Item Village section.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Nkechi. Come here.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She runs to him. He\'s examining the tree — the cuts at its base. His face is very still.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'They\'ve girdled it. The cuts go all the way around the cambium. The sap can\'t flow. The tree will die.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Will it?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Maybe not. If the cuts aren\'t too deep and someone tends it carefully... but not in time for this competition. This tree is lost to us.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He stands. His hand goes to his back, and for just a moment, his face twists with pain. Then it passes.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'One tree. Not a disaster. Go. Fill the gourds. I\'ll work the rest of my section — what\'s left of it. And Nkechi —'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Yeah?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Good job.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Two words. From Papa Obiora. She stands there for a moment, stunned, then runs.'
        },
        {
          type: 'jump',
          target: 'chapter2_tapping2'
        }
      ]
    },

    // ─── SCENE 5A-ii-B: CONFRONT THEM ────────────────────────
    chapter2_tap1_confront: {
      nodes: [
        {
          type: 'dialogue',
          speaker: null,
          text: 'She steps out from behind the tree. Her tapping knife is in her hand.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Get away from that tree.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Both men turn. The older one — the one doing the cutting — looks at her and laughs.'
        },
        {
          type: 'dialogue',
          speaker: 'Saboteur',
          text: 'The girl with the knife. How charming.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I said get away. I know what you\'re doing. Chief Eze will know too.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The older one sets down his knife — slowly, deliberately — and takes a step toward her.'
        },
        {
          type: 'dialogue',
          speaker: 'Saboteur',
          text: 'Chief Eze. And what will you tell him, exactly? That you saw us... walking in the grove? Tending trees?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He\'s bigger than her. Older. His smile is the kind that doesn\'t reach the eyes. She doesn\'t step back.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'You\'re girdling the trees. Cutting the cambium. That\'s not tending — that\'s killing. I can see the cuts from here.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'For just a moment, something flickers in his expression. Uncertainty. Then it\'s gone.'
        },
        {
          type: 'dialogue',
          speaker: 'Saboteur',
          text: 'You\'re seeing things, girl. The competition has you nervous. Maybe you should sit this one out.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He takes another step. She raises her knife slightly.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'One more step and I\'ll scream. Loud enough for the whole grove to hear. Loud enough for Chief Eze. You think that\'s a good idea?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The two men exchange a look. A silent conversation passes between them.'
        },
        {
          type: 'dialogue',
          speaker: 'Saboteur',
          text: 'We\'re leaving. Enjoy your trees.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'They leave. Not running — walking, maintaining their dignity — but moving fast. She watches them go, her heart hammering against her ribs.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She runs to the tree. Examines the cuts. They\'re fresh — recent. But not deep enough to be fatal. The tree might survive, with care. But it won\'t yield sap today. Maybe not for months.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Nkechi?'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Papa Obiora\'s voice. He was on the tree above her — she didn\'t see him. He descends now, slowly, and examines the cuts.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'They\'ve done this before. This isn\'t amateur work.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'I know. They left when I threatened to scream. But Papa — I couldn\'t prove anything. I just scared them off.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'You did more than scare them off. You protected this tree. Maybe not perfectly — but it\'s not dead. And you stopped them from doing it to others.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He places a hand on her shoulder. His grip is stronger than she expected.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'That took courage. Now — go. The sun doesn\'t wait for us. And neither does Emeka.'
        },
        {
          type: 'jump',
          target: 'chapter2_tapping2'
        }
      ]
    },

    // ─── SCENE 5A-ii-C: GATHER PROOF ───────────────────────
    chapter2_tap1_proof: {
      nodes: [
        {
          type: 'dialogue',
          speaker: null,
          text: 'She stays hidden. Her heart is pounding but she forces herself to breathe slowly, to watch. To remember.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The older one finishes his work on the tree and wipes his knife clean. They talk quietly — too quietly to hear. Then they move to a second palm and begin again.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She memorizes their faces. The older one has a scar across his left eyebrow. The younger one walks with a slight limp on his right leg. She notes the exact trees they\'re working on — two of Papa Obiora\'s best palms, both now visibly damaged at the base.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'When they leave, she waits. Counts to a hundred. Then she moves — not toward them, but toward Chief Eze, who she knows is stationed near the competition boundary.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She finds him, breathless. Explains what she saw. He listens without interrupting.'
        },
        {
          type: 'dialogue',
          speaker: 'Chief Eze',
          text: 'You\'re certain of what you saw?'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Yes. They cut all the way around the cambium — ringed the trees. They did it to two of Papa Obiora\'s palms. They\'re in the eastern section, near the stream.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Chief Eze is quiet for a long moment. Then he calls two of his attendants and speaks to them in a low voice. They run toward the eastern section.'
        },
        {
          type: 'dialogue',
          speaker: 'Chief Eze',
          text: 'Go back to your tapping, girl. I\'ll handle this.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She runs. She doesn\'t know if Chief Eze will find the proof she saw — the cuts are fresh but subtle. But she stopped the sabotage from continuing. That has to count for something.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'When she reaches her section, Papa Obiora is already on a tree, working fast. His face is grim.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Chief Eze\'s men came. They found the trees — the cuts. He\'s... considering his response.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Considering?'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'He doesn\'t want to stop the competition. Too many people have gathered. But he\'s watching Item Village now. Very closely.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He descends from the tree, his face tight with pain that he\'s trying to hide.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Two of my trees are done. I can\'t tap them. That\'s a quarter of my section gone. But there\'s still time. Go — fill your gourds. I\'ll make do.'
        },
        {
          type: 'jump',
          target: 'chapter2_tapping2'
        }
      ]
    },

    // ─── SCENE 5B: THE SECOND TAPPING CHALLENGE ─────────────
    chapter2_tapping2: {
      nodes: [
        {
          type: 'background',
          value: 'competition'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The sun is climbing toward its peak. The competition is halfway done.'
        },
        {
          type: 'character',
          name: 'nkechi',
          position: 'center'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Nkechi moves between the remaining palms in her section, tapping with a focus she\'s never felt before. Each cut is precise. Each climb is controlled. She\'s not the fastest — Emeka is faster — but she\'s steady. Methodical. Respectful.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The sap flows. Bowl after bowl fills. She\'s catching up — not quite matching Emeka\'s pace, but close. Close enough.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Then she hears it. A sound that makes her blood run cold.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'A crack. High above her. She looks up and sees it — a palm frond, broken loose, tumbling down toward her. She throws herself sideways. The frond crashes into the space she was standing a split second before.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She\'s on the ground, breathing hard, staring at the frond. It\'s old — rotted at the base. It would have killed her if it had hit her.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'That wasn\'t the wind.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She stands slowly. Looks around. The grove is full of competitors now — the crowd has pressed closer as the competition intensifies. She can\'t tell who might have done it. Can\'t prove anything.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'But she knows. She knows.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She climbs again. Faster now. More recklessly. The fear is gone — replaced by something harder. Colder. A determination that doesn\'t leave room for caution.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The final hour. She gives everything she has. Every lesson Papa Obiora ever taught her. Every morning climb. Every evening spent reading the trees. It all comes together now.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The drums sound. Once. Twice. The competition is over.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Chief Eze\'s voice carries across the grove.'
        },
        {
          type: 'dialogue',
          speaker: 'Chief Eze',
          text: 'The competition is complete. Let the measuring begin.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'She stands at the base of her last tree, gasping, her arms shaking, her hands raw. The gourd beside her is — she doesn\'t know. She can\'t tell if it\'s enough. She can\'t tell if anything would have been enough.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Across the grove, Emeka stands beside his gourd. He\'s barely winded. His smile is fixed and confident.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Chief Eze and his attendants move between the two villages, measuring, comparing. The crowd holds its breath.'
        },
        {
          type: 'dialogue',
          speaker: 'Nkechi',
          text: 'Papa...'
        },
        {
          type: 'character',
          name: 'papa-obiora',
          position: 'left'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Whatever happens. You did it right. That\'s all that matters.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Chief Eze speaks. The crowd gasps. Nkechi\'s heart stops.'
        },
        {
          type: 'dialogue',
          speaker: 'Chief Eze',
          text: 'The sap has been measured. Umuobasi and Item Village have produced... equal amounts.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'A murmur runs through both crowds. Equal. After everything — the sabotage, the lost trees, the danger — equal.'
        },
        {
          type: 'dialogue',
          speaker: 'Emeka',
          text: 'Equal? That\'s impossible. I tapped more palms than—'
        },
        {
          type: 'dialogue',
          speaker: 'Chief Eze',
          text: 'The grove decides, boy. Not you. The grove has spoken. The result is equal.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'Emeka\'s face goes dark. He turns sharply and stalks toward the Item Village contingent.'
        },
        {
          type: 'dialogue',
          speaker: 'Chief Eze',
          text: 'In the case of a tie, tradition demands a final test. A single palm. One tapper from each village. The palm chooses who climbs it.'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'The crowd murmurs again. Nkechi looks at Papa Obiora. He\'s breathing hard, his hand pressed against his back.'
        },
        {
          type: 'dialogue',
          speaker: 'Papa Obiora',
          text: 'Go. Tell the palm your name. If it lets you climb — you climb. If it doesn\'t...'
        },
        {
          type: 'dialogue',
          speaker: null,
          text: 'He doesn\'t finish the sentence. He doesn\'t need to.'
        },
        {
          type: 'end'
        }
      ]
    }

  }
};
