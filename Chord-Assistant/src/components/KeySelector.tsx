import { useState } from "react";

function KeySelector(){
    
    const [key, setKey] = useState("C");

    return(
        <div>
            <label>キー</label>
            <select value={key} onChange={(e) => setKey(e.target.value)}>
                <option value="C">C (default)</option>
                <option value="C#/Db">C#/Db</option>
                <option value="D">D</option>
                <option value="D#/Eb">D#/Eb</option>
                <option value="E">E</option>
                <option value="F">F</option>
                <option value="F#/Gb">F#/Gb</option>
                <option value="G">G</option>
                <option value="G#/Ab">G#/Ab</option>
                <option value="A">A</option>
                <option value="A#/Bb">A#/Bb</option>
                <option value="B">B</option>
            </select>

            <p>selected {key}</p>
        </div>
    )
}

export default KeySelector;