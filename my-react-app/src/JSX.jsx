function App(){
    const name = "Raahul";
    const birthYear = 2000;
    const skills = ["HTML", "CSS", "JavaScript", "React"];

return(
    <div className="card">
        <h1 style={{ color: 'blue' }}>{name}</h1>
        <p>Birth Year: {2026 - birthYear}</p>
        <p>Skills: {skills.join(", ")}</p>
    </div>
);
}

export default App;
