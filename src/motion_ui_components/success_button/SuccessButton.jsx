import { useState } from "react";
import { motion } from "motion/react";
import "./SuccessButton.css";

const SuccessButton = () => {
  const [completed, setCompleted] = useState(false);

  return (
    <div className="success-button">
      <motion.button
        className="success_btn"
        onClick={() => setCompleted(!completed)}
        animate={{
          width: completed ? 40 : 130,
          height: completed ? 40 : 40,
          borderRadius: completed ? 20 : 12,
          backgroundColor: completed ? "#22c55e" : "#2563eb"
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
        ) : "完成任務"}
      </motion.button>
    </div>
  );
};

export default SuccessButton;