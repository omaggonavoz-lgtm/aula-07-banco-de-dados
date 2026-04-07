import React, { useState } from 'react';
import LoginScreen from './LoginScreen';
import TelaInicialScreen from './TelaInicialScreen';
import SegundaTela from './SegundaTela';
import StorageScreen from './StorageScreen';

function App() {
  const [logado, setLogado] = useState(false);
  const [tela, setTela] = useState('inicio');

  if (!logado) {
    return <LoginScreen aoEntrar={() => setLogado(true)} />;
  }

  if (tela === 'inicio') {
    return (
      <TelaInicialScreen
        irParaSegunda={() => setTela('segunda')}
        irParaStorage={() => setTela('storage')}
      />
    );
  }

  if (tela === 'segunda') {
    return <SegundaTela voltar={() => setTela('inicio')} />;
  }

  if (tela === 'storage') {
    return <StorageScreen voltar={() => setTela('inicio')} />;
  }
}

export default App;