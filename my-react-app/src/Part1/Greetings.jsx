import './Greeting.css';

function Greeting({ name, role }) {
  let num = 5;
  // props come in as one object; we shall destructure it
  return (
    <div className="greeting">
      <h2>Hello, {name}!</h2>
      <p>You are a {role}.</p>
      <h1> {num} </h1>
    </div>
  );
}

export default Greeting;