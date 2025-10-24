import { useNavigate } from "react-router-dom";
import { usersDatabase } from "../../database/database";
import './register.css'; 


export default function Register() {
const navigate = useNavigate();  
  const handleRegister = (e) => {
    e.preventDefault();
    const username = e.target.username.value;
    const password = e.target.password.value;

    if (usersDatabase.find((user) => user.username === username)) {
      alert("Username já existe. Escolha outro.");
      return
    }

    usersDatabase.push({ username, password });

    alert("Usuário registrado com sucesso!");
 
    navigate('/login');

    e.target.reset();
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h2 className="register-title">Registro de Usuário</h2>
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input id="username" type="text" name="username" required />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input id="password" type="password" name="password" required />
        </div>
        <button className="btn" type="submit">Registrar</button>
        <div className="form-group">
          <button className="link" type="button" onClick={() => navigate('/login')}>
            Já tem uma conta? Faça login
          </button>
        </div>
      </form>
    </div>
  );
}
