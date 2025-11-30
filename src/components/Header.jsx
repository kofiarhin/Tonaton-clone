import React from 'react';

const Header = () => {
    return (
        <div className="container">
            <nav>
                <div className="logo">
                    <h1>Logo</h1>
                </div>

                <div className="box">
                    <a href="#"><i className="fas fa-comment">Chat</i></a>
                    <a href="#"><i className="fas fa-users">Log In</i></a>
                    <a href="#" className="ads"><button>POST YOUR ADS</button></a>
                </div>
            </nav>
        </div>
    );
};

export default Header;
