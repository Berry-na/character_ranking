
function iniziaTorneo() {

    // Recuperiamo il numero inserito
    let numero = document.getElementById("numero").value;

    // Convertiamo il valore in numero
    numero = Number(numero);

    // Controlliamo che il numero sia valido
    if (numero < 2 || !Number.isInteger(numero)) {
        alert("Inserisci un numero intero maggiore o uguale a 2!");
        return;
    }

    // Mostriamo il secondo riquadro
    document.getElementById("container2").style.display = "block";


    // Recuperiamo il contenitore
    let contenitore = document.getElementById("nomi");

    // Svuotiamo il contenitore
    contenitore.innerHTML = "";

    // Creiamo le caselle
    for (let i = 0; i < numero; i++) {

        contenitore.innerHTML += `
            <div>
                <label>Personaggio ${i + 1}</label>
                <input type="text" id="personaggio${i}" placeholder="Nome personaggio">
            </div>
        `;

    }

}


function generaCombinazioni() {

    // Recuperiamo tutti i nomi
    let personaggi = [];

    let numero = Number(document.getElementById("numero").value);

    for (let i = 0; i < numero; i++) {

        let nome = document.getElementById("personaggio" + i).value;

        if (nome.trim() === "") {
            alert("Inserisci tutti i nomi dei personaggi!");
            return;
        }

        personaggi.push(nome);

    }

    // Generiamo tutte le coppie
    let combinazioni = [];

    for (let i = 0; i < personaggi.length; i++) {

        for (let j = i + 1; j < personaggi.length; j++) {

            combinazioni.push([
                personaggi[i],
                personaggi[j]
            ]);

        }

    }

    // Mostriamo il secondo riquadro
    document.getElementById("container3").style.display = "block";


    // Mostriamo le combinazioni
    let risultato = document.getElementById("risultato");

    risultato.innerHTML = "<h2>Le tue combinazioni</h2>";

    for (let i = 0; i < combinazioni.length; i++) {

        risultato.innerHTML += `
            <p>
                ${i + 1}. 
                ${combinazioni[i][0]} VS ${combinazioni[i][1]}
            </p>
        `;

    }

    console.log(combinazioni);
    avviaDomande(personaggi);

}


let tutteLeCoppie = [];
let indiceDomanda = 0;
let punteggi = {};

function avviaDomande(personaggi) {

    // Prepariamo tutte le coppie
    tutteLeCoppie = [];

    for (let i = 0; i < personaggi.length; i++) {
        for (let j = i + 1; j < personaggi.length; j++) {

            tutteLeCoppie.push([
                personaggi[i],
                personaggi[j]
            ]);

        }
    }

    // Inizializziamo i punteggi
    punteggi = {};

    for (let nome of personaggi) {
        punteggi[nome] = 0;
    }

    indiceDomanda = 0;

    // Nascondiamo le vecchie combinazioni
    document.getElementById("risultato").innerHTML = "";

    // Mostriamo la prima domanda
    mostraDomanda();
}


function mostraDomanda() {

    let contenitore = document.getElementById("domanda");

    if (indiceDomanda >= tutteLeCoppie.length) {
        mostraClassifica();
        return;
    }

    let coppia = tutteLeCoppie[indiceDomanda];

    contenitore.innerHTML = `
        <h2>Chi scegli?</h2>

        <p>Domanda ${indiceDomanda + 1} di ${tutteLeCoppie.length}</p>

        <button onclick="scegliPersonaggio(0)">
            ${coppia[0]}
        </button>

        <button onclick="scegliPersonaggio(1)">
            ${coppia[1]}
        </button>
    `;
}


function scegliPersonaggio(scelta) {

    let vincitore = tutteLeCoppie[indiceDomanda][scelta];

    punteggi[vincitore]++;

    indiceDomanda++;

    mostraDomanda();

}


function mostraClassifica() {

    let contenitore = document.getElementById("domanda");

    // Trasformiamo i punteggi in una lista
    let classifica = Object.entries(punteggi);

    // Ordiniamo dal punteggio più alto al più basso
    classifica.sort((a, b) => b[1] - a[1]);

    let html = `
        <h2>🏆 CLASSIFICA FINALE 🏆</h2>
        <p>Il torneo è terminato!</p>
        <table>
            <tr>
                <th>Posizione</th>
                <th>Personaggio</th>
                <th>Vittorie</th>
            </tr>
    `;

    for (let i = 0; i < classifica.length; i++) {

        html += `
            <tr>
                <td>${i + 1}</td>
                <td>${classifica[i][0]}</td>
                <td>${classifica[i][1]}</td>
            </tr>
        `;

    }

    html += "</table>";

    contenitore.innerHTML = html;

}