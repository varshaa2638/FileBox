

// src/pages/Signup.js
import React, { useState } from 'react';
import { supabase } from '../supabase/client';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Auth.css';

function Signup() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setErrorMsg('');

        const { data, error } = await supabase.auth.signUp({
            email,
            password,
        });

        if (error) {
            setErrorMsg(error.message);
        } else {
            // Skip email confirmation, auto-login after sign up
            const { error: signInError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (signInError) {
                setErrorMsg(signInError.message);
            } else {
                navigate('/dashboard');
            }
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    padding: '4px 10px', // small space from top and left
                    gap: '7px'
                }}>
                    <img src="/logo.png" alt="Logo" height="50" />
                    <span style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>FileBox</span>
                </div>
                <h2>Sign Up</h2>
                <form onSubmit={handleSignup}>
                    <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="signup-btn">Sign Up</button>
                </form>
                {errorMsg && <p style={{ color: 'red' }}>{errorMsg}</p>}
                <p className="switch">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;
