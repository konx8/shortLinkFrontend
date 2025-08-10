import React, { useState } from "react";
import './LoginForm.css';
import { useNavigate, Link } from 'react-router-dom';

const LoginForm = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            const response = await fetch('http://localhost:8080/sl/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });
            if(!response.ok) {
                throw new Error('Login error');
            }
            const data = await response.json();
            console.log('Zalogowano: ', data)
            localStorage.setItem('token', data.token);
            
            navigate("/dashboard");
        }catch (error){
            alert("Wrong name or password")
        }
        
    };

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h2>Login</h2>
                <div>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <input
                        type="password"
                        placeholder="Hasło"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">LogIn</button>
                <p>
                    Don't have account? < Link to="/register"> Create Account</Link>
                </p>
            </form>
        </div>
    );
};

export default LoginForm;
