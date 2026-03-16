import { authClient } from "../lib/auth-client";

export function UserStatus() {
  const { data: session } = authClient.useSession();

  return (
    <div className="user-status">
      {session?.user ? (
        <div className="user-info">
          <p className="welcome-text">Welcome, {session.user.email || session.user.name}!</p>
          {session.user.image && (
            <img
              src={session.user.image}
              alt="User avatar"
              className="user-avatar"
            />
          )}
        </div>
      ) : (
        <p className="not-logged-in">Not logged in</p>
      )}
    </div>
  );
}

