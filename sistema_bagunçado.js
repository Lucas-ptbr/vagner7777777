// SISTEMA MONOLÍTICO - ESCRITO PELO DEV JÚNIOR
// Erro Arquitetural: Um arquivo fazendo 3 coisas completamente diferentes!

// 1. RESPONSABILIDADE DE MODELO (Dados puros)
class Voo {
    constructor(codigo, destino) {
        this.codigo = codigo;
        this.destino = destino;
    }
}

// 2. RESPONSABILIDADE DE SERVIÇO / BANCO DE DADOS
function salvarVooNoDisco(voo) {
    let frota = JSON.parse(localStorage.getItem("frota")) || [];
    frota.push(voo);
    localStorage.setItem("frota", JSON.stringify(frota));
    console.log("Voo salvo no banco de dados local.");
}

// 3. RESPONSABILIDADE DE VIEW (Interface e DOM)
function renderizarTela() {
    let tela = document.getElementById("telaPainel");
    let frota = JSON.parse(localStorage.getItem("frota")) || [];
    
    tela.innerHTML = "";
    frota.forEach(voo => {
        tela.innerHTML += `<div class="card">✈️ ${voo.codigo} - ${voo.destino}</div>`;
    });
}

// 4. O FLUXO PRINCIPAL (Tudo misturado no mesmo lugar)
document.getElementById("btnCadastrar").addEventListener("click", () => {
    let codigo = document.getElementById("inputCod").value;
    let destino = document.getElementById("inputDest").value;
    
    let novoVoo = new Voo(codigo, destino);
    salvarVooNoDisco(novoVoo);
    renderizarTela();
});
