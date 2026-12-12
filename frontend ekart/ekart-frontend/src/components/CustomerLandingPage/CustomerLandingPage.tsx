import React from 'react';

import { Link } from 'react-router-dom';

import './CustomerLandingPage.css';


 

const CustomerLandingPage: React.FC = () => {

  return (

    <div className="landing-wrapper">

      <nav className="landing-nav">

        <Link to="/login" className="landing-nav-brand">

          <span className="ekart-logo-e">e</span>

          <span className="ekart-logo-kart">kart</span>

        </Link>

        <Link to="/login" className="landing-cart-icon" title="Go to Login">

          🛒

        </Link>

      </nav>


 

      <div className="landing-hero">

        <div className="landing-image-side">

          <div className="landing-illustration">

            <div className="store-graphic">

              <div className="store-awning"></div>

              <div className="store-body">

                <div className="store-window">🛍️</div>

              </div>

              <div className="shopper-figure">👩</div>

            </div>

          </div>

        </div>


 

        <div className="landing-content-side">

          <div className="landing-card">

            <div className="landing-logo-large">

              <span className="ekart-logo-e">e</span>

              <span className="ekart-logo-kart">kart</span>

            </div>

            <p className="landing-tagline">Your one-stop shop for everything</p>

            <div className="landing-cta-buttons">

              <Link to="/login" className="btn-ekart-primary">

                Login

              </Link>

              <Link to="/register" className="btn-ekart-secondary">

                Register

              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

};


 

export default CustomerLandingPage;


 