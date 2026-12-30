// 4-week rotating dinner planner + Spanish shopping list.
// Reads the healthy dinners from DATA.fit. Rules (doctor's plan): 7 dinners a week,
// fish 3x, legumes at least 4x, red meat at most 2x, shrimp at most 2x, no salmon.
// New dinners added to DATA.fit join the rotation automatically from their tags;
// add a line to SHOP below so their ingredients reach the shopping list.
(function(){
const CB=window.CB, esc=CB.esc, card=CB.card;
const KEY='cb-plan', WEEKS=4, DAY=864e5;
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MES=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];

// ---- Shopping catalogue: key -> [Spanish name, unit, store]. Unit 'g', 'ml', 'lata' (count) or '' (pantry check, no amount).
const STORES=[['pes','Pescadería / mercado'],['car','Carnicería (HB, Ley)'],['ver','Frutas y verduras (mercado)'],['sup','Supermercado (Ley, Soriana, Walmart)'],['ama','Amazon MX (pedir con tiempo)'],['des','Despensa (revisa en casa)']];
const I={
pargosash:['Filete de pargo o huachinango del día, sin piel (grado sashimi)','g','pes'],
camcasc:['Camarón grande con cáscara','g','pes'],
huach:['Huachinango o pargo entero, abierto en mariposa','g','pes'],
pescblanco:['Filete de pescado blanco firme (pargo, robalo, dorado)','g','pes'],
robalo:['Filete de robalo (o pargo, huachinango, cabrilla)','g','pes'],
atunfresco:['Atún fresco grado sashimi (o pescado del día)','g','pes'],
camaron:['Camarón crudo grande, pelado y desvenado','g','pes'],
pechuga:['Pechuga de pollo sin piel','g','car'],
polloentero:['Pollo: 2 piernas con muslo + 1 pechuga con hueso','g','car'],
pollomolido:['Pechuga de pollo molida, sin piel','g','car'],
res:['Bistec magro de res (aguayón o arrachera, limpio)','g','car'],
pulpa:['Pulpa negra molida sin agregar grasa (o bolsas de 180 g del congelador)','g','car'],
limon:['Limón','g','ver'],
limonam:['Limón amarillo','g','ver'],
naranja:['Naranja','g','ver'],
ajo:['Ajo','g','ver'],
cebolla:['Cebolla blanca','g','ver'],
cebmorada:['Cebolla morada','g','ver'],
cebollin:['Cebollín (cebolla de rabo)','g','ver'],
tomate:['Jitomate','g','ver'],
cherry:['Jitomate cherry','g','ver'],
pepino:['Pepino','g','ver'],
repollo:['Col / repollo','g','ver'],
lechuga:['Lechuga romana','g','ver'],
espinaca:['Espinaca baby','g','ver'],
arugula:['Arúgula','g','ver'],
aguacate:['Aguacate','g','ver'],
serrano:['Chile serrano','g','ver'],
pimiento:['Pimiento rojo','g','ver'],
zanahoria:['Zanahoria','g','ver'],
apio:['Apio','g','ver'],
calabacita:['Calabacita','g','ver'],
acelga:['Acelga (o espinaca)','g','ver'],
bokchoy:['Bok choy baby (o brocolini)','g','ver'],
rabano:['Rábano','g','ver'],
brocoli:['Brócoli','g','ver'],
ejote:['Ejote','g','ver'],
papa:['Papa cambray','g','ver'],
chalote:['Chalote (o cebolla blanca)','g','ver'],
jalapeno:['Chile jalapeño','g','ver'],
hierbabuena:['Hierbabuena','g','ver'],
mango:['Mango maduro','g','ver'],
toronja:['Toronja','g','ver'],
frutosrojos:['Frambuesas o fresas','g','ver'],
cerezas:['Cerezas o fresas','g','ver'],
jengibre:['Jengibre fresco','g','ver'],
cilantro:['Cilantro','g','ver'],
perejil:['Perejil','g','ver'],
eneldo:['Eneldo','g','ver'],
albahaca:['Albahaca (o del jardín)','g','ver'],
sardaceite:['Sardinas en aceite de oliva, lata','lata','sup'],
sardguay:['Sardinas Guaymex en salsa de tomate, lata 425 g','lata','sup'],
atunlata:['Atún en agua, lata 295 g','lata','sup'],
frijblanco:['Alubias / frijol blanco, lata 400 g','lata','sup'],
garbanzo:['Garbanzos, lata 400 g','lata','sup'],
frijnegro:['Frijol negro (o pinto) entero, lata 400 g','lata','sup'],
lentseca:['Lentejas secas','g','sup'],
lentroja:['Lentejas rojas secas','g','sup'],
edamame:['Edamame pelado congelado','g','sup'],
tomatecan:['Tomate triturado (lata o caja)','g','sup'],
pastatom:['Pasta de tomate','g','sup'],
caldo:['Caldo de pollo (o res) bajo en sodio','ml','sup'],
lentlata:['Lentejas cocidas, lata 400 g','lata','sup'],
evap:['Leche evaporada light (Carnation Light)','ml','sup'],
lechelight:['Leche light','ml','sup'],
quesocrema:['Queso crema light','g','sup'],
manchego:['Queso manchego light o panela','g','sup'],
panmasa:['Pan de masa madre o ciabatta','g','sup'],
bollos:['Bollos integrales para hamburguesa','g','sup'],
ponzu:['Ponzu (Kikkoman)','ml','sup'],
chileaceite:['Chile en aceite o sambal','g','sup'],
wonton:['Hojas para wonton o dumpling','g','sup'],
tostadas:['Tostadas horneadas','g','sup'],
yogurt:['Yogur griego 0 % o Skyr natural','g','sup'],
parmesano:['Queso parmesano','g','sup'],
feta:['Queso feta','g','sup'],
claras:['Claras de huevo','g','sup'],
tortillas:['Tortillas de maíz','g','sup'],
pita:['Pan pita integral','g','sup'],
pasta:['Pasta integral (spaghetti o linguine)','g','sup'],
arroz:['Arroz integral','g','sup'],
quinoa:['Quinoa','g','sup'],
pistache:['Pistaches sin sal','g','sup'],
pepinillos:['Pepinillos en vinagre','g','sup'],
tomsec:['Tomates deshidratados','g','sup'],
chipotle:['Chiles chipotles en adobo','g','sup'],
guajillo:['Chile guajillo seco','g','sup'],
achiote:['Pasta de achiote','g','sup'],
pimasado:['Pimiento morrón asado (frasco)','g','sup'],
ancho:['Chile ancho seco','g','sup'],
elote:['Elote en grano congelado','g','sup'],
miso:['Miso blanco','g','ama'],
harissa:['Pasta harissa','g','ama'],
gochujang:['Gochujang','g','ama'],
arandano:['Mermelada de arándano rojo (lingonberry, IKEA)','g','ama'],
ajvar:['Ajvar (o 1 pimiento rojo asado)','g','ama'],
salsapescado:['Salsa de pescado','ml','ama'],
aceite:['Aceite de oliva extra virgen','ml','des'],
ajonjolioil:['Aceite de ajonjolí','ml','des'],
ajonjoli:['Ajonjolí tostado','g','des'],
soya:['Salsa de soya baja en sodio','ml','des'],
balsamico:['Vinagre balsámico','ml','des'],
vinvino:['Vinagre de vino tinto','ml','des'],
vinarroz:['Vinagre de arroz','ml','des'],
dijon:['Mostaza Dijon (Maille)','g','des'],
mostaza:['Mostaza amarilla','g','des'],
catsup:['Catsup','g','des'],
worcester:['Salsa inglesa','ml','des'],
miel:['Miel','g','des'],
avena:['Avena en hojuelas','g','des'],
panko:['Panko o pan molido','g','des'],
aceitunas:['Aceitunas Kalamata','g','des'],
alcaparras:['Alcaparras','g','des'],
anchoas:['Anchoas (opcional)','',  'des'],
papel:['Papel para hornear','','des'],
brochetas:['Brochetas de madera','','des'],
comino:['Comino','','des'],oregano:['Orégano','','des'],pimenton:['Pimentón ahumado','','des'],chilepolvo:['Chile en polvo','','des'],
hojuelas:['Hojuelas de chile','','des'],laurel:['Laurel','','des'],tomillo:['Tomillo','','des'],romero:['Romero','','des'],
maicena:['Maicena','','des'],mantequilla:['Mantequilla','','des'],arrozjazmin:['Arroz jazmín (para tostar)','','des'],
vinblanco:['Vinagre blanco o de vino blanco','ml','des'],vinjerez:['Vinagre de jerez','ml','des'],mostazaant:['Mostaza antigua (en grano)','g','des'],
azucar:['Azúcar','','des'],tajin:['Tajín','','des'],chilearbol:['Chile de árbol seco','','des'],pimgrano:['Pimienta negra entera','','des'],
pimblanca:['Pimienta blanca','','des'],pimjamaica:['Pimienta de Jamaica molida','','des'],pimdulce:['Pimentón dulce','','des'],bicarbonato:['Bicarbonato','','des'],
coriandro:['Cilantro molido (semilla)','','des'],curcuma:['Cúrcuma','','des'],estragon:['Estragón','','des'],
cebpolvo:['Cebolla en polvo','','des'],valentina:['Salsa Valentina o Huichol','ml','des'],jengibrepolvo:['Jengibre en polvo','','des'],cayena:['Pimienta cayena','','des'],ajopolvo:['Ajo en polvo','','des'],
};
// Per dinner (for 2): [key, amount]. Amounts in the catalogue unit; produce converted to grams.
const SHOP={
zar:[['huach',800],['guajillo',10],['ajo',10],['limon',90],['soya',7],['aceite',7],['repollo',250],['pepino',125],['cebolla',75],['tortillas',120]],
shb:[['camaron',400],['frijblanco',1],['cherry',200],['ajo',10],['espinaca',75],['aceite',7],['hojuelas',0],['limonam',60],['perejil',15]],
tun:[['atunfresco',350],['limon',150],['serrano',15],['cilantro',25],['pepino',310],['cebmorada',40],['aguacate',100],['arroz',60]],
sar:[['sardaceite',3],['garbanzo',1],['tomate',250],['pepino',125],['cebmorada',40],['perejil',15],['aceitunas',20],['limonam',60],['aceite',7],['dijon',3]],
souv:[['pechuga',450],['limonam',60],['aceite',15],['ajo',10],['oregano',0],['pimenton',0],['yogurt',150],['pepino',185],['eneldo',10],['tomate',120],['cebmorada',40],['aceitunas',20],['feta',30],['pita',60]],
pol:[['polloentero',1200],['naranja',200],['limon',60],['ajo',15],['achiote',25],['oregano',0],['comino',0],['frijnegro',1],['cebolla',80],['tomate',120],['cilantro',15],['serrano',5],['tortillas',120],['repollo',150]],
chi:[['pollomolido',350],['cebolla',75],['pimiento',100],['ajo',10],['frijnegro',1],['tomatecan',200],['caldo',120],['chilepolvo',0],['comino',0],['oregano',0],['chipotle',10],['yogurt',60],['cilantro',10],['limon',30]],
tag:[['res',400],['arugula',75],['cherry',125],['frijblanco',0.5],['ajo',5],['romero',0],['balsamico',10],['limonam',60],['aceite',7],['parmesano',10]],
len:[['lentseca',125],['pechuga',200],['cebolla',75],['zanahoria',80],['apio',50],['ajo',5],['tomatecan',200],['caldo',750],['comino',0],['pimenton',0],['laurel',0],['limonam',60],['espinaca',50]],
tac:[['pescblanco',400],['chilepolvo',0],['comino',0],['ajo',5],['limon',60],['repollo',250],['rabano',45],['cilantro',15],['yogurt',100],['chipotle',10],['tortillas',180]],
pap:[['pescblanco',380],['garbanzo',0.5],['cherry',150],['calabacita',100],['aceitunas',20],['alcaparras',10],['ajo',5],['oregano',0],['limonam',120],['aceite',7],['papel',0]],
miso:[['robalo',400],['miso',30],['miel',5],['soya',10],['jengibre',15],['bokchoy',400],['edamame',200],['ajonjoli',5],['cebollin',15],['limon',30]],
dbs:[['atunlata',2],['frijblanco',1],['garbanzo',0.5],['pepino',250],['pimiento',200],['cebmorada',30],['cherry',150],['aceitunas',40],['alcaparras',10],['aceite',30],['vinvino',20],['dijon',5],['ajo',5],['perejil',20],['albahaca',10],['oregano',0],['limonam',60]],
bmac:[['pulpa',360],['cebpolvo',0],['worcester',5],['lechuga',500],['tomate',240],['pepinillos',90],['cebolla',40],['ajonjoli',5],['yogurt',150],['mostaza',10],['catsup',10],['pimenton',0],['ajopolvo',0]],
bolo:[['pulpa',360],['lentroja',80],['cebolla',150],['zanahoria',80],['apio',50],['ajo',10],['aceite',10],['tomatecan',400],['pastatom',20],['caldo',250],['laurel',0],['oregano',0],['albahaca',10],['calabacita',500],['parmesano',20]],
goch:[['camaron',500],['gochujang',30],['soya',20],['limon',60],['miel',5],['ajo',10],['jengibre',5],['ajonjolioil',10],['pepino',500],['vinarroz',15],['hojuelas',0],['ajonjoli',5],['cebollin',15],['cilantro',10],['brochetas',0]],
marry:[['pechuga',360],['aceite',15],['pimenton',0],['cebolla',40],['ajo',10],['tomsec',40],['caldo',150],['tomillo',0],['hojuelas',0],['frijblanco',1],['espinaca',75],['yogurt',150],['parmesano',10],['albahaca',10]],
sdtos:[['sardguay',1.5],['tortillas',120],['cebmorada',40],['serrano',10],['cilantro',20],['pepino',250],['limon',60],['repollo',150],['aguacate',100]],
sdpas:[['sardguay',1.5],['pasta',120],['calabacita',400],['ajo',10],['anchoas',0],['hojuelas',0],['cherry',200],['alcaparras',20],['aceitunas',30],['aceite',10],['perejil',20],['limonam',120],['panko',15]],
sdcak:[['sardguay',1],['frijblanco',1],['avena',30],['claras',60],['cebollin',30],['perejil',15],['eneldo',10],['limonam',120],['pimenton',0],['comino',0],['aceite',15],['yogurt',150],['pepino',375],['ajo',5],['cherry',150],['cebmorada',30],['arugula',50]],
// Added 10 Dec 2026 for the recipe-backlog dinners (PR #5); unused until those dinners are in data.js.
sal:[['robalo',400],['brocoli',400],['cebmorada',75],['lentlata',0.5],['aceite',15],['limonam',60],['pimenton',0],['yogurt',100],['eneldo',10],['ajo',5]],
kott:[['pulpa',360],['cebolla',60],['avena',20],['claras',60],['pimjamaica',0],['pimblanca',0],['aceite',5],['caldo',250],['soya',10],['dijon',5],['maicena',0],['yogurt',100],['papa',240],['ejote',300],['arandano',30],['pepinillos',40]],
mmb:[['pulpa',360],['cebolla',30],['ajo',15],['avena',15],['claras',60],['oregano',0],['hojuelas',0],['tomsec',30],['aceite',5],['caldo',150],['evap',120],['parmesano',15],['espinaca',60],['albahaca',10],['panmasa',80],['calabacita',400]],
kald:[['repollo',1000],['pulpa',360],['cebolla',60],['arroz',30],['claras',60],['lechelight',50],['pimblanca',0],['miel',10],['aceite',5],['caldo',150],['evap',100],['soya',5],['maicena',0],['ejote',300],['arandano',30],['pepino',250]],
cev:[['pulpa',360],['cebolla',30],['ajo',15],['pimdulce',0],['bicarbonato',0],['ajvar',60],['yogurt',150],['pita',120],['pepinillos',80],['cebmorada',75],['tomate',240],['pepino',250],['perejil',15]],
pop:[['pulpa',360],['cebolla',40],['jalapeno',40],['quesocrema',50],['yogurt',60],['ajopolvo',0],['limon',60],['manchego',40],['cebmorada',75],['vinblanco',50],['azucar',0],['bollos',120],['lechuga',250],['tomate',120],['pepino',125],['aceite',5]],
taq:[['pulpa',360],['ajo',10],['jengibre',10],['cebollin',60],['zanahoria',100],['ponzu',60],['chileaceite',15],['ajonjolioil',5],['wonton',80],['aceite',5],['lechuga',250],['pepino',250],['ajonjoli',10],['cilantro',10],['limon',30]],
poiv:[['pechuga',360],['aceite',10],['pimgrano',0],['chalote',60],['ajo',5],['romero',0],['caldo',150],['evap',120],['vinjerez',15],['dijon',5],['frijblanco',1],['brocoli',400]],
mout:[['pechuga',360],['aceite',5],['chalote',30],['ajo',5],['tomillo',0],['estragon',0],['caldo',200],['vinblanco',10],['dijon',25],['mostazaant',10],['evap',100],['ejote',300],['zanahoria',200],['arroz',70]],
peri:[['pechuga',360],['laurel',0],['limonam',120],['pimiento',200],['cebolla',75],['ajo',15],['chilearbol',0],['aceite',15],['vinvino',15],['pimenton',0],['oregano',0],['comino',0],['frijnegro',1],['cebmorada',75],['pepino',125],['vinblanco',50],['azucar',0],['cilantro',15]],
feta:[['pechuga',360],['yogurt',225],['ajo',10],['jengibre',8],['comino',0],['coriandro',0],['pimenton',0],['curcuma',0],['limonam',120],['aceite',10],['feta',60],['garbanzo',1],['tomate',240],['pepino',250],['cebmorada',40],['hierbabuena',10],['cilantro',10],['brochetas',0]],
laab:[['atunfresco',380],['arrozjazmin',0],['limon',150],['salsapescado',15],['miel',5],['chilearbol',0],['cherry',200],['chalote',30],['cebollin',30],['hierbabuena',15],['cilantro',15],['lechuga',250],['pepino',250],['arroz',60]],
prawn:[['camcasc',600],['serrano',20],['ajo',10],['albahaca',15],['cilantro',20],['cebollin',30],['limon',60],['coriandro',0],['comino',0],['mantequilla',0],['aceite',20],['frijblanco',1],['calabacita',400]],
crudo:[['pargosash',400],['mango',300],['cilantro',15],['jengibre',10],['ajo',5],['toronja',150],['limon',60],['serrano',5],['edamame',200],['frutosrojos',50],['aceite',5],['pepino',250],['tostadas',60]],
agv:[['pargosash',400],['limon',200],['serrano',20],['cilantro',20],['pepino',375],['cebolla',40],['cebmorada',40],['aguacate',200],['tostadas',60],['tajin',0]],
cher:[['robalo',400],['limon',150],['serrano',10],['cerezas',160],['cilantro',10],['chalote',30],['pepino',125],['aceite',5],['hierbabuena',5],['tostadas',60]],
ckho:[['robalo',450],['azucar',0],['aceite',10],['ajo',10],['salsapescado',30],['cilantro',10],['cebollin',15],['serrano',5],['arroz',70],['bokchoy',300]],
gfwb:[['pescblanco',380],['frijblanco',1],['cebmorada',100],['acelga',250],['cherry',200],['aceitunas',30],['ajo',5],['limonam',240],['aceite',25],['oregano',0],['pimenton',0],['perejil',10],['papel',0]],
guis:[['pechuga',360],['guajillo',15],['ancho',15],['caldo',300],['tomate',250],['cebolla',150],['ajo',10],['comino',0],['oregano',0],['laurel',0],['frijnegro',1],['calabacita',200],['aceite',10],['tortillas',100],['aguacate',60],['cilantro',15],['limon',60]],
mxfp:[['pescblanco',380],['cebmorada',100],['ajo',10],['pimenton',0],['comino',0],['aceite',10],['tomatecan',400],['salsapescado',10],['frijnegro',1],['elote',150],['espinaca',100],['limon',60],['cilantro',15],['jalapeno',15]],
lgch:[['pechuga',360],['perejil',20],['cilantro',15],['albahaca',15],['hierbabuena',10],['ajo',10],['limonam',360],['aceite',30],['calabacita',400],['frijblanco',0.5],['cherry',150],['cebmorada',20],['vinvino',10]],
rof:[['robalo',380],['lentseca',80],['ajo',15],['serrano',10],['cebollin',60],['perejil',40],['limonam',240],['aceite',40],['espinaca',75]],
cpst:[['pescblanco',400],['acelga',400],['cebolla',120],['ajo',10],['aceite',25],['pimenton',0],['comino',0],['garbanzo',1],['tomatecan',200],['pimasado',60],['aceitunas',30],['limonam',60],['harissa',10],['perejil',10]],
diab:[['camaron',400],['guajillo',12],['chilearbol',0],['tomate',200],['cebolla',80],['ajo',25],['chipotle',20],['catsup',15],['valentina',10],['oregano',0],['aceite',10],['cebmorada',40],['cilantro',10],['frijnegro',1],['comino',0],['limon',60],['pepino',200],['tajin',0]],
loub:[['res',320],['cebolla',120],['ajo',15],['perejil',15],['cilantro',15],['aceite',15],['comino',0],['pimdulce',0],['jengibrepolvo',0],['cayena',0],['tomatecan',300],['pastatom',15],['caldo',300],['frijblanco',1],['limonam',60]],
hoch:[['pechuga',360],['garbanzo',1],['cebmorada',100],['pimiento',150],['brocoli',250],['harissa',25],['naranja',400],['miel',10],['aceite',15],['ajo',5],['comino',0],['yogurt',100],['hierbabuena',10],['ajonjoli',5]],
mcqb:[['pechuga',300],['harissa',12],['aceite',20],['quinoa',60],['caldo',200],['pepino',250],['cherry',200],['cebmorada',40],['feta',30],['aceitunas',40],['yogurt',60],['pistache',15],['perejil',10]],
};

// ---- Pool and rules
const kind=r=>r.tags.includes('Fish')||r.tags.includes('Sardines')?'fish':r.tags.includes('Shrimp')?'shrimp':r.tags.includes('Beef')?'beef':r.tags.includes('Turkey')?'turkey':r.tags.includes('Chicken')?'chicken':'other';
const isLeg=r=>r.tags.includes('Legumes');
const POOL=(DATA.fit||[]).filter(r=>!/salm[oó]n/i.test(r.name+' '+r.ing.join(' ')));
const BY=Object.fromEntries(POOL.map(r=>[r.id,r]));
const RULES=[['Fish',w=>w.filter(r=>kind(r)==='fish').length,n=>n===3,'3'],['Legumes',w=>w.filter(isLeg).length,n=>n>=4,'4+'],['Red meat',w=>w.filter(r=>kind(r)==='beef').length,n=>n<=2,'max 2']];
const weekOK=w=>RULES.every(([,f,ok])=>ok(f(w)))&&w.filter(r=>kind(r)==='shrimp').length<=2&&w.filter(r=>r.tags.includes('Sardines')).length<=1&&new Set(w.map(r=>r.id)).size===w.length;

function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,rnd){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// Day order: longer cooks on the weekend, no two fish/same protein nights in a row where possible.
function order(w,rnd){
  let best=null,bs=1e9;
  for(let k=0;k<200;k++){
    const o=shuffle(w,rnd);let s=0;
    for(let i=1;i<7;i++)if(kind(o[i])===kind(o[i-1]))s+=3;
    for(let i=0;i<5;i++)if(o[i].time>40)s+=1;
    if(s<bs){bs=s;best=o}if(!s)break;
  }
  return best;
}
function generate(seed){
  const rnd=rng(seed),use={},weeks=[];
  for(let w=0;w<WEEKS;w++){
    const prev=new Set(w?weeks[w-1]:[]);
    let best=null,bs=1e9;
    for(let k=0;k<3000;k++){
      const fish=shuffle(POOL.filter(r=>kind(r)==='fish'),rnd).slice(0,3);
      const rest=shuffle(POOL.filter(r=>kind(r)!=='fish'),rnd).slice(0,4);
      const wk=fish.concat(rest);
      if(!weekOK(wk))continue;
      const s=wk.reduce((a,r)=>a+(use[r.id]||0)*4+(prev.has(r.id)?3:0),0)+rnd();
      if(s<bs){bs=s;best=wk}
    }
    if(!best)return null;
    best.forEach(r=>use[r.id]=(use[r.id]||0)+1);
    weeks.push(order(best,rnd).map(r=>r.id));
  }
  return weeks;
}

// ---- State
const mondayOf=d=>{d=new Date(d.getFullYear(),d.getMonth(),d.getDate());d.setDate(d.getDate()-((d.getDay()+6)%7));return d};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parse=s=>{const[y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
let P=null;
try{P=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
function fresh(){const seed=Math.floor(Math.random()*1e9);return{seed,start:iso(mondayOf(new Date())),weeks:generate(seed),got:{}}}
if(!P||!Array.isArray(P.weeks)||P.weeks.length!==WEEKS||P.weeks.some(w=>!Array.isArray(w)||w.length!==7))P=fresh();
// Dinners removed from the data since the plan was made: refill those nights.
P.weeks=P.weeks.map(w=>w.map((id,i)=>BY[id]?id:(swapFor(w,i)||POOL[0].id)));
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
store();

const weeksSince=()=>Math.max(0,Math.floor((mondayOf(new Date())-parse(P.start))/(7*DAY)+0.01));
const cycle=()=>Math.floor(weeksSince()/WEEKS);
const nowWeek=()=>weeksSince()%WEEKS;
const weekStart=i=>new Date(parse(P.start).getTime()+((cycle()*WEEKS+i)*7)*DAY+3*36e5);
let sel=nowWeek();

function swapFor(w,i){
  const cur=w.map(id=>BY[id]);
  const cands=shuffle(POOL.filter(r=>!w.includes(r.id)),Math.random);
  const use={};P?.weeks?.flat().forEach(id=>use[id]=(use[id]||0)+1);
  cands.sort((a,b)=>(use[a.id]||0)-(use[b.id]||0));
  for(const c of cands){const t=cur.slice();t[i]=c;if(t.some(x=>!x)||weekOK(t))return c.id}
  return null;
}

// ---- Shopping list
function fmt(q,u){
  if(u==='lata'){const n=Math.ceil(q-0.01);return n+(n===1?' lata':' latas')}
  if(u==='g'||u==='ml'){
    const big=u==='g'?'kg':'l';
    if(q>=1000)return(Math.ceil(q/100)/10).toLocaleString('es-MX')+' '+big;
    const r=q<100?Math.ceil(q/10)*10:Math.ceil(q/50)*50;return r+' '+u;
  }
  return '';
}
function shopping(ids){
  const tot={},raw=[];
  ids.forEach(id=>{const s=SHOP[id];if(!s){raw.push(BY[id]);return}s.forEach(([k,q])=>{tot[k]=(tot[k]||0)+q})});
  const groups=STORES.map(([sk,sn])=>[sk,sn,Object.keys(tot).filter(k=>I[k][2]===sk).sort((a,b)=>I[a][0].localeCompare(I[b][0],'es'))]).filter(g=>g[2].length);
  return{tot,raw,groups};
}

// ---- Render
const $=id=>document.getElementById(id);
const fmtD=d=>`${d.getDate()} ${MON[d.getMonth()]}`;
function render(){
  const w=P.weeks[sel],ws=weekStart(sel),rs=w.map(id=>BY[id]);
  $('pweeks').innerHTML=P.weeks.map((_,i)=>{const d=weekStart(i);return`<button aria-pressed="${i===sel}" data-w="${i}">Week ${i+1}<small>${fmtD(d)}${i===nowWeek()?' · now':''}</small></button>`}).join('');
  const avg=Math.round(rs.reduce((a,r)=>a+r.pro,0)/7);
  $('pcheck').innerHTML=RULES.map(([n,f,ok,t])=>{const v=f(rs);return`<span class="tag ${ok(v)?'s2':'s4'}">${n} ${v} <small>(${t})</small></span>`}).join('')+`<span class="tag pr">≈${avg} g protein / dinner</span>`;
  const today=iso(new Date());
  $('pdays').innerHTML=rs.map((r,i)=>{const d=new Date(ws.getTime()+i*DAY);return`<div class="pday${iso(d)===today?' today':''}"><div class="ph"><b>${DAYS[i]} ${fmtD(d)}</b><span class="tag ${kind(r)==='fish'||kind(r)==='shrimp'?'s1':'pr'}">${kind(r)[0].toUpperCase()+kind(r).slice(1)}</span>${isLeg(r)?'<span class="tag s2">Legumes</span>':''}<button class="pswap" data-i="${i}" aria-label="Change ${DAYS[i]} dinner">Change</button></div>${card(r)}</div>`}).join('');
  const {tot,raw,groups}=shopping(w),got=P.got[sel]||{};
  $('pshop').innerHTML=groups.map(([sk,sn,ks])=>`<h3>${esc(sn)}</h3><ul class="plist">${ks.map(k=>{const a=fmt(tot[k],I[k][1]);return`<li><label><input type="checkbox" data-k="${k}"${got[k]?' checked':''}> <span>${esc(I[k][0])}${a?` <b>${a}</b>`:''}</span></label></li>`}).join('')}</ul>`).join('')
    +(raw.length?`<h3>Revisar en la receta</h3><ul class="plist">${raw.map(r=>`<li><b>${esc(r.name)}:</b> ${esc(r.ing.join('; '))}</li>`).join('')}</ul>`:'');
  $('pshoph').textContent=`Lista de compras · semana ${sel+1} (${ws.getDate()} ${MES[ws.getMonth()]}–${new Date(ws.getTime()+6*DAY).getDate()} ${MES[new Date(ws.getTime()+6*DAY).getMonth()]})`;
}
function asText(){
  const w=P.weeks[sel],ws=weekStart(sel),{tot,raw,groups}=shopping(w),got=P.got[sel]||{};
  let t=$('pshoph').textContent+'\n';
  w.forEach((id,i)=>{const d=new Date(ws.getTime()+i*DAY);t+=`${['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'][i]} ${d.getDate()}: ${BY[id].name}\n`});
  groups.forEach(([,sn,ks])=>{const left=ks.filter(k=>!got[k]);if(!left.length)return;t+=`\n${sn}\n`+left.map(k=>{const a=fmt(tot[k],I[k][1]);return`- ${I[k][0]}${a?': '+a:''}`}).join('\n')+'\n'});
  raw.forEach(r=>t+=`\nRevisar receta ${r.name}: ${r.ing.join('; ')}\n`);
  return t;
}

$('pweeks').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;sel=+b.dataset.w;render()});
$('pdays').addEventListener('click',e=>{const b=e.target.closest('.pswap');if(!b)return;const i=+b.dataset.i,id=swapFor(P.weeks[sel],i);
  if(!id){b.textContent='No other fits';return}P.weeks[sel][i]=id;store();render()});
$('pshop').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;(P.got[sel]=P.got[sel]||{})[k]=e.target.checked;store()});
$('pnew').onclick=()=>{if(!confirm('Make a new 4-week plan starting this week? Your swaps and ticks will be replaced.'))return;P=fresh();sel=0;store();render()};
$('pclear').onclick=()=>{P.got[sel]={};store();render()};
$('pshare').onclick=async()=>{const t=asText();
  try{if(navigator.share){await navigator.share({title:'Lista de compras',text:t});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(t);$('pshare').textContent='Copied'}catch(e){$('pshare').textContent='Copy failed'}
  setTimeout(()=>$('pshare').textContent='Share list',2000)};
render();
window.CBPLAN={generate,weekOK,POOL,SHOP,I,shopping,fmt,kind};
})();
