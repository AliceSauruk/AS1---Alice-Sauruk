import React, { useState } from 'react';
import './App.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  const validarLogin = () => {
    if (email === 'eduardo.lino@pucpr.br' && senha === '123456') {
      setMensagem('Acessado com sucesso!');
    } else {
      setMensagem('Usuário ou senha incorretos!');
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>

      <div className="formulario">
        <input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Digite sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button onClick={validarLogin}>
          Acessar
        </button>
      </div>

      {mensagem && (
        <p
          className={
            mensagem === 'Acessado com sucesso!'
              ? 'sucesso'
              : 'erro'
          }
        >
          {mensagem}
        </p>
      )}
    </div>
  );
}