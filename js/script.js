/* =========================================
   SECCIONES
========================================= */

const sections = {

    intro:
        document.getElementById("intro"),

    candles:
        document.getElementById("candles"),

    gift:
        document.getElementById("gift"),

    wishes:
        document.getElementById("wishes"),

    memories:
        document.getElementById("memories"),

    letter:
        document.getElementById("letter"),

    final:
        document.getElementById("final")

};


/* =========================================
   BOTONES
========================================= */

const startBtn =
    document.getElementById("startBtn");

const candleBtn =
    document.getElementById("candleBtn");

const blowBtn =
    document.getElementById("blowBtn");

const afterWishBtn =
    document.getElementById("afterWishBtn");

const giftBtn =
    document.getElementById("giftBtn");

const wishesBtn =
    document.getElementById("wishesBtn");

const memoriesBtn =
    document.getElementById("memoriesBtn");

const letterBtn =
    document.getElementById("letterBtn");

const wishMessage =
    document.getElementById("wishMessage");


/* =========================================
   MOSTRAR SECCIÓN
========================================= */

function showSection(section) {

    section.classList.remove("hidden");

    setTimeout(() => {

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    }, 50);

}


/* =========================================
   PORTADA
========================================= */

startBtn.addEventListener(
    "click",
    () => {

        showSection(
            sections.gift
        );

    }
);


/* =========================================
   BOTÓN DE LAS VELAS
========================================= */

candleBtn.addEventListener(
    "click",
    () => {

        const mensaje =
            "Gianella ya sopló sus velas";

        const whatsappURL =
            "https://wa.me/51936173480?text=" +
            encodeURIComponent(mensaje);

        window.open(
            whatsappURL,
            "_blank"
        );

    }
);


/* =========================================
   APAGAR VELAS
========================================= */

blowBtn.addEventListener(
    "click",
    () => {

        const flame =
            document.querySelector(".flame");


        /* Apagar llama */

        flame.classList.add(
            "flame-off"
        );


        /* Ocultar botón */

        blowBtn.style.display =
            "none";


        /* Mostrar mensaje */

        setTimeout(() => {

            wishMessage.classList.remove(
                "hidden"
            );

        }, 700);


        /* Confeti */

        createConfetti();


        /*
         * AQUÍ POSTERIORMENTE
         * CONECTAREMOS WHATSAPP
         */

    }
);


/* =========================================
   CONTINUAR DESPUÉS DE LAS VELAS
========================================= */

afterWishBtn.addEventListener(
    "click",
    () => {

        showSection(
            sections.gift
        );

    }
);


/* =========================================
   REGALO
========================================= */

giftBtn.addEventListener(
    "click",
    () => {

        showSection(
            sections.wishes
        );

    }
);


/* =========================================
   DESEOS
========================================= */

wishesBtn.addEventListener(
    "click",
    () => {

        showSection(
            sections.memories
        );

    }
);


/* =========================================
   RECUERDOS
========================================= */

memoriesBtn.addEventListener(
    "click",
    () => {

        showSection(
            sections.final
        );

    }
);


/* =========================================
   CARTA
========================================= */

letterBtn.addEventListener(
    "click",
    () => {

        showSection(
            sections.final
        );

    }
);


/* =========================================
   CONFETI
========================================= */

function createConfetti() {

    const pieces = 80;


    for (
        let i = 0;
        i < pieces;
        i++
    ) {

        const piece =
            document.createElement("span");


        piece.classList.add(
            "confetti"
        );


        piece.style.left =
            Math.random() * 100 + "vw";


        piece.style.animationDuration =
            2 + Math.random() * 3 + "s";


        piece.style.animationDelay =
            Math.random() * .5 + "s";


        piece.style.transform =
            `rotate(${Math.random() * 360}deg)`;


        document.body.appendChild(
            piece
        );


        setTimeout(() => {

            piece.remove();

        }, 5500);

    }

}