import { useState } from "react"

export default function Players () {
    const [runs, setRuns] = useState(0);
    const [sixes, setSixes] = useState(0);

    const handleSingles = () => {
        const newRun = runs + 1;
        setRuns(newRun)
    }
    const handleSix = () => {
        const newRun = runs + 6;
        const updatedSixes = sixes + 1;
        setSixes(updatedSixes);
        setRuns(newRun);
    }
    const resetScore = () => {
        setRuns(0)
    }

    return (
        <div>
            <h2>Player: Bangladeshi Batsman</h2>
            <p><small>Six : {sixes}</small></p>
            {
                runs > 50 && <p>your score : 50 </p>
            }
            <h1>Score: {runs} </h1>
            <button onClick={handleSingles}>singles</button>
            <button onClick={handleSix}>Six</button>
            <button>Four</button>
            <button onClick={resetScore}>reset run</button>
        </div>
    )
}

