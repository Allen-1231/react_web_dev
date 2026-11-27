# SuccessButton
點擊該按鈕後會縮成圓形並畫出打勾的按鈕。

## 需要安裝
npm install motion

## 用法
```jsx=
import SuccessButton from "./success_button/SuccessButton";
<SuccessButton />
```

### 按下前
![按下前](before.png)

### 按下後
![按下後](after.png)

## 可調整
- 粒子：修改 `createParticles()` 中的
| 想要           | 改什麼                                  |
|:-------------- |:--------------------------------------- |
| 粒子更多、更少 | `PARTICLE_COUNT`                        |
| 噴得更遠       | `distance` 的 `30 + Math.random() * 30` |
| 粒子更大       | `size` 的 `5 + Math.random() * 5`       |
| 換顏色         | `COLORS` 陣列                           |
| 停留更久       | `duration` 的 `0.5 + ...`               |