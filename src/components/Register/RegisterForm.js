import React, {useState} from "react";
import { useNavigate } from "react-router-dom";
import './RegisterForm.css'

const RegisterForm = () => {
    const[username, setUsername] = useState('');
    const[password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
        const response = await fetch('http://localhost:8080/sl/auth/register', {
            method: 'POST',
            headers: {
            'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

            if(response.status === 409){
                alert("Username already taken, pick another")
            }

            if(!response.ok){
                throw new Error('Register failed');
            }


            navigate('/login');
        } catch (error) {
            alert(error.message);
        }
    };

    return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Create account</h2>
        <input
          type="text"
          placeholder="User name"
          value={username}
          onChange={e => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button type="submit">Create</button>
      </form>
    </div>
  );

};

export default RegisterForm;