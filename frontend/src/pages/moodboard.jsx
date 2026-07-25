import { useEffect, useState } from "react";
import {
  getMoodItems,
  createMood,
  deleteMood,
} from "../api/mood.js";

import "../css/moodboard.css";

export const MoodBoard = () => {
  /* ---------------- State ---------------- */
  const [items, setItems] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  /* ---------------- Load Mood Items ---------------- */
  useEffect(() => {
    let isMounted = true;

    const fetchItems = async () => {
      try {
        const data = await getMoodItems();
        if (isMounted) {
          setItems(Array.isArray(data) ? data : data?.data || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || "Failed to load mood board");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchItems();

    return () => {
      isMounted = false;
    };
  }, []);

  /* ---------------- Add Item ---------------- */
  const handleAdd = async () => {
    if (input.trim() === "" || submitting) return;

    try {
      setSubmitting(true);
      setError("");

      const newItem = await createMood(input.trim());
      const moodItem = newItem?.data || newItem;

      setItems((prev) => [...prev, moodItem]);
      setInput("");
    } catch (err) {
      setError(err.message || "Failed to add mood item");
    } finally {
      setSubmitting(false);
    }
  };

  /* ---------------- Delete Item ---------------- */
  const handleDelete = async (e, id) => {
    e.stopPropagation(); // Prevents triggering any card wrapper click events

    try {
      await deleteMood(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete mood item");
    }
  };

  return (
    <div className="mood-page">
      <h1 className="mood-title">🎨 Mood Board</h1>

      {error && <div className="error-banner">{error}</div>}

      <div className="mood-input-card">
        <h2>Add Inspiration</h2>
        <div className="input-group">
          <input
            type="text"
            placeholder="Paste an Image URL or Hex Color (e.g. #6366f1)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAdd();
            }}
            disabled={submitting}
          />
          <button
            className="add-mood-btn"
            onClick={handleAdd}
            disabled={submitting || !input.trim()}
          >
            {submitting ? "Adding..." : "+ Add"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="empty-board">
          <h2>Loading Board...</h2>
        </div>
      ) : items.length === 0 ? (
        <div className="empty-board">
          <h2>No Mood Items Yet 🚀</h2>
          <p>
            Add image URLs or hex color codes above to create your inspiration board.
          </p>
        </div>
      ) : (
        <div className="mood-grid">
          {items.map((item) => {
            const hexColor = item.colorHex || item.color_hex;
            const imgUrl = item.imageURL || item.imageUrl || item.image_url;

            return (
              <div className="mood-card" key={item.id}>
                {/* Delete overlay button */}
                <button
                  className="delete-card-btn"
                  title="Delete item"
                  onClick={(e) => handleDelete(e, item.id)}
                >
                  ✕
                </button>

                {hexColor ? (
                  <div className="color-swatch-wrapper">
                    <div
                      className="color-preview"
                      style={{ backgroundColor: hexColor }}
                    ></div>
                    <div className="card-footer">
                      <span className="color-code">{hexColor}</span>
                    </div>
                  </div>
                ) : (
                  <div className="image-card-wrapper">
                    <div className="image-container">
                      <img
                        src={imgUrl}
                        alt="Mood Inspiration"
                        className="mood-image"
                        loading="lazy"
                        onError={(e) => {
                          e.target.src =
                            "https://placehold.co/600x800/161e2e/94a3b8?text=Image+Unavailable";
                        }}
                      />
                    </div>
                    <div className="card-footer">
                      <span className="card-label">Inspiration</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MoodBoard;