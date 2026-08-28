// main.js
// main.js (Logos nas primeiras linhas)
import Voo from './Voo.js';
import StorageService from './StorageService.js';
import PainelView from './PainelView.js';

// ... resto do código do arquivo

// 1. Ao carregar a página, renderiza os voos que já estão salvos
document.addEventListener('DOMContentLoaded', () => {
  const voosIniciais = StorageService.obterVoos();
  PainelView.renderizarVoos(voosIniciais);
});

// 2. Conecta o clique do botão
const btnAdicionar = document.getElementById('btn-adicionar');

btnAdicionar.addEventListener('click', () => {
  // Aqui você poderia pegar os valores de inputs do HTML (ex: document.getElementById('input-numero').value)
  // Para simplificar, vou criar um voo com dados aleatórios/fictícios
  const numero = "G3-" + Math.floor(Math.random() * 1000);
  const destino = "Rio de Janeiro";
  const horario = "14:30";

  // Cria o voo
  const novoVoo = new Voo(numero, destino, horario);

  // Salva no LocalStorage
  StorageService.salvarVoo(novoVoo);

  // Busca a lista atualizada e manda a View desenhar de novo
  const voosAtualizados = StorageService.obterVoos();
  PainelView.renderizarVoos(voosAtualizados);
});