const btn = document.getElementById("btnTheme");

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


let savedTheme = localStorage.getItem("theme");

if(savedTheme == "dark")
{
    document.body.classList.add("dark-theme");
    btn.textContent = "Light";
}
else
{
    btn.textContent = "Dark";
}

btn.onclick = function()
{
    document.body.classList.toggle("dark-theme");

    if(document.body.classList.contains("dark-theme"))
    {
        btn.textContent = "Light";
        localStorage.setItem("theme", "dark");
    }
    else
    {
        btn.textContent = "Dark";
        localStorage.setItem("theme", "light");
    }
}

let defaultGoals = [
    { text: "Да науча HTML, CSS и JavaScript", completed: false },
    { text: "Да решавам по-сложни задачи с JavaScript", completed: false },
    { text: "Да науча основните SQL команди", completed: false }
];

let savedGoals = localStorage.getItem("goals");
let goalsData;

if(savedGoals == null)
{
    goalsData = defaultGoals;
}
else
{
    goalsData = JSON.parse(savedGoals);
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
            btnComplete.textContent = "Върни";
        }
        else
        {
            btnComplete.textContent = "Завърши";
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
        btnDelete.textContent = "Изтрий";

        btnDelete.onclick = function()
        {
            if(confirm("Сигурни ли сте, че искате да изтриете тази цел?"))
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
        emptyMessage.textContent = "Все още нямате добавени учебни цели.";
    }
    else if(goalsList.children.length == 0)
    {
        emptyMessage.textContent = "Няма цели, които отговарят на този филтър.";
    }
}

btnAdd.onclick = function()
{
    let text = textBox.value.trim();

    if(text == "")
    {
        alert("Трябва да въведете цел!");
        return;
    }

    let newText = text.toLowerCase().replace(/\s+/g, " ");

    for(let i = 0; i < goalsData.length; i++)
    {
        let existingText = goalsData[i].text.toLowerCase().replace(/\s+/g, " ");

        if(existingText == newText)
        {
            alert("Тази цел вече съществува!");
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

saveGoals();
showGoals();
updateProgress();