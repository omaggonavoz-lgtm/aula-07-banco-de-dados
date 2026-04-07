import React from 'react';

function SegundaTela({ voltar }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Segunda Tela</h1>

      <button onClick={voltar}>
        Voltar para Inicial
      </button>
    </div>
  );
}

export default SegundaTela;