# LinkedCheckboxes
勾選清單，會顯示進度圓環、百分比，並且顏色會隨勾選數量變動。

![alt text](image.png)

## 需要安裝
npm install motion

## 用法
```jsx=
import LinkedCheckboxes from "./linked_checkboxes/LinkedCheckboxes";
<LinkedCheckboxes />
```

## 可調整

- 改變為橫向且設定一排幾個項目：修改 css 的 `linked-checkboxes` 中的寬度與 `linked-checkboxes-list` 的排版。
```css=
/* 此元件預設的直向 */
.linked-checkboxes-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 0;
    padding: 0;
    list-style: none;
}

/* 橫向且指定一排幾個 (此元件預設 3 個) */
.linked-checkboxes-list {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
}

/* 改寬度 */
/*
.linked-checkboxes {
    width: 80%;
}
*/
```
![alt text](image-1.png)

也可再額外調整 `linked-checkboxes-row` 與 `linked-checkboxes-text`：
```css=
.linked-checkboxes-row {
  padding: 14px;
  gap: 10px;
}

.linked-checkboxes-text {
  font-size: 16px;
}
```

- 進度卡與清單左右並排
```css=
.linked-checkboxes {
  display: flex;
  gap: 16px;
  align-items: stretch;
}

.linked-checkboxes-header {
  flex: 0 0 280px;       /* 左邊固定 280px */
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 0;
}

.linked-checkboxes-list {
  flex: 1;               /* 右邊吃掉剩下的空間 */
}
```
![alt text](image-2.png)