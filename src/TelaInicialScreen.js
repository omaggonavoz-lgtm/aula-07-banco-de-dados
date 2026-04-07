import React from 'react';

function TelaInicialScreen({ irParaSegunda, irParaStorage }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Bem-vindo à Tela Inicial!</h1>

      <button onClick={irParaSegunda}>
        Ir para Segunda Tela
      </button>

      <br /><br />

      <button onClick={irParaStorage}>
        Ir para Banco de Dados
      </button>
    </div>
  );
}

export default TelaInicialScreen;