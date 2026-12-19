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

// crée une ligne dans le tableau (slides 45 et 74)
function doInsertRowTable(num, nom, prenom, points) {
    const table = document.getElementById("monCorps"); // le tableau (slide 62)

    const row = document.createElement("tr"); // la ligne (slide 104)
    row.setAttribute("class", "row");         // sa classe (slide 107)

    // les 6 cases : la 6ème (col6) est ajoutée pour Edit (slide 74)
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");
    const col6 = document.createElement("td");

    // le texte (slide 91)
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // la case à cocher (slides 104 et 107)
    const checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    col5.append(checkbox); // (slide 98)

    // Créer le bouton Edit (slide 74)
    const btnEdit = document.createElement("button");
    btnEdit.innerText = "Edit"; // Remplir son texte
    btnEdit.onclick = function () { // Lui associer un événement onclick
        editRow(btnEdit); // Appeler editRow(btnEdit), on lui passe le bouton lui-même
                          // afin de remonter au parent (parentNode) et lire les autres colonnes
    };
    col6.append(btnEdit);

    // les classes (slides 74 et 107)
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");
    col6.setAttribute("class", "col_edit");

    row.append(col1, col2, col3, col4, col5, col6); // cases dans la ligne (slides 74 et 98)
    table.append(row);                              // ligne dans le tableau (slide 98)
}

// bouton Console Tableau (slide 67)
function consoleTableau() {
    console.log(persons);
}

// bouton Supprimer (slides 69-70)
function deleteRow() {
    // tableau vide ? (slide 42)
    if (lignes === 0) {
        alert("Le tableau est vide !"); // (slide 34)
        return;
    }

    const table = document.querySelector("#monCorps"); // (slide 76)
    const checked = document.querySelectorAll(".col_chkbox input:checked"); // cases cochées (slide 76)

    // rien de coché ? (slide 42)
    if (checked.length === 0) {
        alert("Sélectionnez au moins une ligne !");
        return;
    }

    // on demande avant de supprimer
    if (!confirm("Voulez-vous supprimer les lignes sélectionnées ?")) {
        return;
    }

    const rows = table.querySelectorAll("tr"); // toutes les lignes (slide 76)

    // boucle de la fin vers le début (slide 44)
    for (let i = rows.length - 1; i >= 0; i--) {
        const row = rows[i];

        if (row.querySelector("input").checked) { // ligne cochée (slide 42)
            // Récupérer la valeur de la première colonne (id) (slide 70)
            const id = parseInt(row.children[0].innerText);
            deletePerson(id); // On met la logique AJAX dans deletePerson(id) (slide 70)

            total_points -= parseInt(row.children[3].innerText); // on enlève les points (slide 88)
            lignes--;             // une ligne de moins (slide 41)
            row.remove();         // on efface la ligne (slide 100)
            persons.splice(i, 1); // on efface de la liste (slide 38)
        }
    }

    alert("Suppression réussie !");
    update_summary();
}

// requête AJAX DELETE : supprime la personne dans la BD (slide 70)
function deletePerson(id) {
    const requete = new XMLHttpRequest();
    requete.open('DELETE', '/api/persons/' + id);
    requete.send();
}

// clic sur le bouton Edit d'une ligne : remplit le formulaire d'édition (slide 77)
function editRow(btnEdit) {

    // Afficher le formulaire d'édition
    document.getElementById("form_edit_container").hidden = false;
    // Cacher le formulaire d'ajout
    document.getElementById("form_container").hidden = true;

    // Récupérer la ligne tr, en naviguant dans les parents de btnEdit
    const tr = btnEdit.parentNode.parentNode;

    // Récupérer les valeurs des colonnes en naviguant dans les childNodes
    const td_id     = tr.childNodes[0];
    const td_nom    = tr.childNodes[1];
    const td_prenom = tr.childNodes[2];
    const td_points = tr.childNodes[3];

    // Récupérer les champs du formulaire d'édition
    const elt_id     = document.getElementById("form_edit_id");
    const elt_nom    = document.getElementById("form_edit_nom");
    const elt_prenom = document.getElementById("form_edit_prenom");
    const elt_points = document.getElementById("form_edit_points");

    // Remplir le formulaire d'édition avec les valeurs des colonnes à éditer
    elt_id.value     = td_id.innerText;
    elt_nom.value    = td_nom.innerText;
    elt_prenom.value = td_prenom.innerText;
    elt_points.value = td_points.innerText;
}

// bouton Annuler : masque le formulaire d'édition, réaffiche celui d'ajout (slide 80)
function annulerEdit() {
    document.getElementById("form_edit_container").hidden = true;
    document.getElementById("form_container").hidden = false;
}

// bouton Edit du formulaire d'édition : requête AJAX PUT (slide 83)
function doEditData() {
    // Récupérer les champs du formulaire d'édition
    const elt_id     = document.getElementById("form_edit_id");
    const elt_nom    = document.getElementById("form_edit_nom");
    const elt_prenom = document.getElementById("form_edit_prenom");
    const elt_points = document.getElementById("form_edit_points");

    // Récupérer leur valeur
    const id     = elt_id.value;
    const nom    = elt_nom.value;
    const prenom = elt_prenom.value;
    const points = parseInt(elt_points.value);

    if (nom === "" || prenom === "" || Number.isNaN(points))
        alert("Formulaire incomplet !");
    else {
        // Si les champs sont bien remplis
        // Envoyer la requête PUT avec les valeurs récupérées (suivant AJAX)
        httpRequest = new XMLHttpRequest();
        httpRequest.open("PUT", "api/persons/" + id);
        httpRequest.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");

        // Une fois la requête exécutée, j'appelle la fonction actualiser (pour recharger les données)
        httpRequest.onreadystatechange = actualiser;

        const data = "valNom=" + nom
                   + "&valPrenom=" + prenom
                   + "&valPoints=" + points;

        httpRequest.send(data);

        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";

        // Je masque à nouveau le formulaire d'édition
        document.getElementById("form_edit_container").hidden = true;
        document.getElementById("form_container").hidden = false;
    }
}