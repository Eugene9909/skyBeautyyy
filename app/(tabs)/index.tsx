import React, { useState } from "react";

const DEMO = [
  { role: "Client", email: "client@skyb.com", pass: "client123" },
  { role: "Worker", email: "worker@skyb.com", pass: "worker123" },
  { role: "Admin", email: "admin@skyb.com", pass: "admin123" },
];

export default function Login() {
  const [role, setRole] = useState("Client");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // Handle login logic here
    // Redirect to services screen after sign in
    window.location.href = "./screens/ServicesScreen";
  };
  return (
    <>
      <style>{`
        .login-container {
          display: flex;
          min-height: 100vh;
          background: #fff;
          font-family: 'Poppins', sans-serif;
        }
        .login-left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 40px 20px;
        }
        .login-logo {
          width: 180px;
          height: 180px;
          background: #1e78d7;
          color: #fff;
          border-radius: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 24px;
          box-shadow: 0 10px 30px rgba(30,120,215,0.12);
        }
        .login-title {
          color: #1e78d7;
          font-size: 44px;
          margin: 0 0 10px 0;
          font-weight: 700;
        }
        .login-subtitle {
          color: #7aa6e1;
          font-size: 24px;
          margin-bottom: 32px;
        }
        .login-demo {
          background: #f8fafd;
          border-radius: 16px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.08);
          padding: 28px 24px;
          margin-top: 32px;
          width: 100%;
          max-width: 420px;
        }
        .login-demo h3 {
          color: #1e78d7;
          margin: 0 0 14px 0;
          text-align: center;
        }
        .login-demo code {
          background: #eef3fa;
          padding: 2px 8px;
          border-radius: 6px;
          margin: 0 4px;
          font-size: 15px;
        }
        .login-right {
          flex: 1.2;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 40px 32px;
        }
        .login-tabs {
          display: flex;
          background: #f3f5f8;
          border-radius: 18px;
          box-shadow: 0 8px 30px rgba(0,0,0,0.04);
          margin-bottom: 32px;
          overflow: hidden;
        }
        .login-tabs button {
          flex: 1;
          padding: 20px 0;
          border: none;
          background: none;
          color: #7aa6e1;
          font-size: 24px;
          font-weight: 500;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .login-tabs .active {
          background: #1e78d7;
          color: #fff;
          font-weight: 700;
          box-shadow: 0 8px 20px rgba(30,120,215,0.12);
        }
        .login-form {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .login-input {
          display: flex;
          align-items: center;
          background: #f8fafd;
          border: 1.5px solid #e3e8ee;
          border-radius: 14px;
          padding: 18px 20px;
          font-size: 20px;
        }
        .login-icon {
          color: #7aa6e1;
          font-size: 22px;
          margin-right: 14px;
        }
        .login-input input {
          flex: 1;
          border: none;
          background: transparent;
          font-size: 20px;
          outline: none;
        }
        .login-eye {
          margin-left: 12px;
          font-size: 22px;
          color: #7aa6e1;
        }
        .login-forgot {
          text-align: right;
          margin-top: -12px;
          margin-bottom: 8px;
        }
        .login-forgot a {
          color: #1e78d7;
          text-decoration: none;
          font-size: 18px;
        }
        .login-signin {
          background: #1e78d7;
          color: #fff;
          border: none;
          border-radius: 18px;
          padding: 22px 0;
          font-size: 28px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 10px 24px rgba(30,120,215,0.12);
          margin-top: 10px;
          transition: background 0.2s;
        }
        .login-signin:hover {
          background: #1760b0;
        }
        @media (max-width: 900px) {
          .login-container {
            flex-direction: column;
            padding: 0;
          }
          .login-left, .login-right {
            padding: 32px 10px;
            max-width: 100vw;
          }
          .login-demo {
            max-width: 100vw;
          }
        }
      `}</style>
      <div className="login-container">
        <div className="login-left">
          <div className="login-logo">SKYB</div>
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">Sign in to access your beauty services</p>
          <div className="login-demo">
            <h3>Demo Login Credentials</h3>
            <div>
              <div>
                <b>Client:</b> <code>client@skyb.com</code> <code>client123</code>
              </div>
              <div>
                <b>Worker:</b> <code>worker@skyb.com</code> <code>worker123</code>
              </div>
              <div>
                <b>Admin:</b> <code>admin@skyb.com</code> <code>admin123</code>
              </div>
            </div>
          </div>
        </div>
        <div className="login-right">
          <div className="login-tabs">
            {["Client", "Worker", "Admin"].map((tab) => (
              <button
                key={tab}
                className={role === tab ? "active" : ""}
                onClick={() => setRole(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <form className="login-form" onSubmit={onSubmit}>
            <div className="login-input">
              <span className="login-icon">📧</span>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="login-input">
              <span className="login-icon">🔒</span>
              <input
                type={show ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="login-eye"
                onClick={() => setShow((s) => !s)}
                style={{ cursor: "pointer" }}
                title="Show/Hide Password"
              >
                {show ? "👁️" : "👁️‍🗨️"}
              </span>
            </div>
            <div className="login-forgot">
              <a href="#">Forgot Password?</a>
            </div>
            <button className="login-signin" type="submit">
              Sign In
            </button>
          </form>
        </div>
      </div>
    </>
  );
}