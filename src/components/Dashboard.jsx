import { useEffect, useState } from 'react';
import { listar } from '../api';
import { dinheiro, dataBR, nomeDe } from '../util';

export default function Dashboard() {
  const [dados, setDados] = useState(null);


  useEffect(() => {
    Promise.all([
      listar('clientes'),
      listar('veiculos'),
      listar('servicos'),
      listar('ordens_servico'),
      listar('modelos'),
    ]).then(([clientes, veiculos, servicos, ordens, modelos]) =>
      setDados({ clientes, veiculos, servicos, ordens, modelos })
    );
  }, []);

  if (!dados) return <p>Carregando...</p>;

  const { clientes, veiculos, servicos, ordens, modelos } = dados;

  const abertas = ordens
    .filter((o) => o.status === 'ABERTA')
    .sort((a, b) => a.agenda.localeCompare(b.agenda));

  const faturamento = ordens
    .filter((o) => o.status === 'FECHADA')
    .reduce((soma, o) => soma + Number(o.total) - Number(o.desconto || 0), 0);

  return (
    <section>
      <div className="cards">
        <Card numero={clientes.length} texto="Clientes" />
        <Card numero={veiculos.length} texto="Veículos" />
        <Card numero={servicos.length} texto="Serviços" />
        <Card numero={abertas.length} texto="OS abertas" />
      </div>

      <div className="card destaque">
        <small>Faturamento (OS fechadas)</small>
        <span>{dinheiro(faturamento)}</span>
      </div>

      <h2>Próximas ordens abertas</h2>
      <ul className="lista">
        {abertas.length === 0 && <li>Nenhuma ordem aberta</li>}
        {abertas.map((o) => {
          const v = veiculos.find((x) => x.id == o.id_veiculo) || {};
          return (
            <li key={o.id}>
              <div>
                <b>
                  {nomeDe(clientes, v.id_cliente, 'nome')} · {nomeDe(modelos, v.id_modelo, 'descricao')}
                </b>
                <small>
                  {v.placa || '?'} · {dataBR(o.agenda)} · {dinheiro(o.total)}
                </small>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Card({ numero, texto }) {
  return (
    <div className="card">
      <span>{numero}</span>
      <small>{texto}</small>
    </div>
  );
}
