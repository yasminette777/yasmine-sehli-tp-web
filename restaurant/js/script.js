
// Récupérer le formulaire
let formulaire = document.getElementById("reservationForm");

// Détecter l'envoi du formulaire
formulaire.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer les valeurs saisies
    let nom = document.getElementById("nom").value.trim();
    let date = document.getElementById("date").value;
    let personnes = document.getElementById("personnes").value;

    // Vérifier les informations
    if (nom === "" || date === "" || personnes === "") {
        alert("Veuillez remplir tous les champs !");
    }
    else if (new Date(date) < new Date(new Date().toDateString())) {
        alert("Veuillez choisir une date valide !");
    }
    else if (Number(personnes) < 1) {
        alert("Le nombre de personnes doit être supérieur à zéro !");
    }
    else {
        alert("Votre réservation a été enregistrée avec succès !");
        formulaire.reset();
    }

});

