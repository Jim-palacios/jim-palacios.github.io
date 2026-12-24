// Language switcher
const languageButton=document.getElementById("language-toggle");let currentLanguage="en";function changeLanguage(){currentLanguage=currentLanguage==="en"?"es":"en";document.documentElement.lang=currentLanguage;document.querySelectorAll("[data-en][data-es]").forEach(el=>{el.textContent=el.getAttribute("data-"+currentLanguage)});if(languageButton)languageButton.textContent=currentLanguage==="en"?"ES":"EN";}if(languageButton)languageButton.addEventListener("click",changeLanguage);
// Light / dark theme toggle
const themeButton=document.getElementById("theme-toggle");if(themeButton){themeButton.addEventListener("click",()=>{document.body.classList.toggle("dark-theme");const dark=document.body.classList.contains("dark-theme");themeButton.setAttribute("aria-label",dark?"Switch to light theme":"Switch to dark theme");themeButton.textContent=dark?"☼":"◐";});}
// Current year
const yearElement=document.getElementById("current-year");if(yearElement)yearElement.textContent=new Date().getFullYear();
