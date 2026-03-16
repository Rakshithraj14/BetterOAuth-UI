import { useState, useEffect } from "react";
import { authClient } from "../lib/auth-client";
import { useNavigate } from "react-router-dom";

export function ProfileModal({ isOpen, onClose }) {
  const { data: session } = authClient.useSession();
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSignOut = async () => {
    try {
      await authClient.signOut();
      onClose();
      navigate("/");
    } catch (error) {
      console.error("Sign out error:", error);
      navigate("/");
    }
  };

  const handleDocs = () => {
    // TODO: Update this route when docs page is ready
    // navigate("/docs");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="profile-modal-overlay" onClick={onClose}></div>
      <div className="profile-modal">
        <div className="profile-modal-header">
          <h2 className="profile-modal-title">PROFILE</h2>
          <button onClick={onClose} className="profile-modal-close" aria-label="Close">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="profile-modal-content">
          {session?.user && (
            <>
              <div className="profile-modal-info">
                {session.user.name && (
                  <div className="profile-modal-item">
                    <span className="profile-modal-label">NAME:</span> <span className="profile-modal-value">{session.user.name}</span>
                  </div>
                )}
                <div className="profile-modal-item">
                  <span className="profile-modal-label">EMAIL:</span> <span className="profile-modal-value">{session.user.email || "N/A"}</span>
                </div>
              </div>

              <div className="profile-modal-separator"></div>

              <div className="profile-modal-options">
                <button onClick={handleDocs} className="profile-modal-option">
                  DOCS
                </button>
              </div>
            </>
          )}
        </div>

        <div className="profile-modal-footer">
          <button onClick={handleSignOut} className="profile-modal-logout">
            LOGOUT
          </button>
        </div>
      </div>
    </>
  );
}

