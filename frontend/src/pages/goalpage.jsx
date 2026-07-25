import { useEffect, useState } from "react";
import {
  getGoals,
  createGoal,
  incrementGoal,
  decrementGoal,
  deleteGoal,
} from "../api/goal.js";

import "../css/goalpage.css";

export const GoalPage = () => {
  /* ---------------- State ---------------- */
  const [goals, setGoals] = useState([]);
  const [goal, setGoal] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  /* ---------------- Load Goals ---------------- */
  useEffect(() => {
    let isMounted = true;

    const fetchGoals = async () => {
      try {
        const data = await getGoals();
        if (isMounted) {
          setGoals(Array.isArray(data) ? data : data?.data || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load goals");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchGoals();

    return () => {
      isMounted = false;
    };
  }, []);

  /* ---------------- Add Goal ---------------- */
  const handleAddGoal = async () => {
    if (goal.trim() === "" || submitting) return;

    try {
      setSubmitting(true);
      setError("");

      const newGoal = await createGoal(goal.trim());
      const goalData = newGoal?.data || newGoal;

      setGoals((prev) => [goalData, ...prev]);
      setGoal("");
    } catch (err) {
      setError(err.message || "Failed to add goal");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------- Increase Progress ---------------- */
  const handleProgressInc = async (id) => {
    try {
      const res = await incrementGoal(id);
      const updatedGoal = res?.data || res;

      setGoals((prev) =>
        prev.map((g) => ((g.id || g._id) === id ? updatedGoal : g))
      );

      if (updatedGoal.progress >= 100) {
        setTimeout(async () => {
          try {
            await deleteGoal(id);

            setGoals((prev) =>
              prev.filter((g) => (g.id || g._id) !== id)
            );
          } catch (err) {
            setError(err.message || "Failed to delete completed goal");
          }
        }, 500);
      }
    } catch (err) {
      setError(err.message || "Failed to update progress");
    }
  };

  /* ---------------- Decrease Progress ---------------- */
  const handleProgressDec = async (id) => {
    try {
      const res = await decrementGoal(id);
      const updatedGoal = res?.data || res;

      setGoals((prev) =>
        prev.map((g) => ((g.id || g._id) === id ? updatedGoal : g))
      );

      setError("");
    } catch (err) {
      setError(err.message || "Failed to update progress");
    }
  };

  /* ---------------- Delete Goal ---------------- */
  const handleGoalDelete = async (id) => {
    try {
      await deleteGoal(id);
      setGoals((prev) => prev.filter((g) => (g.id || g._id) !== id));
      setError("");
    } catch (err) {
      setError(err.message || "Failed to delete goal");
    }
  };

  return (
    <div className="goal-page">
      <h1 className="page-title">🎯 Goal Board</h1>

      {error && <div className="error-banner">{error}</div>}

      <div className="goal-form">
        <h2>Add New Goal</h2>

        <input
          type="text"
          placeholder="What do you want to achieve?"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleAddGoal();
          }}
          disabled={submitting}
        />

        <button
          className="add-goal-btn"
          onClick={handleAddGoal}
          disabled={submitting || !goal.trim()}
        >
          {submitting ? "Adding..." : "+ Add Goal"}
        </button>
      </div>

      <div className="goal-list">
        {loading ? (
          <div className="empty-state">
            <h2>Loading goals...</h2>
          </div>
        ) : goals.length === 0 ? (
          <div className="empty-state">
            <h2>No Goals Yet 🚀</h2>
            <p>Start by adding your first goal above.</p>
          </div>
        ) : (
          goals.map((goalItem) => {
            const goalId = goalItem.id || goalItem._id;
            const progress = goalItem.progress || 0;

            return (
              <div className="goal-card" key={goalId}>
                <div className="goal-header">
                  <div>
                    <h2>{goalItem.title}</h2>
                  </div>

                  <div
                    className={`status-badge ${
                      progress === 100
                        ? "completed"
                        : progress === 0
                        ? "not-started"
                        : "progress"
                    }`}
                  >
                    {progress === 100
                      ? "Completed"
                      : progress === 0
                      ? "Not Started"
                      : "In Progress"}
                  </div>
                </div>

                <div className="progress-container">
                  <div
                    className="progress-bar"
                    style={{
                      width: `${progress}%`,
                    }}
                  ></div>
                </div>

                <div className="progress-info">
                  <span>Progress</span>
                  <span>{progress}%</span>
                </div>

                <div className="goal-buttons">
                  <button
                    className="inc-btn"
                    onClick={() => handleProgressInc(goalId)}
                    disabled={progress >= 100}
                  >
                    +10%
                  </button>

                  <button
                    className="dec-btn"
                    onClick={() => handleProgressDec(goalId)}
                    disabled={progress <= 0}
                  >
                    -10%
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleGoalDelete(goalId)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default GoalPage;