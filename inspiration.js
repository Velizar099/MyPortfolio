const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const newQuoteButton = document.getElementById("newQuoteButton");
const loadingMessage = document.getElementById("loadingMessage");
const errorMessage = document.getElementById("errorMessage");
let currentQuote = "";

async function translateQuote(text)
{
    const params = new URLSearchParams({
        q: text,
        langpair: "en|bg"
    });

    const response = await fetch(
        `https://api.mymemory.translated.net/get?${params}`
    );

    if(!response.ok)
    {
        throw new Error("Translation failed!");
    }

    const data = await response.json();

    if(data.responseStatus != 200)
    {
        throw new Error("Translation failed!");
    }

    return data.responseData.translatedText;
}

async function getQuote()
{
    if(localStorage.getItem("language") == "en")
    {
        loadingMessage.textContent = "Loading...";
    }
    else
    {
        loadingMessage.textContent = "Зареждане...";
    }
    errorMessage.textContent = "";
    quoteText.textContent = "";
    quoteAuthor.textContent = "";

    newQuoteButton.disabled = true;

    try
    {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok)
        {
            throw new Error("Грешка при зареждането!");
        }

        const data = await response.json();
        currentQuote = data.quote;
        if (!data.quote || !data.author)
        {
            if(localStorage.getItem("language") == "en")
            {
                quoteText.textContent = "No thought available at the moment.";
            }
            else
            {
                quoteText.textContent = "Няма налична мисъл в момента.";
            }

            return;
        }

        if(localStorage.getItem("language") == "en")
        {
            quoteText.textContent = data.quote;
        }
        else
        {
            quoteText.textContent = await translateQuote(data.quote);
        }

        quoteAuthor.textContent = "- " + data.author;
    }
    catch(error)
    {
        if(localStorage.getItem("language") == "en")
        {
            errorMessage.textContent =
                "Failed to load the thought. Please try again.";
        }
        else
        {
            errorMessage.textContent =
                "Неуспешно зареждане на мисълта. Опитай отново.";
        }
    }
    finally
    {
        loadingMessage.textContent = "";
        newQuoteButton.disabled = false;
    }
}

newQuoteButton.addEventListener("click", getQuote);

document.getElementById("btnLanguage").addEventListener("click", async function()
{
    if(currentQuote == "")
    {
        return;
    }

    if(localStorage.getItem("language") == "en")
    {
        quoteText.textContent = currentQuote;
    }
    else
    {
        loadingMessage.textContent = "Превеждане...";

        try
        {
            quoteText.textContent = await translateQuote(currentQuote);
        }
        catch(error)
        {
            errorMessage.textContent = "Неуспешен превод на мисълта.";
        }
        finally
        {
            loadingMessage.textContent = "";
        }
    }
});

getQuote();