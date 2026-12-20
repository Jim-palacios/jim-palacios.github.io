
// LANGUAGE SWITCHER

const languageButton = document.getElementById("language-toggle");

let currentLanguage = "en";

function changeLanguage() {
    currentLanguage = currentLanguage === "en" ? "es" : "en";

    document.documentElement.lang = currentLanguage;

    const translatableElements = document.querySelectorAll("[data-en][data-es]");

    translatableElements.forEach(element => {
        element.textContent = element.getAttribute(`data-${currentLanguage}`);
    });

    languageButton.textContent = currentLanguage === "en" ? "ES" : "EN";
}

languageButton.addEventListener("click", changeLanguage);


// CURRENT YEAR

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
