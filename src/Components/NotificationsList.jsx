import Button from "react-bootstrap/esm/Button";
import "./NotificationsList.css";
import { useState, useEffect } from "react";
import api from "../api/axios";
function NotificationsList() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const loggedInUser = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await api.get(`/manager/notifications/${loggedInUser.id}`);
        setNotifications(res.data);
      } catch (err) {
        alert("Failed to load notifications");
      } finally {
        setLoading(false);
      }
    };
    fetchNotifications();
  }, [loggedInUser?.id]);

  if (loading) {
    return <p>Loading notifications...</p>;
  }

  const handleMarkAsRead = async (notificationId) => {
    try {
      const res = await api.patch(`/manager/notifications/${notificationId}`);
      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, mark_as_read: true } : n))
      );
      alert("Notification marked as read")
    } catch (err) {
      alert("Failed to mark as read");
    }
  };

  return (
    <div className="notifications-container">
      <h4>Notifications</h4>
      <ul className="notifications-list">
        {notifications.map(
          (notification) =>
            !notification.mark_as_read && (
              <li key={notification.id} className="notification-item">
                <div className="notification-left">
                  <span className="notification-date">
                    {notification.notification_date}
                  </span>
                  <p className="notification-message">
                    {notification.message}
                  </p>
                </div>
                <div className="mark-as-read-container">
                  <Button onClick={() => handleMarkAsRead(notification.id)}>
                    Mark as read
                  </Button>
                </div>
              </li>
            )
        )}
      </ul>
    </div>
  );
}

export default NotificationsList;
