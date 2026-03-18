import RobotProfileImage from "../assets/robot.png";
import UserProfileImage from "../assets/user.png";
import "./ChatMessage.css";

// this r long so we have done destructing
// function ChatMessage(props) {
// const message = props.message;
// const sender = props.sender;
// const {message , sender} = props;
function ChatMessage({ message, sender }) {
  /*  if (sender === "robot") {
          return(
            <div>
              <img src="robot.png" width="35" />
              {message}
            </div>
          );
        }
        */

  return (
    <div
      className={sender === "user" ? "chat-message-user" : "chat-message-robot"}
    >
      {sender === "robot" && (
        <img src={RobotProfileImage} className="chat-message-profile" />
      )}
      <div className="chat-message-text">{message}</div>
      {sender === "user" && (
        <img src={UserProfileImage} className="chat-message-profile" />
      )}
    </div>
  );
}

export default ChatMessage;
