import React, { useEffect } from 'react'

const Login = ({handleLogin}) => {

    useEffect(()=>{
        console.log("Login component mounted");

        return ()=>{ 
            console.log("component unmount");
        }
    },[])

  return (
    <>
      <h2>Please Login</h2>
      <button onClick={handleLogin}>Logout</button>
    </>
  )
}

export default Login;