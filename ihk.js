/////// CONFIG ///////
const email = "ausbilder@ausbilder.de";
const abteilung = "Technik";
const header = "Technik:";
const api = "https://pocketbase.abrendt.de/api/collections/ihk_recordbook/records"; // don't touch this
const icon = "https://img.abrendt.de/LAXi9/SeXuHoYO66.png/raw";
const usepocketbase = false;

let list = [];

///// END CONFIG /////

// Button erstellen und hinzufügen
const button = document.createElement("a");
const span = document.createElement("span");
const img = document.createElement("img");

span.appendChild(img);
button.appendChild(span);
button.className = "btn_profile_action btn_medium";
span.className = "ihk-button";
img.src = icon;
img.className = "reward_btn_icon";
img.style.width = "30px";
img.style.height = "auto";

const buttons = document.getElementsByClassName("login_inline")[0];
if (buttons) {
    buttons.appendChild(button);
}

let currently = [];

// Funktion zum Generieren der Inhalte
function generate() {
    const ausbabschnitt = document.getElementsByName("ausbabschnitt")[0];
    const mail = document.getElementsByName("ausbMail")[0];
    const mail2 = document.getElementsByName("ausbMail2")[0];
    const ausbinhalt1 = document.getElementsByName("ausbinhalt1")[0];

    if (!ausbabschnitt || !mail || !mail2 || !ausbinhalt1) {
        console.error("Ein oder mehrere Eingabefelder wurden nicht gefunden.");
        return;
    }

    mail.value = email;
    mail2.value = email;
    ausbabschnitt.value = abteilung;

    const randomIndex = Math.floor(Math.random() * (usepocketbase ? list["items"].length : list.length));
    const randomElement = usepocketbase ? list["items"][randomIndex] : list[randomIndex];

    ausbinhalt1.value = header + "\r\n";
    console.log(randomElement);

    const randomText = usepocketbase ? randomElement["text"] : randomElement;
    if (!currently.includes(`- ${randomText}\r\n`)) {
        currently.push(`- ${randomText}\r\n`);
    }

    ausbinhalt1.value += currently.join("");
    ausbinhalt1.value = ausbinhalt1.value.replaceAll(",-", "-");
    console.log(currently);
}

// Button-Event hinzufügen
button.addEventListener(
    "click",
    async function () {
        if (list.length === 0 && usepocketbase) {
            await getRecords();
            return;
        }
        generate();
    },
    false
);

// Funktion zum Abrufen der Daten
async function getRecords() {
    try {
        const response = await fetch(api);
        const data = await response.json();
        console.log(data);
        list = data;
        generate();
    } catch (error) {
        alert("Fehler beim Abrufen der Daten: " + error);
    }
}