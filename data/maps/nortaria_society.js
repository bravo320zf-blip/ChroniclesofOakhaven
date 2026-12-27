// Keep the names and commissions here in step with The Eighth Bell.
(function(O){
  "use strict";
  const houses=[
    ["trade","Merchants’ Consortium","Talla Brassweight","oakhaven_village","halfling_bard","hand","brasshaven",
      "A fair measure, even in a famine.","Pip Cogsworth thinks the foundry at Brasshaven can cut a weight that rings when a dishonest hand hollows it. Bring me his answer.",
      "Publish the weights in every market","Keep the master weight in the countinghouse","care","profit"],
    ["watch","King’s Wardens","Marshal Elian Voss","crown_reach","human_paladin","hand","bandit_citadel",
      "No gate closes on the frightened.","Captain Mireille needs witnesses from Ravencrest. A sworn account of the bandits’ citadel will do more than a sack of heads.",
      "Testify at an open hearing","Seal the names to protect the witnesses","duty","care"],
    ["hand","Black Hand","Silk-of-Salt","greyhaven_port","catfolk_rogue","watch","saltfang",
      "There is a price for a locked door. Sometimes the price is a life.","Vex knows the cove at Saltfang. Learn who runs its boats. My people have kin on both sides of the customs chain.",
      "Hide the boatmen’s names","Sell a copy to the harbor guild","freedom","profit"],
    ["green","Verdant Circle","Orris Reed","sylvanor","alseid_druid","ash","gloomfen",
      "A marsh has a memory longer than ours.","Marta wrote of a witch in Gloomfen. Find what is fouling the roots before the cutters drain another pool.",
      "Give the marsh time to heal","Harvest a sample for the healers","care","lore"],
    ["star","Arcane Collegium","Iven Nine","aetheris","gearforged_arcanist","ash","crimson_spire",
      "If a star moves, I want two witnesses.","Aldous brought us a page from Vaelen’s Crimson Spire. I need someone who has seen the tower from inside.",
      "Copy the findings for apprentices","Trust the original to the keepers","lore","duty"],
    ["ash","Ashen Covenant","Mother Cinder","blackwater","dhampir_cleric","star","st_jude",
      "A grave is a house with the door shut.","Selene fears the catacombs of St. Jude. Hear what the plague left behind. The dead are owed a little privacy.",
      "Read the lost names at dusk","Leave the dead in silence","lore","care"],
    ["blade","Free Blades","Hedd Flint","ironhammer_citadel","dwarf_warrior","trade","wyrm_ridge",
      "Ask what the job costs the last person in line.","Torin hunts a drake at Wyrm Ridge. Learn the cost of that hunt before we sign another mountain escort.",
      "Pay the widows first","Pay the scouts their promised hazard money","care","valor"]
  ].map(([id,name,leader,home,art,rival,quest,motto,pitch,a,b,x,y])=>
    ({id,name,leader,home,art:"images/tokens/"+art+".png",rival,quest,motto,pitch,options:[[a,x],[b,y]]}));
  const events=[
    ["The split granary","trade",12,"A wet beam has given way. The millers are drying grain on every doorstep.","Hire a dry barn","Auction the dry grain","Tinkering","Build a lifting frame","The mill turns again. Flour dust hangs in the air."],
    ["The red cordon","watch",16,"A toll gang has strung a red cord across the road. The watch needs a relief crew.","Pay the night watch","Buy a private pass","Intimidation","Run the gang off","The children have made skipping ropes out of the cord."],
    ["A fever in the wells","ash",14,"The well rope smells of iron. Families are boiling snow and rainwater.","Bring clean water","Corner the clean water trade","Herbalism","Treat the well","Fresh buckets stand beside each door."],
    ["The lantern fair","hand",-8,"Lamplighters hang colored glass above the square. A customs officer threatens to close the fair.","Sponsor a free supper","Sell forged stall permits","Persuasion","Win the vendors a charter","The fair stays open. Music carries over the rooftops."],
    ["Wild hives","green",9,"A queen swarm has settled on a caravan. The horses refuse to move.","Hire a beekeeper","Strip the comb for sale","Survival","Move the queen","Bee boxes now line the orchard walls."],
    ["A rain of blue glass","star",11,"Star shards lie sharp as fishhooks in the cart ruts. An apprentice is collecting them with tongs.","Supply leather gloves","Sell the brightest fragments","Alchemy","Draw the shards together","The glaziers have made a blue window for the school."],
    ["The broken winch","blade",15,"An ore cart hangs above the road by a single cable. The crew can hear the strands breaking.","Buy a replacement cable","Charge travelers for a detour","Athletics","Brace the wheel","The cart is down. The foreman buys the first round."],
    ["A convoy of exiles","watch",10,"Whole families are sleeping in the wagons. A clerk has run out of blankets and patience.","Open the guildhall","Charge rent for a corner","Persuasion","Find beds with local families","Paper birds folded by the children hang in the hall."],
    ["The silver run","trade",-10,"The river is thick with silver fish. The ferry hands need salt before the catch spoils.","Fill the smokehouses","Ship the entire catch away","Survival","Rig drying racks","The ferry returns with a winter’s provisions."],
    ["Night of borrowed voices","ash",13,"The bell keeps ringing in the voices of missing sailors. No porter will work past dusk.","Light the vigil lamps","Sell seats at the haunting","Lore","Answer the sailors by name","At dusk the bell sounds once, in its own voice."]
  ].map(([title,house,price,text,help,exploit,skill,expert,after])=>({title,house,price,text,help,exploit,skill,expert,after}));
  const traits={
    Boisterous:["valor","profit","The last company I sang for died holding a pass. I still know every verse. What should I sing tonight?","Sing their names. I’ll take the refrain.","Keep the camp quiet.","Win three battles with me","battle",3,"That last verse used to end with me alone. Now it needs another line."],
    Stoic:["duty","freedom","I left my post once to carry a wounded boy home. Do you want that in my record?","Write down why you went.","Leave the page blank.","Finish two quests together","quest",2,"I sent the record home. The boy signed it too."],
    Scholarly:["lore","valor","I carry a book of corrections to my old tutor’s maps. Would you trust my pencil over his ink?","Show me the first error.","The maps have served us well.","Help two communities","aid",2,"Two new marks on the map. Both places the old man called empty."],
    Witty:["freedom","duty","I mocked a duke and lost my place at court. Want to hear the line that did it?","Only if you do his voice.","We might need that duke.","See two different settlements together","visit",2,"Two audiences and no arrest. The duke would be disappointed."],
    Devout:["duty","profit","There’s one candle left for the road shrine. Who do we light it for?","Someone who has no one left to ask.","Our share of tomorrow’s gold.","Help two communities","aid",2,"Someone lit two candles for us. I watched them burn to the sockets."],
    Mercenary:["profit","care","My old captain called our pay a gift. What will you call it?","A debt we owe you.","A chance to do some good.","Win four battles with me","battle",4,"Count it twice. I put my last share toward the company’s next meal."],
    Kindhearted:["care","profit","I remember the faces of people we pass by. Can we afford to stop for them?","We’ll make room.","Only for a paying job.","Help two communities","aid",2,"I remember these faces too. They were smiling when we left."],
    Restless:["freedom","duty","My mother stitched a little door into the heel of each boot. Where should they take us?","To the road we haven’t taken.","Back to the same warm bed.","See three different settlements together","visit",3,"Three towns’ dust in the seams. I think I finally understand what she meant."]
  };
  for(const [key,[like,dislike,question,yes,no,goal,kind,count,ending]] of Object.entries(traits)){
    traits[key]={like,dislike,question,replies:[yes,no],goal,kind,count,ending};
  }
  O.SocietyData={houses,events,traits};
})(window.OAKHAVEN);
