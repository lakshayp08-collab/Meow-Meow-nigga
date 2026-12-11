import React from "react";
function Footer() {
    return <footer> 
        <p>© 2026 All rights reserved</p>
    </footer>;
}

function App() {
  return (
    <div className="card">
      <Header />
      <main>
        <p>Welcome to my page!</p>
        <Footer />
        <Logo />
      </main>
    </div>
  );
}

export default Footer;