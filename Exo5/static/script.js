"use strict"; // mode strict (slide 51)

let lignes = 0;       // nombre de lignes (slide 51)
let total_points = 0; // total des points (slide 51)
let httpRequest;      // la requête AJAX (slide 15)
let persons = [];     // liste des personnes, remplie par le serveur

init(); // on lance au début

// au début, on demande les données au serveur (slide 58)
function init() {
    getPersons();
}

// bouton Actualiser (slide 48)
function actualiser() {
    // getPersons va récupérer les données du Serveur
    getPersons();
}

// requête AJAX GET Persons (slide 49)
function getPersons() {
    httpRequest = new XMLHttpRequest();
    httpRequest.open('GET', '/api/persons');
    httpRequest.onreadystatechange = doAfficherPersons;
    httpRequest.send();
}

// affiche les personnes reçues (slides 50 et 55)
function doAfficherPersons() {
    // Etape 1: Je vérifie que ma requête est satisfaite entièrement
    if (httpRequest.readyState === XMLHttpRequest.DONE) {

        // Etape 2: Traiter la réponse
        if (httpRequest.status === 200) {

            // Etape 3: Vider le tableau (autre manière rapide, slide 55)
            document.getElementById("monCorps").innerHTML = "";

            // Etape 4: Réinitialiser les compteurs
            lignes = 0;
            total_points = 0;

            // Etape 5: Parser le JSON en tableau JS
            persons = JSON.parse(httpRequest.responseText);

            // Etape 6: Parcourir le tableau et mettre à jour le DOM
            for (const person of persons) {
                doInsert(person.id, person.nom, person.prenom, person.points);
            }
        } else {
            // Données non reçues
            alert('Petit soucis');
        }
    }
}

// bouton Ajouter : envoie la personne au serveur en AJAX (slides 61-63)
function doNewData() {
    // on prend les champs (slide 62)
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    // on lit ce qui est écrit
    const nom = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value); // texte vers nombre

    // champ vide ? (slides 41 et 42)
    if (nom === "" || prenom === "" || Number.isNaN(points)) {
        alert("Formulaire incomplet !"); // message (slide 34)
    } else {
        // Requête AJAX POST pour insérer dans la BD (slide 63)
        const requete = new XMLHttpRequest();
        requete.open("POST", "/api/persons");
        // Type de contenu envoyé : un formulaire
        requete.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // Fonction anonyme exécutée quand la réponse arrive (slide 63)
        requete.onreadystatechange = function () {
            if (requete.readyState === 4 && requete.status === 201) {
                const resp = JSON.parse(requete.response);
                // Le serveur renvoie l'id de la ligne créée : on le récupère
                const id = resp[0]["id"];
                doInsert(id, nom, prenom, points);
                persons.push({ id: id, nom: nom, prenom: prenom, points: points });
            }
        };

        // Les données à envoyer : valNom, valPrenom, valPoints
        const data = "valNom=" + nom
                   + "&valPrenom=" + prenom
                   + "&valPoints=" + points;

        requete.send(data);

        // on vide les champs
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

// ajoute une personne dans le tableau (slide 52)
function doInsert(id, nom, prenom, points) {
    lignes++;               // une ligne de plus (slide 41)
    total_points += points; // on ajoute les points (slide 41)

    doInsertRowTable(id, nom, prenom, points); // on passe l'id (slide 52)
    update_summary();
}

// met à jour le résumé (slide 45)
function update_summary() {
    // on écrit dans p1 et p3 (slides 62 et 91)
    document.getElementById("p1").innerText = lignes + " ligne(s)";
    document.getElementById("p3").innerText = "Total point(s)= " + total_points;
}

// crée une ligne dans le tableau (slide 45)
function doInsertRowTable(num, nom, prenom, points) {
    const table = document.getElementById("monCorps"); // le tableau (slide 62)

    const row = document.createElement("tr"); // la ligne (slide 104)
    row.setAttribute("class", "row");         // sa classe (slide 107)

    // les 5 cases (slide 104)
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    // le texte (slide 91)
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // la case à cocher (slides 104 et 107)
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    col5.append(checkbox); // (slide 98)

    // les classes (slide 107)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    row.append(col1, col2, col3, col4, col5); // cases dans la ligne (slide 98)
    table.append(row);                        // ligne dans le tableau (slide 98)
}