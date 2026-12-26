
// Récupération des éléments HTML
const category = document.getElementById("category");
const value = document.getElementById("value");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convert");
const swapBtn = document.getElementById("swap");
const result = document.getElementById("result");

// Les unités disponibles
const units = {
    longueur: {
        m: 1,
        km: 1000,
        cm: 0.01,
        mm: 0.001
    },

    masse: {
        kg: 1,
        g: 0.001,
        mg: 0.000001,
        tonne: 1000
    },

    temperature: {
        C: "Celsius",
        F: "Fahrenheit",
        K: "Kelvin"
    }
};

// Afficher les unités selon la catégorie
function updateUnits() {
    const selectedCategory = category.value;
    const currentUnits = units[selectedCategory];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    for (let unit in currentUnits) {
        const option1 = document.createElement("option");
        option1.value = unit;
        option1.textContent = unit;

        const option2 = document.createElement("option");
        option2.value = unit;
        option2.textContent = unit;

        fromUnit.appendChild(option1);
        toUnit.appendChild(option2);
    }

    if (toUnit.options.length > 1) {
        toUnit.selectedIndex = 1;
    }

    result.textContent = "Le résultat apparaîtra ici";
}

// Convertir les températures
function convertTemperature(number, from, to) {
    let celsius;

    if (from === "C") {
        celsius = number;
    } else if (from === "F") {
        celsius = (number - 32) * 5 / 9;
    } else {
        celsius = number - 273.15;
    }

    if (to === "C") {
        return celsius;
    } else if (to === "F") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// Effectuer la conversion
function convert() {
    const number = parseFloat(value.value);
    const from = fromUnit.value;
    const to = toUnit.value;

    if (value.value.trim() === "" || isNaN(number)) {
        result.textContent = "Veuillez entrer une valeur valide !";
        return;
    }

    let answer;

    if (category.value === "temperature") {
        answer = convertTemperature(number, from, to);
    } else {
        const currentUnits = units[category.value];
        answer = number * currentUnits[from] / currentUnits[to];
    }

    result.textContent = "Résultat : " + answer.toFixed(4);
}

// Inverser les unités
function swapUnits() {
    const temp = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = temp;

    convert();
}

// Événements
category.addEventListener("change", updateUnits);
convertBtn.addEventListener("click", convert);
swapBtn.addEventListener("click", swapUnits);

// Initialisation
updateUnits();
