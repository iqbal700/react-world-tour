
import React, { useState } from 'react';
// ==-==  Applying useState method in React M-37.4 ==-== //
const Batsman = () => {

    const [runs, setRuns] = useState(0);
    const [four, setFours] = useState(0);
    const [six, setSixes] = useState(0);

    const handleSingle = () => {
        const newRun = runs + 1;
        setRuns(newRun); }
    
    const handleFour = () => {
        const newRun = runs + 4;
        const totalFours = four + 1;
        setFours(totalFours);
        setRuns(newRun); }
    
    const  handleSix = () => {
        const newRun = runs + 6;
        const totalSixes = six + 1;
        setSixes(totalSixes)
        setRuns(newRun); }
    
    const resetScore = () => {
         setRuns(0) }
    
    return (
        <div>
            {
                runs >= 50 && <h1> Yur Score : 50</h1>
            }
            <h3> player : BD Batsman</h3>
            <p>Total Four : {four}</p>
            <p>Total Six : {six}</p>
            <h2> Runs : {runs} </h2>
            <button onClick={handleSingle}>singles</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>sixes</button>
            <button onClick={resetScore}>reset score</button>
        </div>
    );
};

export default Batsman;