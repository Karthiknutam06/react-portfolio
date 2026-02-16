import { useEffect, useState } from "react";

function Landing({ onEnter }) {
  const [text, setText] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const roles = [
    "B.Tech CSE (AI & DS)",
    "Aspiring Software Engineer",
    "Web & ML Enthusiast",
  ];

  const fullText = roles.join("  |  ");
  let index = 0;

  useEffect(() => {
    const interval = setInterval(() => {
      setText(fullText.slice(0, index));
      index++;
      if (index > fullText.length) index = 0;
    }, 120);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={darkMode ? "landing dark fade-in" : "landing fade-in"}>
      <button className="mode-btn" onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <h1>Nutam Karthik</h1>
      <p className="typing">{text}</p>

      <button className="enter-btn" onClick={onEnter}>
        Enter Portfolio →
      </button>
    </div>
  );
}

export default Landing;
