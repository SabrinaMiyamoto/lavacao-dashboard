import { useState } from 'react';


export default function Formulario({ campos, item, aux, onSalvar, onCancelar }) {
  const [valores, setValores] = useState(() => {
    const inicial = {};
    for (const campo of campos) {
      let valor = item[campo.nome] ?? '';
      if (valor === '' && campo.fixo) valor = campo.fixo[0];
      if (valor === '' && campo.opcoes) valor = aux[campo.opcoes]?.[0]?.id ?? '';
      inicial[campo.nome] = valor;
    }
    return inicial;
  });

  function mudar(nome, valor) {
    setValores({ ...valores, [nome]: valor });
  }

  function enviar(e) {
    e.preventDefault();
    const dados = {};
    for (const campo of campos) {
      const valor = valores[campo.nome];
      dados[campo.nome] = campo.tipo === 'number' || campo.opcoes ? Number(valor) : valor;
    }
    onSalvar(dados);
  }

  const editando = item.id !== undefined;

  return (
    <form className="card" onSubmit={enviar}>
      <h2>{editando ? 'Editar' : 'Novo'} registro</h2>

      {campos.map((campo) => (
        <label key={campo.nome}>
          {campo.rotulo}
          {campo.fixo || campo.opcoes ? (
            <select
              value={valores[campo.nome]}
              onChange={(e) => mudar(campo.nome, e.target.value)}
              required
            >
              {campo.fixo
                ? campo.fixo.map((v) => <option key={v} value={v}>{v}</option>)
                : (aux[campo.opcoes] || []).map((x) => (
                    <option key={x.id} value={x.id}>{x[campo.texto]}</option>
                  ))}
            </select>
          ) : (
            <input
              type={campo.tipo || 'text'}
              step={campo.tipo === 'number' ? '0.01' : undefined}
              value={valores[campo.nome]}
              inputMode={campo.somenteNumeros ? 'numeric' : undefined}
              onChange={(e) => {
                let valor = e.target.value;
                if (campo.somenteNumeros) valor = valor.replace(/\D/g, '');
                mudar(campo.nome, valor);
              }}
              required
            />
          )}
        </label>
      ))}

      <div className="botoes">
        <button type="submit" className="salvar">Salvar</button>
        {editando && (
          <button type="button" className="cancelar" onClick={onCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  );
}
