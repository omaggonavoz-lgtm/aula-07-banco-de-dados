import React, { useState } from 'react';

function LoginScreen({ aoEntrar }) {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Login</h1>

      <input
        placeholder="Usuário"
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />
      <br /><br />

      {/* 🔥 AQUI ESTÁ O SEGREDO */}
      <button onClick={aoEntrar}>
        Entrar
      </button>
    </div>
  );
}

export default LoginScreen;