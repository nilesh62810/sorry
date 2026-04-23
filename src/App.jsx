import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [noPos, setNoPos] = useState({ top: "60%", left: "55%" });
  const [hearts, setHearts] = useState([]);
  const audioRef = useRef(null);

  // 💖 Hearts animation
  useEffect(() => {
    if (!started) return;

    const interval = setInterval(() => {
      const heart = {
        id: Date.now(),
        left: Math.random() * 100,
        size: Math.random() * 20 + 10,
        duration: Math.random() * 3 + 2,
      };

      setHearts((prev) => [...prev, heart]);

      setTimeout(() => {
        setHearts((prev) => prev.filter((h) => h.id !== heart.id));
      }, heart.duration * 1000);
    }, 300);

    return () => clearInterval(interval);
  }, [started]);

  // 😜 Move NO button
  const moveNo = () => {
    setNoPos({
      top: `${Math.random() * 80}%`,
      left: `${Math.random() * 80}%`,
    });
  };

  // 🎵 Start app (clean & reliable)
  const startApp = () => {
    setStarted(true);

    if (audioRef.current) {
      audioRef.current.volume = 1;
      audioRef.current.currentTime = 0;

      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked (normal on some devices)");
      });
    }
  };

  // 💖 Final message
  if (showMessage) {
  return (
    <div className="finalPage">
      <audio ref={audioRef} src="/music.mp3" loop autoPlay />

      <div className="finalCard">
        <h1 className="finalTitle">Thank you cutie 💖</h1>
        <p className="finalSub">You just made my day 🥺✨</p>

        <div className="heartBurst">💖 💕 💘 💝 💗</div>
      </div>
    </div>
  );
}

  return (
    <div className="container">
      {/* 🎵 AUDIO ALWAYS PRESENT */}
      <audio ref={audioRef} src="/music.mp3" loop />

      {!started ? (
        <div className="center">
          <h2>Hey… I have something for you 😳</h2>
          <button className="openBtn" onClick={startApp}>
            Open 💌
          </button>
        </div>
      ) : (
        <>
          <h2>Sorry Shweta? 😳</h2>

          {/* 💖 Hearts */}
          {hearts.map((h) => (
            <div
              key={h.id}
              className="heart"
              style={{
                left: `${h.left}%`,
                fontSize: `${h.size}px`,
                animationDuration: `${h.duration}s`,
              }}
            >
              ❤️
            </div>
          ))}

          <button
            className="btn yes"
            onClick={() => setShowMessage(true)}
          >
            Ok 💖
          </button>

          <button
            className="btn no"
            style={{
              top: noPos.top,
              left: noPos.left,
            }}
            onMouseEnter={moveNo}
            onClick={moveNo}
          >
            No 😜
          </button>
        </>
      )}
    </div>
  );
}

export default App;