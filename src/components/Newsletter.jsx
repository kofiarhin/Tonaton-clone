import React from 'react';

const Newsletter = () => {
    return (
        <div id="newsletter">
            <div className="inner">
                <div className="newsletter-inner">
                    <h1>Download Our App</h1>
                    <button className="play"><i className="fab fa-google-play"></i><span>Get it on</span> Google Play</button>
                    <button className="app"><i className="fab fa-apple"></i><span>Download on the</span> App Store</button>
                </div>

                <div className="socialmedia">
                    <h3>Connect With Us on</h3>
                    <img src="/images/download.png" alt="facebook" />
                    <img src="/images/instagram.png" alt="instagram" />
                    <img src="/images/twitter.png" alt="twitter" />
                </div>
            </div>

            <div className="sign-up">
                <h2>Sign Up Now</h2>
                <input type="text" placeholder="Full Name" />
                <input type="email" placeholder="Email Address" />
                <button className="submit">Sign Up</button>
            </div>
        </div>
    );
};

export default Newsletter;
