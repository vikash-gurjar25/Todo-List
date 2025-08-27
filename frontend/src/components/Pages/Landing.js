import React from 'react'; 
import { Link } from 'react-router-dom'; 
import '../../App.css'; 

const LandingPage = () => {
  return (
    <div className="landing-page">
      <h1>Welcome to ProTasker </h1>
      <p>The best place to organize your tasks and boost your productivity.</p>
      <div className="landing-actions">

        <Link to="/register" className="btn">
          Get Started (Sign Up)
        </Link>

        <Link to="/login" className="btn btn-secondary">
          Login
        </Link>
      </div>
    </div>
  );
};

export default LandingPage;
