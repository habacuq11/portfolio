const btn = document.getElementById("menubutton");
const menu = document.getElementById("barmenu");

btn.addEventListener("click", () => {
    menu.classList.toggle("visible");
    menu.classList.toggle("invisible");
});