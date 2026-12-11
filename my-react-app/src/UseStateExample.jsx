import {useState} from "react";
function UseStateExample() {
    const[likes, setLikes] = useState(0);
    return (
        <div className="card">
            <h2>Party Pots</h2>
            <p> Likes: {likes}</p>
            <button onClick={() => setLikes(likes + 1)}>Like</button>
            <button onClick={() => setLikes(likes - 1)}>Dislike</button>
            <button onClick={() => setLikes(0)}>Reset</button>
            
        </div>
    );
    }
    export default UseStateExample;

