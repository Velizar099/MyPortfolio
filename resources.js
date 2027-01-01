const resources = [
    {
        titleBg: "Урок по HTML",
        titleEn: "HTML Tutorial",
        category: "html",
        descriptionBg: "Научи основите на HTML.",
        descriptionEn: "Learn the basics of HTML.",
        url: "https://www.w3schools.com/html/"
    }
    ,
    {
        titleBg: "Урок по CSS",
        titleEn: "CSS Tutorial",
        category: "css",
        descriptionBg: "Научи как да стилизираш уебсайтове.",
        descriptionEn: "Learn how to style websites.",
        url: "https://www.w3schools.com/css/"
    }
    ,
    {
        titleBg: "Урок по JavaScript",
        titleEn: "JavaScript Tutorial",
        category: "javascript",
        descriptionBg: "Научи основите на JavaScript.",
        descriptionEn: "Learn the basics of JavaScript.",
        url: "https://www.w3schools.com/js/"
    }
    ,
    {
        titleBg: "Ръководство за JavaScript",
        titleEn: "JavaScript Guide",
        category: "javascript",
        descriptionBg: "Подробно ръководство за JavaScript.",
        descriptionEn: "A detailed guide to JavaScript.",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
    }
    ,
    {
        titleBg: "Програмиране с C#",
        titleEn: "C# Programming",
        category: "programming",
        descriptionBg: "Ресурси за програмиране с C#.",
        descriptionEn: "Resources for programming with C#.",
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/"
    }
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const resourcesList = document.getElementById("resourcesList");
const noResults = document.getElementById("noResults");

let githubData = [];

function showResources()
{
    resourcesList.innerHTML = "";
    noResults.textContent = "";

    let searchText = searchInput.value.toLowerCase();
    let selectedCategory = categoryFilter.value;

    let language = localStorage.getItem("language");

    let filteredResources = resources.filter(function(resource)
    {
        let matchesSearch =
            resource.titleBg.toLowerCase().includes(searchText) ||
            resource.titleEn.toLowerCase().includes(searchText);

        let matchesCategory =
            selectedCategory == "all" ||
            resource.category == selectedCategory;

        return matchesSearch && matchesCategory;
    });

    for(let i = 0; i < filteredResources.length; i++)
    {
        let card = document.createElement("div");
        card.className = "ResourceCard";

        let title = document.createElement("h3");

        if(language == "en")
        {
            title.textContent = filteredResources[i].titleEn;
        }
        else
        {
            title.textContent = filteredResources[i].titleBg;
        }

        let description = document.createElement("p");

        if(language == "en")
        {
            description.textContent = filteredResources[i].descriptionEn;
        }
        else
        {
            description.textContent = filteredResources[i].descriptionBg;
        }

        let link = document.createElement("a");

        if(language == "en")
        {
            link.textContent = "Learn more";
        }
        else
        {
            link.textContent = "Научи повече";
        }

        link.href = filteredResources[i].url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        card.append(title);
        card.append(description);
        card.append(link);

        resourcesList.append(card);
    }

    if(filteredResources.length == 0)
    {
        if(language == "en")
        {
            noResults.textContent = "No resources found.";
        }
        else
        {
            noResults.textContent = "Няма намерени ресурси.";
        }
    }
}
document.getElementById("btnLanguage").addEventListener("click", showResources);

searchInput.addEventListener("input", showResources);

categoryFilter.addEventListener("change", showResources);

showResources();


const githubLanguage = document.getElementById("githubLanguage");
const githubSearchButton = document.getElementById("githubSearchButton");
const githubLoading = document.getElementById("githubLoading");
const githubError = document.getElementById("githubError");
const githubProjects = document.getElementById("githubProjects");

async function getGithubProjects()
{
    const language = githubLanguage.value;

    if(localStorage.getItem("language") == "en")
    {
        githubLoading.textContent = "Loading projects...";
    }
    else
    {
        githubLoading.textContent = "Зареждане на проекти...";
    }

    githubError.textContent = "";
    githubProjects.innerHTML = "";
    githubSearchButton.disabled = true;

    try
    {
        const response = await fetch(`https://api.github.com/search/repositories?q=language:${language}&sort=stars&order=desc&per_page=5`);

        if (!response.ok)
        {
            throw new Error("Неуспешна заявка към GitHub!");
        }

        const data = await response.json();
        githubData = data.items;
        if(data.items.length === 0)
        {
            if(localStorage.getItem("language") == "en")
            {
                githubError.textContent = "No projects found.";
            }
            else
            {
                githubError.textContent = "Не са намерени проекти.";
            }
            return;
        }
        
        showGithubProjects();
    }
    catch(error)
    {
        console.log(error);
    githubError.textContent = error.message;
    }
    finally
    {
        githubLoading.textContent = "";
        githubSearchButton.disabled = false;
    }
}

githubSearchButton.addEventListener("click", getGithubProjects);
document.getElementById("btnLanguage").addEventListener("click", function()
{
    if(githubData.length > 0)
    {
        showGithubProjects();
    }
});

function showGithubProjects()
{
    githubProjects.innerHTML = "";

    githubData.forEach(project =>
    {
        const projectCard = document.createElement("div");
        projectCard.classList.add("github-card");

        const projectName = document.createElement("h3");
        projectName.textContent = project.name;

        const projectDescription = document.createElement("p");

        if(localStorage.getItem("language") == "en")
        {
            projectDescription.textContent =
                project.description || "No description available.";
        }
        else
        {
            projectDescription.textContent =
                project.description || "Няма налично описание.";
        }

        const projectLanguage = document.createElement("p");
        const projectStars = document.createElement("p");

        if(localStorage.getItem("language") == "en")
        {
            projectLanguage.textContent =
                "Language: " + (project.language || "Unknown");

            projectStars.textContent =
                "Stars: " + project.stargazers_count;
        }
        else
        {
            projectLanguage.textContent =
                "Език: " + (project.language || "Неизвестен");

            projectStars.textContent =
                "Звезди: " + project.stargazers_count;
        }

        const projectLink = document.createElement("a");

        if(localStorage.getItem("language") == "en")
        {
            projectLink.textContent = "View project";
        }
        else
        {
            projectLink.textContent = "Разгледай проекта";
        }

        projectLink.href = project.html_url;
        projectLink.target = "_blank";
        projectLink.rel = "noopener noreferrer";

        projectCard.append(
            projectName,
            projectDescription,
            projectLanguage,
            projectStars,
            projectLink
        );

        githubProjects.append(projectCard);
    });
}