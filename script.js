const area = document.getElementById("area-jogo");
    function criarbolha(){
    const bolha = document.createElement("div");
    bolha.classList.add("bolha");
    bolha.style.left = Math.random() * 300 + "PX";
    bolha.style.top = Math.random()*400 + "px";

    area.appendChild(bolha);

    bolha.addEventListener("click", function () {
    bolha.classList.add("estourou");
    const som = new Audio("pop.mp3");
    som.play();
    setTimeout(function(){
    bolha.remove();
    criarbolha(); // criar a proxima 
    }, 150);
});
  }
criarbolha();    



    
   


