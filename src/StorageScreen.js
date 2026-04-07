import React, { useState, useEffect } from 'react';

function StorageScreen({ voltar }) {
  const [texto, setTexto] = useState('');
  const [lista, setLista] = useState([]);

  // 🔥 carregar dados
  useEffect(() => {
    const dados = localStorage.getItem('dados');

    if (dados) {
      setLista(JSON.parse(dados));
    }
  }, []);

  // 🔥 salvar lista (SEM sobrescrever)
  const salvar = () => {
    if (texto.trim() === '') return;

    const novoItem = {
      id: Date.now(),
      valor: texto
    };

    const novaLista = [...lista, novoItem];

    localStorage.setItem('dados', JSON.stringify(novaLista));

    setLista(novaLista);
    setTexto('');
  };

  // 🔥 recuperar manual
  const recuperar = () => {
    const dados = localStorage.getItem('dados');

    if (dados) {
      const listaRecuperada = JSON.parse(dados);
      setLista(listaRecuperada);
      alert('Dados recuperados!');
    } else {
      alert('Nenhum dado encontrado');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Lista de Dados</h1>

      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Digite algo"
      />

      <br /><br />

      <button onClick={salvar}>Salvar</button>

      <br /><br />

      <button onClick={recuperar}>Recuperar Dados</button>

      <br /><br />

      <button onClick={voltar}>Voltar</button>

      <h2>Total: {lista.length}</h2>

      {/* 🔥 LISTA */}
      <ul>
        {lista.map((item) => (
          <li key={item.id}>{item.valor}</li>
        ))}
      </ul>
    </div>
  );
}

export default StorageScreen;