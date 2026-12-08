import { useEffect, useState } from 'react';
import { listar, criar, atualizar, excluir } from '../api';
import recursos from '../recursos';
import Formulario from './Formulario';

export default function Crud({ nome }) {
  const cfg = recursos[nome];

  const [itens, setItens] = useState([]);
  const [aux, setAux] = useState({});
  const [editando, setEditando] = useState(null);
  const [carregou, setCarregou] = useState(false);

  // Busca os itens e as listas auxiliares
  async function carregar() {
    const novosAux = {};
    for (const campo of cfg.campos) {
      if (campo.opcoes) novosAux[campo.opcoes] = await listar(campo.opcoes);
    }
    setAux(novosAux);
    setItens(await listar(nome));
    setCarregou(true);
  }

  useEffect(() => {
    carregar();
  }, []);

  async function salvar(dados) {
    if (editando) {
      await atualizar(nome, editando.id, { ...editando, ...dados });
    } else {
      await criar(nome, dados);
    }
    setEditando(null);
    carregar();
  }

  async function remover(id) {
    if (!confirm('Deseja excluir este registro?')) return;
    await excluir(nome, id);
    carregar();
  }

  function editar(item) {
    setEditando(item);
    window.scrollTo(0, 0);
  }

  if (!carregou) return <p>Carregando...</p>;

  return (
    <section className="tela-crud">
      <Formulario
        key={editando ? editando.id : 'novo'}
        campos={cfg.campos}
        item={editando || {}}
        aux={aux}
        onSalvar={salvar}
        onCancelar={() => setEditando(null)}
      />

      <ul className="lista">
        {itens.map((item) => (
          <li key={item.id}>
            <div>
              <b>{cfg.titulo_item(item, aux)}</b>
              <small>
                {cfg.subtitulo(item, aux)}{' '}
                {item.status && <span className={`status ${item.status}`}>{item.status}</span>}
              </small>
            </div>
            <div className="acoes">
              <button onClick={() => editar(item)}>✏️</button>
              <button onClick={() => remover(item.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
