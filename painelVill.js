// PainelView.js
export default class PainelView {
  static renderizarVoos(voos) {
    const container = document.getElementById('painel-voos');
    container.innerHTML = ''; // Limpa a tela antes de desenhar novamente

    voos.forEach(voo => {
      const card = document.createElement('div');
      card.className = 'card-voo'; // Classe CSS para estilizar depois
      card.innerHTML = `
        <h3>Voo: ${voo.numero}</h3>
        <p>Destino: ${voo.destino}</p>
        <p>Horário: ${voo.horario}</p>
      `;
      container.appendChild(card);
    });
  }
}