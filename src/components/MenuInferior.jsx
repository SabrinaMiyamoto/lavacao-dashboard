const itens = [
  { tela: 'dashboard', icone: '🏠', texto: 'Início' },
  { tela: 'clientes', icone: '👤', texto: 'Clientes' },
  { tela: 'veiculos', icone: '🚗', texto: 'Veículos' },
  { tela: 'servicos', icone: '🧽', texto: 'Serviços' },
  { tela: 'ordens_servico', icone: '📋', texto: 'Ordens' },
];

export default function MenuInferior({ tela, setTela }) {
  return (
    <nav>
      {itens.map((item) => (
        <button
          key={item.tela}
          className={tela === item.tela ? 'ativo' : ''}
          onClick={() => setTela(item.tela)}
        >
          {item.icone}
          <small>{item.texto}</small>
        </button>
      ))}
    </nav>
  );
}
