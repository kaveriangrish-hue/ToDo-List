import React from 'react';
import "./Navbar.css"


const Navbar = () => {
    const time = new Date();
    const timee = time.toLocaleTimeString();
    const date = time.toLocaleDateString();
    return (
        <div className="navbar">
            <div className="datetime">
                <span className="time">{timee}</span>
                <span className="date">{date}</span>
            </div>
            <h1 className="title">TO_DO_LIST</h1>
        </div>
    );
}

export default Navbar;
