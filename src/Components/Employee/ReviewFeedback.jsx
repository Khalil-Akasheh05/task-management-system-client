import "./css/ReviewFeedback.css";
function ReviewFeedback({ task, onClose }) {
  return (
    <div className="review-feedback-container">
      <div className="review-feedback-box">
        <div className="feedback-review-header">
          <h3>Feedback</h3>
          <i
            onClick={onClose}
            className="fa-solid fa-delete-left close-icon"
          ></i>
        </div>
        <p className="feedback-text">{task.feedback_message}</p>
      </div>
    </div>
  );
}

export default ReviewFeedback;
