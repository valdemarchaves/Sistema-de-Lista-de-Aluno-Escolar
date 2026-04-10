const nomes = ["Ana", "Bruno", "Carla", "Diego"];
function verificarNome(){
    let nomesDigitados = document.getElementById("nomeInput").value.trim();
    let resultado = document.getElementById("resultado");
    if (nomesDigitados === ""){
        resultado.innerHTML = "Digite um nome";
        alert("Digite um nome")
    }
    console.log(nomes.includes("Josué"));

    if(nomes.includes(nomesDigitados)){
        resultado.innerHTML = "Nome cadastrado"
    } else {
        resultado.innerHTML = "Nome não cadastrado"
    }
    document.getElementById("nomeInput").value = "";
}

function addNome(){
    let adicionar = document.getElementById("addNome").value.trim();
     let resultado = document.getElementById("resultado2");
    if(nomes.includes(adicionar)){
        resultado.innerHTML = "Nome cadastrado"
    } else {
        resultado.innerHTML = "Nome adicionado com sucesso!"
        nomes.push(adicionar)
    }
    document.getElementById("addNome").value = "";
}

function excluirNome(){
    // O pop() remove sempre o ÚLTIMO. 
    // Se quiser remover o último da lista:
    nomes.pop();
    let resultado = document.getElementById("resultado2");
    resultado.innerHTML = "Último nome removido.";
}

function quantAlunos(){
    let resultado = document.getElementById("resultadoQuant"); // ou onde desejar exibir
    resultado.innerHTML = `Total de alunos: ${nomes.length}`;
}

function LimparLista(){
    nomes.length = 0; // Forma mais rápida de esvaziar o array
    let resultado = document.getElementById("resultado2");
    resultado.innerHTML = "Lista limpa!";
}