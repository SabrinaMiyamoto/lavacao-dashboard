import { useState } from 'react';
import Dashboard from './components/Dashboard';
import Crud from './components/Crud';
import MenuInferior from './components/MenuInferior';
import recursos from './recursos';

export default function App() {
  const [tela, setTela] = useState('dashboard');

  const titulo = tela === 'dashboard' ? 'Dashboard' : recursos[tela].titulo;

  return (
    <>
      <header>
        <h1>{titulo}</h1>
        <MenuInferior tela={tela} setTela={setTela} />
      </header>

      <main>
        {tela === 'dashboard' ? (
          <Dashboard />
        ) : (
          <Crud key={tela} nome={tela} />
        )}
      </main>
    </>
  );
}
