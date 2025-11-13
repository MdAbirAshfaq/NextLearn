import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { auth } from '../../Firebase/Firebase.config';
import { toast } from 'react-toastify';

const Login = () => {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    
    const handleLogin = (event) => {
        event.preventDefault();
        setError('');
        const email = event.target.email.value;
        const password = event.target.password.value;
        
        console.log('click', email, password);
        
        signInWithEmailAndPassword(auth, email, password)
            .then((result) => {
                console.log('Logged in:', result.user);
                toast.success('Login successful!');
                navigate('/');
            })
            .catch((error) => {
                console.log('Error:', error.message);
                setError(error.message);
                toast.error('Login failed: ' + error.message);
            });
    };

    const handleGoogleLogin = () => {
        const provider = new GoogleAuthProvider();
        signInWithPopup(auth, provider)
            .then((result) => {
                console.log('Google login:', result.user);
                toast.success('Google login successful!');
                navigate('/');
            })
            .catch((error) => {
                console.log('Error:', error.message);
                toast.error('Google login failed: ' + error.message);
            });
    };

    return (
        <div>
            <div className="m-auto w-1/3 rounded-lg main-div reg-div mb-12 mt-12">
                <form onSubmit={handleLogin} className="fieldset bg-sky-50 border-base-300 rounded-box border p-6">
                    <h1 className="text-center text-[20px]">Welcome back!</h1>
                    <h2 className="text-center text-[16px]">We're so excited to see you again.</h2>
                    
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    
                    <h3>Email</h3>
                    <input name="email" type="email" className="input" placeholder="Email" required />
                    <h3>Password</h3>
                    <input name="password" type="password" className="input" placeholder="Password" required />
                    <h3><a href="#">Forgot your Password?</a></h3>
                    <button type="submit" className="btn btn-primary mt-3">Login</button>
                    
                    <button type="button" onClick={handleGoogleLogin} className="btn btn-secondary mt-3 w-full">
                        Login with Google
                    </button>
                    
                    <h4>Don't have account? <Link to="/Register"><span className='font-bold'>Register</span></Link></h4>
                </form>
            </div>
        </div>
    );
};

export default Login;