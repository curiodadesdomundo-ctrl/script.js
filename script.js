function carregarDados() {
    document.getElementById("listaProjetos").innerHTML = localStorage.getItem("projetos") || "Nenhum projeto cadastrado.";
    document.getElementById("listaEventos").innerHTML = localStorage.getItem("eventos") || "Nenhum evento cadastrado.";
    document.getElementById("listaGaleria").innerHTML = localStorage.getItem("galeria") || "";
    document.getElementById("listaProdutos").innerHTML = localStorage.getItem("produtos") || "Nenhum produto cadastrado.";
}

carregarDados();

