import { useNavigate } from "react-router-dom";
import "../css/video.css";
import demoVideo from "../videos/demo.mp4";

export const HomePage = () => {

  const navigate = useNavigate();

  return (

    <>
      <section className="hero">

        <video
          autoPlay
          loop
          muted
          playsInline
          className="hero-video"
        >
          <source
            src={demoVideo}
            type="video/mp4"
          />
        </video>

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <h1>Organize Your Life.</h1>

          <h2>One Productivity Workspace.</h2>

          <p>
            Plan tasks, manage goals, stay focused with a
            built-in Pomodoro timer and create inspiring
            mood boards—all from one beautiful dashboard.
          </p>

          <button
            className="hero-btn"
            onClick={() => navigate("/dashboard")}
          >
            🚀 Get Started
          </button>

        </div>

      </section>

      <section className="feature-section">

        <div className="feature-card">
          <div className="feature-icon">✅</div>
          <h3>Task Management</h3>
          <p>Organize tasks and subtasks effortlessly.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🎯</div>
          <h3>Goal Tracking</h3>
          <p>Monitor progress with interactive progress bars.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">⏱️</div>
          <h3>Pomodoro Timer</h3>
          <p>Stay productive using a distraction-free timer.</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🎨</div>
          <h3>Mood Board</h3>
          <p>Save inspiring colors and images.</p>
        </div>

      </section>
    </>
  );
};