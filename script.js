// ================================
// Invitación para Xitlali ❤️
// Autor: ChatGPT
// ================================

// Elementos
const intro = document.getElementById("intro");
const invitation = document.getElementById("invitation");
const envelope = document.getElementById("openEnvelope");

const result = document.getElementById("result");

const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

const dateButtons = document.querySelectorAll(".dateBtn");

let selectedDate = "";

// ================================
// Abrir sobre
// ================================

envelope.addEventListener("click", () => {

    intro.style.opacity = "0";

    setTimeout(() => {

        intro.style.display = "none";
        invitation.classList.remove("hidden");

    },700);

});

// ================================
// Seleccionar fecha
// ================================

dateButtons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        dateButtons.forEach(b=>{

            b.style.background="#fff8ef";
            b.style.transform="scale(1)";

        });

        btn.style.background="#ffe3b0";
        btn.style.transform="scale(1.08)";

        selectedDate=btn.innerText.trim();

    });

});

// ================================
// Botón SI
// ================================

yesBtn.addEventListener("click",()=>{

    if(selectedDate===""){

        alert("🌸 Primero elige la fecha que más te guste.");

        return;

    }

    lanzarConfeti();

    result.innerHTML=`

        <h2>❤️ ¡Qué alegría!</h2>

        <br>

        Gracias por regalarme un poquito de tu tiempo.

        <br><br>

        Queda apartada la fecha:

        <br><br>

        <strong>${selectedDate}</strong>

        <br><br>

        Prometo hacer todo lo posible para que ese día sea especial.

        🌸

    `;

});

// ================================
// Botón NO que huye
// ================================

function moverBoton(){

    const ancho=window.innerWidth-160;

    const alto=window.innerHeight-120;

    const x=Math.random()*ancho;

    const y=Math.random()*alto;

    noBtn.style.left=x+"px";
    noBtn.style.top=y+"px";

}

noBtn.addEventListener("mouseenter",moverBoton);

noBtn.addEventListener("touchstart",(e)=>{

    e.preventDefault();

    moverBoton();

});

// ================================
// Confeti
// ================================

function lanzarConfeti(){

    for(let i=0;i<120;i++){

        crearConfeti();

    }

}

function crearConfeti(){

    const confeti=document.createElement("div");

    confeti.style.position="fixed";

    confeti.style.width="10px";

    confeti.style.height="10px";

    confeti.style.left=Math.random()*window.innerWidth+"px";

    confeti.style.top="-20px";

    confeti.style.borderRadius="50%";

    const colores=[
        "#FFD700",
        "#FF69B4",
        "#87CEEB",
        "#90EE90",
        "#FFA500",
        "#FFFFFF"
    ];

    confeti.style.background=colores[Math.floor(Math.random()*colores.length)];

    confeti.style.zIndex="9999";

    document.body.appendChild(confeti);

    let y=-20;

    const velocidad=2+Math.random()*5;

    const mover=setInterval(()=>{

        y+=velocidad;

        confeti.style.top=y+"px";

        confeti.style.left=(parseFloat(confeti.style.left)+Math.sin(y/30))+"px";

        if(y>window.innerHeight){

            clearInterval(mover);

            confeti.remove();

        }

    },15);

}

// ================================
// Partículas
// ================================

const particles=document.getElementById("particles");

for(let i=0;i<45;i++){

    const estrella=document.createElement("div");

    estrella.style.position="absolute";

    estrella.style.width="4px";

    estrella.style.height="4px";

    estrella.style.borderRadius="50%";

    estrella.style.background="rgba(255,255,255,.7)";

    estrella.style.left=Math.random()*100+"%";

    estrella.style.top=Math.random()*100+"%";

    estrella.style.animation=`flotar ${4+Math.random()*6}s infinite alternate`;

    particles.appendChild(estrella);

}

// ================================
// Corazones flotando
// ================================

setInterval(()=>{

    const heart=document.createElement("div");

    heart.innerHTML="❤️";

    heart.style.position="fixed";

    heart.style.left=Math.random()*100+"vw";

    heart.style.bottom="-30px";

    heart.style.fontSize=(18+Math.random()*15)+"px";

    heart.style.opacity=".8";

    heart.style.transition="6s linear";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.style.bottom="110vh";
        heart.style.opacity="0";

    },100);

    setTimeout(()=>{

        heart.remove();

    },6500);

},900);