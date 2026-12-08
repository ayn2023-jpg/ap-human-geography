import assert from 'node:assert/strict';

const text = (x,y,value) => `<text x="${x}" y="${y}" text-anchor="middle" fill="#e3e8f4" font-size="15" font-weight="650">${value}</text>`;
const line = (x1,y1,x2,y2,arrow=false) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#97adcb" stroke-width="2.5" ${arrow?'marker-end="url(#ARROW)"':''}/>`;
const tile = (x,y,w,h,label,fill='#253b52') => {
 const labels=Array.isArray(label)?label:[label];
 return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="#91a1bf"/>`+labels.map((s,i)=>text(x+w/2,y+h/2+5+(i-(labels.length-1)/2)*20,s)).join('');
};
const map = (caption,alt,height,body) => id => {
 const marker='atlas-'+id;
 return {graphic:`<figure><figcaption>${caption} · schematic</figcaption><svg viewBox="0 0 490 ${height}" role="img" aria-label="${alt}" font-family="system-ui,sans-serif"><defs><marker id="${marker}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#97adcb"/></marker></defs>${body.replaceAll('#ARROW','#'+marker)}</svg></figure>`};
};
const steps=(caption,nodes)=>({visual:{type:'steps',caption,nodes}});
const table=(caption,headers,rows)=>({visual:{type:'table',caption,headers,rows}});
const diagrams={
 'religion-levels':steps('Example of levels within a religion',['Christianity','Protestant','Baptist','Local church']),
 'us-faiths':table('Broad U.S. patterns in the class map',['Region','Example of a religious presence'],[['Southwest','Roman Catholic communities'],['Intermountain West','Latter-day Saint communities'],['Southeast','Many Protestant communities']]),
 'buddhist-regions':map('Broad patterns in Asia','Tibetan region: Vajrayana. East Asia: Mahayana. Mainland Southeast Asia: Theravada. These are broad patterns.',176,
  tile(25,35,154,53,['Tibetan region','Vajrayana'],'#3e3659')+tile(282,18,186,53,['East Asia','Mahayana'])+tile(254,108,214,58,['Mainland Southeast Asia','Theravada'],'#24504b')),
 'hearths':table('Origins and early routes in the notes',['Hearth','Direction of early spread'],[['Eastern Mediterranean','Around the Mediterranean'],['Arabian Peninsula','North Africa and farther into Asia'],['Indian subcontinent','East and Southeast Asia']]),
 'islam-routes':map('Two broad routes from the Arabian hearth','A westward route from Arabia toward North Africa and Iberia involves military expansion. An eastward route from Arabia toward South and Southeast Asia involves trade and missionary activity.',160,
  tile(8,74,132,62,['North Africa','& Iberia'])+tile(176,74,132,62,['Arabian','Peninsula'],'#3e3659')+tile(345,74,137,62,['South &','Southeast Asia'],'#24504b')+line(172,106,143,106,true)+line(311,106,342,106,true)+text(110,48,'Conquest')+text(384,48,'Trade & missions')),
 'mosques':map('Two mosque styles in the review','A mosque in Morocco has a tall tower beside its roofline. A mosque in China uses layered roofs with upturned edges.',155,
  '<path d="M35 112V75h141v37M138 112V39h25v73M136 39l15-14 14 14M59 112V90h24v22M285 111h157M301 111V89h126v22M291 90q39-5 64-24 31 19 83 24M319 69V53h91v16M304 54q37-4 60-21 25 17 61 21" fill="none" stroke="#afc0de" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+text(103,140,'Morocco')+text(364,140,'China')),
 'worship':map('Three structures from the class comparison','A church is shown with a steeple, a mosque with a dome and tower, and a pagoda with tiered roofs.',136,
  '<path d="M26 97V66l49-27 49 27v31ZM74 39V20m-9 9h19m-16 68V79h15v18M184 97V65h100v32m-86-32q36-57 71 0m16 32V39h14v58M340 98h119m-107-3V84h95v11m-105-11q39-6 58-20 23 14 57 20m-89-15V59h64v10m-73-10q27-6 40-17 13 11 44 17m-63-12V38h39v9m-46-10 26-15 26 15" fill="none" stroke="#afc0de" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'+text(75,124,'Church')+text(239,124,'Mosque')+text(397,124,'Pagoda')),
 'pilgrimage':steps('A religious journey',['Travel from home','Reach Makkah','Visit the Kaaba']),
 'river':map('A pilgrimage landscape inspired by the review','Steps connect a settlement to the bank of the Ganges River. Pilgrims gather at the water.',142,
  '<path d="M0 103Q76 68 155 97t160 0 175 4v40H0Z" fill="#284c71" stroke="#83bce1" stroke-width="2"/><path d="M55 45h106v14h25v14h25v15h25v16h-181z" fill="#463958" stroke="#c0addf" stroke-width="2"/><circle cx="204" cy="70" r="5" fill="#f8ce97"/><circle cx="226" cy="85" r="5" fill="#f8ce97"/>'+text(111,35,'Steps to the bank')+text(365,125,'Ganges River')+text(311,66,'Pilgrims')),
 'buddhist-sites':map('Two sites on the Indian subcontinent','Lumbini, Nepal, is associated with the Buddha’s birth. Bodh Gaya, India, is associated with his enlightenment.',150,
  '<path d="M14 33q140 34 225-6t237 0v25q-149-33-225 9T14 65Z" fill="#214944" stroke="#87b8a6"/>'+tile(12,79,204,59,['Bodh Gaya, India','Enlightenment'])+tile(270,7,208,57,['Lumbini, Nepal','Birth'],'#3e3659')+line(268,57,219,100)),
 'governance':steps('Example of levels within a church',['Wider church','Diocese','Parish']),
 'jerusalem':map('Sacred sites in and around the Old City','The Western Wall, Dome of the Rock, and Church of the Holy Sepulchre are close to one another in Jerusalem.',158,
  '<path d="M34 26H453V134H34Z" rx="10" fill="#192638" stroke="#91a1bf" stroke-dasharray="5 4"/>'+tile(54,64,174,52,['Holy Sepulchre','church'])+tile(257,39,169,33,'Dome of the Rock','#3e3659')+tile(257,87,169,33,'Western Wall','#24504b')),
 'belfast':map('Historic residential patterns in Belfast','Catholic neighborhoods were concentrated in the west, Protestant neighborhoods in the east. The schematic shows broad historical concentrations, with some mixed areas.',157,
  tile(19,22,452,119,'','#1d2b40')+'<path d="M29 33h178l21 24-17 31 12 44H29Z" fill="#4a3969"/><path d="M459 33H289l-21 24 15 31-18 44h194Z" fill="#245453"/><path d="M246 26v112" stroke="#9cb1c8" stroke-dasharray="4 5"/>'+text(118,58,'West')+text(118,94,'Catholic clusters')+text(371,58,'East')+text(371,94,'Protestant clusters')),
 'us-ethnic':map('Selected regional concentrations in the U.S.','The West has a concentration of Asian Americans, the Southwest of Hispanic Americans, and the Southeast of African Americans. Groups live across the U.S.',158,
  '<path d="m38 22 39 9 54-9 42 12 79 7 61 13 47-9 31 5 40-25 23 11-13 41-23 21-40 16-6 29-17-25-53-9-39 11-28-2-23-15-42 3-35-11-40-13-16-24z" fill="#202e43" stroke="#89a0be" stroke-width="2"/>'+tile(44,30,133,48,['West','Asian American'])+tile(62,88,147,49,['Southwest','Hispanic'],'#3e3659')+tile(310,91,163,49,['Southeast','African American'],'#24504b')),
 'minnesota':map('Swedish ancestry clusters in Minnesota','A schematic county grid shows darker squares in parts of northern and central Minnesota, reflecting several clusters in the class map.',160,
  Array.from({length:24},(_,i)=>`<rect x="${34+(i%6)*28}" y="${18+Math.floor(i/6)*30}" width="27" height="29" fill="${[0,1,4,5,9,15].includes(i)?'#8e6cbf':'#253b52'}" stroke="#8b9cb7" stroke-width=".8"/>`).join('')+tile(252,30,210,37,'Higher reported share','#4a3969')+tile(252,86,210,37,'Lower reported share')),
 'projection':table('Illustrative population projection · sample values, not census data',['Group','Earlier share','Projected share'],[['A','72%','59%'],['B','14%','19%'],['C','9%','14%'],['D','5%','8%']]),
 'atlantic':map('Routes in the Atlantic trade system','Three arrows run from Europe to West Africa, from West Africa to the Americas, and from the Americas to Europe.',185,
  line(153,119,207,62,true)+line(294,62,341,119,true)+line(338,143,154,143,true)+tile(181,13,128,46,'Europe')+tile(338,121,145,43,'West Africa','#24504b')+tile(7,121,146,43,'Americas','#3e3659')),
 'great-migration':map('Selected routes of the Great Migration','Arrows lead from the U.S. South to urban destinations in the Northeast and Midwest. Other routes also led west.',145,
  line(246,97,112,58,true)+line(246,97,376,58,true)+tile(9,12,186,46,'Midwest cities')+tile(295,12,186,46,'Northeast cities')+tile(150,99,190,40,'U.S. South','#3e3659')),
 'forces':table('Four possible influences on unity',['Example','What changes?'],[['Shared institutions','Regions work together'],['Unequal rights','Mistrust increases'],['Political exclusion','A region seeks separation'],['Boundary dispute','Communities compete']]),
 'kurds':map('Kurdish settlement across borders','A shaded area crosses parts of eastern Türkiye, northern Iraq, western Iran, and northern Syria. Shading indicates a broad settlement pattern, not a proposed border.',176,
  '<path d="M30 17H461V153H30Z" fill="#1c3044" stroke="#92a4bd"/><path d="M117 72q77-49 162-9t118 31l-48 25q-88-45-148-10l-76-7Z" fill="#654986" stroke="#ae98d0" stroke-width="2"/><path d="M30 84l146-18 67 7 58-35 58-8m-186 37 10 87m118-116 25 115" stroke="#e0e7f4" stroke-dasharray="4 4" stroke-width="2" fill="none"/>'+text(111,46,'Türkiye')+text(99,133,'Syria')+text(248,137,'Iraq')+text(385,127,'Iran')+text(244,169,'Dashed lines = state boundaries')),
 'partition':map('South Asia after the 1947 partition','India lies between West Pakistan and East Pakistan. West and East Pakistan were parts of the same state until East Pakistan became Bangladesh in 1971.',118,
  tile(9,21,145,62,['West Pakistan'],'#3e3659')+tile(165,21,160,62,['India'])+tile(336,21,145,62,['East Pakistan'],'#3e3659')+text(245,107,'Purple = territory of Pakistan, 1947–1971')),
 'balkans':map('Breakup of Yugoslavia','One federation becomes several independent states. Croatia, Bosnia and Herzegovina, and Slovenia are examples among the successor states.',168,
  tile(8,57,154,60,['Yugoslavia'],'#3e3659')+line(168,84,224,84,true)+tile(237,7,245,42,'Slovenia')+tile(237,62,245,42,'Croatia','#24504b')+tile(237,116,245,42,'Bosnia & Herzegovina')),
 'bosnia':map('Simplified territorial pattern in the Bosnia case','Before, two controlled areas are separated by inhabited land. After forced removals, the two controlled areas are joined.',150,
  '<rect x="8" y="30" width="210" height="96" rx="9" fill="#1e3046" stroke="#91a1bf"/><rect x="272" y="30" width="210" height="96" rx="9" fill="#1e3046" stroke="#91a1bf"/><path d="M21 47h62v64H21zm120 0h62v64h-62zm144 0h62v64h-62zm120 0h62v64h-62zm-58 22h58v21h-58z" fill="#8263a5"/><path d="M104 63h16m-17 15h22m-22 15h17" stroke="#b3c4df" stroke-width="3"/>'+line(222,76,268,76,true)+text(111,21,'Before')+text(374,21,'After forced removal')+text(245,145,'Purple = areas of control')),
 'colonial':map('A political border over an existing settlement pattern','The same shaded community extends across both sides of a newly drawn political border.',132,
  '<rect x="10" y="14" width="470" height="105" rx="11" fill="#21394f" stroke="#91a1bf"/><ellipse cx="245" cy="65" rx="132" ry="35" fill="#695088" stroke="#c6b2eb"/><path d="M245 16v101" stroke="#f0d4af" stroke-width="3" stroke-dasharray="5 4"/>'+text(153,70,'Same community')+text(348,70,'Same community')+text(245,129,'Dashed line = political border')),
 'darfur':map('Two ways people can flee Darfur','Darfur is in Sudan and next to Chad. One arrow stays in Sudan. Another crosses from Darfur into Chad.',154,
  tile(7,28,166,107,'Chad','#24504b')+tile(181,28,302,107,'','#253b52')+text(415,55,'Sudan')+tile(195,69,111,46,'Darfur','#3e3659')+line(192,102,157,102,true)+line(310,102,434,102,true)),
 'iraq':table('Selected identities in Iraq · categories from the review chart',['Ethnicity','Branch of Islam'],[['Arab','Shia'],['Arab','Sunni'],['Kurdish','Sunni'],['Kurdish','Shia']]),
 'us-worship':table('Illustrative landscape changes like those in the U.S. religion map review',['Region','Example of a visible change'],[['Mountain West','A temple becomes a town landmark'],['Southwest','A mission leaves a religious place name'],['Northeast','A congregation opens a new place of worship']]),
};
export function unit3bVisual(key,id){
 const figure=diagrams[key];
 assert.ok(figure,'Unknown diagram '+key);
 return typeof figure==='function'?figure(id):figure;
}
