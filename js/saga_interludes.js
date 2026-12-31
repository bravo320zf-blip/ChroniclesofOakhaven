// Indexes follow the shared chronicle. Each intervention has an immediate
// consequence and a later line performed by the returning cast.
(function(O){
  const scenes={};
  function scene(index,blocking,cast,prompt,a,b){
    const colors=[["#93ce93","#df9e54"],["#7fd7dc","#edb674"],["#cc9ced","#9acbee"]];
    scenes[index]={blocking,cast,colors:colors[Math.floor(index/10)],prompt,actions:[a,b]};
  }
  scene(1,"rescue",["Ada","Pruner"],"A root tightens around Oren’s boot. A pruner lunges with shears as Ada dives for a spoon bearing her mother’s face.",
    ["Wedge the shears","The blades close on your belt buckle. Oren slips a finger between iron and bark and draws out a grain of wheat.","Lin breaks a black loaf. In its heart lies a brass buckle with a fresh green shoot through the tongue."],
    ["Save the spoon","You scoop it out of the mud. Ada rubs the face clean and finds a second name carved under the chin.","Ada taps the oven wall with the spoon. The name under its chin rises through the soot."]);
  scene(2,"rescue",["Pel","Miller"],"The wheel bucks. Pel’s apron winds around the axle while the miller scrambles for a brake buried under flour.",
    ["Cut the apron","Pel tumbles into a sack. You bind his wrist with the strip that bears his shift number.","A boy at the levy gate wears Pel’s strip. He tells the clerk his father has already paid in hours."],
    ["Open the sluice","The water rushes past the paddles. In the sudden quiet you hear a clerk counting behind the wall.","The voice at the levy desk counts in the same odd rhythm. You catch the clerk skipping thirteen."]);
  scene(3,"chase",["Groom","Ferry hand"],"The wedding ring sprouts fins. The groom vaults the rail after it. A ferry hand snatches up a net full of clay teeth.",
    ["Net the ring","The ring slips through, leaving a scale as thin as a fingernail. Kes sews it inside her cuff.","At Ada’s washing line the scale turns green. Kes lays her cuff against the shirt and a missing island appears."],
    ["Pull him aboard","He coughs a school bell’s worth of water onto the deck. A child’s initials show through his wet collar.","Ada knows the initials on the groom’s collar. She gives you the schoolmaster’s shirt to compare."]);
  scene(4,"ambush",["Lyra","Warden"],"A Warden who offered safe passage kicks the chock away. The runaway wheel carries Lyra’s voice toward a gap in the bridge.",
    ["Jam the spokes","Your staff splinters. For one turn of the wheel you hear Lyra knock three times underneath the stones.","Three knocks rise under the Bogsend causeway. Marta answers with the heel of her bread hook."],
    ["Follow the Warden","He drops a wax pass into the gutter. Its ninth arch is stamped upside down.","Marta turns the summons over. The inverted arch on your pass fits the seal like a key."]);
  scene(5,"chase",["Apprentice","Magistrate"],"The magistrate tosses gold on the counter. His apprentice bolts through the crowd with the only loaf still showing a name.",
    ["Break the loaf","You pass the pieces down the queue. Each stranger reads one letter aloud until the whole street knows the name.","At the water’s edge the bread queue forms again. One voice at a time, they read the name on the last page."],
    ["Mark the gold","You score a cross on the top coin. The apprentice palms it and winks at you as he runs.","A crossed coin spins beside Mile’s marble. The apprentice has come to testify."]);
  scene(6,"ambush",["Child","Collector"],"The collector’s men close both gates. A child caught between two torches is about to be sold her own shadow twice.",
    ["Douse a torch","One shadow vanishes. The other gives you an extravagant bow and ducks through the bars.","A small shadow bows beneath the patrol boat. Its fingers point out a loose board."],
    ["Call the witnesses","You make the collector count aloud. A retired guard steps forward and finishes the tally from memory.","The retired guard recognizes the patrol boat and calls its crew by their childhood names. One lowers a rope."]);
  scene(7,"chase",["Kes","Schoolmaster"],"The schoolmaster cuts Ada’s washing line. Kes races after a green shirt while a bundle of wet registers slides into the drain.",
    ["Catch the line","You twist the rope around a post. Seeds patter from the seams into Kes’s straw hat.","Kes shakes her hat over the floating road. Green shoots trace the old boundary."],
    ["Fish out the books","The ink comes away on your sleeve. Ada holds it to a mirror and reads a list of numbered children.","Mile reads the number on your sleeve backward. “That was me. Can I cross it out?”"]);
  scene(8,"rescue",["Diver","Cart driver"],"The causeway caves in under a loaded cart. A diver’s hand breaks the surface beside a wheel still turning in the peat.",
    ["Reach for the hand","The diver locks wrists with you and kicks free. Survey ink stains your palm.","The diver puts a blue palm beside yours on the map. Together the marks make a tiny bridge."],
    ["Free the pony","You cut the traces. The pony swims for a strip of dry road that rocks under its hooves.","Mile whistles. The pony finds the road again, even under a foot of harbor water."]);
  scene(9,"finale",["Kes","Patrol chief","Marta"],"The patrol chief tears the last sheet from the survey. Kes steps onto the drifting mile as Marta swings the boat across its path.",
    ["Board with Kes","You catch Kes by the elbow. She catches you by the collar. The two of you land laughing on the wrong side of the law.","Kes draws two muddy boot prints in the margin. The clerk leaves them there when he binds the map."],
    ["Turn the boat","You lean on Marta’s pole. The bow swings wide and the page lands face up against the hull.","Marta hangs the salt-stiff page above her door. Children stop there to practice reading their own names."]);
  scene(11,"rescue",["Bride","Clockmaker"],"The hour hand slips. The bride ages a winter with every step while the clockmaker claws at the bell rope.",
    ["Hold the veil","You pin the lace to the yellow door. A little fist knocks against your knuckles from the other side.","At the deep forge the same small fist knocks through the mold. The forewoman orders a pause."],
    ["Slow the clock","You lean your weight against the pendulum. The clockmaker saves one brass tooth in his cheek.","The forewoman fits the clock tooth into a casting. For a heartbeat both shifts strike together."]);
  scene(12,"rescue",["Net maker","Bell keeper"],"The rescue net draws tight around a swan. A woman’s shadow thrashes in the knots and every bell on the loch starts to ring.",
    ["Lift the wing","The swan tears a feather loose. Fen tucks it through your belt and asks you to take it somewhere dry.","The cook dips Fen’s feather in gravy. Four hundred unseen hands salute the ridiculous pen."],
    ["Muffle the bells","You wind a scarf through the clappers. In the quiet a woman whispers the number of a room.","The cook knows the number from the loch. She opens a cupboard and takes down one extra plate."]);
  scene(13,"rescue",["Hedd’s scout","Shepherd"],"A soldier slips from the flock. A scout levels a pike while a shepherd tries to stretch a blanket across the reeds.",
    ["Spread the blanket","A pair of empty boots lands neatly in the middle. The left one is stuffed with letters.","Vel empties the left boot onto the printing bench. Every envelope is addressed to a tree."],
    ["Lower the pike","You turn the blade aside. A goose drops a chain of beads over the shaft and climbs back into the wind.","The answering tree threads a fresh leaf between every two beads. Vel reads the spaces first."]);
  scene(14,"ambush",["First father","Second father"],"Two men call Tom their son. One reaches for the boy while a stair of knives folds shut between them.",
    ["Bridge the blades","You lay a shield across the gap. Both men step on it with the same foot. Two identical scars score the rim.","Orris sets the shield against a hanging hull. The twin scars match the marks of a shipwright’s compass."],
    ["Give Tom the coat","Tom stretches the sleeves between the men. Each takes a cuff. For a moment all three can breathe.","Orris hoists Tom’s coat like a signal flag. Two answering pennants unfurl in the orchard."]);
  scene(15,"ambush",["Molder","Echo"],"A molder sells the night crew’s signal to the overseer. The gate drops and the answering shift is trapped beside a running pour.",
    ["Signal with tongs","Three sharp strikes bring three replies. The echoes slip through the gate in the space between blows.","Three taps sound under the card table. Rill lifts her hands to show you she isn’t playing."],
    ["Divert the pour","Hot iron fills the paymaster’s tray. It cools into a single coin with two heads.","The flatfish flips your double-headed coin, studies both faces and deals the echoes a hand."]);
  scene(16,"rescue",["Tom","Watchman"],"Hands burst from the cupboard. A watchman raises his axe as Tom pushes through with a letter pressed against his chest.",
    ["Catch the axe","You catch the haft. An unseen hand draws a little anchor in the flour on your sleeve.","The flour anchor glows in the spray. An invisible crew takes up the slack along the shore."],
    ["Give Tom the floor","You lift him onto a chair. He manages one word before the room begins to sing it back.","Tom stands on a barrel by the sea. Four hundred voices give him his opening note."]);
  scene(17,"chase",["Post rider","Typesetter"],"A gust scatters a grandmother’s unfinished reply. A rider runs off with the first line while the last catches fire.",
    ["Chase the rider","The rider gives up a leaf. It begins, “My dear sea, I owe you an apology.”","Rill reads the apology aloud. The sea sends a curl of foam across the table to blot the ink."],
    ["Save the last line","You smother the flame. The scorched leaf ends, “Come home when the kettle sings.”","A kettle whistles behind the bar. The tide crosses the threshold like a guest who knows the house."]);
  scene(18,"rescue",["Grafting boy","Shipwright"],"The hull splits along a painted cross. A boy hangs from the graft as the shipwright starts cutting the fruit loose.",
    ["Haul him up","The boy hands you a warm splinter. It beats against your thumb all the way down the ladder.","Your splinter beats in time with the shore. The flatfish quietly returns your stake."],
    ["Brace the trunk","You shoulder a spar under the split. A little ship sails straight out of the bark into your pocket.","The little ship sails around the legs of the card table. A sailor on deck waves a matchstick."]);
  scene(19,"finale",["Tom","Silk","Fen"],"The third card lands. A wave takes the tavern wall and the drum rolls toward the surf. Tom and Silk reach it together.",
    ["Lift the drum","It takes three pairs of hands. Under the rim you find a pulse that quickens when you say Rill’s name.","Rill teaches you the beat with two fingers against your wrist. You can find the shore in the dark now."],
    ["Play the last card","You turn it over in the foam. The painted shore is crowded with people holding their breath.","One by one the painted figures breathe out. Far inland, windows mist over with salt."]);
  scene(21,"chase",["Candle seller","Birthday boy"],"A customer blows out a candle. The same boy runs past the stall for the seventh time. The seller reaches for a fresh wick.",
    ["Run beside him","You keep pace until he remembers the breath before the wish. “I wanted a clock that could go wrong.”","Iven hears the boy’s wish. He misses a beat on purpose and the whole court starts laughing."],
    ["Pinch the wick","A drop of wax hardens around your thumb. There are seven tiny dates pressed into it.","Iven’s brass hand turns your thumbprint toward the jury. The seven dates are in its own handwriting."]);
  scene(22,"rescue",["Tailor’s son","Ice cutter"],"A silver pin springs out of winter. A baby cries under the cloth while an ice cutter races to close the seam.",
    ["Warm the seam","A tiny hand closes over your finger. You come away with a bright red thread.","Lin pulls the red thread through the oven door. On the other side someone ties a knot."],
    ["Mark the opening","You push a black button through the snow. On its underside a warm street reflects the sky.","You hold the button up to the oven. The reflection shows which chimney leads back to Emberton."]);
  scene(23,"ambush",["Caretaker","Key thief"],"The caretaker slips a ring of keys to a masked buyer. A voice from the chimney calls out the number of Lin’s childhood room.",
    ["Follow the buyer","The mask falls away at the stair. Under it is a face you’ve seen on an unclaimed school photograph.","Ada lays the photograph on the register. A child on the far side of the fire points straight at the buyer."],
    ["Answer the chimney","You call back the number. A little key drops into the ash with a laundry mark on its bow.","Ada recognizes the laundry mark. She unlocks the drawer where she keeps the names that survived the fire."]);
  scene(24,"ambush",["Woodcutter","Observer"],"An observer cuts the rope holding the trunk. Blue rings roll downhill toward Vel’s readers. A brass figure writes frantically inside one.",
    ["Turn the rolling log","You drive a wedge under the bark. The rings stop turning, except for one that shows three piers at high tide.","The ring shows all three piers touching. When you hold it up, the ferryman waits one more minute."],
    ["Read the moving hand","You copy the last sum before the other hand erases it. An hour has been charged to someone yet to be born.","The ferryman sees the sum on your palm. He crosses a future passenger off the list of debtors."]);
  scene(25,"ambush",["Usher","Apprentice"],"The brass hand points at Iven. An usher sweeps the testimony into a brazier while an apprentice scrambles under the jury bench.",
    ["Rescue the testimony","The ink boils up through the page. A small brass fingerprint remains in the corner.","At the ninth place a brass finger presses the print. The handwriting returns for one last reading."],
    ["Shelter the apprentice","Under your cloak the apprentice winds a clock small enough to hide in a walnut.","The walnut clock strikes supper. For the first time all evening Iven stops counting."]);
  scene(26,"rescue",["Torin","Red courier"],"The oven arch cracks around a courier’s shoulders. Torin braces the lintel as a gust of sparks sets the smoke bill alight.",
    ["Drag her through","She tumbles onto the flour sacks and saves a jar of coals between her knees.","The courier brings her jar to supper. Bread browns on both sides of the hearth."],
    ["Read the burning seal","Torin calls out the letters as you scrape away the ash. The drake’s foot belongs to a public bakery.","The baker from the red street stamps a drake’s foot into the last loaf and gives you the heel."]);
  scene(27,"ambush",["Ada","Executor"],"An executor kicks in the laundry door. Behind Ada, two versions of the same woman reach for the same scorched page.",
    ["Hold the doorway","You bar the frame with a washboard. The women use the time to introduce themselves.","Two women with the same name bring two different pies. Ada insists you try both."],
    ["Divide the page","You split the charred binding. A second sheet peels free, carrying the pressure of the first signature.","Ada sets the two sheets against the lamp. The signatures line up except for a flourish shaped like a bird."]);
  scene(28,"rescue",["Ferryman","Deck boy"],"Three piers grind together. The deck boy drops the wedding cup. The ferryman steps onto a plank that’s already underwater.",
    ["Catch the cup","You catch it by the stem. A borrowed hour rattles inside like a loose tooth.","Kes tips the borrowed hour into the soup. Everyone gets another spoonful before the knock."],
    ["Steady the ferryman","His hand is light as paper. He gives you a wet ticket with no destination.","The ferryman takes the wet ticket at the door. On the blank line he writes “Home.”"]);
  scene(29,"finale",["Lin","Tuesday","Mile"],"Seven seals crack at once. Wind scatters the place cards. Someone knocks, and the last chair slides away from the table.",
    ["Open the door","A traveler stands outside holding a bowl with both hands. Behind them stretches a road you know by the sound of its stones.","The traveler washes the bowl, dries it on a sleeve and sets it by the door for whoever knocks tomorrow."],
    ["Pull up the stool","You put Kes’s stool at the open place. All three legs touch the floor. She puts a hand on your shoulder.","You sit down. For once somebody else fetches the bread, and the story gets told with you in the room."]);
  O.SagaInterludes=scenes;
})(window.OAKHAVEN);
