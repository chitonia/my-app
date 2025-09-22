
//  Manage state within components using useState and class state.
import React from 'react';
import { useState } from 'react'

          
const Count = () => {
    const [count, setCount] = useState(10);
           
    function decrease() {
        setCount(prev bCount => prevCount -1)
    }
     function increase(){
        setCount(prevCount => prevCount+ 1)
     }

  return (
    <div>
      <button onClick={decrease}>-</button>
      <span>{count}</span>
      <button onClick={increase}>+</button>
    </div>
  )
}

export default Count
