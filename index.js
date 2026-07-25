const botao = document.getElementById("btn");
const mensagem = document.getElementById("mensagem");

botao.addEventListener("click", () => {

    mensagem.innerHTML = "🎉 Parabéns! O JavaScript está funcionando.";

    document.body.style.background =
        "linear-gradient(135deg,#059669,#0f766e)";
});