import { createUserWithEmailAndPassword } from 'firebase/auth';
import React from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { auth } from '../../Firebase/Firebase.config';

const Login = () => {
 
    const navigate = useNavigate()
    
    const handleRegister = (event) => {
    event.preventDefault();
    const email = event.target.email.value;
    const password = event.target.password.value;
    
    console.log('click', email, password);
    
    createUserWithEmailAndPassword(auth, email, password)
    .then((result) => {
      console.log('after ', result.user);
      navigate('/')
      })
      .catch((error) => {
        console.log('Error:', error.message);
      });
  };


    return (
        <div>
            <div className="m-auto w-1/3 rounded-lg main-div mb-12 mt-12">
      <form onSubmit={handleRegister} className="fieldset bg-sky-50 border-base-300 rounded-box border p-6">
        <h1 className="text-center text-[20px]">Welcome back!</h1>
        <h2 className="text-center text-[16px]">We're so excited to see you again.</h2>
          <h3>Email</h3>
          <input name="email" type="email" className="input" placeholder="Email" required />
          <h3>Password</h3>
          <input name="password" type="password" className="input" placeholder="Password" required />
          <h3><a href="#">Forgot your Password?</a></h3>
          <button type="submit" className="btn btn-primary mt-3">Login</button>
          <h4>Don't have account? <Link to="/Login" ><span className='font-bold' >Register</span></Link> </h4>
        </form>
    </div>
        </div>
    );
};

export default Login;