# Random Color Boxes 🎨

A simple JavaScript project that dynamically changes the background and text color of boxes using random RGB colors.

---

## What I Learned
- DOM Manipulation
- `querySelector()` and `children`
- Functions in JavaScript
- Random RGB color generation
- Dynamic styling with JavaScript

---

## Technologies Used
- HTML
- CSS
- JavaScript

---

## Features
- Random background colors
- Random text colors
- Dynamic UI updates
- Simple and beginner-friendly project

---

## Code Example

```javascript
function getrandomcolor() {
    let val = Math.ceil(0 + Math.random() * 255);
    let val2 = Math.ceil(0 + Math.random() * 255);
    let val3 = Math.ceil(0 + Math.random() * 255);

    return `rgb(${val}, ${val2}, ${val3})`;
}
Output

Each box gets a unique random background and text color every time the page reloads. 🚀
