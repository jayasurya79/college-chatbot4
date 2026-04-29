import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = async () => {
    const res = await fetch(`/api/chat?query=${message}`);
    const data = await res.json();

    setChat([...chat, { user: message, bot: data.response }]);
    setMessage("");
  };

  return (
    <div style={{maxWidth:600, margin:"auto", fontFamily:"Arial"}}>
      <h1>🎓 AKS College Chatbot</h1>

      <div style={{border:"1px solid #ccc", height:400, overflowY:"scroll", padding:10}}>
        {chat.map((c,i)=>(
          <div key={i}>
            <p><b>You:</b> {c.user}</p>
            <p><b>Bot:</b> {c.bot}</p>
          </div>
        ))}
      </div>

      <input value={message} onChange={e=>setMessage(e.target.value)} placeholder="Ask anything..." />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}
