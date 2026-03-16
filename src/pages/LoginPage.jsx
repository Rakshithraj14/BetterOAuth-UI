import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authClient } from "../lib/auth-client";
import { GoogleSignInButton } from "../components/GoogleSignInButton";

export function LoginPage() {
  const navigate = useNavigate();
  const { data: session } = authClient.useSession();

  useEffect(() => {
    if (session?.user) {
      navigate("/");
    }
  }, [session, navigate]);

  const handleClose = () => {
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-modal">
        <button className="close-button" onClick={handleClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="login-logo">
          <img 
            src="/GPU.NET Logo.jpg" 
            alt="GPU.NET Logo" 
            className="logo-image"
          />
          <span className="logo-text">GPU.NET</span>
        </div>

        <h1 className="login-title">Log in</h1>

        <div className="welcome-message">
          <p>Welcome to GPU.NET</p>
          <p className="welcome-subtitle">Sign in with your Google account to continue</p>
        </div>

        <GoogleSignInButton />
      </div>
    </div>
  );
}

