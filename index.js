let textBox = document.getElementById("txt");
const btnAdd = document.getElementById("btnAdd");

const btnFilterAll = document.getElementById("btnFilterAll");
const btnFilterActive = document.getElementById("btnFilterActive");
const btnFilterCompleted = document.getElementById("btnFilterCompleted");

const goalsList = document.getElementById("goalslist");

const totalGoals = document.getElementById("totalGoals");
const completedGoals = document.getElementById("completedGoals");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");

function translate(bg, en)
{
    let language = localStorage.getItem("language");
    if(language == "en")
    {
        return en;
    }
    return bg;
}

let defaultGoals = [
    { bg: "Да науча HTML, CSS и JavaScript", en: "Learn HTML, CSS and JavaScript" },
    { bg: "Да решавам по-сложни задачи с JavaScript", en: "Solve more advanced JavaScript problems" },
    { bg: "Да науча основните SQL команди", en: "Learn the basic SQL commands" }
];

let savedGoals = localStorage.getItem("goals");
let goalsData;

if(savedGoals == null)
{
    goalsData = [];

    for(let i = 0; i < defaultGoals.length; i++)
    {
        goalsData.push({
            text: defaultGoals[i].bg,
            completed: false
        });
    }
}
else
{
    goalsData = JSON.parse(savedGoals);
}

function updateDefaultGoals()
{
    for(let i = 0; i < 3 && i < goalsData.length; i++)
    {
        if(localStorage.getItem("language") == "en")
        {
            goalsData[i].text = defaultGoals[i].en;
        }
        else
        {
            goalsData[i].text = defaultGoals[i].bg;
        }
    }
    saveGoals();
}

function saveGoals()
{
    localStorage.setItem("goals", JSON.stringify(goalsData));
}

function updateProgress()
{
    let total = goalsData.length;
    let completed = 0;

    for(let i = 0; i < goalsData.length; i++)
    {
        if(goalsData[i].completed == true)
        {
            completed++;
        }
    }

    let percent = 0;

    if(total > 0)
    {
        percent = Math.round(completed / total * 100);
    }

    totalGoals.textContent = total;
    completedGoals.textContent = completed;
    progressPercent.textContent = percent + "%";

    progressBar.style.width = percent + "%";
}


let currentFilter = "all";
const emptyMessage = document.getElementById("emptyMessage");

function showGoals()
{
    goalsList.innerHTML = "";
    emptyMessage.textContent = "";
    
    for(let i = 0; i < goalsData.length; i++)
    {
        const plan = document.createElement("li");

        const goalText = document.createElement("span");
        goalText.textContent = goalsData[i].text;

        if(goalsData[i].completed == true)
        {
            goalText.style.textDecoration = "line-through";
        }

        plan.append(goalText);

        const btnComplete = document.createElement("button");

        if(goalsData[i].completed == true)
        {
            btnComplete.textContent = translate("Върни", "Undo");
        }
        else
        {
            btnComplete.textContent = translate("Завърши", "Complete");
        }

        btnComplete.onclick = function()
        {
            goalsData[i].completed = !goalsData[i].completed;

            saveGoals();
            showGoals();
            updateProgress();
        }

        plan.append(btnComplete);

        const btnDelete = document.createElement("button");
        btnDelete.textContent = translate("Изтрий", "Delete");

        btnDelete.onclick = function()
        {
            if(confirm(translate("Сигурни ли сте, че искате да изтриете тази цел?","Are you sure you want to delete this goal?")))
            {
                goalsData.splice(i, 1);

                saveGoals();
                showGoals();
                updateProgress();
            }
        }

        plan.append(btnDelete);
        if(currentFilter == "all")
        {
            goalsList.append(plan);
        }
        else if(currentFilter == "active" && goalsData[i].completed == false)
        {
            goalsList.append(plan);
        }
        else if(currentFilter == "completed" && goalsData[i].completed == true)
        {
            goalsList.append(plan);
        }
    }

    if(goalsData.length == 0)
    {
        emptyMessage.textContent = translate(
        "Все още нямате добавени учебни цели.","You haven't added any learning goals yet.");
    }
    else if(goalsList.children.length == 0)
    {
        emptyMessage.textContent = translate(
        "Няма цели, които отговарят на този филтър.","No goals match this filter.");
    }
}

btnAdd.onclick = function()
{
    let text = textBox.value.trim();

    if(text == "")
    {
        alert(translate("Трябва да въведете цел!","You must enter a goal!"));
        return;
    }

    let newText = text.toLowerCase().replace(/\s+/g, " ");

    for(let i = 0; i < goalsData.length; i++)
    {
        let existingText = goalsData[i].text.toLowerCase().replace(/\s+/g, " ");

        if(existingText == newText)
        {
            alert(translate("Тази цел вече съществува!","This goal already exists!"));
            return;
        }
    }

    goalsData.push({
        text: text,
        completed: false
    });

    saveGoals();

    textBox.value = "";

    showGoals();
    updateProgress();
}


btnFilterAll.onclick = function()
{
    currentFilter = "all";
    showGoals();
}

btnFilterActive.onclick = function()
{
    currentFilter = "active";
    showGoals();
}

btnFilterCompleted.onclick = function()
{
    currentFilter = "completed";
    showGoals();
}

updateDefaultGoals();
showGoals();
updateProgress();