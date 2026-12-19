# Multi Page App, sans AJAX (slide 6)
from flask import Flask, render_template

app = Flask(__name__)

# Liste de dictionnaires PERSONS
persons = [
    {"id": 1, "nom": "JOHN", "prenom": "DOE", "points": 15},
    {"id": 2, "nom": "BOB", "prenom": "CARLTON", "points": 9},
    {"id": 3, "nom": "RAYANE", "prenom": "SMITH", "points": 13},
]

# Page d'accueil
@app.route('/')
def index():
    return render_template('index.html')

# Retourne une nouvelle page avec les donnéesle :clic recharge la page (cours ch8, slide 38)
@app.route('/getData')
def doGetData():
    return render_template('data.html', persons=persons)

# Serveur sur le port 5000
if __name__ == '__main__':
    app.run(port=5000, debug=True)