import { useState, useEffect } from "react";
import Modal from "react-modal";

Modal.setAppElement("#root");

function AddHabitModal({ open, onClose, setHabits }) {
  const [date, setDate] = useState("");
  const [desc, setDesc] = useState("");
  const [daily, setDaily] = useState({
    reading: false,
    exercise: false,
    meditation: false,
  });

  // Reset form whenever modal opens
  useEffect(() => {
    if (open) {
      setDate("");
      setDesc("");
      setDaily({ reading: false, exercise: false, meditation: false });
    }
  }, [open]);

  const submit = (e) => {
    e.preventDefault();
    setHabits(prev => [
      ...prev,
      { id: Date.now(), date, description: desc, ...daily }
    ]);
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
        <form onSubmit={submit} className="form-box">

          {/* Date row */}
          <div className="input-row">
            <label>Date:</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />
          </div>

          {/* Habit checkboxes stacked vertically */}
          <div className="checkbox-group">
            {["reading", "exercise", "meditation"].map((habit) => (
              <label key={habit} className="checkbox-box">
                <input
                  type="checkbox"
                  name={habit}
                  checked={daily[habit]}
                  onChange={e => setDaily({ ...daily, [habit]: e.target.checked })}
                />
                {habit.charAt(0).toUpperCase() + habit.slice(1)}
              </label>
            ))}
          </div>

          {/* Description row */}
          <div className="input-row">
            <label>Short Description:</label>
            <input
              type="text"
              placeholder="Enter a short description"
              value={desc}
              onChange={e => setDesc(e.target.value)}
            />
          </div>

          {/* Submit & Cancel */}
          <button type="submit" className="full-width-btn">Submit</button>
          <button type="button" className="full-width-btn cancel-btn" onClick={onClose}>
            Cancel
          </button>

        </form>
      </div>
    </Modal>
  );
}

export default AddHabitModal;
