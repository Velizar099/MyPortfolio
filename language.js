const btnLanguage = document.getElementById("btnLanguage");
let currentLanguage = localStorage.getItem("language");

if(currentLanguage == null)
{
    currentLanguage = "bg";
}

function changeLanguage()
{
    document.documentElement.lang = currentLanguage;

    let elements = document.querySelectorAll("[data-bg]");

    for(let i = 0; i < elements.length; i++)
    {
        if(currentLanguage == "en")
        {
            elements[i].textContent = elements[i].getAttribute("data-en");
        }
        else
        {
            elements[i].textContent = elements[i].getAttribute("data-bg");
        }
    }

    let inputs = document.querySelectorAll("[data-bg-placeholder]");

    for(let i = 0; i < inputs.length; i++)
    {
        if(currentLanguage == "en")
        {
            inputs[i].placeholder = inputs[i].getAttribute("data-en-placeholder");
        }
        else
        {
            inputs[i].placeholder = inputs[i].getAttribute("data-bg-placeholder");
        }
    }

    if(currentLanguage == "en")
    {
        btnLanguage.textContent = "BG";
    }
    else
    {
        btnLanguage.textContent = "EN";
    }
}

btnLanguage.onclick = function()
{
    if(currentLanguage == "bg")
    {
        currentLanguage = "en";
    }
    else
    {
        currentLanguage = "bg";
    }
    
    localStorage.setItem("language", currentLanguage);

    changeLanguage();

    if(typeof updateDefaultGoals == "function")
    {
        updateDefaultGoals();
        showGoals();
        updateProgress();
    }
}

changeLanguage();