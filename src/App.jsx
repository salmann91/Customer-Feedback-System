import React, { useState } from "react";
import FeedbackForm from "./components/FeedbackForm.jsx";
import Dashboard from "./components/Dashboard.jsx";
import "./App.css"; // Make sure this is imported

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const addFeedback = (feedback) => {
    setFeedbacks([...feedbacks, feedback]);
  };

  return (
    <div className="container">
      <h1 className="main-title">📊 Customer Feedback System</h1>
      <FeedbackForm onAdd={addFeedback} />
      <Dashboard feedbacks={feedbacks} />
    </div>
  );
}

export default App;