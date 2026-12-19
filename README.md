# Meghna Travels

A travel agency website for tours across Bangladesh — Cox's Bazar, Sajek, Saint Martin, Sundarbans, Sylhet and more. Visitors can browse tour packages, search and filter by destination type and budget, view package details, and book online with an instant booking ID.

Built with plain HTML, CSS and JavaScript. Fully responsive for phone and laptop.

## Planned Features

- Tour package catalogue with live search, filters and sorting
- Package detail view with itinerary highlights
- Online booking form with validation and instant booking ID
- AI Assistant chatbot (Bangla + English) answering from the site's own data
- Separate admin panel (`admin.html`) — dashboard, package management, booking list, inbox and settings; changes save to `localStorage` and appear on the website

## Project Structure

```
index.html      — main website
admin.html      — separate admin panel page
css/style.css   — design system, layout, responsive styles
js/app.js       — website data, rendering, booking, chatbot
js/admin.js     — admin panel logic
README.md       — this file
```

## Run Locally

Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
```
