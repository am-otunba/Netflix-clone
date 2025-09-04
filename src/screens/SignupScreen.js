import React, { useRef } from 'react';
import './SignupScreen.css';
import { auth } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom';

function SignupScreen() {
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const navigate = useNavigate();

  const register = (e) => {
    e.preventDefault();

    createUserWithEmailAndPassword(auth, emailRef.current.value, passwordRef.current.value)
      .then((authUser) => {
        console.log("Registered:", authUser);
        navigate('/');   //  go to home page after sign up
      })
      .catch((error) => {
        alert(error.message);
      });
  };

  const signIn = (e) => {
    e.preventDefault();
    
    signInWithEmailAndPassword(auth, emailRef.current.value, passwordRef.current.value)
      .then((authUser) => {
        console.log("Signed in:", authUser);
        navigate('/');   //  go to home page after login
      })
      .catch((error) => alert(error.message));
  };

  return (
    <div className='signupScreen'>
      <form>
        <h1>Sign In</h1>
        <input ref={emailRef} placeholder='Email' type="email" />
        <input ref={passwordRef} placeholder='Password' type="password" />
        <button type='submit' onClick={signIn}>Sign In</button>

        <h4>
          <span className='signupScreen_grey'>New to Netflix? </span>
          <span className="signupScreen_link" onClick={register}>Sign up now.</span>
        </h4>
      </form>
    </div>
  );
}

export default SignupScreen;
