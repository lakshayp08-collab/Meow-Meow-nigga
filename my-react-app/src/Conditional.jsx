import {useState} from 'react';

function Conditional() {
    const [isOpen, setIsOpen] = useState(false);
    const [guests, setGuests] = useState(0);

    return (
        <div class Name="card">
            <h2>Conditional Rendering</h2>
            <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? 'Close the door' : 'Open the door'}
            </button>
            {isOpen ? <p>Welcome, the party is ON!🎉 </p> : <p>The door is closed.</p>}
            <button onClick={() => setGuests(guests + 1)}>+1 Add Guest</button>

            </div>

    )
    }
    export default Conditional;
    