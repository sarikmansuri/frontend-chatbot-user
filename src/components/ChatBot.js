import { useState, useEffect, useRef } from "react";
import "./ChatBot.css";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000"); // Replace with your server if different

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Listen for messages from server
  useEffect(() => {
    socket.on("new_message", (msg) => {
      console.log("🚀 ~ Chatbot ~ msg:", msg);
      const userId = localStorage.getItem("userId");
      const isFromUser = msg.sender === "You" || msg.senderId === userId;

      setMessages((prevMessages) => [
        ...prevMessages,
        {
          text: msg.message,
          sender: msg.sender === "Admin" ? "Admin" : "You",
          timestamp: msg.timestamp,
        },
      ]);
    });

    return () => {
      socket.off("new_message");
    };
  }, []);

  const handleSend = () => {
    if (input.trim() === "") return;

    const userId = localStorage.getItem("userId");

    const newMessage = {
      text: input,
      userId,
    };

    socket.emit("send_message", newMessage, (response) => {
      if (response.success) {
        localStorage.setItem("userId", response.senderId);
        
        // setMessages((prev) => [
        //   ...prev,
        //   {
        //     text: input,
        //     sender: "You",
        //     timestamp: new Date().toISOString(),
        //   },
        // ]);
        setInput("");
      } else {
        console.error("Message send error:", response.error);
      }
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <>
      {/* Floating Chat Button */}
      <div className={`chatbot-button ${isOpen ? "open" : ""}`} onClick={() => setIsOpen(!isOpen)}>
        💬
      </div>

      {/* Chat UI */}
      {isOpen && (
        <div className="chatbot-popup">
          <div className="chatbot-header">
            Chat with us
            <span className="close-btn" onClick={() => setIsOpen(false)}>
              ×
            </span>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`chatbot-message ${msg.sender === "You" ? "message-user" : "message-admin"}`}>
                <span className="message-text">{msg.text}</span>
                <span className="message-time">
                  {msg.timestamp &&
                    new Date(msg.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
