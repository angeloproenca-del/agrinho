function mostrarMensagem() {
    alert(
        "O Agro Forte promove a produção sustentável, protegendo o meio ambiente e garantindo recursos para as futuras gerações!"
    );
}

document.querySelector("form").addEventListener("submit", function(event){
    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

    this.reset();
});