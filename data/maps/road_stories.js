// Passing travelers share the road movement system and use normal adventure choices.
(function(global){
  "use strict";
  const O=global.OAKHAVEN ||= {};
  const list=[];
  const stats={
    Athletics:"might", Intimidation:"might", Tinkering:"agility", Lockpicking:"agility", Stealth:"agility",
    Lore:"arcana", Arcana:"arcana", Alchemy:"arcana", Persuasion:"spirit", Perception:"spirit",
    Tracking:"spirit", Survival:"spirit", Herbalism:"spirit"
  };
  function portrait(face){
    if(typeof face==="number")return "images/tokens/villagers/villager_"+String(face).padStart(2,"0")+".png";
    return "images/tokens/"+face+".png";
  }
  const result=(text,effect={})=>({text,effect});
  const choice=(label,text,effect)=>({label,success:result(text,effect)});
  const test=(skill,label,success,failure)=>({label,skill,success,failure});
  const fight=(name,faces,text)=>({name,faces,text});
  const leave={t:"Continue along the road",stayInOutskirts:true};
  function build(story,s,zone){
    const pages={1:{zone,title:story.title,text:story.scene,choices:[]}};
    let last=1;
    function page(branch){
      const n=++last;
      if(branch.faces){
        const victory=++last,escape=++last;
        pages[n]={zone,title:branch.name,text:branch.text,
          enemy:{name:branch.name,desc:branch.text,hp:s.hp,ac:s.ac,atk:s.atk,dmg:s.dmg,
            xp:s.xp,gold:s.gp,items:[],roadTokens:branch.faces.map(portrait),flee:escape},
          choices:[{t:"Catch your breath",to:victory}]};
        pages[victory]={zone,title:"The dust settles",text:"The road is yours again. You gather your company and move on.",choices:[leave]};
        pages[escape]={zone,title:"A narrow escape",text:"You lose your pursuers at a bend in the road.",choices:[leave]};
      }else{
        const eff={...branch.effect};
        if(eff.xp)eff.xp=Math.round(eff.xp*s.xp);
        if(eff.gold)eff.gold=Math.round(eff.gold*s.gp);
        pages[n]={zone,title:story.title,text:branch.text,onEnter:eff,choices:[leave]};
      }
      return n;
    }
    for(const option of story.options){
      const risk=option.success.faces?" (Fight)":option.failure?.faces?" (Risk of combat)":"";
      const ch={t:option.label+risk};
      const pass=page(option.success);
      if(option.skill){
        const fail=page(option.failure);
        if(option.skill==="Luck"){
          ch.luck={pass,fail};
          ch.badge="Test Luck (-1)";
        }else{
          ch.check={pass,fail,skill:option.skill,stat:stats[option.skill],dc:10};
          ch.badge=option.skill;
        }
      }else ch.to=pass;
      if(option.mp){ch.mp=option.mp;ch.badge=option.mp+" MP";}
      pages[1].choices.push(ch);
    }
    pages[1].choices.push({t:"Let them pass",stayInOutskirts:true});
    return {title:story.title,subtitle:story.call,roadPortrait:story.img,roadStory:true,
      recommendedLevel:s.level,difficulty:"Roadside",totalPages:last,pages};
  }
  function add(id,title,face,call,scene,options,cart){
    list.push({id:"passing_"+id,title,img:portrait(face),call,scene,options,cart});
  }
  const magic=(mp,...args)=>({...choice(...args),mp});
  const duel=(label,...args)=>({label,success:fight(...args)});


  // Favors, gifts and hard bargains
  add("bread","The Loaf with Two Crusts",1,"Who has the knife?","Mara's last loaf splits down the middle. One half smells of rosemary. Something clinks in the other.",[
    choice("Share the warm half","You eat on the mile post while Mara tells you which inns water their stew.",{healHp:12,xp:.3}),
    choice("Break open the noisy half","Her missing wedding band! Mara insists you take the reward her husband posted.",{gold:.9})]);
  add("names","The Name Collector",8,"One name for the book?","A pale registrar offers to buy a name nobody uses anymore. Her pen moves before your lips do.",[
    choice("Sell a childhood nickname","Your purse grows heavy. You can remember who teased you, but not what they called you.",{gold:1.1,drainMp:3}),
    choice("Give her the name of a ruined inn","She turns the page. The inn's last recipe is pressed between two leaves.",{item:"greater_potion"})]);
  add("hearth","A Hearth on Wheels",3,"Pie before the rain!","Old Berrit pulls a smoking oven. The fire inside is down to one live coal.",[
    magic(3,"Kindle the oven with a spell","A whole batch rises at once. Berrit feeds you until your belt protests.",{healHp:24}),
    choice("Wrap the coal for the next village","Berrit gives you his dry tinder and a spare torch.",{items:["torch","camping_kit_common"]})],"cart");
  add("sleep","The Traveling Sleep Clinic",42,"Five minutes of perfect sleep!","A bearfolk matron unfolds a quilt stitched with moving sheep. You have time for one dream.",[
    choice("Dream of home","You wake with the smell of clean linen still in your nose.",{healHp:16}),
    choice("Dream of the stars","One little star follows you out. It dissolves against your palm.",{healMp:10}),
    choice("Count every sheep instead","At one hundred and one you spot a wolf in a wool hat. The matron pays a finder's fee.",{gold:.55,xp:.4})]);
  add("thread","The Widow's Last Stitch",9,"Hold this end, dear.","A silver braid trails behind a widow. At its end you find the loose thread of a ghost's cloak.",[
    choice("Tie it to the widow's wrist","Two sets of footprints continue up the lane. A tiny silver token remains.",{item:"silver_signet"}),
    choice("Unpick the knot","A man sighs with relief. His widow teaches you the prayer that set him free.",{xp:1.2,healMp:4})]);
  add("lunch","The Clockmaker's Lunch",11,"My key won't turn.","A brass traveler has stopped at noon. A sandwich sits untouched in a hatch marked FUEL.",[
    choice("Wind the brass key backwards","The sandwich comes out as a bag of flour and a very surprised hen. You learn a little about time.",{xp:1}),
    test("Tinkering","Clear the crumb jam",result("The clock strikes twelve and dispenses a precision spring.",{items:["runed_shards","iron_ore"]}),result("The hatch snaps on your thumb. A mechanical voice asks for a tip.",{bruise:3}))]);
  add("coins","The Last Ferryman",37,"One fare left to collect.","A fisherman carries an oar miles from water. He says the river moved in the night and took his boat.",[
    choice("Point out the waterline on his boots","He follows his own wet footprints back to the river and leaves his lunch for you.",{healHp:9,item:"sea_salt"}),
    test("Lore","Name the river that runs beneath the road",result("The stones ripple. A drowned toll box floats to your feet.",{gold:1.45}),result("You name a tributary. Its jealous current washes loose change from your boots.",{loseGold:6}))]);
  add("poem","A Poem Paid in Advance",90,"I need a last line!","A flautist has promised a ballad to a bride whose groom ran away. The wedding crowd is just over the hill.",[
    choice("End with the bride taking his horse","The bride laughs so loudly you hear her from the next bend. The musician splits the tips.",{gold:.8}),
    choice("Teach him a wordless dance","Nobody asks about the groom again. You learn the steps on the walk back.",{xp:.7,healHp:6})]);
  add("toll","The Moving Tollbooth",4,"Half price for tall people!","A halfling in a bonnet wheels a painted gate across the path. Her permit is signed by the King of Snails.",[
    choice("Crawl under at snail speed","She stamps your hand HONORARY MOLLUSK and gives you the first prize for patience.",{item:"lucky_coin"}),
    test("Persuasion","Charge her for parking on your road",result("She consults the bylaws and reluctantly pays.",{gold:1}),result("She finds a clause about sarcasm and collects a fine.",{loseGold:4}))],"cart");
  add("salve","The Scar Gardener",61,"Something lovely could grow there.","A piney gardener offers to plant a seed in an old scar. Two envelopes remain in her apron.",[
    choice("Choose red poppy","For one heartbeat your scars bloom. The petals carry away the ache.",{healHp:18}),
    choice("Choose moon ivy","A silver vine climbs your arm. It drinks a little warmth and flowers into pure magic.",{bruise:3,healMp:14})]);

  // Skilled hands
  add("bells","The Bell That Rings Tomorrow",13,"Duck! No, wait, that's tomorrow.","A gnome's warning bell rings a day early. He needs a hand setting it to the present.",[
    test("Arcana","Match the chime to your heartbeat",result("The bell warns you of a falling purse. You catch it.",{gold:1.3,xp:.4}),result("You hear every mistake you will make tomorrow, all at once.",{drainMp:5})),
    choice("Stuff it with wool","The gnome pays for one blessed minute of silence.",{gold:.25})]);
  add("bees","The Queen's Procession",38,"Don't swat. She's choosing.","A beekeeper walks beneath a living crown. A second queen lands on your sleeve.",[
    test("Survival","Lead the young swarm to an empty hive",result("The new colony settles. The keeper fills two little bottles with medicinal honey.",{items:["health_potion","health_potion"]}),result("You sneeze inside the swarm. The beekeeper spends a while pulling out stings.",{bruise:6})),
    choice("Stand perfectly still","The queen accepts your sleeve as a rest stop. You learn her dance.",{xp:.35})]);
  add("bridge","A Bridge in Pieces",5,"Mind the long end!","A half-orc carries the last beam of a footbridge. On the far side of a ditch, six schoolchildren are waiting.",[
    test("Athletics","Shoulder the beam and swing it across",result("The children cross in single file. The carpenter offers a buckler cut from the offcuts.",{item:"wooden_shield",xp:.8}),result("The beam lands safely. Your foot is under it.",{bruise:5})),
    magic(2,"Float a guide rope across","They pull together. Six muddy handprints cover your coat.",{xp:.9})]);
  add("scent","The Scent of a Lie",12,"Which vial was switched?","A gnoll perfumer smells poison in a wedding shipment. One bottle smells of almonds, one of rain.",[
    test("Alchemy","Test both with a copper needle",result("The rain turns the needle black. The grateful perfumer packs a field antidote.",{item:"antidote",gold:.6}),result("The vapor makes you see double. Both perfumers apologize.",{drainMp:3,bruise:2})),
    choice("Suggest canceling the delivery","Nobody gets poisoned, but the wedding will smell of wet wool.",{xp:.4})]);
  add("tracks","The Man Behind Himself",50,"Have I passed you already?","A dusty laborer keeps meeting his own tracks coming the other way. Each print is a little deeper.",[
    test("Tracking","Find where the prints first overlap",result("Under a loose stone is a loop of enchanted wire. You cut the day free.",{item:"runed_shards",xp:.8}),result("You walk the same exhausting mile four times.",{bruise:4,drainMp:2})),
    choice("Send him backwards","He vanishes heel first, waving. A single coin rolls uphill.",{gold:.2})]);
  add("keys","The Locksmith's Funeral",28,"He wanted the key buried inside.","A derro pushes his mentor's locked coffin. Knocking from within keeps spelling out a combination.",[
    test("Lockpicking","Open the coffin",result("The old master sits up and declares you his final apprentice. The funeral was his last exam.",{gold:1,xp:1}),result("A spring dart nicks you. The voice inside says to try again next year.",{bruise:5})),
    choice("Knock back in the same rhythm","The knocking stops. A note slides out thanking you for the duet.",{xp:.5})],"cart");
  add("ink","The Fugitive Map",32,"Catch that coastline!","Blue ink pours from a mapmaker's case and draws an ocean across the road. A tiny ship is headed for your boot.",[
    test("Perception","Find the lighthouse before the ship grounds",result("You set a candle on a dot of land. The captain unloads a thimbleful of pearls.",{gold:1.4}),result("The ship sinks in your boot. A wave sweeps away a few coins.",{loseGold:8})),
    magic(3,"Freeze the ink","The map rolls itself up. A frozen drop of night remains.",{item:"shadow_essence",xp:.6})]);
  add("shoes","Shoes for a Shadow",36,"She'll hear us coming.","A shade carries a pair of velvet shoes. Her runaway shadow sleeps under a hedge, one eye open.",[
    test("Stealth","Slip the shoes onto the shadow",result("The shadow gets up and dances. Its owner gives you the practice pair.",{item:"shadow_boots"}),result("It wakes, grabs your shadow by the ankle and gives it a vicious twist.",{bruise:7})),
    choice("Whistle a lullaby","The shade hums along. Your own shadow looks rested.",{healMp:3})]);
  add("roots","The Walking Orchard",25,"My roots are itching.","An old piney limps along with an apple tree growing from his shoulder. Something is burrowing under the bark.",[
    test("Herbalism","Draw out the grub with a poultice",result("A brass beetle crawls free. The first ripe apple falls into your hands.",{healHp:14,item:"glowcap_spores"}),result("The tree shakes itself like a dog. A dozen green apples rain on your head.",{bruise:4})),
    choice("Prune the heavy branch","The lighter load helps. He gives you a dry branch for kindling.",{item:"torch"})]);
  add("duel","The Duel of Apologies",46,"I insist the fault was mine.","Two elves have spent three days apologizing for brushing sleeves. Their seconds are drawing swords.",[
    test("Intimidation","Declare both guilty of obstructing traffic",result("They scatter, leaving the duel purse with the new magistrate.",{gold:1.2}),result("They unite to sue you for discourtesy. You settle out of court.",{loseGold:9})),
    choice("Apologize for interrupting","Both bow to you instead. You quietly leave them bowing.",{xp:.5})]);

  // Wagers and strange luck
  add("dice","The Die with Seven Faces",79,"If it lands on yesterday, run.","A sleepy dice player shakes a bone cup. One face shows a tiny picture of you walking away richer.",[
    test("Luck","Roll for the pictured purse",result("The picture comes true. The little you inside the die looks furious.",{gold:2}),result("A tiny hand reaches out of the seventh face and helps itself.",{loseGold:14})),
    choice("Ask where he got the die","He tells you how to find a seventh corner in a square room.",{xp:.35})]);
  add("umbrellas","Rain for One",47,"Only one cloud left!","A brass lady offers a private rain shower under a lace parasol. Lightning crawls along the handle.",[
    test("Luck","Step into the storm",result("Each drop tastes of mint. Your wounds close and your thoughts clear.",{healHp:20,healMp:10}),result("A small but extremely accurate bolt finds your belt buckle.",{bruise:8})),
    choice("Collect a little runoff","One vial fills before the cloud drifts away.",{item:"mana_elixir"})]);
  add("cheese","The Cheese Wheel Derby",54,"Downhill rules. No brakes.","A ratfolk racer releases two wheels of cheese. The blue one has little legs. The red one is smoking.",[
    test("Luck","Back the blue wheel",result("It hurdles a rut and crosses the chalk first. You get the champion's purse.",{gold:1.7}),result("It ducks into a mousehole with your stake.",{loseGold:10})),
    choice("Volunteer as the finish line","The red wheel hits your shins. At least you get to eat it.",{bruise:3,xp:.65})]);
  add("stairs","The Staircase Peddler",34,"Up or down?","A mushroom traveler unfolds three stairs in midair. The top step opens on a starfield. The bottom smells of earth.",[
    test("Luck","Take the top step",result("A shooting star burns down to a glowing ember in your hand.",{item:"ember_staff"}),result("You fall up for several uncomfortable seconds.",{drainMp:7})),
    choice("Step down into the cellar","You find a tightly corked jar of luminous spores.",{item:"glowcap_spores"})]);
  add("mail","Postmarked Never",14,"There's a letter for you.","A courier carries a letter in your own handwriting. The seal bears tomorrow's date and a warning against opening it.",[
    test("Luck","Break the seal",result("A list of winning bets! Only the first race has yet to run.",{gold:1.8}),result("It is a bill for postage across time. The stamp collects.",{loseGold:12})),
    choice("Return it unopened","The courier offers you a job. You settle for a lesson in shortcuts.",{xp:.6})]);
  add("soap","The Bubble Menagerie",77,"Careful with the purple one.","A bald showman blows soap bubbles. Inside each, a pocket-sized animal sleeps on a pile of coins.",[
    test("Luck","Pop the purple bubble",result("A tiny dragon sneezes a handful of treasure and flies off.",{item:"jeweled_goblet"}),result("A furious miniature porcupine lands in your collar.",{bruise:6})),
    choice("Blow your own bubble","For a moment it holds a perfect copy of Oakhaven.",{healMp:4})]);
  add("moth","A Coat Full of Night",63,"Something's eating the stars.","A reader opens a coat lined with constellations. A fat moth is chewing through the northern sky.",[
    test("Luck","Catch the moth barehanded",result("It sheds a pinch of powdered night and vanishes into dawn.",{items:["shadow_essence","runed_shards"]}),result("It eats a piece of your most recently prepared spell.",{drainMp:6})),
    choice("Offer the moth a lantern","It settles in the glass. The reader pays you in small silver.",{gold:.45})]);
  add("peppers","The Pepper Pilgrimage",89,"Only the brave taste the black cob.","A minotaur roasts corn on a shovel. His hottest spice has burned a neat hole through the handle.",[
    test("Luck","Eat a whole row",result("You breathe a perfect ring of fire. The cook awards you his hottest creation.",{item:"alchemist_bomb",healHp:10}),result("You spend a long minute wishing you could take your tongue out.",{bruise:7,drainMp:2})),
    choice("Ask for plain corn","Butter, salt and a quiet seat by the fire.",{healHp:6})]);
  add("snow","Summer Snow Globe",22,"Hold it upside down.","A halfling in mittens shakes a glass globe. Inside it you see your party standing in deep snow.",[
    test("Luck","Shake it back",result("Snow falls upwards and leaves a well-packed winter camp behind.",{item:"camping_kit_uncommon"}),result("A snowdrift falls out of your hood and buries your coin purse.",{loseGold:11})),
    choice("Warm the glass","The little figures wave. You feel their fire in your hands.",{healHp:4,healMp:3})]);
  add("buttons","The Button Oracle",19,"A button knows where its owner went.","A ravenfolk seer has sorted a hundred lost buttons by fate. One brass button keeps hopping toward you.",[
    test("Luck","Sew it onto your cuff",result("The button leads you to a forgotten officer's stash.",{item:"steel_shield"}),result("Every seam in your purse comes undone at once.",{loseGold:15})),
    choice("Trade it for a wooden one","It clicks twice when danger is near. The seer teaches you what to listen for.",{xp:.55})]);

  // Puzzles with clues in the scene
  add("liars","A Liar in the Choir",15,"One singer took the silver.","A choirmaster says exactly one singer lies. Ada says Ben stole it. Ben says Ada is lying. Cy says Ben is innocent. Whose pockets should you search?",[
    choice("Accuse Ada","Cy stops you. Knowing Ben is innocent only rules him out. The culprit slips away.",{}),
    choice("Accuse Ben","That makes both Ben and Cy liars. The choir boos.",{drainMp:2}),
    choice("Ask to search Ada and Cy","The two remaining suspects empty their pockets. The silver is sewn into Cy's glove.",{gold:.9,xp:.65})]);
  add("lanterns","Three Lanterns at Noon",20,"Which light belongs to a ghost?","A shadow fey carries three lit lamps. Red casts two shadows. Blue casts one. Green casts none. Her ghost has stolen a flame but cannot cast a shadow.",[
    choice("Snuff the red lamp","Two trapped shadows escape and trip you.",{bruise:3}),
    choice("Snuff the blue lamp","A very ordinary wick goes out. The fey sighs.",{}),
    choice("Snuff the green lamp","A pale guest bows and disappears. You keep a little of its light.",{healMp:9,xp:.7})]);
  add("password","The Gate with No Wall",29,"Six calls for three. Twelve calls for six.","A drow carries a talking door on his back. Six calls for three, twelve calls for six, and ten calls for three. The door whispers EIGHT.",[
    choice("Answer four","The knocker raps your knuckles.",{bruise:2}),
    choice("Answer five","The door opens onto a treasury just long enough for a handful of coins.",{gold:1.1}),
    choice("Answer eight","The door repeats itself until you leave.",{})]);
  add("rope","The Rope Maker's Hour",33,"Can you time half an hour?","A ferryman has a rope that burns end to end in an hour, unevenly. His soup needs exactly half an hour.",[
    choice("Cut the rope in half","One half is tarred. By the time it burns the soup is pitch.",{}),
    choice("Light both ends at once","The flames meet as the last bean softens. You share the pot.",{healHp:13,xp:.6})]);
  add("echo","The Silent Auction",17,"The loudest bid loses.","A kobold holds up a sealed egg. A sign says the winner must offer something that breaks the instant it is named.",[
    choice("Say silence","Exactly. You broke it. The kobold hands you the runner-up ribbon.",{xp:.2}),
    choice("Say nothing","The egg cracks in the quiet. A little lizard drops a bright stone into your palm.",{item:"runed_shards",gold:.5}),
    choice("Offer the egg","It already belongs to him. He seems impressed by your nerve.",{})]);
  add("prints","The Wolf That Walked Backwards",55,"The tracks go east. The sheep went west.","A raven shows you paw prints pointing east. The claws are carved identically in every print. Between them are tufts of wool and a heel mark.",[
    choice("Hunt the wolf eastward","The tracks end at a wooden stamp. A thorn catches you on the way back.",{bruise:4}),
    choice("Follow the heel marks west","A rustler abandons the flock. The shepherd pays by the head.",{gold:1.25,xp:.45})]);
  add("twins","The Mirror Twins",40,"Which one is the reflection?","Two identical halflings offer you an apple. The one on the left blinks first. The other copies every movement a heartbeat later. The real one wants his mirror back.",[
    choice("Give it to the left twin","His double folds into the glass. He offers you the first apple of harvest.",{healHp:12,healMp:5}),
    choice("Give it to the right twin","The glass swallows your reflection too. You feel strangely hollow.",{drainMp:4})]);
  add("weights","A Pound of Feathers",18,"Something is wrong with my scales.","A porter weighs a sealed pound of feathers against a sealed pound of lead. The feathers sink. When she empties both pans, the left still sinks.",[
    choice("Search the feather sack","The seam splits. Feathers follow you for a mile.",{}),
    choice("Look beneath the left pan","You find a smuggler's magnet and a pouch of iron filings.",{item:"iron_ore",xp:.85})]);
  add("clock","The Clock at the Crossroads",70,"It loses an hour every hour.","A brass clock has stopped at four. Its maker promises a prize if you can say how often the twelve-hour dial tells the right time in a full day.",[
    choice("Never","The clock points at the sun as it strikes four. The maker raises an eyebrow.",{}),
    choice("Twice","At dawn's edge and in the afternoon it is briefly perfect. Its maker gives you a winding key.",{item:"runed_shards",xp:.65}),
    choice("Once","You forgot the other four. The maker gives you half credit.",{xp:.25})]);
  add("boat","The Fox and the Ferry",23,"I can take only one across first.","An alseid leads a fox, a goose and a sack of grain toward the river. Left alone, fox eats goose and goose eats grain. Which goes first?",[
    choice("Take the fox","The goose makes short work of the grain. You pay for a refill.",{loseGold:5}),
    choice("Take the grain","The fox lunges. You save the goose at the expense of a sleeve.",{bruise:3}),
    choice("Take the goose","The fox has no taste for grain. The ferryman slips you a silver token.",{item:"silver_signet",xp:.5})]);

  // Creatures and dangerous company
  add("boar","The Boar in the Bridal Veil","wildshape/boar","A lace veil is barreling down the road.","A wild boar has its tusks caught in a wedding veil. A gold brooch pins the fabric across its eyes.",[
    test("Stealth","Unpin the brooch without waking its temper",result("The boar trots off. The bride lets you keep the brooch money.",{gold:1.3}),fight("Blinded Boar",["wildshape/boar"],"A twig snaps. The boar wheels and lowers its tusks.")),
    choice("Toss a branch into the hedge","The boar follows the sound. You untangle a strip of lace from the thorns.",{xp:.3})]);
  add("hound","The Hound with Two Collars","wildshape/wolf","A gray hound drags a broken chain.","A silver collar reads FRIEND. An iron collar reads HUNGER. The hound scratches at the silver clasp as two lean shapes circle behind it.",[
    choice("Remove the iron collar","The hound grows calm. It noses a buried supply kit out of the ditch.",{item:"camping_kit_common"}),
    duel("Remove the silver collar","The Hungry Pack",["wildshape/wolf","wildshape/wolf_alt","wildshape/dire_wolf"],"The last trace of training leaves its eyes. The pack closes around you.")]);
  add("brood","The Spider's Dowry","wildshape/spider","A silk parcel rolls between eight feet.","A giant spider escorts a parcel tied in a sailor's knot. A finger pokes through the silk and taps for help.",[
    magic(4,"Put the spider to sleep and cut the silk","The sailor breathes again. He gives you a sea coat still wet with spray.",{item:"sea_coat"}),
    duel("Cut the web with your blade","The Silk Bride",["wildshape/spider"],"The sailor scrambles clear. The spider drops between you and the road.")]);
  add("stag","The Stag of the Empty Chapel","wildshape/stag","A bell swings from a white stag's antlers.","There is no clapper in the bell. Yet every step rings out, and every ring brings a second set of hoofbeats closer.",[
    test("Lore","Recite the burial verse",result("The second set of tracks stops. A soft light knits your wounds.",{healHp:20,healMp:6}),result("You recite the wedding verse instead. A ghost proposes and takes your ring money.",{loseGold:10})),
    choice("Walk beside it without speaking","For a little while, nothing hurts.",{healHp:8})]);
  add("crown","The Badger King","wildshape/badger","A crowned badger demands the right of way.","A brass crown sits crookedly on a badger's head. Two smaller badgers hold a red string across the road.",[
    choice("Bow deeply","His Majesty grants you mining rights to a very small hole.",{items:["iron_ore","iron_ore"]}),
    duel("Challenge the king for the crossing","Royal Burrow Guard",["wildshape/badger","wildshape/badger_alt"],"The herald bites through the ribbon. The royal guard takes your challenge personally.")]);
  add("venom","The Snake Charmer's Apprentice","wildshape/viper","A viper carries a flute in its mouth.","A tiny voice inside the flute says the last lesson went terribly wrong. It begs you to play the tune backwards.",[
    test("Arcana","Reverse the enchantment",result("The viper turns into an embarrassed apprentice. His teacher sends an antidote.",{item:"antidote",xp:1}),fight("Glass Vipers",["wildshape/viper","wildshape/viper_alt"],"The wrong note splits the snake in two. Both halves have fangs.")),
    choice("Stop up the flute","The voice quiets. The snake slithers off toward the music school.",{xp:.25})]);
  add("hawk","The Hawk's Black Ribbon","wildshape/hawk","A hawk circles lower with every pass.","A black ribbon holds a military dispatch to its leg. The wax is fresh. A crossbow glints above the verge.",[
    test("Perception","Find the sniper before landing the bird",result("Your warning sends the assassin running. The hawk drops a captain's reward.",{gold:1.5}),fight("Hired Bowmen",["human_ranger","elf_ranger"],"A bolt splits the dispatch. Two bowmen scramble out of cover.")),
    choice("Wave the hawk away","The dispatch flies clear. A bolt grazes your arm.",{bruise:3,xp:.65})]);
  add("croc","The Crocodile Locksmith","wildshape/crocodile","Something green is wearing a treasure chest.","A crocodile waddles past with a locked coffer chained to its back. A little key hangs between its teeth.",[
    test("Lockpicking","Bypass the lock from behind",result("You lift a parcel of coins and free the crocodile from its chains.",{gold:1.7,xp:.5}),fight("The Vault Keeper",["wildshape/crocodile"],"A tiny alarm rings inside the lock. The crocodile knows that sound.")),
    choice("Snap the rusty chain and stand clear","The chest tumbles into the ditch. One loose coin remains.",{gold:.15})]);
  add("fox","The Fox Who Stole Winter","wildshape/fox","A red tail leaves frost on the road.","The fox is carrying a snowball in midsummer. A tiny village is frozen inside it. Smoke still rises from the chimneys.",[
    magic(5,"Thaw the village one roof at a time","A hundred little windows light up. A gift tumbles from the village forge.",{item:"fine_steel_blade"}),
    test("Survival","Carry the snowball to higher ground",result("The fox leads you to a cache of mountain supplies.",{item:"camping_kit_uncommon",xp:.7}),result("The snowball survives. Your fingers go numb.",{bruise:5}))]);
  add("wake","The Empty Hearse",27,"The driver is dead. The passenger is singing.","A courteous skeleton draws up in a black carriage. Someone inside is singing a nursery rhyme you remember from home. The driver asks you to finish it.",[
    test("Luck","Sing the verse you remember",result("The passenger laughs in a familiar voice. A childhood keepsake rolls beneath the door.",{item:"ring_vitality"}),fight("The Unquiet Passengers",[72,63],"You sing the wrong ending. Two shadows step down from the carriage.")),
    choice("Ask the driver for his own song","He sings about the orchard where he grew up. By the end you are both crying.",{healMp:6,xp:.45})],"noble_carriage");

  function pick(seen,scaleStats){
    const fresh=list.filter(story=>!seen.includes(story.id));
    const pool=fresh.length?fresh:list.filter(story=>story.id!==seen[seen.length-1]);
    return entry(pool[Math.floor(Math.random()*pool.length)],scaleStats);
  }
  function entry(story,scaleStats){
    return {id:story.id,kind:"discovery",livingMode:"road_merchant",roadRole:"story",dynamicRoad:true,
      merchantName:story.title,merchantImg:story.img,propType:story.cart||"foot",
      title:story.title,subtitle:story.call,discoverLine:story.call,barks:[story.call],
      hoverLabel:story.title+" - Investigate",
      build:(lv,zone)=>build(story,scaleStats(lv,"medium"),zone)};
  }
  function remember(hero,id){
    const seen=hero.metRoadTravelers ||= [];
    if(seen.length>=list.length)seen.length=0;
    if(!seen.includes(id))seen.push(id);
  }
  O.RoadStories={list,pick,remember,entry};
})(window);
