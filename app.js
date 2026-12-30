const L=[
["Что такое ИИ","<p>Искусственный интеллект это программы, которые решают задачи, обычно требующие человеческого мышления: узнают лица, переводят тексты, играют в игры.</p><p>Обычная программа следует правилам, написанным человеком. <b>Машинное обучение</b> устроено иначе: программа получает примеры и сама находит закономерность.</p>","Чем машинное обучение отличается от обычного программирования?",["Оно работает только в интернете","Правила выводятся из примеров","Ему не нужен компьютер"],1,"Человек даёт примеры, а закономерность находит алгоритм."],
["Данные и обучение","<p>Модель учится так: делает предположение, сравнивает с правильным ответом и немного меняет свои числа, чтобы ошибиться меньше. Это повторяется тысячи раз.</p><p>Если в данных есть перекос, модель его повторит. Проверять её нужно на примерах, которых она не видела.</p>","Зачем проверять модель на новых примерах?",["Чтобы убедиться, что она не просто запомнила старые","Чтобы она работала быстрее","Чтобы уменьшить её размер"],0,"Запомнить ответы и понять закономерность это разные вещи."],
["Нейронные сети","<p>Искусственный нейрон умножает входы на веса, складывает и выдаёт число. Один нейрон проводит только прямую границу, как черта на листе бумаги.</p><p>Много нейронов, соединённых слоями, могут выучить очень сложные формы, например очертания кошки на фото.</p>","Что меняется во время обучения нейрона?",["Входные данные","Цвет точек","Веса"],2,"Данные остаются теми же, подстраиваются веса."],
["Языковые модели","<p>Большая языковая модель получает текст и предсказывает следующий токен, потом следующий, и так составляет ответ.</p><p>Она обучена на огромном количестве текстов, а затем дополнительно настроена, чтобы полезно отвечать на запросы.</p>","Как языковая модель составляет ответ?",["Копирует готовую страницу из интернета","Предсказывает текст по кусочкам","Спрашивает у человека"],1,"Ответ строится шаг за шагом, токен за токеном."],
["Как писать запросы","<p>Хороший запрос говорит, <b>что</b> нужно, <b>для кого</b> и <b>в каком виде</b>.</p><p>Слабо: «Расскажи про космос».<br>Лучше: «Объясни ребёнку 10 лет, почему Луна меняет форму. Пять предложений и один пример с лампой».</p>","Какой запрос лучше?",["«Помоги с письмом»","«Напиши вежливое письмо соседу о ночном шуме, до 80 слов»","«Письмо!!!»"],1,"Есть адресат, тема, тон и объём."],
["Ошибки и безопасность","<p>Модель может уверенно ошибаться: выдумать факт, цитату или ссылку. Важное проверяйте по надёжным источникам.</p><p>Не отправляйте в чат пароли, номера карт и чужие личные данные.</p>","Модель назвала точную дату и источник. Что делать?",["Поверить, раз звучит уверенно","Проверить по самому источнику","Спросить модель, уверена ли она, и на этом закончить"],1,"Уверенный тон не доказывает правоту."],
["Компьютерное зрение","<p>Для компьютера картинка это таблица чисел: у каждой точки (пикселя) есть яркость или цвет.</p><p>Модель учится на множестве подписанных фото и замечает сначала простое (края, пятна), а потом сложное (глаза, колёса). Так телефон находит лица на снимке.</p>","Что компьютер получает на вход, когда «смотрит» на фото?",["Описание словами","Числа, описывающие пиксели","Названия предметов"],1,"Картинка для модели это набор чисел."],
["Генерация картинок","<p>Многие генераторы картинок работают так: начинают со случайного шума и шаг за шагом убирают его, пока не получится изображение, подходящее под описание. Такие модели называют <b>диффузионными</b>.</p><p>Они могут ошибаться в деталях, например в надписях или числе пальцев. Реалистичная картинка ещё не доказывает, что событие было.</p>","С чего начинает диффузионная модель?",["С готовой фотографии из интернета","С чистого листа и карандаша","Со случайного шума"],2,"Изображение постепенно проявляется из шума."],
["Этика ИИ","<p>Модель может повторять предубеждения из данных, например хуже узнавать людей, которых было мало в примерах.</p><p>Полезные правила: не выдавайте чужое лицо или голос за настоящие, берегите личные данные и не оставляйте важные решения о людях только машине.</p>","Модель помогает отбирать кандидатов на работу. Как поступить правильно?",["Проверять её на несправедливость и оставить решение человеку","Полностью доверить ей решение","Скрыть от всех, что она используется"],0,"Важные решения о людях требуют проверки и ответственности."],
["Обучение с подкреплением","<p>Здесь модель учится на пробах и ошибках. Она действует, получает награду или штраф и постепенно выбирает действия, которые приносят больше наград.</p><p>Так можно научить программу играть или робота ходить. Награду нужно придумать аккуратно: модель добивается именно того, за что её награждают.</p>","Откуда модель узнаёт, что действует удачно?",["Из награды","Из словаря","Из цвета экрана"],0,"Награда показывает, какие действия стоит повторять."],
["Рекомендательные системы","<p>Они подсказывают фильмы, музыку и товары. Система смотрит, что вы выбирали раньше и что нравилось людям с похожими вкусами.</p><p>Из-за этого можно видеть всё больше одного и того же. Помогает самому искать новые темы и источники.</p>","На чём обычно строится рекомендация?",["Только на случайности","На прошлых выборах ваших и похожих пользователей","На прогнозе погоды"],1,"Система ищет закономерности в поведении."],
["Краткая история ИИ","<p>1950: Алан Тьюринг предложил проверку, может ли машина в разговоре сойти за человека.</p><p>1956: на семинаре в Дартмуте закрепилось название «искусственный интеллект».</p><p>2012: нейросети резко улучшили распознавание картинок. 2017: появилась архитектура «трансформер». 2022: вышел ChatGPT, и языковые модели стали известны широкой публике.</p>","Что появилось раньше?",["ChatGPT","Трансформер","Название «искусственный интеллект»"],2,"Название закрепилось в 1956 году."]];
// Рисунки ручкой к урокам, по порядку
const D=[
'<path d="M46 60c-1-9-14-14-14-30a28 28 0 0 1 56 0c0 16-13 21-14 30zM48 67h25M51 74h19M56 81h9M52 58l-5-22 7 6 6-7 6 7 7-6-5 22"/><path class="r" d="M18 30H8M112 30h-10M27 8l-6-6M93 8l6-6"/>',
'<path d="M16 6v72h94M12 11l4-6 4 6M105 74l6 4-6 4M32 66l1 1M42 52l1 1M50 60l1 1M60 42l1 1M71 46l1 1M80 28l1 1M92 30l1 1M30 54l1 1" /><path class="r" d="M22 72 104 14"/>',
'<circle cx="18" cy="16" r="9"/><circle cx="18" cy="45" r="9"/><circle cx="18" cy="74" r="9"/><circle cx="62" cy="29" r="9"/><circle cx="62" cy="61" r="9"/><path d="m27 18 26 9M26 22l28 33M27 42l26-10M27 48l26 10M24 67l31-31M27 72l26-8M71 32l22 9M71 58l22-9"/><circle class="r" cx="102" cy="45" r="10"/>',
'<path d="M12 8h94q6 0 6 6v44q0 6-6 6H50L30 82l2-18H12q-6 0-6-6V14q0-6 6-6zM20 24h26M54 24h20M82 24h16M20 42h18M46 42h14"/><path class="r" d="M68 48h28M68 34v14"/>',
'<path d="M14 6h62v76H14zM24 22h40M24 36h40M24 50h26M24 64h16"/><path class="r" d="m58 72 4-14 38-38 10 10-38 38zM92 28l10 10M58 72l6-2"/>',
'<path d="M28 40h64v42H28zM40 40V26a20 20 0 0 1 40 0v14"/><path class="r" d="M60 56a5 5 0 1 0 .1 0M60 66v8"/>',
'<path d="M6 46q54-58 108 0-54 54-108 0zM24 24l-7-9M44 13l-3-10M76 13l3-10M96 24l7-9"/><circle cx="60" cy="44" r="19"/><path class="r" d="M52 36h16v16H52zM60 36v16M52 44h16"/>',
'<path d="M10 8h100v74H10zM16 72l26-32 18 20 12-12 32 26"/><circle class="r" cx="84" cy="28" r="8"/><path d="M20 18l1 1M32 24l1 1M46 16l1 1M24 36l1 1M58 26l1 1M56 40l1 1M68 16l1 1M100 46l1 1M100 18l1 1"/>',
'<path d="M60 8v70M40 82h40M20 20l80-4M20 20 6 52h28zM100 16 86 48h28zM6 52q14 14 28 0M86 48q14 14 28 0"/><path class="r" d="M20 47c-9-7-4-12 0-7 4-5 9 0 0 7"/><circle cx="60" cy="8" r="3"/>',
'<path d="M38 8h44v22q0 24-22 26Q38 54 38 30zM38 14H22q0 22 18 24M82 14h16q0 22-18 24M60 56v14M44 82q0-12 16-12t16 12z"/><path class="r" d="m60 16 4 8 8 1-6 6 2 8-8-4-8 4 2-8-6-6 8-1z"/>',
'<path d="M8 14h70v54H8zM8 26h70M8 56h70M20 14v12M34 14v12M48 14v12M62 14v12M20 56v12M34 56v12M48 56v12M62 56v12M37 34v14l12-7z"/><path class="r" d="M98 62C70 42 88 26 98 40c10-14 28 2 0 22z"/>',
'<circle cx="60" cy="46" r="36"/><path d="M60 14v5M60 73v5M28 46h5M87 46h5"/><path class="r" d="M60 24v22l16 10"/><path d="M8 30A54 54 0 0 1 30 4M8 30l-2-10M8 30l10-3"/>'];
let done={};try{done=JSON.parse(localStorage.getItem("done"))||{}}catch(e){}
if(typeof done!=="object")done={};
const $=id=>document.getElementById(id),box=$("lessons"),route=$("route"),stops=[];
function progress(){const n=L.filter((_,i)=>done[i]).length;prog.value=n;ptext.textContent=n===L.length?"Все "+n+" уроков пройдены. Вы молодец!":"Пройдено "+n+" из "+L.length+". Урок засчитывается после верного ответа.";
stops.forEach((s,i)=>{s.classList.toggle("ok",!!done[i]);s.setAttribute("aria-label","Урок "+(i+1)+". "+L[i][0]+(done[i]?", пройден":""))})}
function open(i,go){
[...box.children].forEach((x,j)=>x.hidden=j!==i);
stops.forEach((s,j)=>j===i?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current"));
if(go){box.scrollIntoView();box.children[i].querySelector("h3").focus({preventScroll:true})}}
L.forEach((l,i)=>{
const s=document.createElement("button");s.innerHTML=`<i>${i+1}</i><span>${l[0]}</span>`;s.onclick=()=>open(i,true);route.appendChild(s);stops.push(s);
const d=document.createElement("article");d.className="lesson";
d.innerHTML=`<div class="page theory"><h3 tabindex="-1">${i+1}. ${l[0]}</h3>${l[1]}<svg class="doodle" viewBox="0 0 120 88" aria-hidden="true">${D[i]}</svg></div><div class="page work"><div class="quiz"><b>${l[2]}</b><div class="opts"></div><p role="status"></p></div><div class="turn"></div></div>`;
const opts=d.querySelector(".opts"),out=d.querySelector("[role=status]"),turn=d.querySelector(".turn");
if(i){const b=document.createElement("button");b.textContent="Назад";b.onclick=()=>open(i-1,true);turn.appendChild(b)}
if(i<L.length-1){const b=document.createElement("button");b.textContent="Следующий урок";b.className="primary";b.onclick=()=>open(i+1,true);turn.appendChild(b)}
l[3].forEach((t,j)=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>{
opts.querySelectorAll("button").forEach(x=>x.className="");
const ok=j===l[4];b.className=ok?"right":"wrong";
out.textContent=ok?"Точно! "+l[5]:"Почти! Загляните в урок ещё раз и попробуйте снова.";
if(ok){done[i]=1;try{localStorage.setItem("done",JSON.stringify(done))}catch(e){}progress()}};opts.appendChild(b)});
box.appendChild(d)});
progress();
open(Math.max(0,L.findIndex((_,i)=>!done[i])));

// Маршрут змейкой: чётные ряды идут справа налево, пунктир соединяет кружки
const line=document.createElementNS("http://www.w3.org/2000/svg","svg"),path=document.createElementNS("http://www.w3.org/2000/svg","path");
line.setAttribute("aria-hidden","true");line.appendChild(path);route.prepend(line);
function draw(){
const w=route.clientWidth,n=w<330?2:w<560?3:w<900?4:6;
route.style.gridTemplateColumns=`repeat(${n},minmax(0,1fr))`;
stops.forEach((s,i)=>{const r=Math.floor(i/n),c=i%n;s.style.gridRow=r+1;s.style.gridColumn=(r%2?n-c:c+1)});
const p=stops.map(s=>[s.offsetLeft+s.offsetWidth/2,s.offsetTop+32]);
path.setAttribute("d",p.map(([x,y],i)=>{if(!i)return`M${x} ${y}`;const [a,b]=p[i-1];
if(Math.floor(i/n)!==Math.floor((i-1)/n)){const k=x>w/2?1:-1,o=k*Math.min(90,w/n*.6);return`C${a+o} ${b} ${x+o} ${y} ${x} ${y}`}
const m=(x-a)/3,h=i%2?-22:22;return`C${a+m} ${b+h} ${x-m} ${y+h} ${x} ${y}`}).join(""))}
const ro=new ResizeObserver(draw);ro.observe(route);draw();

const demo=document.createElement("div");demo.className="demo";
demo.innerHTML=`<b>Опыт: угадай следующее слово</b><p>Эта крошечная «модель» считает, какие слова идут друг за другом в тексте ниже. Измените текст и посмотрите, как изменятся подсказки. Она помнит только одно предыдущее слово, а большие модели учитывают гораздо больше текста.</p><textarea id="corpus" rows="4" aria-label="Текст для обучения">кот любит молоко. кот любит спать. кот ловит мышь. собака любит гулять. собака любит кость.</textarea><p id="phrase" role="status"></p><div id="words" class="row"></div><div class="row"><button id="again">Начать фразу заново</button></div>`;
box.children[3].querySelector(".quiz").before(demo);
let said=[];
function suggest(){
const t=corpus.value.toLowerCase().match(/[a-zа-яё0-9-]+|[.!?]/gi)||[],last=said[said.length-1]||".",n=new Map();
t.forEach((x,i)=>{const prev=i?t[i-1]:".";if(/[.!?]/.test(prev)===/[.!?]/.test(last)&&(/[.!?]/.test(last)||prev===last)&&!/[.!?]/.test(x))n.set(x,(n.get(x)||0)+1)});
const total=[...n.values()].reduce((a,b)=>a+b,0);
phrase.textContent=said.length?"Фраза: "+said.join(" "):"Выберите первое слово:";
words.textContent=total?"":"Модель не знает, чем продолжить.";
[...n].sort((a,b)=>b[1]-a[1]).slice(0,5).forEach(([w,c])=>{const b=document.createElement("button");b.textContent=w+" · "+Math.round(100*c/total)+"%";b.onclick=()=>{said.push(w);suggest()};words.appendChild(b)})}
again.onclick=()=>{said=[];suggest()};corpus.oninput=again.onclick;suggest();
wipe.onclick=()=>{done={};try{localStorage.removeItem("done")}catch(e){}box.querySelectorAll(".quiz button").forEach(x=>x.classList.remove("right","wrong"));box.querySelectorAll(".quiz>p[role=status]").forEach(x=>x.textContent="");progress();clearExam();tasks.querySelectorAll("input").forEach(x=>x.value="");tasks.querySelectorAll("p").forEach(x=>x.textContent="")};

const T=[
["Переменная хранит значение.","weight = 2\nx = 5\nprint(weight * x)","10","Умножьте значение weight на значение x."],
["Нейрон складывает входы, умноженные на веса.","x1 = 3\nx2 = 4\nprint(x1 * 2 + x2 * 1)","10","Сначала два умножения, потом сложение."],
["Условие превращает число в ответ.","s = 7\nif s > 5:\n    print(\"кот\")\nelse:\n    print(\"собака\")","кот","Проверьте, больше ли 7, чем 5."],
["Цикл повторяет действие: так идёт обучение.","w = 0\nfor step in range(3):\n    w = w + 2\nprint(w)","6","range(3) повторяет действие три раза."]];
T.forEach(([title,code,ans,hint],i)=>{const d=document.createElement("div");d.className="task sq";
d.innerHTML=`<b>${i+1}. ${title}</b><pre></pre><div class="row"><input type="text" aria-label="Ваш ответ" autocomplete="off"><button>Проверить ответ</button></div><p role="status"></p>`;
d.querySelector("pre").textContent=code;const inp=d.querySelector("input"),out=d.querySelector("p");
d.querySelector("button").onclick=()=>{out.textContent=inp.value.trim().toLowerCase()===ans?"Получилось!":"Пока нет. Подсказка: "+hint};tasks.appendChild(d)});
const E=[
["Как машинное обучение находит правила?",["Из примеров","Программист пишет каждое"],0],
["Что подстраивается при обучении нейрона?",["Веса","Входные данные"],0],
["Зачем нужны новые примеры для проверки?",["Чтобы обучение шло быстрее","Чтобы отличить понимание от запоминания"],1],
["Что предсказывает языковая модель?",["Следующий токен","Мысли пользователя"],0],
["Что добавить в хороший запрос?",["Побольше восклицательных знаков","Цель, адресата и формат"],1],
["Что такое галлюцинация модели?",["Сбой экрана","Уверенный, но неверный ответ"],1],
["Чем является картинка для модели?",["Набором чисел","Рассказом"],0],
["Кто отвечает за важное решение о человеке?",["Только программа","Люди, которые её применяют"],1]];
E.forEach(([q,opts],i)=>{const set=document.createElement("fieldset");set.innerHTML=`<legend>${i+1}. ${q}</legend>`+opts.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join("");exam.appendChild(set)});
const picked=i=>exam.querySelector(`input[name=q${i}]:checked`);
check.onclick=()=>{const left=E.filter((_,i)=>!picked(i)).length;if(left){grade.hidden=true;score.textContent="Ответьте ещё на вопросы: "+left+".";return}
const wrong=E.map((e,i)=>+picked(i).value===e[2]?null:i+1).filter(Boolean);
E.forEach((_,i)=>exam.children[i].classList.toggle("miss",wrong.includes(i+1)));
const n=E.length-wrong.length;grade.textContent=n===E.length?5:n>5?4:n>3?3:2;grade.hidden=false;
score.textContent="Верно "+(E.length-wrong.length)+" из "+E.length+". "+(wrong.length?"Повторите вопросы: "+wrong.join(", ")+".":"Отличный результат!")};
const clearExam=()=>{exam.querySelectorAll("input").forEach(x=>x.checked=false);exam.querySelectorAll(".miss").forEach(x=>x.classList.remove("miss"));grade.hidden=true;score.textContent=""};
retry.onclick=clearExam;

const M=["Вы выиграли приз! Перейдите по ссылке","Мама, я буду дома к семи","Срочно получите бесплатный подарок","Завтра урок в десять, не забудь тетрадь","Только сегодня: деньги бесплатно по ссылке","Привет! Пойдём вечером гулять?","Ваш приз ждёт, отправьте деньги за доставку","Купи, пожалуйста, хлеб по дороге домой"];
let seen,bank,picks;
// Стрелка шкалы: p в процентах, null означает «решить нельзя»
const aim=p=>{scale.classList.toggle("off",p===null);needle.style.left=(p===null?50:Math.min(96,Math.max(4,p)))+"%"};
const stems=t=>(t.toLowerCase().match(/[a-zа-яё]{3,}/g)||[]).map(w=>w.slice(0,4));
function predict(){
const [sp,ok]=bank;aim(null);
if(!sp.n||!ok.n){verdict.textContent="Нужен хотя бы один пример спама и один обычный.";return}
const words=probe.value.match(/[a-zа-яё]{3,}/gi)||[],V=new Set([...sp.w.keys(),...ok.w.keys()]).size;
let d=0,bad=[],good=[];
words.forEach(x=>{const k=x.toLowerCase().slice(0,4),a=sp.w.get(k)||0,b=ok.w.get(k)||0;if(!a&&!b)return;d+=Math.log((a+1)/(sp.total+V))-Math.log((b+1)/(ok.total+V));if(a>b)bad.push(x);if(b>a)good.push(x)});
if(!bad.length&&!good.length){verdict.textContent="Компьютер не может решить: в примерах не было слов, которые помогли бы.";return}
const p=Math.round(100/(1+Math.exp(-d)));aim(p);
verdict.textContent=(p>50?"Похоже на спам.":p<50?"Похоже на обычное сообщение.":"Компьютер сомневается.")+(bad.length?" Слова из спама: "+bad.join(", ")+".":"")+(good.length?" Слова из обычных: "+good.join(", ")+".":"")}
function show(){
const end=seen>=M.length;
msg.textContent=end?"Примеры закончились. Теперь проверяйте!":"«"+M[seen]+"»";
[isSpam,isHam].forEach((b,i)=>{b.disabled=end;b.style.setProperty("--n",bank[i].n);b.querySelector("i").textContent=bank[i].n});
ticks.innerHTML=M.map((_,i)=>`<i class="${["s","h"][picks[i]]||""}"></i>`).join("");
count.textContent="Изучено примеров: "+seen+" из "+M.length;predict()}
function learn(c){const x=bank[c];x.n++;picks.push(c);stems(M[seen]).forEach(k=>{x.w.set(k,(x.w.get(k)||0)+1);x.total++});seen++;show()}
function restart(){seen=0;picks=[];bank=[0,1].map(()=>({n:0,total:0,w:new Map()}));show()}
isSpam.onclick=()=>learn(0);isHam.onclick=()=>learn(1);forget.onclick=restart;probe.oninput=predict;restart();

const links=[...document.querySelectorAll(".top a")];
function onScroll(){
const max=document.documentElement.scrollHeight-innerHeight;
bar.style.transform="scaleX("+(max>0?Math.min(1,scrollY/max):0)+")";
let now=null;links.forEach(a=>{if(document.querySelector(a.hash).getBoundingClientRect().top<120)now=a});
links.forEach(a=>a===now?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))}
addEventListener("scroll",onScroll,{passive:true});addEventListener("resize",onScroll);
up.onclick=()=>scrollTo({top:0});onScroll();
