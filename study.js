const KEY="study",cards=[...document.querySelectorAll(".lesson")];
let done={};try{done=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){}
if(typeof done!=="object")done={};
function progress(){
const n=cards.filter(c=>done[c.id]).length;prog.value=n;
ptext.textContent=n===cards.length?"Все уроки пройдены. Вы молодец!":"Пройдено "+n+" из "+cards.length+". Урок засчитывается после верного ответа."}
cards.forEach(card=>{
const box=card.querySelector(".prompt"),note=card.querySelector(".copied"),out=card.querySelector(".quiz [role=status]");
// Поля подставляют слова в запрос, пустое поле показывает исходный пример
card.querySelectorAll("input").forEach(x=>x.oninput=()=>{note.textContent="";
box.querySelector(`[data-v="${x.dataset.f}"]`).textContent=x.value.trim()||x.defaultValue});
card.querySelector(".copy").onclick=async()=>{
try{await navigator.clipboard.writeText(box.textContent);note.textContent="Скопировано. Вставьте запрос в чат с ИИ."}
catch(e){getSelection().selectAllChildren(box);note.textContent="Текст выделен. Скопируйте его вручную."}};
const opts=card.querySelectorAll(".opts button");
opts.forEach(b=>b.onclick=()=>{
opts.forEach(x=>x.className="");
const ok="ok" in b.dataset;b.className=ok?"right":"wrong";
out.textContent=ok?"Точно! "+out.dataset.why:"Почти! Загляните в урок ещё раз и попробуйте снова.";
if(ok){done[card.id]=1;try{localStorage.setItem(KEY,JSON.stringify(done))}catch(e){}progress()}})});
progress();
