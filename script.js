// 1. Finn kalenderen i HTML
const calendar = document.getElementById("calendar");

// 2. Velg farger til lukene
const colors = [
    "#A52A36",
    "#4b3805",
    "#a30808",
    "#146d13",
    "#762B35",
    "#bb2626"
];
  
const surprises = {
    1: {
        type: "image",
        content: 'baking.png',
        message: "kan jeg by på no julebakgst?"
    },
    2:{
        type: "image",
        content: "maling.jpg",
        message: "Takk for at du er så lett å snakke med! "
    },
    3:{
        type: 'image',
        content:'middag.png',
        message:"Hva vil du ha til middag?"
    },
    4: {
        type:"image",
        content:'reinsdyr.jpg',
        message: "veldig glad i deg pappa!"},
    5: {
        type: "image",
        content: "hopp.jpg",
        message: "Savner dere ❤️ "
    },
     6:{
        type: 'image',
        content:'måking.png',
        message:"Trenger du en ekstra hånd?"
    },
    7: {type: "text",content:"Hva sa den ene snømannen til den andre? «Synes du også det lukter gulrot her?»"},

    8: {
        type: "image",
        content: "blond.jpg",
        message: "Husk å sette av tid til julekos i julestressen, gleder meg til jul med deg!❤️ "
    },
     9:{
        type: 'image',
        content:'50.jpg',
        message:"Takk for at du alltid stiller opp for meg pappa"
    },
     10:{type:"text", content: 'Hvorfor blir snømannen aldri sint? Han klarer alltid å holde seg kald. Hahah'
    },
    
    11: {type:"text", content: "Du er imponende sporty pappa, håper jeg kan arve din utholdenhet en dag❤️"},

    12: {type:"text", content: "Du er utrolig sterkt Pappa, ser opp til deg hver dag ❤️"},

    13:{
        type: 'image',
        content:'middag.png',
        message:"Hva vil du ha til middag?"
    },
    14:{type:'text',content:"Hva kaller du en snømann i juli? En vannpytt. Hahah"},
   
    15:{type:"image",
        content:'digital.jpg',
        message:"julefilmkveld?"
    },
    
    16: {
        type: "text",
        content: "Kjøre en sted og gå en tur?",
    },
    17: {
        type: "image",
        content: "ansiktsmaske.jpg",
        message: "Romjuls-spa? "
    },
    18:{
        type:'image',
        content:"rudolf.jpg",
        message:"Ha en suuuuper fredag, nå er det ikke lenge til vi ses!"},
    
    19:{type:"text",content:"Hva sier julenissen når han går baklengs? «Oh, oh, oh!» Haaha"},

    20: {
        type: "image",
        content: 'baking.png',
        message: "kan jeg by på no julebakgst?"
    },

    21:{
        type: "image",
        content: 'bunad.png',
        message: "Gleder meg til vi ses i kveld!"
    },
    
    24: { type: "text", content: "God jul! 🎄" }
};

// 3. Lag 24 luker
for (let day = 1; day <= 24; day++) {

    // Opprett en ny luke
    const door = document.createElement("button");

    // Legg til klassen door
    door.classList.add("door");

    // Skriv dagens nummer på luken
    door.textContent = day;

    // Velg farge fra fargelisten
   const randomColor = Math.floor(Math.random() * colors.length);
   door.style.backgroundColor = colors[randomColor];

    // Legg luken inn i kalenderen
    calendar.appendChild(door);

    // Når noen trykker på luken
    door.addEventListener("click", function() {
        const today = new Date();
        const currentMonth = today.getMonth() + 1;
        const currentDay = today.getDate();

        if (currentMonth === 12 && currentDay >= day) {
            openSurprise(day);
        } else {
            showLockedPopup(day);
        }
    });

}
function openSurprise(day) {
    const surprise = surprises[day] || {
        type: "text",
        content: "En liten julehilsen kommer snart! "
    };

    if (surprise.type === "text") {
        document.getElementById("popup-message").textContent = surprise.content;
    } 

    else if (surprise.type === "image") {
        document.getElementById("popup-message").innerHTML = `
            <img src="${surprise.content}" class="surprise-image">
            <p class="surprise-caption">${surprise.message}</p>
        `;
    }

    document.getElementById("popup").style.display = "flex";
}

function showPopup(message) {
    document.getElementById("popup-message").textContent = message;

    document.getElementById("popup").style.display = "flex";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}
function showLockedPopup(day) {
    document.getElementById("locked-message").textContent =
        `Denne luken åpnes ${day}. desember! 🔒`;

    document.getElementById("locked-popup").style.display = "flex";
}

function closeLockedPopup() {
    document.getElementById("locked-popup").style.display = "none";
}