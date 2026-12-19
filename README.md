# Meghna Travels

A travel agency website for tours across Bangladesh — Cox's Bazar, Sajek, Saint Martin, Sundarbans, Sylhet and more. Visitors can browse tour packages, search and filter by destination type and budget, view package details with day-by-day itinerary, and book online with an instant booking ID.

Built with plain HTML, CSS and JavaScript. Fully responsive for phone and laptop.

## Live Link

https://rayhanislam09ri.github.io/meghna-travels/

## Features

- Hero with layered landscape artwork, tour stats and announcement bar
- Destination cards that jump into a filtered package catalogue
- 9 tour packages with live search, type/budget filters and sorting
- Package detail modal — itinerary, inclusions, price
- Online booking form with validation, live total + 30% advance calculation and instant booking ID
- Traveller reviews, FAQ accordion and contact form
- AI Assistant chatbot — answers about packages, prices, booking, cancellation, child policy, office/hotline and departure points from the site's own data, in Bangla + English, with quick-question buttons
- Separate admin panel (see below) — changes save to `localStorage` and appear on the website immediately
- Favourite heart on package cards, season guide, newsletter signup, back-to-top
- SEO: meta/OG/Twitter tags, TravelAgency structured data, `robots.txt`, `sitemap.xml`, friendly `404.html`
- Installable web app manifest, print styles, reduced-motion and keyboard-focus support
- Admin extras: booking search and bookings CSV export

## Admin Panel

The admin panel is a **separate page** (`admin.html`), not inside the website:

1. Click **Admin Panel** in the website header or footer, or open `admin.html` directly
   (live: https://rayhanislam09ri.github.io/meghna-travels/admin.html)
2. Log in with the demo password: `admin123`

Dashboard includes booking statistics and latest bookings, package add/edit/delete,
booking confirm/cancel/delete, contact-message inbox, website settings
(announcement bar + hotline), and a demo-data reset.

## Project Structure

```
index.html      — main website (packages, booking, chatbot)
admin.html      — separate admin panel page
css/style.css   — website design system, layout, responsive styles
css/admin.css   — admin panel styles
js/data.js      — shared default package data (website + admin)
js/app.js       — website logic: catalogue, booking, chatbot
js/admin.js     — admin panel logic
README.md       — this file
```

## Run Locally

Open `index.html` in any browser, or serve the folder:

```bash
npx serve .
```
