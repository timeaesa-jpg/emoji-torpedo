import {initializeApp} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,signInAnonymously,onAuthStateChanged} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {getDatabase,ref,get,set,update,onValue} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import {firebaseConfig} from "./firebase-config.js";
const E=["🤪","🙈","🫦","👅","🍆","🍑","🍒","🍌","🌶️","🔥"],L=[5,4,3,3,2],$=x=>document.getElementById(x);
let db,uid,roomId,slot,data,off,ships=[],selected=0;
const readyCfg=firebaseConfig.apiKey&&!firebaseConfig.apiKey.startsWith("IDE_");
function msg(t){$("msg").textContent=t}function code(){return Math.random().toString(36).slice(2,8).toUpperCase()}
function cells(start,len,v){let r=Math.floor(start/10),c=start%10,a=[];for(let k=0;k<len;k++){let y=r+(v?k:0),x=c+(v?0:k);if(y>9||x>9)return null;a.push(y*10+x)}return a}
function taken(){return new Set(ships.flatMap(s=>s.cells))}
function touchesFleet(candidate){
 const occupied=taken();
 for(const cell of candidate){
  const r=Math.floor(cell/10),c=cell%10;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
   if(!dx&&!dy)continue;
   const y=r+dy,x=c+dx;
   if(y>=0&&y<10&&x>=0&&x<10&&occupied.has(y*10+x))return true;
  }
 }
 return false;
}
function board(el,mode,o={}){el.innerHTML="";let add=(t,cl,fn)=>{let b=document.createElement("button");b.className="cell "+cl;b.disabled=!fn;if(t==="__SHIP__"){let img=document.createElement("img");img.src="hajo.webp";img.alt="Hajó";img.className="ship-icon";b.append(img)}else{b.textContent=t||""}if(fn)b.onclick=fn;el.append(b)};add("","head");E.forEach(e=>add(e,"head"));for(let r=0;r<10;r++){add(r+1,"rowhead");for(let c=0;c<10;c++){let i=r*10+c,t="",cl="",fn=null;if(mode==="place"&&taken().has(i)){t="__SHIP__";cl="ship"}else if(mode==="place"){fn=()=>place(i)}if(mode==="own"){if(o.ships.flatMap(s=>s.cells).includes(i)){t="__SHIP__";cl="ship"}if(o.hits.includes(i)){t="💥";cl="hit"}if(o.misses.includes(i)){t="💧";cl="miss"}}if(mode==="target"){if(o.hits.includes(i)){t="💥";cl="hit"}else if(o.misses.includes(i)){t="💧";cl="miss"}else if(o.can)fn=()=>shoot(i)}add(t,cl,fn)}}}
function isPlaced(i){return ships.some(s=>s.i===i)}
function nextUnplaced(after){for(let step=1;step<=L.length;step++){let i=(after+step)%L.length;if(!isPlaced(i))return i}return -1}
function fleet(){let el=$("fleet");el.innerHTML="";L.forEach((n,i)=>{let done=isPlaced(i),b=document.createElement("button");b.type="button";b.className="tag"+(done?" placed":"")+(selected===i&&!done?" selected":"");b.textContent=(done?"✓ Lerakva · ":"🚢 ")+n+" mező";b.disabled=done;b.setAttribute("aria-disabled",String(done));if(!done)b.onclick=()=>{selected=i;renderPlace()};el.append(b)})}
function renderPlace(){if(isPlaced(selected)){let first=L.findIndex((_,i)=>!isPlaced(i));selected=first<0?0:first}fleet();board($("placement"),"place");$("ready").disabled=ships.length!==5}
function place(i){if(selected<0||isPlaced(selected))return;let placedIndex=selected,a=cells(i,L[placedIndex],$("vertical").checked);if(!a)return msg("A hajó nem fér el itt.");if(a.some(x=>taken().has(x)))return msg("Itt már áll hajó.");if(touchesFleet(a))return msg("A hajók nem érintkezhetnek. Hagyj legalább egy üres mezőt minden irányban!");ships.push({i:placedIndex,length:L[placedIndex],cells:a});selected=nextUnplaced(placedIndex);renderPlace();msg("Hajó elhelyezve. A következő hajó kijelölve.")}
function randomFleet(){ships=[];L.forEach((n,i)=>{let a=null;while(!a){let x=Math.floor(Math.random()*100),v=Math.random()<.5,t=cells(x,n,v);if(t&&!t.some(z=>taken().has(z))&&!touchesFleet(t))a=t}ships.push({i,length:n,cells:a})});renderPlace();msg("Elkészült a véletlen flotta.")}
async function init(){if(!readyCfg){$("conn").textContent="Beállítás szükséges";msg("A játék indításához töltsd ki a firebase-config.js fájlt a README szerint.");return}try{let app=initializeApp(firebaseConfig);let auth=getAuth(app);db=getDatabase(app);await signInAnonymously(auth);onAuthStateChanged(auth,u=>{if(u){uid=u.uid;$("conn").textContent="Online"}})}catch(e){console.error(e);$("conn").textContent="Hiba";msg("Firebase-kapcsolódási hiba. Ellenőrizd a beállításokat.")}}
function name(){return $("name").value.trim().slice(0,18)||"Játékos"}
async function create(){if(!uid)return msg("Még kapcsolódunk…");roomId=code();slot="p1";await set(ref(db,"rooms/"+roomId),{status:"waiting",turn:"p1",players:{p1:{uid,name:name(),ready:false},p2:null},ships:{},shots:{p1:{},p2:{}}});enter()}
async function join(){if(!uid)return msg("Még kapcsolódunk…");roomId=$("code").value.trim().toUpperCase();let r=ref(db,"rooms/"+roomId),s=await get(r);if(!s.exists())return msg("Nincs ilyen parti.");let d=s.val();if(d.players?.p1?.uid===uid)slot="p1";else if(d.players?.p2?.uid===uid)slot="p2";else if(!d.players?.p2){slot="p2";await update(r,{"players/p2":{uid,name:name(),ready:false}})}else return msg("Ez a parti már megtelt.");enter()}
function enter(){$("setup").classList.add("hide");$("game").classList.remove("hide");$("room").textContent="PARTI: "+roomId;renderPlace();$("copy").onclick=async()=>{let u=new URL(location.href);u.searchParams.set("room",roomId);await navigator.clipboard.writeText(u.href);msg("Meghívólink másolva!");};if(off)off();off=onValue(ref(db,"rooms/"+roomId),s=>{data=s.val();view()})}
function view(){let p=data.players||{};$("players").textContent=(p.p1?.name||"Várakozás")+" vs. "+(p.p2?.name||"Második játékosra vár");let battle=["battle","finished"].includes(data.status);$("place").classList.toggle("hide",battle);$("battle").classList.toggle("hide",!battle);$("msg").classList.toggle("hide",battle);
if(data.status==="waiting"){msg(slot==="p1"?"Várakozás a másik játékosra. Küldd el a meghívólinket!":"Helyezd el a hajóidat!");return}
if(data.status==="placing"){if(p[slot]?.ready){msg("A flottád kész. Várakozás az ellenfélre…");return}msg("Helyezd el a hajóidat!");return}
if(battle){let other=slot==="p1"?"p2":"p1",own=data.ships?.[slot]||[],os=data.shots?.[slot]||{},es=data.shots?.[other]||{},hits=Object.keys(os).filter(k=>os[k]==="hit").map(Number),miss=Object.keys(os).filter(k=>os[k]==="miss").map(Number),eh=Object.keys(es).filter(k=>es[k]==="hit").map(Number),em=Object.keys(es).filter(k=>es[k]==="miss").map(Number),can=data.turn===slot&&data.status==="battle";board($("own"),"own",{ships:own,hits:eh,misses:em});board($("target"),"target",{hits,misses:miss,can});$("targettitle").textContent=(p[other]?.name||"Ellenfél")+" táblája";let turnText=data.status==="finished"?(data.winner===slot?"Győztél! 🏆":"A másik játékos nyert."):(can?"Te következel!":"Az ellenfél következik.");msg(turnText);$("turnmsg").textContent=turnText}}
async function ready(){if(ships.length!==5)return;await update(ref(db,"rooms/"+roomId),{["ships/"+slot]:ships,["players/"+slot+"/ready"]:true,status:"placing"});let s=(await get(ref(db,"rooms/"+roomId))).val();if(s.players.p1.ready&&s.players.p2?.ready)await update(ref(db,"rooms/"+roomId),{status:"battle",turn:"p1"})}
async function shoot(i){
 if(data.status!=="battle"||data.turn!==slot)return;
 let other=slot==="p1"?"p2":"p1";
 if(data.shots?.[slot]?.[i])return;
 let target=data.ships?.[other]||[];
 let hit=target.some(s=>s.cells.includes(i));
 let shots={...(data.shots?.[slot]||{}),[i]:hit?"hit":"miss"};
 let sunk=hit?target.find(s=>s.cells.includes(i)&&s.cells.every(c=>shots[c]==="hit")):null;
 if(sunk){
  let occupied=new Set(target.flatMap(s=>s.cells));
  for(const cell of sunk.cells){
   let r=Math.floor(cell/10),c=cell%10;
   for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
    let y=r+dy,x=c+dx,j=y*10+x;
    if(y>=0&&y<10&&x>=0&&x<10&&!occupied.has(j)&&!shots[j])shots[j]="miss";
   }
  }
 }
 let won=target.flatMap(s=>s.cells).every(c=>shots[c]==="hit");
 let patch={["shots/"+slot]:shots,turn:hit&&!won?slot:other};
 if(won){patch.status="finished";patch.winner=slot}
 await update(ref(db,"rooms/"+roomId),patch)
}
$("create").onclick=create;$("join").onclick=join;$("ready").onclick=ready;$("random").onclick=randomFleet;$("vertical").onchange=renderPlace;$("horizontal").onchange=renderPlace;$("leave").onclick=()=>{if(off)off();$("game").classList.add("hide");$("setup").classList.remove("hide");ships=[];roomId=null};let q=new URLSearchParams(location.search).get("room");if(q)$("code").value=q;init();
