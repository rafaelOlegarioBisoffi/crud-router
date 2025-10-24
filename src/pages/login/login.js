import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersDatabase } from '../../database/database';
import './login.css';

const usersOnDatabase = usersDatabase;

export default function Login({ setIsAuthenticated, setCurrentUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();  

  const handleLogin = () => {
    const user = usersOnDatabase.find(user => user.username === username && user.password === password);
    if (!user) {
      alert('Credenciais inválidas');
      return;
    }

    setCurrentUser(user.username);
    setIsAuthenticated(true);
    navigate('/');
  };

  const handleRegisterRedirect = () => {
    navigate('/register'); 
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
        <h2 className="login-title">Login</h2>
        <div className="form-group">
          <label>Username:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button className="btn" type="submit">
          Login
        </button>
        <div className="forgot-password">
          <button className="link" type='button' onClick={handleRegisterRedirect}>
            Não tem uma conta? Registre-se
          </button>
        </div>
      </form>
    </div>
  );
}
