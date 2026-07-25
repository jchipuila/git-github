const botao = document.getElementById("btn");
const socialLinks = document.getElementById("socialLinks");

botao.addEventListener("click", () => {

    socialLinks.classList.toggle("active");

    if(socialLinks.classList.contains("active")){
        botao.textContent = "Ocultar Redes";
    }else{
        botao.textContent = "Minhas Redes Sociais";
    }

});