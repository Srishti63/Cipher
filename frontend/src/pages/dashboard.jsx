import React, { useEffect, useMemo, useState } from "react";
import { DatePicker } from "../components/datePicker.jsx";
import {
  getTasks,
  createTask,
  completeSubtask,
  deleteTask,
} from "../api/dash.js";
import "../css/dashboard.css";

export const DashboardPage = () => {
  /* ==========================
        Backend State
  ========================== */
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /* ==========================
      Temporary Input State
  ========================== */
  const createId = () => crypto.randomUUID();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [inputs, setInputs] = useState([
    {
      id: createId(),
      value: "",
    },
  ]);

  /* ==========================
          Load Tasks
  ========================== */
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : data?.data || []);
    } catch (err) {
      setError(err.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  /* ==========================
          Statistics
  ========================== */
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  /* ==========================
      Date Helper Functions
  ========================== */
  const normalizeDate = (dateVal) => {
    if (!dateVal) return null;
    const d = new Date(dateVal);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  /* ==========================
      Group Tasks
  ========================== */
  const groupedTasks = useMemo(() => {
    const expired = [];
    const todayTasks = [];
    const upcoming = [];
    const noDate = [];

    tasks.forEach((task) => {
      if (!task.dueDate) {
        noDate.push(task);
        return;
      }

      const due = normalizeDate(task.dueDate);

      if (due < today) {
        expired.push(task);
      } else if (due.getTime() === today.getTime()) {
        todayTasks.push(task);
      } else {
        upcoming.push(task);
      }
    });

    return {
      expired,
      today: todayTasks,
      upcoming,
      noDate,
    };
  }, [tasks, today]);

  /* ==========================
      Input Manipulation
  ========================== */
  const handleAddInput = () => {
    setInputs((prev) => [
      ...prev,
      {
        id: createId(),
        value: "",
      },
    ]);
  };

  const handleInputSubChange = (id, value) => {
    setInputs((prev) =>
      prev.map((input) =>
        input.id === id
          ? {
              ...input,
              value,
            }
          : input
      )
    );
  };

  const handleDeleteSubtask = (id) => {
    setInputs((prev) => prev.filter((input) => input.id !== id));
  };

  /* ==========================
          Create Task
  ========================== */
  const handleAddTask = async () => {
    if (title.trim() === "") return;

    const validSubtasks = inputs
      .filter((input) => input.value.trim() !== "")
      .map((input) => ({
        title: input.value,
      }));

    try {
      const task = await createTask(
        title,
        date || null,
        validSubtasks
      );

      setTasks((prev) => [task, ...prev]);
      setTitle("");
      setDate("");
      setInputs([
        {
          id: createId(),
          value: "",
        },
      ]);
    } catch (err) {
      setError(err.message || "Failed to create task");
    }
  };

  /* ==========================
      Complete Subtask
  ========================== */
  const handleSubtaskCompleted = async (subtaskId) => {
    try {
      const updatedTask = await completeSubtask(subtaskId);

      setTasks((prev) =>
        prev.map((task) =>
          task.id === updatedTask.id ? updatedTask : task
        )
      );

      if (updatedTask.completed) {
        setTimeout(async () => {
          try {
            await deleteTask(updatedTask.id);

            setTasks((prev) =>
              prev.filter((task) => task.id !== updatedTask.id)
            );
          } catch (err) {
            setError(
              err.message || "Failed to delete completed task"
            );
          }
        }, 500);
      }
    } catch (err) {
      setError(err.message || "Failed to update subtask");
    }
  };

  /* ==========================
      Section Renderer
  ========================== */
  const renderSection = (sectionTitle, icon, taskList) => {
    if (taskList.length === 0) return null;

    return (
      <div className="task-group-section">
        <div className="task-section-title">
          <h2>
            <span>{icon}</span> {sectionTitle}
          </h2>
          <span className="section-count">{taskList.length}</span>
        </div>

        <div className="task-section-list">
          {taskList.map((task) => (
            <div className="dashboard-task-card" key={task.id}>
              <div className="dashboard-task-top">
                <div className="task-header-content">
                  <h3 className={task.completed ? "completed" : ""}>
                    📌 {task.title}
                  </h3>
                  <p className="task-date">
                    📅{" "}
                    {task.dueDate
                      ? new Date(task.dueDate).toLocaleDateString()
                      : "No Due Date"}
                  </p>
                </div>

                <span
                  className={
                    task.completed
                      ? "status completed-status"
                      : "status pending-status"
                  }
                >
                  {task.completed ? "Completed" : "Pending"}
                </span>
              </div>

              {task.subtasks && task.subtasks.length > 0 && (
                <div className="subtask-list">
                  {task.subtasks.map((subtask) => (
                    <div className="dashboard-subtask" key={subtask.id}>
                      <div className="subtask-text">
                        <span className="status-icon">
                          {subtask.completed ? "✅" : "⭕"}
                        </span>
                        <p className={subtask.completed ? "completed" : ""}>
                          {subtask.title}
                        </p>
                      </div>

                      {!subtask.completed && (
                        <button
                          className="complete-btn"
                          onClick={() => handleSubtaskCompleted(subtask.id)}
                        >
                          Complete
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  /* ==========================
          JSX Output
  ========================== */
  return (
    <div className="dashboard-page">
      {/* ================= Header ================= */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">📋 Dashboard</h1>
          <p className="dashboard-subtitle">
            Stay organized and track your daily productivity.
          </p>
        </div>
      </div>

      {/* ================= Error Banner ================= */}
      {error && <div className="dashboard-error">{error}</div>}

      {/* ================= Statistics Row ================= */}
      <div className="stats-grid">
        <div className="stat-card">
          <h2>{totalTasks}</h2>
          <p>Total Tasks</p>
        </div>

        <div className="stat-card completed-stat">
          <h2>{completedTasks}</h2>
          <p>Completed</p>
        </div>

        <div className="stat-card pending-stat">
          <h2>{pendingTasks}</h2>
          <p>Pending</p>
        </div>
      </div>

      {/* ================= Main Split Layout ================= */}
      <div className="dashboard-grid">
        {/* ================= Left Panel: Form ================= */}
        <div className="create-task-card">
          <h2>✨ Create New Task</h2>

          <div className="form-group">
            <label className="section-text">Task Title</label>
            <input
              className="task-title"
              type="text"
              placeholder="What needs to be done?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
            />
          </div>

          <div className="form-group">
            <label className="section-text">Due Date</label>
            <DatePicker setDate={setDate} />
            <div className="selected-date">
              <strong>📅 Due: </strong>
              <span>
                {date ? new Date(date).toLocaleDateString() : "No Due Date"}
              </span>
            </div>
          </div>

          <div className="subtask-section">
            <div className="subtask-header">
              <h3>Subtasks</h3>
              <button className="add-subtask-btn" onClick={handleAddInput}>
                + Add Subtask
              </button>
            </div>

            <div className="subtask-inputs-list">
              {inputs.map((input) => (
                <div className="subtask-row" key={input.id}>
                  <input
                    placeholder="Enter subtask step..."
                    value={input.value}
                    onChange={(e) =>
                      handleInputSubChange(input.id, e.target.value)
                    }
                  />
                  <button
                    className="delete-subtask-btn"
                    title="Remove subtask"
                    onClick={() => handleDeleteSubtask(input.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <button
            className="create-task-btn"
            onClick={handleAddTask}
            disabled={!title.trim()}
          >
            🚀 Create Task
          </button>
        </div>

        {/* ================= Right Panel: Task List ================= */}
        <div className="tasks-panel">
          <div className="tasks-panel-header">
            <h2>📚 Your Tasks</h2>
            <span className="total-badge">{totalTasks} Tasks</span>
          </div>

          {loading ? (
            <div className="dashboard-empty">
              <h2>Loading Tasks...</h2>
            </div>
          ) : totalTasks === 0 ? (
            <div className="dashboard-empty">
              <div className="empty-icon">📝</div>
              <h2>Nothing Planned Yet</h2>
              <p>
                Create your first task from the panel on the left to start organizing your day.
              </p>
            </div>
          ) : (
            <div className="dashboard-task-list">
              {renderSection("Expired", "🔴", groupedTasks.expired)}
              {renderSection("Today", "🟢", groupedTasks.today)}
              {renderSection("Upcoming", "🔵", groupedTasks.upcoming)}
              {renderSection("No Due Date", "⚪", groupedTasks.noDate)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;