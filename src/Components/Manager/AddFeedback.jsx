import { useState } from "react";
import Button from "react-bootstrap/esm/Button";
import "./css/AddFeedback.css";
import api from "../../api/axios";
function Feedback({ task, onClose,  }) {
  const [feedback, setFeedback] = useState("");
  const handleSubmit = async(e) =>{
    e.preventDefault()
    try{
      await api.patch(`/manager/${task.id}`, {
        feedback_message: feedback.trim(),
      })
      alert("Feedback message is sent")
      setFeedback("")
      onClose()
      window.location.reload();
    } catch(err){
      alert("Feedback message is not sent")
    }
  }
  return (
    <div className="feedback-overlay">
      <div className="feedback-container">
        <div className="feedback-header">
          <h2>Add Feedback</h2>
          <i
            onClick={onClose}
            className="fa-solid fa-delete-left close-icon"
          ></i>
        </div>
        <div className="task-title">
          <h3>{task.title}</h3>
        </div>
        <form onSubmit={handleSubmit} action="">
          <div className="input-wrapper">
            <label htmlFor="">Feedback</label>
            <textarea
              value={feedback}
              type="text"
              onChange={(e) => setFeedback(e.target.value)}
            >
              {" "}
            </textarea>
          </div>
          <Button type="submit" variant="primary">
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
}

export default Feedback;
