// ===================================================
//  IMC Calculator - js/index.js
//  Application Cordova - Calcul de l'Indice de Masse Corporelle
// ===================================================

// Attendre que Cordova soit prêt (deviceready)
document.addEventListener("deviceready", onDeviceReady, false);

function onDeviceReady() {
    console.log("Cordova est prêt ! Version : " + cordova.version);
    // Vous pouvez initialiser des plugins Cordova ici si nécessaire
}

// ===================================================
//  FONCTION PRINCIPALE : Calculer l'IMC
// ===================================================
function calculerIMC() {

    // 1. Récupérer les valeurs saisies
    var poids  = parseFloat(document.getElementById("poids").value);
    var taille = parseFloat(document.getElementById("taille").value);

    // 2. Validation des données
    if (isNaN(poids) || isNaN(taille)) {
        afficherAlerte("⚠️ Veuillez remplir les deux champs.");
        return;
    }

    if (poids <= 0 || poids > 300) {
        afficherAlerte("⚠️ Le poids doit être entre 1 et 300 kg.");
        return;
    }

    if (taille <= 0 || taille > 3) {
        afficherAlerte("⚠️ La taille doit être entre 0.5 et 3 m (ex: 1.75).");
        return;
    }

    // 3. Calcul de l'IMC : IMC = poids / (taille * taille)
    var imc = poids / (taille * taille);
    var imcArrondi = imc.toFixed(1);

    // 4. Déterminer la catégorie
    var categorie, conseil, cssClasse;

    if (imc < 18.5) {
        categorie = "Insuffisance pondérale";
        conseil   = "Votre poids est insuffisant. Consultez un médecin ou un nutritionniste pour un suivi adapté.";
        cssClasse = "maigre";
    } else if (imc < 25) {
        categorie = "Poids normal ✅";
        conseil   = "Félicitations ! Votre poids est dans la normale. Continuez avec une alimentation équilibrée et de l'exercice.";
        cssClasse = "normal";
    } else if (imc < 30) {
        categorie = "Surpoids";
        conseil   = "Vous êtes en surpoids. Une alimentation saine et une activité physique régulière peuvent vous aider.";
        cssClasse = "surpoids";
    } else {
        categorie = "Obésité";
        conseil   = "Vous êtes en situation d'obésité. Il est recommandé de consulter un médecin pour un accompagnement personnalisé.";
        cssClasse = "obese";
    }

    // 5. Afficher le résultat
    document.getElementById("imcValue").textContent     = imcArrondi;
    document.getElementById("imcCategorie").textContent = categorie;
    document.getElementById("imcConseil").textContent   = conseil;

    // Appliquer la classe de couleur selon la catégorie
    var badge = document.getElementById("imcCategorie");
    badge.className = "result-badge " + cssClasse;

    // Afficher la carte résultat
    var resultCard = document.getElementById("resultCard");
    resultCard.style.display = "block";

    // Scroller vers le résultat
    resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ===================================================
//  FONCTION : Réinitialiser le formulaire
// ===================================================
function resetIMC() {
    document.getElementById("poids").value  = "";
    document.getElementById("taille").value = "";
    document.getElementById("resultCard").style.display = "none";

    // Remonter en haut
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===================================================
//  FONCTION : Afficher une alerte (compatible mobile)
// ===================================================
function afficherAlerte(message) {
    // Utilise navigator.notification si le plugin Cordova est disponible
    if (typeof navigator.notification !== "undefined") {
        navigator.notification.alert(
            message,        // message
            null,           // callback
            "IMC Calculator", // titre
            "OK"            // bouton
        );
    } else {
        // Fallback navigateur standard
        alert(message);
    }
}