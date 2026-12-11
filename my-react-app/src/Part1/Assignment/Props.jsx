function Card({name, age, role}) {
    return (
        <div className="card">
            <h2>{name}</h2>
            <p>Age: {age}</p>
            <small>{role}</small>
        </div>
    );
}
export default { Card};
