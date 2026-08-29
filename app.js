const screen = document.getElementById("screen");
const backBtn = document.getElementById("backBtn");
const speakBtn = document.getElementById("speakBtn");

let page = "home";
let historyPages = [];

const A = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];

const N = [1,2,3,4,5,6,7,8,9,10];

const U = [
"ا","ب","پ","ت","ٹ","ث","ج","چ","ح","خ",
"د","ڈ","ذ","ر","ڑ","ز","ژ","س","ش","ص",
"ض","ط","ظ","ع","غ","ف","ق","ک","گ","ل",
"م","ن","و","ہ","ء","ی","ے"
];

const UN = [
"الف","بے","پے","تے","ٹے","ثے","جیم","چے","حے","خے",
"دال","ڈال","ذال","رے","ڑے","زے","ژے","سین","شین","صاد",
"ضاد","طوئے","ظوئے","عین","غین","فے","قاف","کاف","گاف","لام",
"میم","نون","واو","ہے","ہمزہ","یے","بڑی ے"
];

const words = {

A:["Apple","سیب"],
B:["Ball","گیند"],
C:["Cat","بلی"],
D:["Dog","کتا"],
E:["Elephant","ہاتھی"],
F:["Fish","مچھلی"],
G:["Grapes","انگور"],
H:["Hat","ٹوپی"],
I:["Ice cream","آئس کریم"],
J:["Juice","جوس"],
K:["Kite","پتنگ"],
L:["Lion","شیر"],
M:["Mango","آم"],
N:["Nest","گھونسلا"],
O:["Orange","مالٹا"],
P:["Parrot","طوطا"],
Q:["Queen","ملکہ"],
R:["Rabbit","خرگوش"],
S:["Sun","سورج"],
T:["Tiger","شیر"],
U:["Umbrella","چھتری"],
V:["Van","وین"],
W:["Watch","گھڑی"],
X:["Xylophone","زائلوفون"],
Y:["Yo-yo","یو یو"],
Z:["Zebra","زیبرا"]

};

function speak(text,lang="en-US"){

    if(!("speechSynthesis" in window)){
        alert("Text-to-Speech اس WebView میں دستیاب نہیں۔ Android TTS فعال کریں۔");
        return;
    }

    speechSynthesis.cancel();

    const u = new SpeechSynthesisUtterance(String(text));

    u.lang = lang;
    u.rate = .78;
    u.pitch = 1.04;

    speechSynthesis.speak(u);
}

function go(p,save=true){

    if(save && page !== p){
        historyPages.push(page);
    }

    page = p;
    render();
}

function back(){

    if(historyPages.length){
        page = historyPages.pop();
        render();
    }else{
        go("home",false);
    }
}

backBtn.onclick = back;

speakBtn.onclick = () => {

    speak(
        "Welcome to Nasri Class. Touch any lesson to learn.",
        "en-US"
    );

};

document
.querySelectorAll(".bottom-nav button")
.forEach(button => {

    button.onclick = () => {

        historyPages = [];

        go(button.dataset.page,false);

    };

});

function render(){

    backBtn.style.visibility =
        page === "home" ? "hidden" : "visible";

    if(page === "home") home();
    else if(page === "alphabet") alphabet();
    else if(page.startsWith("letter:")) letter(page.slice(7));
    else if(page === "numbers") numbers();
    else if(page === "urdu") urdu();
    else if(page === "poems") poems();
    else if(page === "quran") quran();
    else if(page === "drawing") drawing();
    else about();

}

function home(){

screen.innerHTML = `

<div class="page">

<section class="hero">

<img src="assets/child.png">

<h1>Nasri Class</h1>

<p>Learn | Read | Listen | Grow</p>

<button class="primary"
onclick="go('alphabet')">

🚀 Get Started

</button>

</section>

<h2 class="section-title">
⭐ Learning
</h2>

<div class="grid">

<button class="card c1"
onclick="go('alphabet')">

<div class="emoji">🔤</div>
<b>Alphabets</b>

</button>

<button class="card c2"
onclick="go('numbers')">

<div class="emoji">123</div>
<b>Numbers</b>

</button>

<button class="card c3"
onclick="go('urdu')">

<div class="emoji">ا ب پ</div>
<b>Urdu Letters</b>

</button>

<button class="card c4"
onclick="speak('Apple, Ball, Cat, Dog, Elephant, Fish')">

<div class="emoji">🍎</div>
<b>Words</b>

</button>

<button class="card c5"
onclick="go('poems')">

<div class="emoji">📖</div>
<b>Poems</b>

</button>

<button class="card c6"
onclick="go('quran')">

<div class="emoji">📗</div>
<b>Quran</b>

</button>

<button class="card c7"
onclick="go('drawing')">

<div class="emoji">🎨</div>
<b>Drawing</b>

</button>

<button class="card c8"
onclick="go('about')">

<div class="emoji">⭐</div>
<b>About</b>

</button>

</div>

<p class="note">
Touch any lesson to start learning.
</p>

</div>

`;

}

function alphabet(){

screen.innerHTML = `

<div class="page">

<h2 class="section-title">
🔤 Alphabets A-Z
</h2>

<div class="letters">

${A.map((x,i)=>`

<button
class="letter"
style="background:hsl(${(i*29)%360},75%,45%)"
onclick="go('letter:${x}')">

${x}

</button>

`).join("")}

</div>

<p class="note">
ہر حرف کو دبائیں اور آواز سنیں۔
</p>

</div>

`;

}

function letter(x){

const [word,urduWord] = words[x];

screen.innerHTML = `

<div class="page">

<div class="panel detail">

<div class="big-letter">
${x}
</div>

<h2>
${x} for ${word}
</h2>

<p>
${urduWord}
</p>

<button
class="speak"
onclick="speak('${x} for ${word}','en-US')">

🔊 Hear ${x}

</button>

<br><br>

<button
class="speak"
onclick="speak('${urduWord}','ur-PK')">

🔊 اردو سنیں

</button>

</div>

<h2 class="section-title">
A-Z
</h2>

<div class="letters">

${A.map((y,i)=>`

<button
class="letter"
style="background:hsl(${(i*29)%360},75%,45%)"
onclick="go('letter:${y}')">

${y}

</button>

`).join("")}

</div>

</div>

`;

}

function numbers(){

screen.innerHTML = `

<div class="page">

<h2 class="section-title">
🔢 Numbers 1-10
</h2>

<div class="letters">

${N.map(n=>`

<button
class="letter"
style="background:hsl(${n*31},75%,45%)"
onclick="speak('${n}')">

${n}

</button>

`).join("")}

</div>

<div class="panel detail"
style="margin-top:14px">

<button
class="speak"
onclick="N.forEach((n,i)=>setTimeout(()=>speak(n),i*650))">

🔊 Hear 1-10

</button>

</div>

</div>

`;

}

function urdu(){

screen.innerHTML = `

<div class="page urdu">

<h2 class="section-title">
اردو حروف
</h2>

<div class="letters">

${U.map((x,i)=>`

<button
class="letter"
style="background:hsl(${(i*17)%360},65%,42%)"
onclick="speak('${UN[i]}','ur-PK')">

${x}

</button>

`).join("")}

</div>

<div class="panel detail"
style="margin-top:14px">

<button
class="speak"
onclick="speak('اردو حروف سیکھیں','ur-PK')">

🔊 سنیں

</button>

</div>

</div>

`;

}

function poems(){

const english = [
"Twinkle Twinkle Little Star",
"My Little Star",
"Rain Rain Go Away",
"The Sun",
"A Happy Child"
];

const urdu = [
"وطن کی محبت",
"پھول",
"میرا اسکول",
"ماں",
"چندا ماما"
];

screen.innerHTML = `

<div class="page">

<h2 class="section-title">
English Poems
</h2>

<div class="list">

${english.map(x=>`

<div class="row">

<b>${x}</b>

<button onclick="speak('${x}','en-US')">
▶ Hear
</button>

</div>

`).join("")}

</div>

<h2 class="section-title">
اردو نظمیں
</h2>

<div class="list">

${urdu.map(x=>`

<div class="row urdu">

<b>${x}</b>

<button onclick="speak('${x}','ur-PK')">
▶ سنیں
</button>

</div>

`).join("")}

</div>

</div>

`;

}

function quran(){

const quranList = [
"Surah Al-Fatihah",
"Surah Al-Ikhlas",
"Surah Al-Falaq",
"Surah An-Nas"
];

screen.innerHTML = `

<div class="page">

<h2 class="section-title">
📖 Quran
</h2>

<div class="list">

${quranList.map(x=>`

<div class="row">

<b>${x}</b>

<button onclick="speak('${x}','en-US')">
🔊
</button>

</div>

`).join("")}

</div>

<div class="panel"
style="margin-top:14px;text-align:center">

<b>Audio</b>

<p>
مجاز MP3 فائلیں assets/audio میں شامل کی جا سکتی ہیں۔
</p>

</div>

</div>

`;

}

function about(){

screen.innerHTML = `

<div class="page">

<div class="panel about">

<img src="assets/child.png">

<h1>
Nasri Class
</h1>

<p>
Learn | Read | Listen | Grow
</p>

<span class="pill">
3D UI
</span>

<span class="pill">
Touch & Hear
</span>

<span class="pill">
Offline
</span>

<span class="pill">
Kids Friendly
</span>

<p>
<b>
Version 1.0.0
</b>
</p>

<img
class="preview"
src="assets/preview.png">

</div>

</div>

`;

}

function drawing(){

screen.innerHTML = `

<div class="page">

<h2 class="section-title">
🎨 Drawing / ڈرائنگ
</h2>

<div class="draw">

<canvas id="canvas"></canvas>

<div class="tools">

<button
class="color selected"
data-c="#111827"
style="background:#111827">
</button>

<button
class="color"
data-c="#ef4444"
style="background:#ef4444">
</button>

<button
class="color"
data-c="#2563eb"
style="background:#2563eb">
</button>

<button
class="color"
data-c="#16a34a"
style="background:#16a34a">
</button>

<button
class="color"
data-c="#f59e0b"
style="background:#f59e0b">
</button>

<button class="tool" id="minus">
−
</button>

<button class="tool" id="plus">
+
</button>

<button class="tool danger" id="clear">
صاف کریں
</button>

<button class="tool" id="save">
محفوظ کریں
</button>

</div>

</div>

<div class="panel"
style="margin-top:14px;text-align:center">

<b>
A لکھنے کی مشق
</b>

<p>
انگلی سے کینوس پر A یا کوئی بھی شکل بنائیں۔
</p>

</div>

</div>

`;

initCanvas();

}

function initCanvas(){

const canvas =
document.getElementById("canvas");

const ctx =
canvas.getContext("2d");

const rect =
canvas.getBoundingClientRect();

const ratio =
Math.max(1,window.devicePixelRatio || 1);

canvas.width =
rect.width * ratio;

canvas.height =
rect.height * ratio;

ctx.scale(ratio,ratio);

let drawing = false;
let last = null;
let color = "#111827";
let size = 8;

function point(e){

const r =
canvas.getBoundingClientRect();

return {
    x:e.clientX-r.left,
    y:e.clientY-r.top
};

}

canvas.addEventListener(
"pointerdown",
e=>{

drawing = true;

last = point(e);

canvas.setPointerCapture?.(
e.pointerId
);

e.preventDefault();

});

canvas.addEventListener(
"pointermove",
e=>{

if(!drawing) return;

const p = point(e);

ctx.strokeStyle = color;
ctx.lineWidth = size;
ctx.lineCap = "round";
ctx.lineJoin = "round";

ctx.beginPath();

ctx.moveTo(
last.x,
last.y
);

ctx.lineTo(
p.x,
p.y
);

ctx.stroke();

last = p;

e.preventDefault();

});

canvas.addEventListener(
"pointerup",
()=>{
    drawing=false;
    last=null;
});

canvas.addEventListener(
"pointercancel",
()=>{
    drawing=false;
    last=null;
});

document
.querySelectorAll(".color")
.forEach(button=>{

button.onclick=()=>{

color =
button.dataset.c;

document
.querySelectorAll(".color")
.forEach(x=>
x.classList.remove("selected")
);

button.classList.add("selected");

};

});

document.getElementById("minus")
.onclick=()=>{
    size=Math.max(2,size-2);
};

document.getElementById("plus")
.onclick=()=>{
    size=Math.min(32,size+2);
};

document.getElementById("clear")
.onclick=()=>{
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );
};

document.getElementById("save")
.onclick=()=>{

try{

localStorage.setItem(
"nasriDrawing",
canvas.toDataURL("image/png")
);

alert("ڈرائنگ محفوظ ہوگئی۔");

}catch(e){

alert("ڈرائنگ محفوظ نہیں ہو سکی۔");

}

};

}

render();
