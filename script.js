const btn = document.getElementById("menubutton");
const menu = document.getElementById("barmenu");
const icon = document.getElementById("menuicon");
const contactb = document.getElementById("contactb");
const blogb = document.getElementById("blogb");
const themeb = document.getElementById("themeb");
const html = document.getElementById("html");

function hm(){
    menu.classList.toggle("visible");
    menu.classList.toggle("invisible");
    if(icon.getAttribute("src") == "assets/image_3e1cc172.png"){
        icon.src = "assets/menu-removebg.png";
        icon.classList.add("w-[40px]");
        icon.classList.remove("w-[20px]");
        btn.classList.replace("mx-4", "mx-2");
    }else{
        icon.src = "assets/image_3e1cc172.png";
        icon.classList.remove("w-[40px]");
        icon.classList.add("w-[20px]");
        btn.classList.replace("mx-2", "mx-4");
    };
};

btn.addEventListener("click", () => {
    hm();
});

let menubtns = false;
contactb.addEventListener("click", () => {
    menubtns = true;
    if(menubtns){
    hm();
    menubtns = false;
    };
});

blogb.addEventListener("click", () => {
    menubtns = true;
    if(menubtns){
    hm();
    menubtns = false;
    };
});

themeb.addEventListener("click", () =>{
    menubtns = true;
    if(menubtns){
    hm();
    menubtns = false;
    };
    html.classList.toggle("invert");
    html.classList.toggle("rotate-180")
});