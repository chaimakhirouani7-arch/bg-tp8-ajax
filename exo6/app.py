# Exo5 - Gestion Persons en SPA avec AJAX (slides 43-45)
# Importer flask (ch6, slide 113)
from flask import Flask, render_template, request, jsonify, make_response
# Importer le connecteur mysql (ch7, slide 98)
from flaskext.mysql import MySQL

# Créer l'application (ch7, slide 97)
app = Flask(__name__)
# Créer le connecteur (ch7, slide 99)
mysql = MySQL()

# Infos de la base de données (ch7, slides 101-102)
app.config['MYSQL_DATABASE_HOST'] = 'localhost'
app.config['MYSQL_DATABASE_PORT'] = 3306
app.config['MYSQL_DATABASE_USER'] = 'root'
app.config['MYSQL_DATABASE_PASSWORD'] = 'pass_root'
app.config['MYSQL_DATABASE_DB'] = 'db_persons'
# Relier le connecteur à l'application (ch7, slide 100)
mysql.init_app(app)

# Page d'accueil : renvoie index.html (slide 45)
@app.route('/')
def index():
    return render_template('index.html')

# SELECT : lire les personnes (slide 24)
@app.route('/api/persons', methods=["GET"])
def selectPersons():
    # Connexion à la BD
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL SELECT
    cursor.execute("SELECT id, nom, prenom, points FROM person")

    # Préparer le fichier JSON
    data = cursor.fetchall()
    row_headers = [x[0] for x in cursor.description]

    cursor.close()

    json_data = []
    for result in data:
        json_data.append(dict(zip(row_headers, result)))

    # Envoi des données sous format JSON, avec le code 200
    return make_response(jsonify(json_data), 200)

# INSERT : ajouter une personne (slide 25)
@app.route('/api/persons', methods=["POST"])
def insertPerson():
    # Récupération des données du formulaire
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # Connexion à la BD
    conn = mysql.connect()
    cursor = conn.cursor()

    # Récupérer le max ID, puis calculer le nouvel ID
    cursor.execute("SELECT max(id) FROM person")
    max_ID = cursor.fetchall()[0][0]
    new_ID = str(max_ID + 1)

    # Requête SQL INSERT
    req = "INSERT INTO person VALUES(" + new_ID + ', "' + nom + '", "' + prenom + '", ' + points + ')'
    cursor.execute(req)

    # On confirme notre requête
    conn.commit()
    cursor.close()

    # On retourne l'ID de la personne créée, avec le code 201
    json_data = [{'id': int(new_ID)}]
    return make_response(jsonify(json_data), 201)

# UPDATE : modifier une personne (slide 26)
@app.route('/api/persons/<string:id>', methods=["PUT"])
def updatePerson(id):
    # Récupération des données du formulaire
    nom = request.form["valNom"]
    prenom = request.form["valPrenom"]
    points = request.form["valPoints"]

    # Connexion à la BD
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL UPDATE
    cursor.execute('UPDATE person SET nom="' + nom + '", prenom="' + prenom + '", points=' + points + ' WHERE id=' + id)

    # On confirme notre requête
    conn.commit()
    cursor.close()

    # Réponse avec le code 200
    return make_response("Record updated", 200)

# DELETE : supprimer une personne (slide 27)
@app.route('/api/persons/<string:id>', methods=["DELETE"])
def deletePerson(id):
    # Connexion à la BD
    conn = mysql.connect()
    cursor = conn.cursor()

    # Requête SQL DELETE
    cursor.execute("DELETE FROM person WHERE id=" + id)

    # On confirme notre requête
    conn.commit()
    cursor.close()

    # Réponse avec le code 204
    return make_response("Record deleted", 204)

# Lancer le serveur sur le port 5000
if __name__ == '__main__':
    app.run(port=5000, debug=True)