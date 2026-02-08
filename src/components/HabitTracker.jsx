import { useEffect, useState } from "react";
import Charts from "./Charts";
import AddHabitModal from "./AddHabitModal";
import EditHabitModal from "./EditHabitModal";
import RecentCompletions from "./RecentCompletions";
import { getHabits, saveHabits } from "../utils/storage";

function HabitTracker() {
  const [habits, setHabits] = useState([]);
  const [open, setOpen] = useState(false);
  const [editHabit, setEditHabit] = useState(null);

  useEffect(() => {
    setHabits(getHabits());
  }, []);

  useEffect(() => {
    saveHabits(habits);
  }, [habits]);

  const handleDelete = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  const handleSave = (updatedHabit) => {
    setHabits((prev) =>
      prev.map((h) => (h.id === updatedHabit.id ? updatedHabit : h))
    );
  };

  return (
    <div className="app-container">
      <div className="dashboard-card">
        <div className="top-section">

          <div className="add-card center-card">
            <h2>Update Today's Progress</h2>
            <button className="add-btn" onClick={() => setOpen(true)}>
              + Add data
            </button>
          </div>

          <div className="average-card">
            <h3>Average Completions</h3>
            <Charts habits={habits} type="pie" />
            <div className="legend">
              <span><i className="dot reading"></i> Reading</span>
              <span><i className="dot exercise"></i> Exercise</span>
              <span><i className="dot meditation"></i> Meditation</span>
            </div>
          </div>

          <div className="bar-card">
            <h3>Top Habits (Last Week)</h3>
            <div className="bar-chart-wrapper">
              <Charts habits={habits} type="bar" />
            </div>
          </div>

        </div>
      </div>

      <RecentCompletions
        habits={habits}
        onEdit={setEditHabit}
        onDelete={handleDelete}
      />

      <AddHabitModal
        open={open}
        onClose={() => setOpen(false)}
        setHabits={setHabits}
      />

      {editHabit && (
        <EditHabitModal
          habit={editHabit}
          open={!!editHabit}
          onClose={() => setEditHabit(null)}
          onSave={handleSave}
        />
      )}
    </div>
  );
}

export default HabitTracker;
