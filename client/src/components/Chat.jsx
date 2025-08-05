import { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000"); // Replace with your server address

function Chat() {
  const [messages, setMessages] = useState([]);
  const [messageInput, setMessageInput] = useState("");

  useEffect(() => {
    // Socket.IO event listeners

    // Listen for incoming messages
    socket.on("message", (message) => {
      setMessages([...messages, message]);
    });

    return () => {
      // Cleanup on component unmount
      socket.off("message");
    };
  }, [messages]);

  const sendMessage = () => {
    if (messageInput.trim() !== "") {
      const message = { text: messageInput, timestamp: new Date() };
      socket.emit("message", message);
      setMessageInput("");
    }
  };

  return (
    <div className="flex justify-center items-center w-full h-screen bg-black">
  <div className="bg-gray-900 rounded-2xl w-96 h-96 p-4 shadow-2xl relative overflow-hidden">
    {/* Animated gradient background */}
    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-blue-600 to-teal-500 animate-pulse opacity-10 rounded-2xl"></div>
    
    <div className="flex flex-col h-full relative z-10">
      {/* Messages container */}
      <div className="flex-1 p-2 overflow-y-auto bg-gray-800 rounded-md space-y-3">
        {messages.map((msg, index) => (
          <div
            key={index}
            className="flex flex-col items-start animate-fadeIn"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-2 rounded-lg shadow-md transform transition-all hover:scale-105"
            >
              {msg.text}
            </div>
            <span className="text-gray-400 text-xs mt-1">
              {new Date(msg.timestamp).toLocaleTimeString()}
            </span>
          </div>
        ))}
      </div>

      {/* Input section */}
      <div className="p-2 border-t border-gray-700">
        <div className="flex">
          <input
            type="text"
            className="w-full px-2 py-2 bg-gray-700 text-white rounded-l-md outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Type your message..."
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
          />
          <button
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-r-md hover:from-purple-600 hover:to-blue-600 transition-all"
            onClick={sendMessage}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  </div>
</div>

  );
}

export default Chat;
