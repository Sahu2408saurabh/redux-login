import React from 'react'
import { useDispatch } from 'react-redux'
import {login} from "../redux/authSlice";

const Login = () => {
    const dispatch = useDispatch();

    const handleLogin = () => {
        const dummyUser = {
            name: "Saurabh",
            email: "saurabh@test.com",
        };

        dispatch(login(dummyUser));
    };



  return (
    <div style={{marginBottom: "20px"}}>

      <h2>Login</h2>

        <button onClick={handleLogin}>Login</button>

    </div>
  )
}

export default Login