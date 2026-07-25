import { useLocalStorage } from "../hooks/useLocalStorage";
import { useTimerCountdown } from "../hooks/timer.js";
import "../css/timerpage.css";

export const TimerPage = () => {
  /* ---------------- Persistent State ---------------- */
  const [minutes, setMinutes] = useLocalStorage("timer-minutes", "");
  const [seconds, setSeconds] = useLocalStorage("timer-seconds", "");
  const [initialTime, setInitialTime] = useLocalStorage("timer-initial", 0);

  /* ---------------- Countdown Hook ---------------- */
  const [time, setTimerState] = useTimerCountdown(initialTime);

  /* ---------------- Input Guardrails ---------------- */
  const handleMinutesChange = (e) => {
    const val = e.target.value;
    if (val === "" || Number(val) >= 0) {
      setMinutes(val);
    }
  };

  const handleSecondsChange = (e) => {
    const val = e.target.value;
    if (val === "") {
      setSeconds("");
    } else {
      const num = Math.min(59, Math.max(0, Number(val)));
      setSeconds(String(num));
    }
  };

  /* ---------------- Set Timer ---------------- */
  const handleSet = () => {
    const total = Number(minutes || 0) * 60 + Number(seconds || 0);

    if (total <= 0) return;

    setInitialTime(total);
    setTimerState("reset");
    
    // Auto-start timer on creation for better UX
    setTimeout(() => {
      setTimerState("running");
    }, 50);
  };

  /* ---------------- Delete Timer ---------------- */
  const handleDelete = () => {
    setTimerState("pause");
    setMinutes("");
    setSeconds("");
    setInitialTime(0);
  };

  /* ---------------- Format Timer ---------------- */
  const displayMinutes = String(Math.floor(time / 60)).padStart(2, "0");
  const displaySeconds = String(time % 60).padStart(2, "0");

  return (
    <div className="timer-page">
      <div className="timer-card">
        <h1 className="timer-title">⏱ Pomodoro Timer</h1>

        <div className="timer-form">
          <div className="timer-inputs">
            <div className="input-group">
              <label>Minutes</label>
              <input
                type="number"
                min="0"
                placeholder="00"
                value={minutes}
                onChange={handleMinutesChange}
              />
            </div>

            <span className="time-separator">:</span>

            <div className="input-group">
              <label>Seconds</label>
              <input
                type="number"
                min="0"
                max="59"
                placeholder="00"
                value={seconds}
                onChange={handleSecondsChange}
              />
            </div>
          </div>

          <button
            className="set-btn"
            onClick={handleSet}
            disabled={!minutes && !seconds}
          >
            Set Timer
          </button>
        </div>

        {initialTime !== 0 && (
          <div className="timer-display">
            <p className="timer-label">Time Remaining</p>

            <div className="clock-wrapper">
              <h1 className="digital-clock">
                {displayMinutes}:{displaySeconds}
              </h1>
            </div>

            <div className="timer-buttons">
              <button
                className="start-btn"
                onClick={() => setTimerState("running")}
              >
                Start
              </button>

              <button
                className="pause-btn"
                onClick={() => setTimerState("pause")}
              >
                Pause
              </button>

              <button
                className="reset-btn"
                onClick={() => setTimerState("reset")}
              >
                Reset
              </button>

              <button className="delete-btn" onClick={handleDelete}>
                Delete
              </button>
            </div>

            {time === 0 && (
              <div className="finished-banner">
                <h2 className="finished">🎉 Time's Up!</h2>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TimerPage;