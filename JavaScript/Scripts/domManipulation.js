function changeTitleColor(){
    document.getElementById("pageTitle").classList.add("blu");
    document.getElementById("pageTitle").classList.remove("red");
}

function changeButtonColor(){
    document.getElementById("paragraph2").classList.toggle("bold");
}

function changeContent(){
    document.getElementById("paragraph1").innerHTML = "This content is a work in progess. You can help by expanding it.";
}