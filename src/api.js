const API = 'http://localhost:3000';

export async function listar(recurso) {
  const resp = await fetch(`${API}/${recurso}`);
  return resp.json();
}

export async function criar(recurso, dados) {
  await fetch(`${API}/${recurso}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados),
  });
}

export async function atualizar(recurso, id, dados) {
  await fetch(`${API}/${recurso}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...dados, id }),
  });
}

export async function excluir(recurso, id) {
  await fetch(`${API}/${recurso}/${id}`, { method: 'DELETE' });
}
