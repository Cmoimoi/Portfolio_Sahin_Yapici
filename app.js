

function openTab2(x){
    let contents = document.querySelectorAll(".categorie");
    let dns = document.querySelectorAll("button");
    for(let i = 0; i <contents.length; i ++){
        contents[i].style.display ="none";
        dns[i].classList.remove("active");
    }
    contents[x].style.display = "block" ;
    dns[x].classList.add("active");
}

function openTab3(x){
    let contents = document.querySelectorAll(".ecole");
    let dns = document.querySelectorAll("button");
    for(let i = 0; i <contents.length; i ++){
        contents[i].style.display ="none";
        dns[i].classList.remove("active");
    }
    contents[x].style.display = "block" ;
    dns[x].classList.add("active");
}