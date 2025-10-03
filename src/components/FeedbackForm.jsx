import React, { useState } from "react";

const GOOGLE_SCRIPT_URL = "google sheet";

function FeedbackForm({ onAdd }) {
  const [name, setName] = useState("");
  const [nps, setNps] = useState(10);
  const [product, setProduct] = useState("");
  const [review, setReview] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const feedback = { name, nps, product, review };
    onAdd(feedback);

    await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify(feedback),
      headers: { "Content-Type": "application/json" },
    });

    setName("");
    setNps(10);
    setProduct("");
    setReview("");
  };

  return (
    <form onSubmit={handleSubmit} className="feedback-form">
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="feedback-input"
      />

      <label>NPS Score (0–10):</label>
      <input
        type="number"
        min="0"
        max="10"
        value={nps}
        onChange={(e) => setNps(Number(e.target.value))}
        required
        className="feedback-input"
      />

      <input
        type="text"
        placeholder="Product Name"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        required
        className="feedback-input"
      />

      <textarea
        placeholder="Your Review"
        value={review}
        onChange={(e) => setReview(e.target.value)}
        required
        className="feedback-textarea"
      />

      <button type="submit" className="feedback-submit">
        Submit Feedback
      </button>
    </form>
  );
}

export default FeedbackForm;