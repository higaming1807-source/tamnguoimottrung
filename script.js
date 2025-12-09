function goBack(){
    window.location.href = "index.html";
}
function goTo(link){
    document.body.classList.add("fade-out");
    setTimeout(()=>{ window.location.href = link},300);
}

background: "#00aaff"
