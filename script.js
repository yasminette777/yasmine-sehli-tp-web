
const searchInput = document.getElementById("searchInput");
const projectCards = document.querySelectorAll(".project-card");
const noResult = document.getElementById("noResult");

searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    let foundProjects = 0;

    projectCards.forEach(function(card) {

        const projectName = card.querySelector("h3").textContent.toLowerCase();
        const projectDescription = card.querySelector("p").textContent.toLowerCase();

        if (projectName.includes(searchText) ||
            projectDescription.includes(searchText)) {

            card.style.display = "block";
            foundProjects++;

        } else {

            card.style.display = "none";

        }

    });

    if (foundProjects === 0) {
        noResult.style.display = "block";
    } else {
        noResult.style.display = "none";
    }

});
