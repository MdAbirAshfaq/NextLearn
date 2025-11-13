import { createUserWithEmailAndPassword } from 'firebase/auth';
import React from 'react';
import { auth } from '../../Firebase/Firebase.config';
import { Link, Navigate, useNavigate } from 'react-router';

const Register = () => {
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
            <div className="m-auto w-1/3 main-div rounded-lg mb-12 mt-12">
      <form onSubmit={handleRegister} className="fieldset bg-sky-50 border-base-300 rounded-box border p-6">
        <h1 className="text-center text-[20px]">Create an Account</h1>
        <h1 className="text-center text-[16px]">Let's Get Started!!</h1>
          <h3>Name</h3>
          <input name="name" type="name" className="input" placeholder="Name" required />
          <h3>Email</h3>
          <input name="email" type="email" className="input" placeholder="Email" required />
          <h3>Password</h3>
          <input name="password" type="password" className="input" placeholder="Password" required />
          <h3><a href="#">Forgot your Password?</a></h3>
          <button type="submit" className="btn btn-primary mt-3">Signup</button>
          <h4>Already have an account? <Link to="/Register" ><span className='font-bold' >Login</span></Link> </h4>
        </form>
    </div>
        </div>
    );
};

export default Register;