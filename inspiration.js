const btnTheme = document.getElementById("btnTheme");

let savedTheme = localStorage.getItem("theme");

if(savedTheme == "dark")
{
    document.body.classList.add("dark-theme");
    btnTheme.textContent = "Light";
}
else
{
    btnTheme.textContent = "Dark";
}

btnTheme.onclick = function()
{
    document.body.classList.toggle("dark-theme");

    if(document.body.classList.contains("dark-theme"))
    {
        btnTheme.textContent = "Light";
        localStorage.setItem("theme", "dark");
    }
    else
    {
        btnTheme.textContent = "Dark";
        localStorage.setItem("theme", "light");
    }
}

const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteButton = document.getElementById("newQuoteButton");
const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");

async function getQuote()
{
    loadingMessage.textContent = "Зареждане...";
    errorMessage.textContent = "";
    newQuoteButton.disabled = true;

    try
    {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok)
        {
            throw new Error("Грешка при зареждането!");
        }

        const data = await response.json();

        quoteText.textContent = data.quote;
        quoteAuthor.textContent = "- " + data.author;
    }
    catch(error)
    {
        errorMessage.textContent =
            "Неуспешно зареждане на мисълта. Опитай отново.";
    }
    finally
    {
        loadingMessage.textContent = "";
        newQuoteButton.disabled = false;
    }
}

newQuoteButton.addEventListener("click", getQuote);

getQuote();