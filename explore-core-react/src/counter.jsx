import React, { useState } from 'react';

const Counter = () => {

    const [count , setCount] = useState(0);

    const handleAdd = () => {
        const newCount = count + 1;
        setCount(newCount)
    }
    
    const counterStyle = {
        border: '1px solid orange',
        borderRadius: '25px',
        width: '200px',
        padding: '20px'

    }
    
    return (
        <div style={counterStyle}>
            <h3>count : { count} </h3>
            <button onClick={handleAdd}>Add</button>
        </div>
    );
};

export default Counter;


