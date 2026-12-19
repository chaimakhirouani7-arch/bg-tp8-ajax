# Exo2 - Single Page App avec AJAX (slides 8-13)
import json
from flask import Flask, render_template

# Créer l'application Flask
app = Flask(__name__)

# Les données à envoyer
persons = [
    {"id": 1, "nom": "JOHN", "prenom": "DOE", "points": 15},
    {"id": 2, "nom": "BOB", "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH", "points": 13},
]

# Page d'accueil (avec le bouton)
@app.route('/')
def index():
    return render_template('index.html')

# Renvoie les données en JSON, pas une page (slide 12)
@app.route('/getData')
def doGetData():
    return json.dumps(persons)

# Lancer le serveur sur le port 5000
if __name__ == '__main__':
    app.run(port=5000, debug=True)