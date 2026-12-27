# Safar — Oman Tourism

A responsive, bilingual tourism website built with HTML, CSS, JavaScript, and Tailwind CSS. It presents experiences in Wahiba Sands, the Damaniyat Islands, and Salalah.

## Run locally

Requires Node.js 22 or later.

```sh
npm install
npm run dev
```

Open http://localhost:8000.

The local server stores booking data persistently in `.pglite/`, using PGlite, an embedded PostgreSQL database. When `DATABASE_URL` is set, the server uses that PostgreSQL database instead. Local migrations run automatically. For an external PostgreSQL database, run `npm run build` to apply migrations.

## Booking pages

- `booking.html`: create a demonstration booking or edit an existing one.
- `bookings.html`: search and filter saved bookings.
- `booking-details.html`: view booking details and history, or cancel a booking.

The database stores regions, tours, visitor sessions, bookings, and booking history. Each tour has 12 places per starting date. The server calculates prices from the database and checks availability within a transaction.

Visitors access their own bookings through a private, HttpOnly browser cookie. Clearing cookies removes access to those bookings. All prices are sample prices, and bookings are demonstrations: no real reservation is made and no payment is taken.

## Admin page

Open `/admin.html` to view bookings from all visitors. The page supports searching, filtering, sorting, pagination, and viewing booking details and history.

On the first visit, create an administrator account by choosing a username and a password of at least 10 characters. After that, sign in with those credentials. When the site is published, only the project owner or an administrator of a team app can create the initial account.

The database stores a salted scrypt hash of the password. Administrator sessions expire after eight hours, and signing out ends the session immediately. After ten failed sign-in attempts, further attempts are blocked until the 15-minute window ends. The local and published databases are separate, so each needs its own initial account.

## Other features

- English and Arabic interface with right-to-left Arabic layout
- OMR and USD prices converted at 1 OMR = 2.6008 USD
- Destination and activity filters, search, sorting, and saved experiences
- CSS and JavaScript animations that respect reduced-motion preferences

## Edit styles

The compiled stylesheet is included in `assets/styles.css`. Rebuild it with `npm run build` after changing Tailwind classes.

## Image credits

The Wahiba Sands image was supplied for this project. Other photographs come from Wikimedia Commons. Attribution and license links are available through **Photo credits** in the website footer and in `assets/credits.js`.
