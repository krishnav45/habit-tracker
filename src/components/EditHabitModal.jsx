import { useState, useEffect } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function EditHabitModal({ habit, open, onClose, onSave }) {
  const [data, setData] = useState(habit || {});

  // Reset form whenever modal opens
  useEffect(() => {
    if (open && habit) {
      setData(habit);
    }
  }, [open, habit]);

  const submit = (e) => {
    e.preventDefault();
    onSave(data);
    onClose();
  };

  return (
    <Modal
      isOpen={open}
      onRequestClose={onClose}
      overlayClassName="modal-overlay"
      className="modal-content"
    >
      <div className="inner-box">
        <h2>What did you do today?</h2>

        <form onSubmit={submit}>
          {/* Date input */}
          <div className="input-row">
            <label>Date:</label>
            <input
              type="date"
              value={data.date || ""}
              onChange={(e) => setData({ ...data, date: e.target.value })}
              required
            />
          </div>

          {/* Habits stacked vertically */}
          <div className="checkbox-group">
            {["reading", "exercise", "meditation"].map((habitName) => (
              <label key={habitName} className="checkbox-box">
                <input
                  type="checkbox"
                  name={habitName}
                  checked={data[habitName] || false}
                  onChange={(e) =>
                    setData({ ...data, [habitName]: e.target.checked })
                  }
                />
                {habitName.charAt(0).toUpperCase() + habitName.slice(1)}
              </label>
            ))}
          </div>

          {/* Description */}
          <div className="input-row">
            <label>Short Description:</label>
            <input
              type="text"
              placeholder="Enter a short description"
              value={data.description || ""}
              onChange={(e) =>
                setData({ ...data, description: e.target.value })
              }
            />
          </div>

          {/* Buttons */}
          <button type="submit" className="full-width-btn">
            Update
          </button>
          <button
            type="button"
            className="full-width-btn cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>
        </form>
      </div>
    </Modal>
  );
}
