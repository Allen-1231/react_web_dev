import { useState } from "react";
import { motion } from "motion/react";
import "./SuccessButton.css";

const PARTICLE_COUNT = 18;
const COLORS = ["#22c55e", "#4ade80", "#86efac", "#bbf7d0", "#facc15"];

// 每次完成時重新產生一組粒子：角度平均分布，距離、大小、顏色隨機
function createParticles() {
  return Array.from({ length: PARTICLE_COUNT }, (_, i) => {
    const angle = (i / PARTICLE_COUNT) * Math.PI * 2 + Math.random() * 0.4;
    const distance = 30 + Math.random() * 40;
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance,
      size: 5 + Math.random() * 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      duration: 0.5 + Math.random() * 0.4,
    };
  });
}

const SuccessButton = () => {
  const [completed, setCompleted] = useState(false);
  const [particles, setParticles] = useState([]);

  const handleClick = () => {
    if (!completed) {
      setParticles(createParticles()); // 變成完成時才產生粒子
    } else {
      setParticles([]);
    }
    setCompleted(!completed);
  };

  return (
    <div className="success-button">
      {/* 這層負責定位粒子，粒子以按鈕中心為原點 */}
      <div className="success-button-stage">
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="success-particle"
            style={{
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
            }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: p.x, y: p.y, scale: 0, opacity: 0 }}
            transition={{ delay: 0.3, duration: p.duration, ease: "easeOut" }}
          />
        ))}

        <motion.button
          className="success_btn"
          onClick={handleClick}
          aria-label={completed ? "已完成，點擊取消" : "完成任務"}
          whileHover={{ filter: "brightness(0.85)" }}
          animate={{
            width: completed ? 40 : 130,
            height: 40,
            borderRadius: completed ? 20 : 12,
            backgroundColor: completed ? "#22c55e" : "#2563eb",
          }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {completed ? (
            <svg width="28" height="28" viewBox="0 0 24 24">
              <motion.path
                d="M5 12 L10 17 L19 7"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.3, duration: 0.35 }}
              />
            </svg>
          ) : (
            "完成任務"
          )}
        </motion.button>
      </div>
    </div>
  );
};

export default SuccessButton;