import { createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, updateProfile } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../Firebase/Firebase.config';
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import "../register/Register.css"
const Register = () => {
    const navigate = useNavigate();
    const [error, setError] = useState('');
    
    const validatePassword = (password) => {
        const hasUppercase = /[A-Z]/.test(password);
        const hasLowercase = /[a-z]/.test(password);
        const isLongEnough = password.length >= 6;
        
        if (!hasUppercase) {
            return 'Password must have an uppercase letter';
        }
        if (!hasLowercase) {
            return 'Password must have a lowercase letter';
        }
        if (!isLongEnough) {
            return 'Password must be at least 6 characters long';
        }
        return null;
    };
    
    const handleRegister = (event) => {
        event.preventDefault();
        setError('');
        
        const name = event.target.name.value;
        const email = event.target.email.value;
        const photoURL = event.target.photoURL.value;
        const password = event.target.password.value;
        
        // Validate password
        const passwordError = validatePassword(password);
        if (passwordError) {
            setError(passwordError);
            toast.error(passwordError);
            return;
        }
        
        console.log('click', name, email, photoURL, password);
        
        createUserWithEmailAndPassword(auth, email, password)
            .then((result) => {
                console.log('after', result.user);
                
                // Update profile with name and photo
                updateProfile(result.user, {
                    displayName: name,
                    photoURL: photoURL
                }).then(() => {
                    console.log('Profile updated');
                    toast.success('Registration successful!');
                    navigate('/');
                }).catch((error) => {
                    console.log('Profile update error:', error.message);
                });
            })
            .catch((error) => {
                console.log('Error:', error.message);
                setError(error.message);
                toast.error('Registration failed: ' + error.message);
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
            <div className="m-auto w-1/3 main-div rounded-lg reg-div mb-12 mt-12">
                <form onSubmit={handleRegister} className="fieldset bg-sky-50 border-base-300 rounded-box border p-6">
                    <h1 className="text-center text-[20px]">Create an Account</h1>
                    <h1 className="text-center text-[16px]">Let's Get Started!!</h1>
                    
                    {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                    
                    <h3>Name</h3>
                    <input name="name" type="text" className="input" placeholder="Name" required />
                    <h3>Email</h3>
                    <input name="email" type="email" className="input" placeholder="Email" required />
                    <h3>Photo URL</h3>
                    <input name="photoURL" type="url" className="input" placeholder="Photo URL" required />
                    <h3>Password</h3>
                    <input name="password" type="password" className="input" placeholder="Password" required />
                    <h3><a href="#">Forgot your Password?</a></h3>
                    <button type="submit" className="btn btn-primary mt-3">Signup</button>
                    
                    <button type="button" onClick={handleGoogleLogin} className="btn btn-secondary mt-3 w-full">
                        Sign up with Google
                    </button>
                    
                    <h4>Already have an account? <Link to="/Login"><span className='font-bold'>Login</span></Link></h4>
                </form>
            </div>
        </div>
    );
};

export default Register;