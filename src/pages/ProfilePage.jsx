import { UserStatus } from "../components/UserStatus";
import { authClient } from "../lib/auth-client";
import { useNavigate } from "react-router-dom";

export function ProfilePage() {
  const navigate = useNavigate();
  const { data: session } = authClient.useSession();

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      navigate("/");
    } catch (error) {
      console.error("Sign out error:", error);
      // Still navigate to home even if sign out fails
      navigate("/");
    }
  };

  const handleBack = () => {
    navigate("/");
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <header className="profile-header">
          <div className="profile-header-left">
            <button onClick={handleBack} className="back-button" aria-label="Go back to home">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <h1>Profile</h1>
          </div>
          <button onClick={handleSignOut} className="sign-out-btn">
            Sign Out
          </button>
        </header>
        <div className="profile-content">
          <UserStatus />
          {session?.user && (
            <div className="user-details">
              <h2>User Information</h2>
              <div className="detail-item">
                <strong>Email:</strong> {session.user.email || "N/A"}
              </div>
              {session.user.name && (
                <div className="detail-item">
                  <strong>Name:</strong> {session.user.name}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

