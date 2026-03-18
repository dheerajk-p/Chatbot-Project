import { useState } from "react";
import ChatInput from "./components/ChatInput.jsx";
import "./App.css";
import ChatMessages from "./components/ChatMessages.jsx";

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "Hello chatBot",
      sender: "user",
      id: "id1",
    },
    { message: "Hello! How can i help you?", sender: "robot", id: "id2" },
    { message: "can you get me todays date", sender: "user", id: "id3" },
    { message: "Todays is September 27", sender: "robot", id: "id4" },
    { message: "how about flip a coin", sender: "user", id: "id5" },
    { message: "Sure! You got tails", sender: "robot", id: "id6" },
  ]);
  //  const [chatMessages , setChatMessages] = array;
  //  const chatMessages = array[0];
  //  const setChatMessages = array[1];

  return (
    <div className="app-container">
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>
  );
}

export default App;
