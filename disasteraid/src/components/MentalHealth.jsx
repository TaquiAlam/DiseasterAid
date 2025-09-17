import { useState } from "react";
import api from "../api";

export default function MentalHealth() {
  const [step, setStep] = useState("main");
  const [counselors, setCounselors] = useState([]);
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");

  // Fetch counselors
  const loadCounselors = () => {
    api.get("/mentalhealth/counselors")
      .then(res => {
        setCounselors(res.data.counselors);
        setStep("human");
      })
      .catch(err => console.error(err));
  };

  // AI Chat
  const sendMessage = () => {
    if (!input) return;
    const userMessage = { sender: "You", text: input };
    setChat(prev => [...prev, userMessage]);

    api.post("/mentalhealth/ai", { message: input })
      .then(res => {
        const aiMessage = { sender: "AI Counselor", text: res.data.reply };
        setChat(prev => [...prev, aiMessage]);
      });

    setInput("");
  };

  return (
    <div className="section">
      <h1>Mental Health & Counseling</h1>
      <p>Emotional support available via helpline and chatbot.</p>

      {step === "main" && (
        <button className="button" onClick={() => setStep("choose")}>
          Chat with Counselor
        </button>
      )}

      {step === "choose" && (
        <div>
          <button className="button" onClick={() => setStep("ai")}>
            Chat with AI Counselor
          </button>
          <button className="button" onClick={loadCounselors}>
            Chat with Human Counselor
          </button>
        </div>
      )}

      {step === "ai" && (
        <div>
          <h2>AI Counselor</h2>
          <div className="chat-box" style={{border:"1px solid #ccc", padding:"10px", marginBottom:"10px", height:"200px", overflowY:"auto"}}>
            {chat.map((msg, idx) => (
              <p key={idx}><strong>{msg.sender}:</strong> {msg.text}</p>
            ))}
          </div>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type your message..."
          />
          <button onClick={sendMessage} className="button">Send</button>
        </div>
      )}

      {step === "human" && (
        <div>
          <h2>Available Counselors</h2>
          <ul>
            {counselors.map(c => (
              <li key={c.id}>
                {c.name} – {c.specialization} 
                {c.available ? " ✅ Available" : " ❌ Not Available"}
              </li>
            ))}
          </ul>
        </div>
      )}

      <p>Helpline: 1800-123-HELP</p>
    </div>
  );
}
