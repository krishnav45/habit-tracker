import React from "react";

function RecentCompletions({ habits, onEdit, onDelete }) {
  return (
    <div className="recent-section">
      <h3>Recent Habit Completions</h3>

      {habits.length === 0 ? (
        <p className="no-progress">No Progress to show</p>
      ) : (
        <div className="recent-list">
          {habits.slice(-5).reverse().map((h) => (
            <div className="recent-item" key={h.id}>
              <div className="recent-left">
                <p className="desc">{h.description}</p>
                <div className="habit-tags">
                  {h.reading && <span>Reading</span>}
                  {h.exercise && <span>Exercise</span>}
                  {h.meditation && <span>Meditation</span>}
                </div>
                <div className="divider" />
              </div>

              <div className="recent-right">
                <span className="date">{h.date}&nbsp;
                <button onClick={() => onEdit(h)}>Edit</button>&nbsp;
                <button className="delete" onClick={() => onDelete(h.id)}>
                  Delete
                </button></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecentCompletions;
