import React, { useContext } from "react";
import { NotificationContext } from "../context/NotificationContext";
import { FiCheck, FiAlertCircle, FiInfo, FiX } from "react-icons/fi";
import "../styles/Notification.css";

const NotificationContainer = () => {
    const { notifications, removeNotification } = useContext(NotificationContext);

    const icons = {
        success: <FiCheck size={20} />,
        error: <FiAlertCircle size={20} />,
        info: <FiInfo size={20} />,
        warning: <FiAlertCircle size={20} />,
    };

    return (
        <div className="notification-container">
            {notifications.map((notification) => (
                <div key={notification.id} className={`notification notification-${notification.type}`}>
                    <div className="notification-content">
                        <span className="notification-icon">
                            {icons[notification.type] || icons.info}
                        </span>
                        <span className="notification-message">{notification.message}</span>
                    </div>
                    <button
                        className="notification-close"
                        onClick={() => removeNotification(notification.id)}
                    >
                        <FiX size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
};

export default NotificationContainer;
