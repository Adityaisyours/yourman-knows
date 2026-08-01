// =====================================================
// FOR MY DARLING ❤️
// script.js
// PART 1
// =====================================================

// -----------------------------
// ELEMENTS
// -----------------------------

const question = document.getElementById("question");

const yesButton = document.getElementById("yes-button");

const noButton = document.getElementById("no-button");

const options = document.getElementById("options");

const imageContainer = document.getElementById("image-container");

const envelopeScreen = document.getElementById("envelope-screen");

const endingScreen = document.getElementById("ending-screen");

const transition = document.getElementById("transition-screen");

const music = document.getElementById("bgMusic");

const envelope = document.querySelector(".envelope");

const openEnvelope = document.getElementById("open-envelope");

const typedLetter = document.getElementById("typed-letter");

// -----------------------------
// VARIABLES
// -----------------------------

let yesScale = 1;

let noClicks = 0;

// -----------------------------
// LETTER
// -----------------------------

const loveLetter =

`Eyes may sometimes feel heavy darling,

but believe me...

I love you more than anybody can.

Love may seem simple,

but that doesn't mean

you are not my spotlight.

You are like a cigarette...

Every hit makes me

adore you even more.

Maybe this isn't much,

but this is my heart

speaking only to you.

I Love You Forever ❤️`;

// -----------------------------
// START
// -----------------------------

window.onload = () => {

displayCat();

}

// -----------------------------
// BUTTON LOGIC
// -----------------------------

function selectOption(option){

if(option==="yes"){

whitePinkFlash();

}

else{

growYes();

}

}

// -----------------------------
// NO BUTTON
// -----------------------------

function growYes(){

noClicks++;

const texts=[

"You Sure?",

"Really?",

"Think Again 😭",

"Please? 🥺",

"Last Chance ❤️"

];

if(noClicks<texts.length){

noButton.innerText=texts[noClicks];

}

yesScale+=0.30;

yesButton.style.transform=

`scale(${yesScale})`;

}

// -----------------------------
// FLASH
// -----------------------------

function whitePinkFlash(){

let count=0;

const interval=setInterval(()=>{

document.body.classList.toggle("flashPink");

count++;

if(count>=10){

clearInterval(interval);

document.body.classList.remove("flashPink");

startLoveStory();

}

},300);

}

// -----------------------------
// CAT
// -----------------------------

function displayCat(){

imageContainer.innerHTML="";

const img=new Image();

img.src="cat.gif";

img.alt="Cat";

img.onload=()=>{

imageContainer.appendChild(img);

};

}

// -----------------------------
// CAT HEART
// -----------------------------

function displayCatHeart(){

imageContainer.innerHTML="";

const img=new Image();

img.src="cat-heart.gif";

img.alt="Cat Heart";

img.onload=()=>{

imageContainer.appendChild(img);

};

}

// -----------------------------
// LOVE STORY
// -----------------------------

function startLoveStory(){

question.style.display="none";

options.style.display="none";

displayCatHeart();

setTimeout(()=>{

showEnvelope();

},2000);

}
// SCRIPT PART 2
// Letter Animation + Typing + Hearts + Ending

const envelope = document.querySelector(".envelope");
const letter = document.querySelector(".letter");
const message = document.querySelector(".typing-text");
const ending = document.querySelector(".ending");

let text = `
My Love ❤️

I don't know how to explain how special you are
in my life...

But one thing I know,
you make my normal days beautiful.

Your smile, your talks,
and your presence means a lot to me.

Thank you for being my happiness,
my support and my favourite person.

Today is Girlfriend's Day,
and I just want to say...

I LOVE YOU ❤️

Always stay happy,
keep smiling,
and remember that someone is always
proud of you.

- Aditya ❤️
`;

let index = 0;


// Envelope Click

envelope.addEventListener("click",()=>{

    envelope.classList.add("open");

    setTimeout(()=>{

        letter.classList.add("show");

        startTyping();

    },1200);

});


// Type Writer Effect

function startTyping(){

    if(index < text.length){

        message.innerHTML += text.charAt(index);

        index++;

        setTimeout(startTyping,40);

    }
    else{

        setTimeout(()=>{

            showHearts();

        },1000);

    }

}


// Floating Hearts

function showHearts(){

    for(let i=0;i<30;i++){

        let heart=document.createElement("div");

        heart.className="heart";

        heart.innerHTML="❤️";

        heart.style.left=Math.random()*100+"%";

        heart.style.animationDuration=
        (3+Math.random()*3)+"s";


        document.body.appendChild(heart);


        setTimeout(()=>{

            heart.remove();

        },6000);

    }


    setTimeout(()=>{

        ending.style.display="flex";

        ending.classList.add("fade");

    },3000);

}



// Final Screen Button

const finalBtn=document.querySelector(".final-btn");


if(finalBtn){

finalBtn.addEventListener("click",()=>{

    ending.innerHTML=`

    <div class="final-love">

    <h1>I Love You ❤️</h1>

    <p>
    Happy Girlfriend's Day My Love 💗
    </p>

    <span>
    Forever Yours - Aditya ❤️
    </span>

    </div>

    `;

});

}
/* SCRIPT PART 3 */
/* Premium Girlfriend Day Website Effects */

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Poppins',sans-serif;
}


body{

    height:100vh;
    overflow:hidden;
    background:
    linear-gradient(135deg,#ff9a9e,#fad0c4);

    display:flex;
    justify-content:center;
    align-items:center;

}


/* Envelope */

.envelope{

    width:260px;
    height:180px;
    background:#ff4f81;
    position:relative;
    cursor:pointer;

    border-radius:10px;

    box-shadow:
    0 20px 50px rgba(0,0,0,.25);

    transition:.8s;

}


.envelope:before{

    content:"";

    position:absolute;

    top:0;
    left:0;

    border-left:130px solid transparent;
    border-right:130px solid transparent;

    border-top:100px solid #ff759b;

    transform-origin:top;

    transition:.8s;

}



.envelope.open:before{

    transform:rotateX(180deg);

}



.envelope.open{

    transform:
    translateY(-120px)
    scale(.9);

}



/* Letter */

.letter{

    position:absolute;

    width:320px;
    min-height:420px;

    background:white;

    border-radius:15px;

    padding:30px;

    opacity:0;

    transform:
    translateY(100px)
    scale(.5);

    transition:1s;

    box-shadow:
    0 30px 80px rgba(0,0,0,.25);

}



.letter.show{

    opacity:1;

    transform:
    translateY(0)
    scale(1);

}



.typing-text{

    font-size:16px;

    line-height:1.8;

    color:#444;

    white-space:pre-line;

}



/* Floating Hearts */

.heart{

    position:absolute;

    bottom:-50px;

    font-size:25px;

    animation:
    float 5s linear forwards;

}



@keyframes float{


0%{

    transform:
    translateY(0)
    rotate(0deg);

    opacity:1;

}



100%{

    transform:
    translateY(-110vh)
    rotate(360deg);

    opacity:0;

}


}



/* Ending Screen */


.ending{

    display:none;

    position:absolute;

    inset:0;

    justify-content:center;

    align-items:center;

    background:
    rgba(255,255,255,.15);

    backdrop-filter:blur(15px);

}



.final-love{

    text-align:center;

    animation:
    zoom 1s ease;

}



.final-love h1{

    font-size:60px;

    color:white;

    text-shadow:
    0 0 20px #ff2f68;

}



.final-love p{

    margin-top:20px;

    font-size:25px;

    color:white;

}



.final-love span{

    display:block;

    margin-top:20px;

    color:white;

    font-size:18px;

}



@keyframes zoom{


from{

    transform:scale(.5);

    opacity:0;

}


to{

    transform:scale(1);

    opacity:1;

}


}



/* Mobile Responsive */


@media(max-width:500px){


.letter{

    width:90%;

    min-height:380px;

}



.final-love h1{

    font-size:40px;

}


}