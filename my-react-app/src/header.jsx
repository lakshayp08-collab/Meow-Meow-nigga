
import React from "react";
    // <header className="header">
    //   <h2 className="logo">MyWebsite</h2>

    //   <nav className="navbar">
    //     <a href="#home">Home</a>
    //     <a href="#about">About</a>
    //     <a href="#services">Services</a>
    //     <a href="#contact">Contact</a>
    //   </nav>

    //   <button className="login-btn">Login</button>
    // </header>
    function Header() {
    return <header> 
        <span className="logo">📘</span>
        <div>
  `
        </div>
        <h2>📘 React Book</h2>
    </header>;
}
function App() {
  return (
    <div className="card">
      <Header />
      <main>
        <p>Welcome to my page!</p>
      </main>
    </div>
  );
}

export default Header;
