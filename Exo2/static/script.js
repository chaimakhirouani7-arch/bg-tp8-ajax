// logique AJAX (slides 14-18)
let httpRequest;
let table;

// Envoie la requête au serveur (slide 15)
function getData() {
    httpRequest = new XMLHttpRequest();           
    httpRequest.open('GET', '/getData');           
    httpRequest.onreadystatechange = doAfficherData; 
    httpRequest.send();                            
}

// Traite la réponse (slide 16)
function doAfficherData() {
    if (httpRequest.readyState === XMLHttpRequest.DONE) {
        if (httpRequest.status === 200) {
            const persons = JSON.parse(httpRequest.responseText); 
            createTable();
            for (const person of persons) {
                insertRow(person);
            }
            document.body.append(table);
        } else {
            alert('Petit soucis');
        }
    }
}

// Crée le tableau et son entête (slide 17)
function createTable() {
    
    if (table) table.remove();
    table = document.createElement('table');
    table.setAttribute('border', 1);
    addLine('th', ['Id', 'Nom', 'Prénom', 'Points']);
}

// Ajoute une personne (slide 18)
function insertRow(person) {
    addLine('td', [person.id, person.nom, person.prenom, person.points]);
}

// Ajoute une ligne de cellules (th ou td) au tableau
function addLine(type, values) {
    const row = document.createElement('tr');
    for (const value of values) {
        const cell = document.createElement(type);
        cell.innerText = value;
        row.append(cell);
    }
    table.append(row);
}