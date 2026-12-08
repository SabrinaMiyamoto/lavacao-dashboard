export const dinheiro = (v) =>
  Number(v || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const dataBR = (d) => (d ? d.split('-').reverse().join('/') : '');

export const nomeDe = (lista = [], id, campo) =>
  (lista.find((x) => x.id == id) || {})[campo] || '?';
