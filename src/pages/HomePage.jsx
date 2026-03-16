import { useState } from "react";
import { authClient } from "../lib/auth-client";
import { GoogleSignInButton } from "../components/GoogleSignInButton";
import { ProfileModal } from "../components/ProfileModal";

export function HomePage() {
  const { data: session } = authClient.useSession();
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  // Authenticated home page
  if (session?.user) {
    return (
      <>
        <div className="home-page authenticated">
          <header className="home-header">
            {session.user.image ? (
              <button
                onClick={() => setIsProfileModalOpen(true)}
                className="profile-photo-btn"
                aria-label="Open profile"
              >
                <img
                  src={session.user.image}
                  alt="Profile"
                  className="profile-photo"
                />
              </button>
            ) : (
              <button
                onClick={() => setIsProfileModalOpen(true)}
                className="profile-photo-btn profile-photo-fallback"
                aria-label="Open profile"
              >
                <span className="profile-initial">
                  {session.user.name?.[0] || session.user.email?.[0] || "U"}
                </span>
              </button>
            )}
          </header>

        <div className="home-container authenticated">
          <div className="home-logo">
            <img
              src="/GPU.NET Logo.jpg"
              alt="GPU.NET Logo"
              className="home-logo-image"
            />
            <span className="home-logo-text">GPU.NET</span>
          </div>
          <h1 className="home-welcome-title">Welcome to GPU.NET</h1>
          <p className="home-welcome-message">
            {session.user.name
              ? `Hello, ${session.user.name}!`
              : `Hello, ${session.user.email}!`}
          </p>
        </div>
      </div>

      <ProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />
      </>
    );
  }

  // Login modal on home page
  return (
    <div className="home-page">
      <div className="login-modal">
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

