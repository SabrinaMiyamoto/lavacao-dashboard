import { dinheiro, dataBR, nomeDe } from './util';

const recursos = {
  clientes: {
    titulo: 'Clientes',
    campos: [
      { nome: 'nome', rotulo: 'Nome' },
      { nome: 'celular', rotulo: 'Celular', tipo: 'tel', somenteNumeros: true },
      { nome: 'email', rotulo: 'E-mail', tipo: 'email' },
      { nome: 'endereco', rotulo: 'Endereço' },
      { nome: 'tipo', rotulo: 'Tipo', fixo: ['fisica', 'juridica'] },
    ],
    titulo_item: (c) => c.nome,
    subtitulo: (c) => `${c.celular} · ${c.email}`,
  },
  veiculos: {
    titulo: 'Veículos',
    campos: [
      { nome: 'placa', rotulo: 'Placa' },
      { nome: 'id_cliente', rotulo: 'Cliente', opcoes: 'clientes', texto: 'nome' },
      { nome: 'id_modelo', rotulo: 'Modelo', opcoes: 'modelos', texto: 'descricao' },
      { nome: 'id_cor', rotulo: 'Cor', opcoes: 'cores', texto: 'nome' },
      { nome: 'observacoes', rotulo: 'Observações' },
    ],
    titulo_item: (v) => v.placa,
    subtitulo: (v, aux) =>
      `${nomeDe(aux.modelos, v.id_modelo, 'descricao')} · ` +
      `${nomeDe(aux.cores, v.id_cor, 'nome')} · ${nomeDe(aux.clientes, v.id_cliente, 'nome')}`,
  },
  servicos: {
    titulo: 'Serviços',
    campos: [
      { nome: 'descricao', rotulo: 'Descrição' },
      { nome: 'valor', rotulo: 'Valor (R$)', tipo: 'number' },
      { nome: 'pontos', rotulo: 'Pontos', tipo: 'number' },
      { nome: 'categoria', rotulo: 'Categoria', fixo: ['PEQUENO', 'MEDIO', 'GRANDE'] },
    ],
    titulo_item: (s) => s.descricao,
    subtitulo: (s) => `${dinheiro(s.valor)} · ${s.categoria}`,
  },
  ordens_servico: {
    titulo: 'Ordens de Serviço',
    campos: [
      { nome: 'id_veiculo', rotulo: 'Veículo', opcoes: 'veiculos', texto: 'placa' },
      { nome: 'agenda', rotulo: 'Data', tipo: 'date' },
      { nome: 'total', rotulo: 'Total (R$)', tipo: 'number' },
      { nome: 'desconto', rotulo: 'Desconto (R$)', tipo: 'number' },
      { nome: 'status', rotulo: 'Status', fixo: ['ABERTA', 'FECHADA', 'CANCELADA'] },
    ],
    titulo_item: (o, aux) => `${nomeDe(aux.veiculos, o.id_veiculo, 'placa')} · ${dataBR(o.agenda)}`,
    subtitulo: (o) => dinheiro(o.total),
  },
};

export default recursos;
