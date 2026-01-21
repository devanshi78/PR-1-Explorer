import React, { useEffect, useState } from 'react';
import Login from './components/Login'

const App = () => {

  const [count, setCount] = useState(0);
  const [isLogin, setIsLogin] = useState(false);

  useEffect(() => {
    console.log("component mount");
  }, []);

  useEffect(() => {
    console.log("component updated")
  }, [count]);

  return (
    <>
      <h2>Welcome React Devloper</h2>
      <h2>Count : {count}</h2>
      <button type='button' onClick={() => setCount(prev => prev + 1)}>Click</button>
      {!isLogin ? (<button onClick={() => setIsLogin(true)}>Login</button>) : (<Login handleLogin={() => setIsLogin(false)} />)}
    </>
  )
}

export default App