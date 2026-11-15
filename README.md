# Password Strength Form

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/password-strength-form/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Responsive password-strength form recreated from the uploaded 24.2-second screen recording.

## Features
- Dark blue glassmorphism card with cyan/purple gradient accents
- Password show/hide toggle
- Live password strength label: Weak, Medium, Strong, Very Strong
- Animated strength meter
- Live requirement checks:
  - 8+ characters
  - Uppercase letter
  - Lowercase letter
  - Number
  - Special character
- Sign In demo submit enabled only when all five requirements pass
- Responsive layout and accessible status labels

## Run locally
No dependencies or build step required.

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project files
- `index.html` — form markup
- `style.css` — glassmorphism design and responsive styling
- `script.js` — password validation, strength scoring and visibility toggle

## Strength scoring
- 1–2 requirements: Weak
- 3 requirements: Medium
- 4 requirements: Strong
- 5 requirements: Very Strong

This is a front-end demonstration only. The sign-in action does not authenticate users. Connect a secure backend/authentication provider before production use.

## Extraction note
The recording shows the form and its behavior plus a portion of the markup, but not a complete readable source listing. This project reconstructs the visible UI and behavior; it is not the original author's complete source verbatim.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
