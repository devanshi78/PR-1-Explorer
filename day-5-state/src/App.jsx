import React from 'react'
import Button from './components/button';
import Children from './components/Children';

const App = () => {

    // let count = 0;
    const[count,setCount] = React.useState(0);

    const handleIncrement = () =>{
        setCount(count + 1);
    }
    console.log(count);

    console.log("Render....");

  return (
    <>
      <h2>Hello World!</h2>
      <h2>Count : {count}</h2>

      {/* <button onClick={handleIncrement}>Increment</button> */}
        <Button onclick={() => setCount(count + 1)}>Increment</Button>
        <Button onclick={() => setCount(count - 1)}>Decrement</Button>

        <Children name = {"Full Stack Developer"} age = {22}/>
    </>
  )
}

export default App
