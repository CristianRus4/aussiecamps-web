import { article, section } from "@/lib/can-i/helpers";

export const faq = [
  ["How do I keep snakes away from my tent?", "Take away what brings them in. Pitch on open, short ground away from long grass, logs, rock piles, woodpiles and the water's edge, keep food and rubbish sealed in the vehicle so rats and mice stay away, keep your gear off the ground where you can and zip the tent behind you."],
  ["Are snakes active at night?", "Some are. Tasmania's environment department says tiger snakes and lowland copperheads can be active on warm nights, and that most mainland species are at least partly nocturnal. Wear closed shoes and carry a torch whenever you walk around camp after dark."],
  ["What should I do if a snake bites me while I am camping alone?", "Call Triple Zero (000), or 112 if 000 will not connect on a mobile, then bandage the bite and the whole limb as well as you can and keep still until help arrives. The resuscitation guideline says that if help cannot come to you, you should press on the bite if possible, not splint the limb, and move to get help."],
  ["Should I wash or suck a snake bite?", "No. Do not wash, cut or suck the bite, and do not use a tourniquet. Venom left on the skin or clothing can help identify the snake."],
  ["How long do snake bite symptoms take to appear?", "It varies. St John Ambulance Australia says symptoms may not appear for an hour or more, and the Australian and New Zealand Committee on Resuscitation says collapse can happen within 10 to 60 minutes. Treat every suspected bite as an emergency straight away."],
  ["Should I kill a snake at my campsite?", "No. Back away and let it leave. Many Australian snakes are protected, and Queensland says most bites happen when people try to capture or kill them."],
] as const;

export default article({
  slug: "snakes-camping-australia", publishAt: "2027-01-23",
  title: "Snakes and Camping in Australia: Bite First Aid and Camp Habits (2027)",
  description: "How to keep snakes away from your tent, what to do if one turns up, and snake bite first aid: call 000, keep still and bandage the whole limb. What to pack.",
  category: "Rules & safety", region: "Australia",
  places: ["Tents and campsites", "Bushwalking tracks", "Creeks and waterholes", "Snake bite first aid"],
  imageAlt: "A young red-bellied black snake raising its head from green grass and flicking its forked tongue",
  intro: "You can camp safely in snake country: leave every snake alone, wear closed shoes and use a torch after dark, keep a tidy camp, and carry the bandages to treat a bite. Australia has some of the world's most venomous snakes, but Healthdirect puts deaths at one to four a year, and Queensland says most bites happen when people try to capture or kill a snake. If someone is bitten, call Triple Zero (000), keep them still and bandage the limb.",
  related: ["is-camping-in-australia-dangerous", "camping-without-phone-signal", "camping-packing-list-australia", "wildlife-encounters-campervan-australia", "choosing-campsite-australia", "camping-with-dogs-australia"],
  sections: [
    section("When snakes are about", ["Expect snakes from spring to autumn, and do not assume they sleep when you do. Queensland says snakes become active as the months warm up, particularly around September, which is their breeding and feeding season. Tasmania gives October to March as the months when its three species are mostly active, and NSW National Parks says you will mainly come across them in spring and summer. Cool weather slows them, but it does not put them out of reach, so look before you lift a log or a sheet of iron at any time of year.", "Snakes warm themselves on rocks, in the sun and in the open strip of a walking track, which is where many campers meet one. On hot days they look for shade or water. Tasmania says its tiger snakes and lowland copperheads can also be active on warm nights, and that on the mainland most species are at least partly nocturnal. Queensland's frog-eating snakes are likely to be out near streams on warm, humid nights when the frogs are breeding."], ["Spring and summer are busiest", "Warm nights count too", "Look before you lift anything"]),
    section("Where to pitch, and where not to", ["Pick open ground with short grass or bare earth, where you can see what is around you. Snakes hide where they cannot be seen, in holes, rock crevices, fallen logs and long grass, and they use any cover close to the ground. A camp beside a woodpile or a waterhole puts you next to their shelter and their food.", "Rats and mice bring snakes in, so the other half of the job is the camp kitchen. Seal food and rubbish in containers and keep them in the vehicle, not in the tent, and use the bins or take everything home. It keeps possums and goannas out too. Our guide to choosing a campsite covers the rest of picking a spot."], ["Open, short ground", "Away from logs and woodpiles", "Food sealed and in the car"], {
      caption: "Where snakes shelter around a camp and what to do about it.",
      head: ["Spot", "Why snakes like it", "What to do"],
      rows: [
        ["Long grass", "Cover to hide in", "Pitch and walk on short or bare ground"],
        ["Logs, rock piles and woodpiles", "Shelter in gaps and crevices", "Never put a hand where you cannot see"],
        ["Iron sheets, boards and rubbish", "Warm cover close to the ground", "Leave it where it lies"],
        ["Creeks, ponds and waterholes", "Frogs and water", "Camp back from the edge"],
        ["Food scraps and open bins", "Rats and mice to eat", "Seal it up and clear it away"],
        ["Boots left outside", "A dark hollow", "Check them before you put them on"],
      ],
    }),
    section("Habits that keep bites away", ["The habit that matters most is closed shoes and a torch every time you leave the light of camp. Queensland's park pages give the same advice: always wear shoes, watch where you walk and use a torch at night. Healthdirect adds thick clothing such as jeans and boots when you are in the bush.", "Walk with a heavy step. Snakes cannot hear much but they feel vibration, so stamping your feet or tapping a walking stick on the ground gives them time to move off. On a track, step up onto a fallen log and look over before you step down the other side. Collect firewood in daylight, where fires and collecting are allowed, and do not reach into leaf litter or under bark. After heavy rain, check creek lines, because floods move snakes to higher ground.", "At night, zip the tent fully behind you, keep the groundsheet clear of loose gear and shake out clothes, towels and sleeping bags that have been lying outside. Teach children to stop and call an adult when they see a snake, and never to poke it."], ["Shoes and a torch after dark", "Stamp so they feel you coming", "Zip the tent every time"]),
    section("If a snake comes into camp", ["Stop, back away slowly and let it leave. Do not poke it, throw things or try to move it, because it will think you are attacking and may defend itself. A snake that is left alone usually wants to get away, and it is unlikely to chase you.", "Keep children and dogs well back and watch where it goes from a distance. If it stays under a tent, a vehicle or a cooking area, move people away and tell the ranger or the camp manager. Do not try to catch or kill it. Many Australian snakes are protected, and in Queensland killing, injuring or taking a snake from the wild is an offence.", "You do not need to know the species. All suspected bites get the same first aid, and antivenom is available for every venomous snake native to Australia. A photo can help the hospital, but only if you can take it safely."], ["Back away and wait", "Dogs and children well clear", "No need to identify it"]),
    section("Snake bite first aid", ["Treat every bite, and every suspected bite, as life-threatening. Get away from the snake, call Triple Zero (000) and ask for an ambulance, and try 112 if 000 does not connect on a mobile. Keep the person lying down, calm and completely still, because movement helps venom travel. If they become unresponsive and are not breathing normally, start CPR. If they have a severe allergic reaction, such as trouble breathing or a swollen tongue, use their adrenaline autoinjector if there is one.", "For a bite on an arm or leg, put a firm broad bandage over the bite as soon as possible, ideally an elasticised one 10 to 15 cm wide. Then take a second bandage, start at the fingers or toes and wrap upwards over the whole limb, as far as you can reach. Put it over clothing if you can. It should be tight enough that you cannot easily slide a finger under it. Splint the limb, including the joints on either side of the bite, and use a sling for an arm.", "Mark the bite site on the bandage and write down the time of the bite and when you bandaged it. Bring the vehicle or the ambulance to the person, not the person to the road. Leave bandages and splints on until a hospital takes them off, even if the person feels well. A brown snake bite can cause a collapse or confusion that seems to pass, so feeling better is not a sign that all is well.", "If the bite is on the body, head or neck, firm direct pressure on it may help, but do not restrict breathing and never press hard on the neck or head."], ["000, then 112 if needed", "Still, lying down", "Bandage the whole limb"], {
      caption: "Snake bite first aid from Healthdirect, St John Ambulance Australia and the Australian and New Zealand Committee on Resuscitation.",
      head: ["Do", "Do not"],
      rows: [
        ["Call 000 for an ambulance", "Wash the bite"],
        ["Keep the person still and calm", "Cut or suck the bite"],
        ["Bandage the bite, then the whole limb", "Use a tourniquet"],
        ["Splint the limb", "Take the bandage off before hospital"],
        ["Write down the times", "Catch or kill the snake"],
      ],
    }),
    section("Bitten where there is no signal", ["Plan for this before you leave, because an ambulance can only be called if you can reach someone. Many national parks have patchy or no mobile reception. Carry a personal locator beacon or a satellite messenger on remote walks and camps, tell someone your plan and when you will check in, and load the Emergency Plus app, which shows your location to read to the Triple Zero operator. Our guide to camping without phone signal goes through the options.", "In a group, one person stays with the patient and does not let them walk, while another finds signal or sets off the beacon. If you are alone, bandage as much of the limb as you can and stay put until help arrives. Only if help cannot be brought to you does the resuscitation guideline change: press on the bite if possible, do not splint the limb, and move to get help.", "For advice, the Poisons Information Centre is on 13 11 26, but with a bite, call 000 first."], ["Carry a beacon on remote trips", "Keep a bitten person still", "Tell someone your plan"]),
    section("What to pack for snake country", ["Pack at least two elasticised bandages, 10 to 15 cm wide, where you can grab them in seconds, not at the bottom of the trailer. One covers the bite and one covers the limb, and a second pair in the car covers a second casualty or a long limb. Elasticised bandages are preferred over crepe. A shop kit labelled for snake bite is fine if it holds these, and a first aid course is worth more than the kit.", "If you have no bandage, the resuscitation guideline says to use clothing or other material. A splint can be a branch or a tent pole section, and rolled up paper works too. Our camping packing list covers the rest of the car."], ["Two elasticised bandages at least", "Kit within reach", "Learn the wrap before you need it"], {
      caption: "A short snake bite kit for car camping.",
      head: ["Item", "What it is for"],
      rows: [
        ["Elasticised roller bandages, 10 to 15 cm, two or more", "Pressure on the bite and up the limb"],
        ["Splint and a sling", "Keeping the limb still"],
        ["Marker pen", "Bite site and times on the bandage"],
        ["Torch and closed shoes", "Seeing and protecting your feet at night"],
        ["Personal locator beacon or satellite messenger", "Calling for help beyond mobile reception"],
      ],
    }),
    { ...section("Pick your next camp in AussieCamps", ["AussieCamps puts campgrounds, caravan parks and rest areas on one map, with the facilities and rules that park agencies publish, so you can choose a camp and see how far it is from the last town before you commit. Save the camps to a trip and tell someone which one you are heading for.", "It does not list snake sightings, so read the park's alerts before you go. AussieCamps runs on iPhone."], ["Check the park's alerts", "Save camps to a trip", "Share your plan"]), cta: true },
  ],
  sources: [
    { label: "Healthdirect: snake bites", url: "https://www.healthdirect.gov.au/accidents-and-injuries/bites-and-stings/snake-bites" },
    { label: "Australian and New Zealand Committee on Resuscitation: first aid for Australian snake bite", url: "https://www.anzcor.org/home/first-aid/guideline-9-4-1-first-aid-management-of-australian-snake-bite" },
    { label: "Australian and New Zealand Committee on Resuscitation: pressure immobilisation technique", url: "https://www.anzcor.org/home/first-aid/guideline-9-4-8-envenomation-pressure-immobilisation-technique" },
    { label: "St John Ambulance Australia: snake bite", url: "https://stjohn.org.au/fact-sheet/snake-bite/" },
    { label: "NSW Poisons Information Centre: poisons first aid", url: "https://www.poisonsinfo.nsw.gov.au/first-aid" },
    { label: "Queensland Government: snakes", url: "https://www.qld.gov.au/environment/plants-animals/animals/living-with/snakes" },
    { label: "Queensland environment department: frequently asked questions about snakes", url: "https://environment.qld.gov.au/wildlife/animals/living-with/snakes/frequent-questions" },
    { label: "Queensland Parks and Forests: Conondale Range Great Walk", url: "https://parks.qld.gov.au/parks/great-walks-conondale-range/walking" },
    { label: "Natural Resources and Environment Tasmania: Tasmanian snakes", url: "https://nre.tas.gov.au/wildlife-management/fauna-of-tasmania/reptiles-and-frogs/tasmanian-snakes" },
    { label: "NSW National Parks: wildlife encounters", url: "https://www.nationalparks.nsw.gov.au/safety/wildlife-encounters" },
    { label: "NSW National Parks: leeches, ticks, snakes and spiders", url: "https://www.nationalparks.nsw.gov.au/get-inspired/stories/leeches-ticks-snakes-and-spiders" },
    { label: "South Australian Department for Environment and Water: snakes", url: "https://www.environment.sa.gov.au/topics/animals-and-plants/living-with-wildlife/snakes" },
  ],
});
