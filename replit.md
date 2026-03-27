# Killbook

A horror-themed slasher gallery web app built with Node.js and Express.

## Architecture

- **Backend**: Node.js + Express (server.js), serves static files from `/public`
- **Frontend**: Vanilla HTML/CSS/JS with Bootstrap 5 and the Creepster Google Font
- **Session management**: express-session for storing comments per user session
- **CORS**: enabled via the `cors` package

## Project Structure

```
server.js          - Express server (port 5000)
public/
  index.html       - Main page
  css/style.css    - Custom styles
  js/
    main.js        - App entry point
    app.js         - API/fetch helpers
    ui.js          - DOM rendering functions
    theme.js       - Theme utilities
  assets/          - Horror character images (JPG)
```

## Features

- Horror slasher character gallery (Michael Myers, Jason, Freddy, etc.)
- Dark/light theme toggle (stored in localStorage)
- User name greeting (stored in localStorage)
- Comments section (stored in server-side session)
- Responsive Bootstrap navbar

## Running

The app runs via the "Start application" workflow using `node server.js` on port 5000.

## Dependencies

- express ^5.2.1
- cors ^2.8.6
- express-session ^1.19.0
