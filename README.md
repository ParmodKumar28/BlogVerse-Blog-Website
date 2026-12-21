# BlogVerse

A MERN blogging platform for writing and reading articles, with a rich text editor, cover images and cookie-based sign-in.

![BlogVerse home page](docs/screenshots/home.jpg)

## Features

- Write, edit and delete articles with headings, lists, quotes, code, links and images
- Preview before publishing
- Browse by topic, with read time on every story
- Profiles with photo upload
- Responsive on desktop and mobile

## Screenshots

| Article | Editor | Mobile |
| :---: | :---: | :---: |
| <img src="docs/screenshots/article.jpg" alt="Article page" width="340"> | <img src="docs/screenshots/editor.jpg" alt="Article editor" width="340"> | <img src="docs/screenshots/mobile.jpg" alt="Home page on a phone" width="140"> |

## Tech stack

| Layer | Tools |
| --- | --- |
| Frontend | React 18, Redux Toolkit, React Router 7, Tailwind CSS, Axios |
| Backend | Node.js, Express 4, MongoDB with Mongoose 9 |
| Security | JWT in HTTP-only cookies, bcrypt, Helmet, rate limiting, HTML sanitising |

## Getting started

You need Node.js 20.19 or newer and a MongoDB database (local or Atlas).

```bash
git clone https://github.com/ParmodKumar28/BlogVerse-Blog-Website.git
cd BlogVerse-Blog-Website
npm install --prefix Backend
npm install --prefix frontend
```

Create `Backend/.env`:

```env
PORT=8000
DB_URL=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=random_string_of_32_or_more_characters
REFRESH_TOKEN_SECRET=a_different_random_string_of_32_or_more
FRONTEND_URL=http://localhost:3000
```

Create `frontend/.env`:

```env
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

To generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start both apps:

```bash
cd Backend
npm run dev
```

The site runs on http://localhost:3000 and the API on http://localhost:8000.

## API

| Method | Endpoint | Purpose | Sign-in |
| --- | --- | --- | :---: |
| POST | `/api/user/register` | Create an account | |
| POST | `/api/user/login` | Sign in | |
| POST | `/api/user/refresh` | Renew the session | |
| POST | `/api/user/logout` | Sign out everywhere | |
| GET | `/api/user/me` | Current user | Yes |
| PUT | `/api/user/profile` | Update name or photo | Yes |
| GET | `/api/blog` | List articles | |
| GET | `/api/blog/:id` | Read an article | |
| POST | `/api/blog` | Publish | Yes |
| PUT | `/api/blog/:id` | Edit your article | Yes |
| DELETE | `/api/blog/:id` | Delete your article | Yes |

## Project structure

```text
Backend/src
  config/        environment, database, upload paths
  features/      users and blogs: routes, controller, model
  middlewares/   auth, uploads, rate limits, errors
  utils/         tokens, sanitising, error helpers

frontend/src
  api/           Axios client with retry and session refresh
  components/    layout, ui, blog, editor
  pages/         one file per route
  store/         Redux slices
  lib/           helpers and cover presets
```

## Deployment

- Set `NODE_ENV=production` and `FRONTEND_URL` on the API, and serve it over HTTPS.
- If the site and API are on different domains, mobile browsers block the sign-in cookie. `frontend/public/_redirects` fixes this on Netlify by sending `/api` and `/uploads` through the site to the API. Set `REACT_APP_API_BASE_URL=/api` on Netlify and update the API address in that file if it changes.
- Otherwise set `REACT_APP_API_BASE_URL` to the API address when building the frontend.
- The host must serve `index.html` for every path. The last line of `_redirects` does this on Netlify.
- Profile photos are saved in `Backend/uploads`. Use object storage if your host has a temporary disk.
