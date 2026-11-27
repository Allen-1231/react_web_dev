import { useState, useEffect } from "react";
import { motion, useSpring, useTransform } from "motion/react";
import "./LinkedCheckboxes.css";

// 隨比例改變顏色
// progress 0~1 → 回傳漸層的深色端與亮色端（色相連續變化）
function getHeaderColors(progress) {
  const hue = 225 - progress * 70; // 225（藍紫）→ 155（綠）
  return {
    from: `hsl(${hue}, 48%, 28%)`,        // 左上：深
    to: `hsl(${hue - 12}, 55%, 48%)`,     // 右下：亮，色相再偏一點更有層次
  };
}

const INITIAL_ITEMS = [
  { id: 1, text: "建立 Design Tokens", done: false },
  { id: 2, text: "完成 UI Components", done: false },
  { id: 3, text: "設計互動動畫", done: false },
  { id: 4, text: "驗收 Prototype", done: false },
  { id: 5, text: "準備上線", done: false },
];

const RADIUS = 34;

function CheckMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24">
      <motion.path
        d="M5 12 L10 17 L19 7"
        fill="none"
        stroke="white"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.25 }}
      />
    </svg>
  );
}

export default function LinkedCheckboxes() {
  const [items, setItems] = useState(INITIAL_ITEMS);

  // 由 items 算出來的值，不需要另外存 state
  const doneCount = items.filter((item) => item.done).length;
  const progress = doneCount / items.length; // 0 ~ 1
  const { from, to } = getHeaderColors(progress);

  // 百分比數字用彈簧動畫，數字會滾動而不是瞬間跳
  const percent = useSpring(progress * 100, { stiffness: 120, damping: 20 });
  const percentText = useTransform(percent, (v) => `${Math.round(v)}%`);

  useEffect(() => {
    percent.set(progress * 100);
  }, [progress, percent]);

  const toggle = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  };

  return (
    <div className="linked-checkboxes">
      {/* 上方進度區 */}
      <motion.header
        className="linked-checkboxes-header"
        animate={{ "--grad-from": from, "--grad-to": to }}
        initial={false}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p className="linked-checkboxes-label">DESIGN SYSTEM</p>
          <h2 className="linked-checkboxes-title">開發進度</h2>
          <p className="linked-checkboxes-count">
            {doneCount} / {items.length} 項已完成
          </p>
        </div>

        <div className="linked-checkboxes-ring-wrap">
          <svg className="linked-checkboxes-ring" width="80" height="80" viewBox="0 0 80 80">
            {/* 底圈 */}
            <circle
              cx="40"
              cy="40"
              r={RADIUS}
              fill="none"
              stroke="rgba(255,255,255,0.25)"
              strokeWidth="6"
            />
            {/* 進度圈 */}
            <motion.circle
              cx="40"
              cy="40"
              r={RADIUS}
              fill="none"
              stroke="#a7f3d0"
              strokeWidth="6"
              strokeLinecap="round"
              initial={false}
              animate={{
                pathLength: progress,
                opacity: progress === 0 ? 0 : 1, // 0% 時隱藏，避免圓頭線帽留下一個小點
              }}
              transition={{ duration: 0.6 }}
            />
          </svg>
          <motion.span className="linked-checkboxes-percent">
            {percentText}
          </motion.span>
        </div>
      </motion.header>

      {/* 清單 */}
      <ul className="linked-checkboxes-list">
        {items.map((item) => (
          <motion.li
            key={item.id}
            className={`linked-checkboxes-item ${item.done ? "is-done" : ""}`}
            animate={{ backgroundColor: item.done ? "#e3f4ea" : "#ffffff" }}
            transition={{ duration: 0.3 }}
          >
            <label className="linked-checkboxes-row">
              {/* 真正的 checkbox 藏起來，保留鍵盤與螢幕閱讀器支援 */}
              <input
                type="checkbox"
                className="linked-checkboxes-input"
                checked={item.done}
                onChange={() => toggle(item.id)}
              />
              <motion.span
                className="linked-checkboxes-box"
                animate={{
                  backgroundColor: item.done ? "#1f9d78" : "#ffffff",
                  borderColor: item.done ? "#1f9d78" : "#8a8a8a",
                }}
                transition={{ duration: 0.2 }}
              >
                {item.done && <CheckMark />}
              </motion.span>
              <span className="linked-checkboxes-text">{item.text}</span>
            </label>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
