// Authored from the two linked class decks. One focused question per learning point;
// no generated paraphrase variants or country-statistic filler.
export const DECKS={
 culture:{title:'Culture & Social Media',id:'1N8JxPHWiy37lsmDkyJekME-Rq4kVUS70FSj0Fev4gxk',slideCount:139},
 language:{title:'Language',id:'1DBeGDSnrfgk_5nDPJF2z3x5V_7S-W3levDdP7kQlS68',slideCount:151},
};
export const SECTIONS=[
 {id:'culture-foundations',title:'Culture basics & diffusion',deck:'culture',objectiveSlide:7,slides:[9,10,11,16,18,20,24,27,28,32,38],takeaway:'Separate individual habits from group customs. Compare how folk and popular culture begin, spread, and change.',concepts:['Habit, custom, tradition, mentifact, cultural landscape, hearth','Folk versus popular culture: origin, distribution, music, sports','Relocation, expansion, hierarchical, contagious, and stimulus diffusion','Assimilation, acculturation, and adaptation']},
 {id:'material-culture',title:'Food, clothing & housing',deck:'culture',objectiveSlide:49,slides:[39,40,43,50,54,57,60,62,64,65,66],takeaway:'Explain how environment, beliefs, income, and globalization shape the material landscape.',concepts:['Material culture and environmental influences','Terroir and food taboos','Glocalization, neolocalism, and placelessness','Folk housing versus popular housing']},
 {id:'media-access',title:'Media, access & connection',deck:'culture',objectiveSlide:74,slides:[78,80,83,84,86,94,97,98,100,102,105,108],takeaway:'Explain why media speed up diffusion and why people and places have unequal access.',concepts:['Media diffusion and time-space compression','Income, infrastructure, and government restrictions','Regional differences and media influence','Misinformation, echo chambers, and the geography of cyberattacks']},
 {id:'culture-change',title:'Cultural change & sustainability',deck:'culture',objectiveSlide:115,slides:[116,118,119,121,122,124,126,128],takeaway:'Connect cultural convergence and divergence to local identity, resource use, and environmental change.',concepts:['Convergence versus divergence','Preserving folk culture during globalization','Gender roles and cultural change','Landscape pollution, resource depletion, and waste']},
 {id:'language-foundations',title:'Language & language families',deck:'language',objectiveSlide:4,slides:[6,7,10,12,13,17,19,20,21,23,24,26],takeaway:'Understand language classification and recognize the broad world regions of major language families.',concepts:['Language, literary tradition, and institutional use','Family, branch, group, and individual language','Indo-European and Sino-Tibetan','Other major families and the effect of geographic isolation']},
 {id:'language-origins',title:'English origins & diffusion',deck:'language',objectiveSlide:31,slides:[33,34,35,39,40,45,46,47,51,54,55,56,59],takeaway:'Place English in its language family and compare the processes that spread languages.',concepts:['Germanic, Romance, Indo-Iranian, and Balto-Slavic branches','English as a West Germanic language','Common ancestry, vocabulary borrowing, and language diffusion','Kurgan warrior and Anatolian farmer hypotheses']},
 {id:'language-contact',title:'Dialects & language contact',deck:'language',objectiveSlide:64,additionalObjectiveSlides:[92],slides:[65,71,73,74,75,77,82,84,85,92,94,99,103,104,107],takeaway:'Explain regional language differences and how people communicate across language boundaries.',concepts:['Official, working, and standard languages','Dialect, isogloss, and regional settlement patterns','Lingua franca and the global spread of English','Pidgin versus creole']},
 {id:'language-preservation',title:'Language, identity & preservation',deck:'language',objectiveSlide:119,slides:[7,120,121,122,123,127,128,131,133,135,140,141,142,147,150],takeaway:'Explain language loss and preservation, and compare conflict with cooperation in multilingual places.',concepts:['Threatened, dying, extinct, and isolated languages','Intergenerational transmission and revival','Language identity and linguistic fragmentation','Language recognition, public services, and local political voice']},
];
export const QUESTIONS=[];
let section;
function group(id){section=SECTIONS.find(s=>s.id===id);if(!section)throw Error(id);}
// The first option is the authored answer. The builder rotates answer positions;
// the live and offline engines shuffle them again for each session.
function q(slides,focus,prompt,choices,hint,explanation,visual){QUESTIONS.push({sectionId:section.id,topic:section.title,deck:section.deck,slides,focus,prompt,choices,hint,explanation,...(visual?{visual}:{})});}

group('culture-foundations');
q([9,15],'Habit',"One student repeats the same study routine each day. What is this?",
 ["A habit","A custom","A tradition","A mentifact"],
 "Is the repeated action done by one person or shared by a group?",
 "A habit is a repeated action by one person. A custom is shared by a group. The number of people, not the activity itself, makes the difference.");
q([9,15],'Custom',"What distinguishes a custom from an individual habit?",
 ["A custom is shared by a group.","A custom is repeated by one person.","A custom is a shared belief or value.","A custom is a human-built landscape feature."],
 "Focus on who shares the practice.",
 "A habit is a repeated individual behavior. A custom is a repeated practice shared by a group; a tradition is passed across generations.");
q([15,27],'Tradition',"A community teaches a celebration to each new generation. What makes it a tradition?",
 ["It is passed down over time.","It spreads through a mass audience.","It is copied from a famous person.","It is adjusted for a new market."],
 "The important clue is the link between generations.",
 "A tradition is passed from one generation to the next. It can also be a custom: custom emphasizes shared group practice, while tradition emphasizes continuity over time.");
q([9],'Mentifact',"Which example is a mentifact?",
 ["A belief about proper behavior","A building used for ceremonies","A tool made from local wood","A road linking two communities"],
 "Look for a belief or idea rather than a physical object.",
 "A mentifact is an idea, belief, value, or piece of cultural knowledge. A building or tool is a physical object that may express those ideas.");
q([10,15],'Cultural landscape',"Which example is part of the cultural landscape?",
 ["Fields and buildings made by people","Rainfall over a mountain range","Seasonal changes in a wild wetland","The course of an untouched river"],
 "Look for the visible effects of human activity.",
 "The cultural landscape is what people add to or change in the environment. Fields and buildings show human choices; natural rainfall alone does not.");
q([11],'Cultural hearth',"A cultural practice begins in one place and spreads outward. What is its starting place called?",
 ["A cultural hearth","A diffusion route","A cultural region","A cultural landscape"],
 "Look for the term that names the origin.",
 "A hearth is where a cultural trait originates. Diffusion describes its spread from that origin to other places.");
q([11,16,20],'Folk culture',"Which pattern best fits folk culture?",
 ["Local traditions passed through generations","Commercial products sold to mass audiences","New fashions spread by global companies","Entertainment promoted through mass media"],
 "Think about local ties and inherited practices.",
 "Folk culture usually has strong local ties and inherited traditions. Popular culture usually reaches larger audiences through commercial and media networks.");
q([11,16,20],'Popular culture',"Which pattern best fits popular culture?",
 ["Trends spread widely through media and sales.","Songs spread mainly through local oral traditions.","Clothing follows inherited community practices.","House styles rely mainly on local traditions."],
 "Consider the reach of media and commercial production.",
 "Popular culture often reaches large, connected audiences through media and commercial networks. Folk culture is more closely tied to inherited local practices.");
q([7,27,28,38],"Folk and popular cultural production","A community passes down local songs orally. A company markets recordings to a mass audience. Which comparison best fits?",
 ["First: folk culture; second: popular culture","First: popular culture; second: folk culture","Both mainly show folk cultural production","Both mainly show popular cultural production"],
 "Compare how the music is passed on and the audience it is made for.",
 "Oral transmission rooted in community life is a typical folk-culture pattern, while commercial production for a mass audience is typical of popular culture. The distinction concerns production and transmission, rather than the country where a song began.");
q([20,49],'Spatial patterns',"Which distribution is typical of folk culture compared with popular culture?",
 ["Folk: local clusters; popular: widely dispersed","Folk: widely dispersed; popular: local clusters","Folk: large media markets; popular: isolated settlements","Folk: similar across regions; popular: tied to one region"],
 "Distinguish a local cluster from a widespread distribution.",
 "Folk customs often cluster in particular communities. Popular culture is widely dispersed through connected markets and media, although its popularity still varies by region.");
q([16,19],'Relocation diffusion',"Families move abroad and bring their traditional celebration with them. Which type of diffusion is this?",
 ["Relocation diffusion","Hierarchical diffusion","Contagious diffusion","Stimulus diffusion"],
 "Did the people carrying the custom move?",
 "The people move, and their custom moves with them. That is relocation diffusion.");
q([16,17,94],'Hierarchical diffusion',"A celebrity starts a fashion trend, and followers copy it. Which type of diffusion is this?",
 ["Hierarchical diffusion","Relocation diffusion","Stimulus diffusion","Contagious diffusion"],
 "Does the spread follow someone with influence or status?",
 "The trend spreads from an influential person to followers. That is hierarchical diffusion. Peer-to-peer sharing without that hierarchy is contagious diffusion.");
q([18,94],'Contagious diffusion',"Friends share a video with friends, who share it with more friends. Which type of diffusion is this?",
 ["Contagious diffusion","Relocation diffusion","Hierarchical diffusion","Stimulus diffusion"],
 "Follow the direct contacts from person to person.",
 "Contagious diffusion spreads through direct contact. The clue is repeated friend-to-friend sharing, rather than migration or a status hierarchy.");
q([16,57],'Stimulus diffusion',"A community adopts an idea but changes its form to fit local customs. Which type of diffusion is this?",
 ["Stimulus diffusion","Relocation diffusion","Hierarchical diffusion","Contagious diffusion"],
 "The idea spreads, but it is adapted rather than copied exactly.",
 "Stimulus diffusion spreads an underlying idea in a changed form. The change to fit local needs is the key clue.");

q([16,19,94],'Recognizing diffusion evidence',"Which types of diffusion match cases A and B?",
 ["A: relocation; B: contagious","A: contagious; B: relocation","A: hierarchical; B: stimulus","A: stimulus; B: hierarchical"],
 "Ask whether people move or a trait passes through contacts.",
 "In A, migrants carry a practice to a new place: relocation diffusion. In B, a practice spreads from person to person: contagious diffusion, a form of expansion diffusion. In expansion diffusion, a trait gains users while remaining in its original area.",
 {type:'table',caption:'Two ways a custom spreads',headers:['Case','Evidence'],rows:[['A','Families move and practice their custom in a new home.'],['B','Neighbors adopt a practice after sharing it with one another.']]});
q([24,38],'Assimilation',"Over time, a minority group loses many of its distinct customs and increasingly resembles the surrounding culture. Which process is shown?",
 ["Assimilation","Acculturation","Neolocalism","Glocalization"],
 "Focus on the loss of distinct cultural features.",
 "Assimilation means becoming more like the surrounding culture, often with a loss of distinct traits. Acculturation involves cultural change while groups retain distinct cultural features.");
q([24,38],'Acculturation',"A community adopts some customs from another culture while keeping distinct traditions of its own. Which process best fits?",
 ["Acculturation","Assimilation","Placelessness","Neolocalism"],
 "Look for cultural change alongside continued distinct identity.",
 "Acculturation occurs through cultural contact: people adopt some new practices but retain distinct features. Complete replacement of the earlier culture is not required.");
q([24,25],'Adaptation',"What does cultural adaptation involve?",
 ["Adjusting practices to a new cultural setting","Carrying a custom to a new location","Passing a practice to the next generation","Identifying the birthplace of a cultural trait"],
 "Think about how someone learns to function in a new setting.",
 "Cultural adaptation involves adjusting practices to a new cultural environment. Relocation describes moving with a trait, while adaptation describes adjustment to the setting.");


q([7,32,38],"From local activity to mass culture","A local game gains shared rules, paid teams, and a broadcast audience. What change does this illustrate?",
 ["A folk activity becomes part of popular culture.","A popular activity becomes an isolated folk custom.","A commercial activity becomes a personal habit.","A widely shared activity becomes only a local tradition."],
 "Consider how organization and communication change the activity’s reach.",
 "Shared rules and organized teams help an activity reach beyond its local community, while broadcasting connects it to a mass audience. Popular culture is identified by this wider organization and reach, rather than simply by the activity’s local origins.");
q([31,35,38],'Regionalism',"A sport has spread worldwide but is much more popular in some regions. What does this show?",
 ["Popular culture can retain regional preferences.","Worldwide diffusion produces uniform preferences.","A regional preference makes a sport folk culture.","Uneven support means diffusion has not occurred."],
 "Widespread availability and equal popularity are different things.",
 "A popular sport can be available across the world while attracting different levels of support in different places. Wide diffusion does not erase regional preferences.");


group('material-culture');
q([10,39],'Material culture',"Which set contains examples of material culture?",
 ["Food, clothing, and houses","Values, beliefs, and ideas","Stories, customs, and expectations","Knowledge, attitudes, and traditions"],
 "Material culture refers to physical things people make or use.",
 "Material culture includes physical objects such as food, clothing, and houses. Beliefs and values are nonmaterial aspects of culture, including mentifacts.");
q([40,44],'Folk clothing',"Traditional clothing uses local fibers and suits the local climate. Which influence is most evident?",
 ["The physical environment","Occupation and household income","Commercial fashion networks","Religious rules about dress"],
 "The clues are local materials and climate.",
 "Climate and available materials connect clothing to the physical environment. Culture also influences dress, but the evidence here points most directly to environmental conditions.");
q([40,43],'Popular clothing',"A work uniform reflects a person’s job, while a costly designer brand reflects spending power. Which influences are shown?",
 ["Occupation and income","Climate and local materials","Religion and inherited customs","Isolation and oral tradition"],
 "Connect the work uniform to a job and the expensive brand to spending power.",
 "Occupation can shape what people wear at work, and income affects which products they can afford. These help explain variation in popular clothing beyond local climate.");
q([49,50,56],'Terroir',"What does terroir connect?",
 ["Food characteristics and local growing conditions","Global products and local menu changes","Food restrictions and religious beliefs","Local identity and renewed regional shopping"],
 "Think about how the place of production affects a food.",
 "Terroir connects food with the environment where it is produced. A taboo restricts what people eat; glocalization changes a global product for a local market.");
q([54,56],'Food taboo',"Which situation is a food taboo?",
 ["A religious custom forbids a certain food.","A dry climate limits a crop’s harvest.","High shipping costs raise a food’s price.","A restaurant adjusts a dish to local tastes."],
 "Look for a cultural restriction, rather than a supply or price problem.",
 'A food taboo is a restriction rooted in social, cultural, or religious beliefs. Environmental limits can affect food choices too, but scarcity alone is not a taboo.');
q([49,57,58],'Glocalization',"A global restaurant changes its menu for local tastes. What is this called?",
 ["Glocalization","Neolocalism","Placelessness","Assimilation"],
 "The product stays global, but its local form changes.",
 "Glocalization adapts a global product to local culture. Neolocalism instead emphasizes renewed interest in local identity and local producers.");
q([45,57],'Neolocalism',"Residents support local food producers to strengthen their region’s identity. Which concept fits?",
 ["Neolocalism","Glocalization","Placelessness","Assimilation"],
 "Look for renewed attachment to local products and identity.",
 'Neolocalism is renewed interest in local identity and local products. Glocalization instead describes a global product adapted to a local market.');
q([49,57,121],'Placelessness',"Distant towns have the same chain stores and building designs. Which concept best describes their growing similarity?",
 ["Placelessness","Neolocalism","Terroir","Acculturation"],
 "What is happening to the towns’ distinctive local appearance?",
 'Placelessness occurs when standardized landscapes weaken a place’s distinctive identity. The repeated appearance of chain businesses can produce this effect.');
q([60,62],'Folk housing influences',"What do the two house features in this table show?",
 ["Housing reflects environment and cultural beliefs.","Housing in both cases mainly reflects climate.","Housing in both cases mainly reflects income.","Housing mainly reflects shared commercial fashions."],
 "Match each feature to the influence described in its row.",
 "The physical environment can influence materials and construction. Cultural beliefs can influence orientation and the use of space. A house may reflect both physical and cultural conditions.",
 {type:'table',caption:'Evidence from two house designs',headers:['Feature','Reason for the feature'],rows:[['Locally available building material','Available resources'],['A doorway facing a sacred direction','Religious custom']]});


q([66,67,70],'Popular housing and time',"Why can popular house styles look similar across regions but change between decades?",
 ["Builders follow shared fashions that change over time.","Builders follow inherited local styles passed down over time.","Local materials independently produce the same changing styles.","Regional isolation keeps builders from following wider styles."],
 "Separate a style’s distribution across places from its change over time.",
 "Commercial building practices and shared tastes can spread a style widely. As fashions change, newer houses may differ from those built in an earlier decade.");

group('media-access');
q([16,18,94],'Expansion diffusion patterns',"Which types of diffusion match social-media patterns A and B?",
 ["A: hierarchical; B: contagious","A: contagious; B: hierarchical","A: relocation; B: stimulus","A: stimulus; B: relocation"],
 "Compare an influential performer’s followers with friend-to-friend sharing.",
 'A trend moving from an influential person to followers shows hierarchical diffusion. Repeated sharing among peers shows contagious diffusion. Both are forms of expansion diffusion.',
 {type:'table',caption:'How a media trend reaches new users',headers:['Pattern','Route'],rows:[['A','Influential performer → followers'],['B','Friend → friend → friend']]});

q([20,78],'Access to popular culture',"Which pair can limit access to popular culture?",
 ["Low income and limited media access","High income and strong outside connections","Reliable internet and affordable products","Frequent communication and ample leisure time"],
 "People need access to both the message and, often, the product.",
 'Limited income can prevent purchases, and limited media access can reduce exposure to trends. Widespread diffusion does not mean everyone has equal access.');
q([78,86,102],'Different barriers to access',"One town cannot afford internet service. Another has websites blocked by its government. What limits access in each?",
 ["Cost in the first; censorship in the second","Censorship in the first; cost in the second","Infrastructure in the first; cost in the second","Cost in the first; infrastructure in the second"],
 "Distinguish price, network availability, and government restrictions.",
 "Affordability is an economic barrier. Government blocking is censorship, a political barrier. Both limit access, but they call for different explanations.");
q([74,78,80,82],"Media reach and adoption","Two towns can receive the same TV signal, but many households in one cannot afford receivers. What best explains unequal viewing?",
 ["Equipment costs limit actual use.","Different program tastes explain the gap.","Missing broadcast coverage limits use.","Different home languages explain the gap."],
 "A message reaching a place does not guarantee that households can use the technology.",
 "Media diffusion depends on access as well as signal coverage: households must be able to obtain the needed equipment. Missing coverage is a different barrier, and the question states that both towns receive the signal.");
q([84,87,94,96,138],"Time-space compression","Online communication lets a new trend reach distant communities within minutes. Which concept describes this change in interaction?",
 ["Time-space compression","Relocation diffusion","Geographic isolation","Cultural divergence"],
 "The physical distance remains, but the time needed to connect is much shorter.",
 "Time-space compression means faster communication or travel reduces the time needed to connect distant places. Relocation diffusion involves people moving with a trait; rapid online communication does not require that movement.");

q([86],'Cell phones and infrastructure',"A region has few wired phone lines but growing cell service. Which infrastructure barrier can cell phones help overcome?",
 ["A phone line must reach each home.","Users must be able to afford service.","Devices need a source of electricity.","Governments may restrict communication."],
 "Focus on the difference between a wired connection and tower-based service.",
 "Cell service can reach users through towers without installing a wired line to each home. It still requires a network, power, and affordable devices and service.");
q([92,102,104],'Censorship',"A government blocks websites that criticize it. Which barrier to diffusion is this?",
 ["Political control of information","The cost of electronic devices","A shortage of network equipment","Geographic isolation of speakers"],
 "Who is placing the restriction on access?",
 'Censorship can limit the electronic information and cultural messages people encounter. This is a political restriction, distinct from affordability or infrastructure problems.');
q([97,100],'Media influence',"Why might a country worry about relying on a few foreign companies for most of its entertainment?",
 ["Outside viewpoints may gain greater influence.","Local viewpoints may gain greater media control.","All groups may receive more equal representation.","Imported programs may favor local traditions."],
 "Consider who selects the messages and cultural images audiences see.",
 "A small number of powerful media producers can give their values and viewpoints a large audience. This can influence local culture and whose perspectives are represented.");
q([105,106,107,110],'Spatial dimensions of cyberattacks',"What makes the geography of a cyberattack different from a purely local event?",
 ["An attacker can affect targets across distant networks.","The damage is limited to the attacker’s nearby community.","A national border determines the full reach of the damage.","The target must share the attacker’s physical location."],
 "Trace the connection between the attack’s origin and its targets.",
 "Cyberattacks can connect an origin, networks, and targets in different places. Their effects may cross borders, so physical distance alone does not explain their reach.");
q([108,110],'Misinformation',"A widely shared post makes a surprising claim. What is the best way to check it?",
 ["Check its source and compare reliable evidence.","Use its number of shares as proof of accuracy.","Trust it if it agrees with your existing opinion.","Assume a familiar headline means the facts are correct."],
 "Popularity and agreement are different from evidence.",
 'False reports can diffuse quickly through media networks. Checking sources and evidence helps evaluate accuracy instead of relying on popularity or agreement.');
q([108],'Echo chamber',"What is an echo chamber in media use?",
 ["Repeated exposure mainly to views you already agree with","Regular comparison of evidence from competing viewpoints","A lack of access to reliable communication infrastructure","Government restrictions on which websites may be opened"],
 "The clue is reinforcement of an existing viewpoint.",
 "An echo chamber repeatedly reinforces a person’s existing views while limiting exposure to other perspectives. It can make weak or false claims seem widely accepted.");
q([98,101,113],'Rural and urban divergence',"Which approach best helps explain different media habits in rural and urban communities?",
 ["Compare access, income, and audience preferences.","Apply one national viewing average to both communities.","Use the rural or urban label to predict each person’s taste.","Treat widespread media as evidence of uniform preferences."],
 "Use evidence about conditions and preferences rather than labels alone.",
 "Media habits can vary with technology access, resources, and interests. Rural and urban patterns are broad trends; individuals within either group can differ.");

group('culture-change');
q([115,121,122],'Cultural convergence',"Distant places increasingly adopt similar customs and commercial styles. Which process is shown?",
 ["Cultural convergence","Cultural divergence","Neolocalism","Glocalization"],
 "Focus on places becoming more alike.",
 "Cultural convergence means cultures or places become more similar. Widely shared media, products, and commercial designs can contribute to this pattern.");
q([115,124,128],'Cultural divergence',"Communities strengthen their distinct traditions despite wider global connections. Which process is this?",
 ["Cultural divergence","Cultural convergence","Placelessness","Assimilation"],
 "Look for differences being maintained or strengthened.",
 'Cultural divergence involves maintaining or increasing cultural differences. It can occur even while communities remain connected to wider networks.');
q([116,128],'Challenges to folk culture',"Which change most directly threatens the continuation of a local tradition?",
 ["Fewer children learn and practice it.","Residents record it to help teach children.","Young people share it through new media.","Residents adapt its tools while keeping the custom."],
 "Think about whether a new generation can continue the practice.",
 "A tradition depends on people learning and continuing it. Outside influences can draw interest away, but using new technology or adapting a tool does not by itself mean the tradition is lost.");
q([116,118],'Continuity during cultural change',"People use smartphones while continuing to wear traditional dress. What does this show?",
 ["Technology and traditions can coexist.","Technology use demonstrates full assimilation.","Traditional dress indicates little outside contact.","New technology prevents cultural adaptation."],
 "The evidence shows a new practice alongside an older one.",
 "People can adopt one element of popular culture while continuing other traditions. A single change does not prove that their whole cultural identity has been replaced.");
q([115,116,119],'Culture and gender roles',"How can popular culture affect gender inequality?",
 ["Some messages challenge it; others reinforce it.","Its main effect is to remove unequal gender roles.","Its main effect is to preserve older gender roles.","Its influence is limited to clothing and entertainment."],
 "Different messages can promote different expectations.",
 "Popular culture can challenge unequal treatment and expand opportunities. It can also spread stereotypes or unequal expectations. The effect depends on the messages and practices being spread.");
q([120,121,128],'Environmental impacts',"Which pair describes major environmental pressures from popular consumption?",
 ["Landscape alteration and resource depletion","Landscape alteration and loss of local identity","Resource depletion and unequal media access","Unequal media access and loss of local identity"],
 "Consider changes to land and demand for materials.",
 "Popular consumption can change or pollute landscapes and increase demand for scarce resources. Loss of local identity is a cultural concern, whereas this question asks about effects on the physical environment.");

q([121,122],'Landscape modification',"A golf course in a dry area requires heavy watering and major land changes. What does this illustrate?",
 ["Recreation can alter landscapes and strain resources.","Popular recreation is shaped mainly by media access.","Shared recreation reduces environmental differences.","Leisure demand is unrelated to local water supply."],
 "Connect this activity to its land and water needs.",
 "Creating and maintaining a golf course can change the landscape and create substantial water demand. The example shows how a cultural preference can place pressure on the physical environment.");

q([115,126,128],'Waste and recycling',"How can recycling reduce the environmental pressure of consumption?",
 ["Recover materials for use in new products.","Replace recycling with disposal in landfills.","Increase demand for newly extracted materials.","Focus on disposal while leaving reuse aside."],
 "Think about using a material again rather than discarding it.",
 "Recycling returns some used materials to production. It can reduce waste and demand for new raw materials, although collection and processing still have environmental costs.");

group('language-foundations');

q([6,8,9],'Literary tradition',"What does a literary tradition provide?",
 ["A system of written communication","A country’s official government language","A common ancestor for related languages","A boundary between regional dialects"],
 "Think about how communication is recorded.",
 'A literary tradition is a system of written communication. People can communicate through a language even when it does not have a literary tradition.');
q([7,9],'Institutional language',"A language is used in schools, government, work, and mass media. Which label fits?",
 ["Institutional language","Vigorous language","Threatened language","Dying language"],
 "The clues are the formal settings where the language is used.",
 'An institutional language is used across formal settings such as education, government, work, and mass media. This describes its functions, rather than simply its number of speakers.');
q([7,9],'Vigorous language',"People of all ages use a language daily, but it has no literary tradition. Which description fits?",
 ["Vigorous language","Dying language","Extinct language","Institutional language"],
 "Separate how actively a language is spoken from whether it has a writing system.",
 "A vigorous language is actively passed on and used in daily life; the distinction here concerns a lack of established written tradition. A dying language is no longer being learned by children, so lacking writing alone does not make a language dying.");
q([10,11],'Language hierarchy',"Which order goes from the broadest ancestral category to an individual language?",
 ["Family → branch → group → language","Group → family → branch → language","Branch → group → family → language","Language → group → branch → family"],
 "Each smaller category sits within a broader one.",
 "A family contains related branches; a branch can contain groups and individual languages. Groups describe a more recent common origin and closer similarities than the broader family.");
q([10,11],'Common ancestry',"What is the main reason languages are placed in the same language family?",
 ["They descend from a common ancestor.","They use the same writing system.","They are spoken within the same country.","They have borrowed many words from each other."],
 "Classification follows historical descent.",
 "A language family is based on descent from a common ancestral language. Sharing an alphabet, country, or borrowed vocabulary does not by itself establish a family relationship.");

q([12,17,27],'Largest language families',"Which pair contains the two largest language families by total speakers?",
 ["Indo-European and Sino-Tibetan","Afro-Asiatic and Niger-Congo","Austronesian and Turkic","Nilo-Saharan and Austro-Asiatic"],
 "Recall the two broad families emphasized in the world distribution overview.",
 "Indo-European and Sino-Tibetan are the two largest families in the unit’s broad comparison. Each includes multiple related languages, so a large family is not the same thing as one language with many speakers.");
q([17,18],'Sino-Tibetan distribution',"Mandarin belongs to which language family?",
 ["Sino-Tibetan","Indo-European","Afro-Asiatic","Niger-Congo"],
 "Recall the broad family pattern centered on China.",
 'Mandarin belongs to the Sino-Tibetan family. Its speakers are concentrated in China and nearby parts of Asia.');
q([17,18],'Indo-European distribution',"Which broad distribution matches Indo-European languages?",
 ["Europe, South Asia, and much of the Americas","China and nearby parts of eastern Asia","North Africa and much of Southwest Asia","Much of sub-Saharan Africa"],
 "Connect the family’s older Eurasian pattern with later migration.",
 'Indo-European languages are widespread in Europe, South Asia, and the Americas. Migration and colonization help explain why the family extends beyond its older Eurasian distribution.');
q([21,24],'Afro-Asiatic distribution',"Which pairing correctly matches Arabic’s language family and a major region where it is spoken?",
 ["Afro-Asiatic: North Africa and Southwest Asia","Sino-Tibetan: China and nearby eastern Asia","Indo-European: Europe and parts of South Asia","Niger-Congo: much of sub-Saharan Africa"],
 "Think of Arabic-speaking areas across North Africa and Southwest Asia.",
 "Arabic belongs to Afro-Asiatic. Its broad distribution includes North Africa and Southwest Asia.");
q([23,24],'Niger-Congo distribution',"Which language family includes Swahili and is widespread in sub-Saharan Africa?",
 ["Niger-Congo","Sino-Tibetan","Indo-European","Austro-Asiatic"],
 "Distinguish the main sub-Saharan pattern from North Africa’s pattern.",
 'Niger-Congo includes many related languages across sub-Saharan Africa. Swahili belongs to this broad family; a language family is larger than any one language.');
q([19,20,26],"Geographic separation and language change","Related language communities settle on distant islands and rarely interact. Why might their languages grow more different?",
 ["Changes develop separately in each community.","Separation gives the languages a new common ancestor.","Reduced contact increases shared everyday language use.","Distance makes new vocabulary spread more quickly."],
 "Consider whether new speech patterns regularly reach the other community.",
 "Limited contact allows changes in vocabulary and pronunciation to develop separately. This can increase differences without erasing the languages’ shared ancestry.");
q([21,22],'Turkic distribution',"Which broad region is most associated with the Turkic language family?",
 ["Turkey and parts of Central Asia","China and nearby eastern regions","Latin America and southwestern Europe","Much of sub-Saharan Africa"],
 "Recall the broad world map of major families.",
 "Turkic languages are associated with Turkey and parts of Central Asia. This is a broad family distribution, distinct from the Sino-Tibetan concentration in China and nearby eastern regions.");



group('language-origins');
q([34,37,149],'English classification',"Which family and Germanic group include English?",
 ["Indo-European family; West Germanic group","Indo-European family; North Germanic group","Sino-Tibetan family; West Germanic group","Afro-Asiatic family; North Germanic group"],
 "Use the nested levels: family, branch, group, and language.",
 "English belongs to the Indo-European family, Germanic branch, and West Germanic group. North Germanic is a different group within the Germanic branch, so sharing the family does not make the groups interchangeable.");
q([33,40,44],'Romance languages',"Why are Spanish, French, Portuguese, and Italian classified as Romance languages?",
 ["They developed from Latin.","They developed from early Germanic speech.","They spread mainly through Arabic-speaking trade.","They are grouped by a shared writing system."],
 "Think about historical descent rather than the modern alphabet.",
 "The Romance languages developed from Latin. Their common ancestry determines the branch, even though later contact added words from other languages.");
q([33,34,35],'Indo-Iranian branch',"Which Indo-European branch includes Hindi, Urdu, and Persian?",
 ["Indo-Iranian","Germanic","Romance","Balto-Slavic"],
 "Connect the examples with South Asia and nearby western Asia.",
 'The Indo-Iranian branch includes languages such as Hindi, Urdu, and Persian. Its broad South and Southwest Asian distribution is the key regional pattern.');
q([31,33,34,35,39,40],"Major Indo-European branches","Germanic, Romance, Indo-Iranian, and Balto-Slavic are major subdivisions within Indo-European. What classification level are they?",
 ["Language branches","Individual languages","Separate language families","Regional dialects"],
 "Find the category between a broad family and its closer subgroups.",
 "These are branches within the Indo-European family, each containing more closely related languages. A branch is a subdivision of a family, rather than a separate family or one individual language.");

q([10,31,54,59],"Reconstructed ancestral language","What does a proposed proto-language represent in a language family?",
 ["A common ancestor from which languages developed","A shared language chosen for trade between groups","A standard variety selected for formal institutions","A contact language learned only for limited exchanges"],
 "Think about what links the branches in a historical family tree.",
 "A proto-language is a proposed common ancestor of related languages, such as Proto-Indo-European for the Indo-European family. A lingua franca describes a language’s bridging use between people today, rather than its place in ancestral descent.");

q([46,47,50,59],'Borrowing versus ancestry',"English has borrowed many French words. Why does it remain classified as Germanic?",
 ["Borrowing does not replace historical descent.","A shared alphabet determines the oldest family.","Current government use determines language ancestry.","The newest borrowed words determine the branch."],
 "Separate the origin of particular words from the language’s historical foundation.",
 "A language can borrow vocabulary while retaining its ancestral relationship to other languages. Shared words alone do not move English into the Romance branch, because classification follows historical descent.");
q([51,53,59],'Colonial diffusion of English',"English-speaking settlers take their language overseas. Which diffusion process is shown?",
 ["Relocation diffusion","Stimulus diffusion","Contagious diffusion","Cultural divergence"],
 "The speakers themselves move to another place.",
 'Settlers carry their language when they move, so the direct mechanism is relocation diffusion. Colonial institutions can then encourage further adoption by other people.');
q([51,99,107],'Expansion of English',"People learn English for work while staying in their home region. Which process is shown?",
 ["Expansion diffusion","Relocation diffusion","Language extinction","Geographic isolation"],
 "The language gains users without requiring them to migrate.",
 'A language can spread through expansion diffusion when existing residents adopt it. This differs from settlers carrying their language through relocation diffusion.');
q([54,55,61],'Kurgan warrior hypothesis',"Which spread mechanism does the Kurgan hypothesis emphasize for early Indo-European languages?",
 ["Movement and conquest by nomadic groups","Settlement linked to the spread of agriculture","Schooling introduced by modern colonial states","Communication through global digital media"],
 "Compare the two proposed early diffusion mechanisms.",
 "The Kurgan hypothesis emphasizes movement and conquest by nomadic groups. The Anatolian hypothesis instead links language spread to agricultural expansion; these are competing explanations, rather than two proven stages of one process.");
q([54,56,61],'Anatolian farmer hypothesis',"Which spread mechanism does the Anatolian hypothesis emphasize for early Indo-European languages?",
 ["Settlement linked to the spread of agriculture","Movement and conquest by nomadic groups","Schooling introduced by modern colonial states","Communication through global digital media"],
 "Think about the connection between language and changes in food production.",
 "The Anatolian hypothesis links language diffusion to the spread of farming and agricultural innovations. The Kurgan hypothesis emphasizes movement and conquest, so the key difference is the proposed mechanism, rather than an exact date or country list.");

group('language-contact');
q([6,65,70],'Official language',"A government designates a language for laws and public documents. What role is most directly shown?",
 ["Official language","Working language of an organization","Regional dialect","International lingua franca"],
 "Focus on the government’s formal designation.",
 "An official language is designated for government public business, such as legislation and documents. A language can also have other roles, but official status is the role shown here.");
q([65,70],'Working language',"An international organization selects a language for meetings and daily emails. Which role is most directly shown?",
 ["Working language","National official language","Regional standard dialect","Common ancestral language"],
 "The organization is choosing its language for everyday operations.",
 "A working language is used for an organization’s regular correspondence and conversation. That choice does not by itself make it a country’s official language.");

q([71,81],'Dialect',"Two regions speak the same language but use different words and pronunciations. What are these regional varieties called?",
 ["Dialects","Language families","Literary traditions","Creoles"],
 "Look for regional variation within a language.",
 'A dialect is a regional variety of a language. Differences may involve vocabulary, spelling, and pronunciation; they do not automatically make it a separate language.');
q([71,73,78,81],'Isogloss',"A map line marks where the usual word for a soft drink changes from “pop” to “soda.” What does the line represent?",
 ["An isogloss","A language-family boundary","A country’s official border","A historical migration route"],
 "The line marks a particular difference in language use.",
 "An isogloss is a boundary for a linguistic feature, such as a word or pronunciation. It does not necessarily mark a whole language, an ancestral family, or a political border.");

q([74,75,76],"Migration and dialect patterns","Why can regional dialect patterns follow earlier settlement and migration routes?",
 ["Migrants carry speech patterns to new settlements.","Climate creates vocabulary along migration routes.","New borders assign each settlement its pronunciation.","National media creates the earliest local dialects."],
 "Consider what migrants bring with them beyond physical possessions.",
 "Migrants carry vocabulary and pronunciations into new settlements, helping shape later dialect regions. Political borders can influence language use, but they do not by themselves explain a pattern that follows earlier migration.");
q([77,84],'Media and dialect differences',"How can regular exposure to other regions through media affect dialects?",
 ["Some regional word differences may become smaller.","Regional differences grow as outside contact decreases.","Regional vocabulary stays fixed despite outside contact.","Regional words acquire official government status."],
 "Media can increase contact between people who hear different ways of speaking.",
 "Hearing words used elsewhere can reduce some regional vocabulary differences. This is a form of convergence, but it does not mean all dialects disappear.");
q([71,81,84],"Features of dialects","Which features can differ between regional dialects of the same language?",
 ["Vocabulary, spelling, and pronunciation","Language family, branch, and earliest ancestor","Writing versus the complete absence of speech","First-language use versus use only in trade"],
 "Focus on how speakers use the language, rather than its oldest ancestry.",
 "Dialects can differ in vocabulary, spelling, and pronunciation while remaining varieties of the same language. A different ancestral family is a broader historical distinction, rather than a normal feature of regional dialect variation.");
q([84],'Separation and pronunciation',"Two communities speak the same language but have little contact for generations. Why might their pronunciations grow apart?",
 ["Speech changes can develop separately.","Shared ancestry requires identical changes.","Written standards control everyday pronunciation.","Limited contact makes speech spread more evenly."],
 "Think about whether speakers regularly hear changes occurring elsewhere.",
 "With limited interaction, pronunciation changes can develop separately in each community. Sharing a common ancestor does not require speakers to keep identical pronunciations over time.");
q([7,82],'Standard language',"What makes a language variety a standard variety?",
 ["It is widely accepted for formal communication.","It is the oldest variety in its language family.","It is the variety with the fewest borrowed words.","It is the only variety that counts as a dialect."],
 "Think about government, business, education, and media use.",
 "A standard variety is accepted for formal settings such as education and government. That social role does not make other dialects inferior or stop their speakers from communicating effectively.");
q([85,86],'Language or dialect',"Why can deciding whether a speech variety is a language or a dialect be difficult?",
 ["Linguistic differences interact with identity and recognition.","A political border is enough to settle every classification.","A common writing system establishes one shared language.","A name chosen by speakers alone determines ancestry."],
 "Speech differences interact with community identity and public recognition.",
 "Classification involves linguistic relationships, but identity and political recognition also matter. Neither a national border nor a shared alphabet alone settles every case.");
q([92,94,103],'Lingua franca',"People with different native languages use one shared language to communicate. What is its role?",
 ["A lingua franca","A common ancestral language","An isogloss","A literary tradition"],
 "Focus on the language’s bridging function.",
 'A lingua franca is a shared language used by people with different native languages, often for trade or other wider communication. It can be regional or international.');
q([94,103],'Regional lingua franca',"Traders with different home languages use Swahili together. Why is Swahili a lingua franca in this setting?",
 ["It provides a shared means of communication.","It is the ancestor of their home languages.","It is each trader’s first language at home.","It is required to be their country’s official language."],
 "Its role between groups matters more than where each person first learned it.",
 "A lingua franca bridges speakers of different languages. Traders can use Swahili together while continuing to use other languages at home.");
q([94,99,103,107],'Global role of English',"Which combination helps explain the wide international use of English?",
 ["Colonial history and later economic and media networks","A common alphabet and the absence of regional dialects","Recent native-speaker migration and geographic isolation","Independent local origins and limited overseas contact"],
 "Connect earlier overseas spread with later reasons people learn the language.",
 "Colonial expansion spread English to many places. Trade, education, business, and media later strengthened its use as a shared language, including among people who did not migrate.");
q([92,97,98,103],'Changing lingua-franca patterns',"New trade and education links connect two regions. Why might a shared language gain importance there?",
 ["More people need communication across language groups.","The new links give the languages a different ancestor.","The regions must first adopt the same native language.","A language’s family permanently fixes its trade role."],
 "Consider how the need for communication changes with new connections.",
 "A language’s role as a lingua franca can grow or shrink as trade, education, and communication networks change. This role is about use between groups, rather than ancestral classification.");
q([104,106,108],'Pidgin',"Groups without a shared language develop a simplified contact language that is not anyone’s first language. Which term fits?",
 ["Pidgin","Creole","Regional dialect","Standard variety"],
 "Compare a contact language with a community’s first language.",
 "A pidgin develops for contact between groups without a shared language and initially has no native speakers. Mixing a few words in conversation is not enough to classify speech as a pidgin.");
q([104,106,108],'Creole',"Children grow up speaking a former contact language as their first language. What has developed?",
 ["Creole","Pidgin","Regional dialect","Standard variety"],
 "Compare a language used mainly for contact with one learned natively in a community.",
 "A creole is a community’s native language and can develop from an earlier contact language. A pidgin initially has no native speakers, so the crucial change in this example is children acquiring the language as their first language.");

group('language-preservation');
q([7,9],'Threatened versus dying language',"Language A is losing users, but children still learn it. In B, older people use the language but children no longer learn it. Which labels fit?",
 ["A: threatened; B: dying","A: dying; B: threatened","A: extinct; B: vigorous","A: institutional; B: developing"],
 "Check whether the language is being passed to children.",
 "A threatened language still has everyday use but is losing users, as in A. A dying language is no longer being passed to children, as in B; neither example describes a language with no continuing users.");

q([7,135],'Extinct language',"What distinguishes an extinct language from a dying language?",
 ["It no longer has a community of everyday users.","Its everyday use is mainly among older people.","Its everyday use continues without a writing system.","Its everyday use mainly connects different language groups."],
 "A dying language still has speakers, even when children are no longer learning it.",
 "An extinct language no longer has a continuing community using it in daily life. A dying language still has users, often older people, and surviving records alone do not show that everyday community use continues.");
q([119,133],'Isolated language',"What makes a language a language isolate?",
 ["No established family relationship to another language","A small number of current speakers","No established writing system","A remote geographic location"],
 "This is about ancestry, not remoteness or speaker numbers.",
 'A language isolate has no established genealogical relationship to other languages. Being geographically remote, endangered, or unwritten does not by itself make a language an isolate.');

q([119,131,132],'Linguistic fragmentation',"What does linguistic fragmentation describe within a region?",
 ["The presence of many language communities","The use of one standard variety in formal settings","The lack of relatives for one particular language","The use of a shared language for regional trade"],
 "Focus on the number and distribution of language communities.",
 "Linguistic fragmentation means a region contains many language communities. It describes diversity; whether groups cooperate or experience conflict depends on institutions and relationships.");
q([140,150],'Language and cultural identity',"Why might a community preserve its local language while also using a lingua franca?",
 ["It carries identity, history, and cultural knowledge.","It must replace the shared language in trade.","It is valuable only if used in government documents.","It prevents people from learning another language."],
 "A language can do more than help strangers conduct business.",
 "A local language carries stories, knowledge, and a sense of belonging. A lingua franca can support wider communication while the local language continues these community roles.");
q([119,140],'Language shift and power',"Families begin using a dominant language more because it offers access to education and jobs. Which factor best explains the shift?",
 ["Advantages linked to political and economic power","A growing need to speak only within the family","Greater isolation from outside language communities","Increased public support for the smaller language"],
 "Connect language choices with opportunities available to speakers.",
 "Political and economic advantages can encourage people to shift toward a dominant language. Greater support for the smaller language would instead make continued use easier, especially if children can learn and use it.");
q([140,141,142],'Language preservation',"Which action most directly helps a lesser-used language continue into the next generation?",
 ["Teach children and create chances for daily use.","Archive older recordings without supporting daily use.","Put the language on signs without teaching new speakers.","Study its ancestry while shifting home use to another language."],
 "Look for both new speakers and opportunities to use the language.",
 "Teaching children and using a language at home, school, or in media supports transmission. Dictionaries and recordings help, but they are most effective when people can learn and use the language.");
q([135,142],'Language revival',"A community uses older records to teach new speakers, and children begin using the language in daily life again. What process is occurring?",
 ["Language revival","Language extinction","Dialect divergence","Linguistic fragmentation"],
 "Focus on active language use being rebuilt.",
 "Language revival rebuilds active use through learning, teaching, and opportunities to communicate. Records support that effort, but new speakers and everyday use distinguish revival from simply archiving a language.");
q([119,120,126,147,150],"Language identity and political conflict","Public services use only one language, and another language community feels excluded. Why can this become a political issue?",
 ["Language recognition affects access and representation.","The groups disagree mainly about standard spelling.","The groups necessarily lack a shared way to communicate.","A dialect boundary fixes which group has political power."],
 "Consider how language rules affect people’s participation in public life.",
 "Language can be tied to identity and to access to services and political representation. The issue is unequal recognition in public institutions, rather than necessarily an inability to communicate or a disagreement about spelling.");
q([119,127,128,147],"Local voice in multilingual societies","Language communities want a say in local school and public-service decisions. Which policy most directly gives them that voice?",
 ["Let communities help decide local language policies.","Apply one national language rule to all local services.","Choose each region’s language by its family-tree position.","Leave local decisions entirely to the largest community."],
 "Think about who participates in decisions that affect a community.",
 "Local decision-making can give different language communities a voice in how services operate. A uniform policy imposed without their participation may provide consistency, but it does not address the question’s goal of local political voice.");
q([119,123,126,147],"Multilingual public services","A government provides public documents in two widely used languages so both communities can access them. What does this policy illustrate?",
 ["Multilingual accommodation","Cultural assimilation","Linguistic fragmentation","Language extinction"],
 "Distinguish the existence of language diversity from a policy responding to it.",
 "Multilingual accommodation means institutions make room for more than one language community. Linguistic fragmentation describes the presence of multiple language communities, while accommodation describes a way institutions respond to that diversity.");
q([94,119,140,150],'Global communication and local identity',"Which strategy supports wider communication and continued use of a local language?",
 ["Use a shared language when needed and teach the local language.","Use only the shared language at home, school, and work.","Archive the local language while ending its everyday use.","Keep the local language at home but stop teaching children."],
 "Look for a way to support both communication across groups and new local speakers.",
 "Multilingualism can serve both goals: a shared language connects people more widely, while learning and everyday use keep the local language active. Adopting a lingua franca does not require abandoning local identity.");
