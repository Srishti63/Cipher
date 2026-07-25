import { useState } from "react";
import "../css/datepicker.css";

export const DatePicker = ({ setDate }) => {

  const [show, setShow] = useState(false);

  const [showCustom, setShowCustom] = useState(false);

  const handleToday = () => {
    setDate(new Date().toISOString().split("T")[0]);
    setShow(false);
  };

  const handleTomorrow = () => {
    setDate(
      new Date(Date.now() + 86400000)
        .toISOString()
        .split("T")[0]
    );
    setShow(false);
  };

  const handleNextWeek = () => {
    setDate(
      new Date(Date.now() + 604800000)
        .toISOString()
        .split("T")[0]
    );
    setShow(false);
  };

  return (

    <div className="date-picker">

      <button
        className="date-toggle-btn"
        onClick={() => setShow(!show)}
      >
        📅 Choose Due Date
      </button>

      {show && (

        <div className="date-popup">

          <div className="quick-date-grid">

            <button
              className="quick-date-btn"
              onClick={handleToday}
            >
              Today
            </button>

            <button
              className="quick-date-btn"
              onClick={handleTomorrow}
            >
              Tomorrow
            </button>

            <button
              className="quick-date-btn"
              onClick={handleNextWeek}
            >
              Next Week
            </button>

            <button
              className="quick-date-btn"
              onClick={() =>
                setShowCustom(!showCustom)
              }
            >
              Custom
            </button>

          </div>

          {showCustom && (

            <input
              className="custom-date-input"
              type="date"
              onChange={(e) => {

                setDate(
                  new Date(
                    e.target.value
                  )
                );

                setShow(false);

              }}
            />

          )}

        </div>

      )}

    </div>

  );

};