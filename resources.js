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

const resources = [
    {
        title: "HTML Tutorial",
        category: "html",
        description: "Научи основите на HTML.",
        url: "https://www.w3schools.com/html/"
    }
    ,
    {
        title: "CSS Tutorial",
        category: "css",
        description: "Научи как да стилизираш уебсайтове.",
        url: "https://www.w3schools.com/css/"
    }
    ,
    {
        title: "JavaScript Tutorial",
        category: "javascript",
        description: "Научи основите на JavaScript.",
        url: "https://www.w3schools.com/js/"
    }
    ,
    {
        title: "JavaScript Guide",
        category: "javascript",
        description: "Подробно ръководство за JavaScript.",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide"
    }
    ,
    {
        title: "C# Programming",
        category: "programming",
        description: "Ресурси за програмиране с C#.",
        url: "https://learn.microsoft.com/en-us/dotnet/csharp/"
    }
];

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const resourcesList = document.getElementById("resourcesList");
const noResults = document.getElementById("noResults");


function showResources()
{
    resourcesList.innerHTML = "";
    noResults.textContent = "";

    let searchText = searchInput.value.toLowerCase();
    let selectedCategory = categoryFilter.value;

    let filteredResources = resources.filter(function(resource)
    {
        let matchesSearch = resource.title.toLowerCase().includes(searchText);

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
        title.textContent = filteredResources[i].title;

        let description = document.createElement("p");
        description.textContent = filteredResources[i].description;

        let link = document.createElement("a");
        link.textContent = "Научи повече";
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
        noResults.textContent = "Няма намерени ресурси.";
    }
}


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

    githubLoading.textContent = "Зареждане на проекти...";
    githubError.textContent = "";
    githubProjects.innerHTML = "";
    githubSearchButton.disabled = true;

    try
    {
        const response = await fetch
        (
            `https://api.github.com/search/repositories?q=language:${language}&sort=stars&order=desc&per_page=5`
        );

        if (!response.ok)
        {
            throw new Error("Неуспешна заявка към GitHub!");
        }

        const data = await response.json();

        if (data.items.length === 0)
        {
            githubError.textContent = "Не са намерени проекти.";
            return;
        }

        data.items.forEach(project =>
        {
            const projectCard = document.createElement("div");
            projectCard.classList.add("github-card");

            const projectName = document.createElement("h3");
            projectName.textContent = project.name;

            const projectDescription = document.createElement("p");
            projectDescription.textContent =
                project.description || "Няма налично описание.";

            const projectLanguage = document.createElement("p");
            projectLanguage.textContent =
                "Език: " + (project.language || "Неизвестен");

            const projectStars = document.createElement("p");
            projectStars.textContent =
                "Звезди: " + project.stargazers_count;

            const projectLink = document.createElement("a");
            projectLink.textContent = "Разгледай проекта";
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
    catch(error)
    {
        githubError.textContent =
            "Възникна проблем при зареждането на проектите.";
    }
    finally
    {
        githubLoading.textContent = "";
        githubSearchButton.disabled = false;
    }
}

githubSearchButton.addEventListener("click", getGithubProjects);