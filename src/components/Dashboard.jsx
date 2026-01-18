import React from 'react'
import { logout } from '../redux/authSlice'
import { useDispatch, useSelector } from 'react-redux'

const Dashboard = () => {

    const{user, isLoggedIn } = useSelector((state) => state.auth);
    const dispatch = useDispatch();


    if(!isLoggedIn){
        return <h3>Please Login First</h3>
    }




  return (
    <div>

        <h2>Welcome {user.name}</h2>

        <p>Email: {user.email}</p>

        <button onClick={() => dispatch(logout())}>Logout</button>



    </div>
  )
}

export default Dashboard