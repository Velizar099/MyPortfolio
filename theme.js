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