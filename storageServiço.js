// StorageService.js
export default class StorageService {
  static obterVoos() {
    const voos = localStorage.getItem('voos');
    return voos ? JSON.parse(voos) : [];
  }

  static salvarVoo(voo) {
    const voos = this.obterVoos();
    voos.push(voo);
    localStorage.setItem('voos', JSON.stringify(voos));
  }
  
  static limparVoos() {
    localStorage.removeItem('voos');
  }
}