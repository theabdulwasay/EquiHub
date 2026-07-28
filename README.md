# Sarpanah — Horse Buying/Selling Marketplace & Community Platform

A full-stack app for listing and browsing horses by breed, plus a discussion
forum for topics like tent pegging, health & care, training, and breeding.

**Stack:** React (Vite) frontend · Django + Django REST Framework backend · SQLite database · JWT auth

---

## Project structure

```
horse_platform/
├── backend/          Django REST API (SQLite)
│   ├── accounts/      custom user model, register/login (JWT)
│   ├── horses/        breeds, horses, images, inquiries, favorites
│   ├── forum/         categories, topics, comments
│   └── horseproject/  settings & urls
└── frontend/          React app (Vite)
    └── src/
        ├── api/        axios client with JWT auto-refresh
        ├── context/     AuthContext
        ├── components/  Navbar, Footer, HorseCard, ProtectedRoute
        └── pages/       Home, HorseList, HorseDetail, HorseForm,
                         MyListings, Breeds, Login, Register,
                         Forum, CategoryTopics, TopicDetail, NewTopic
```

## 1. Backend setup

```bash
cd backend
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt

python manage.py migrate
python manage.py seed_data        # loads starter breeds + forum categories
python manage.py createsuperuser  # optional, for /admin/

python manage.py runserver
```

The API runs at `http://127.0.0.1:8000`. Admin panel: `http://127.0.0.1:8000/admin/`.

### Key API endpoints

| Endpoint | Description |
|---|---|
| `POST /api/auth/register/` | Create an account, returns JWT tokens |
| `POST /api/auth/login/` | Log in, returns `access` + `refresh` tokens |
| `POST /api/auth/login/refresh/` | Refresh an access token |
| `GET/PATCH /api/auth/me/` | Current user profile |
| `GET /api/breeds/` | List breeds |
| `GET/POST /api/horses/` | List / create horse listings (filter by `breed`, `gender`, `purpose`, `location`, `min_price`, `max_price`) |
| `GET/PATCH/DELETE /api/horses/{id}/` | View / edit / delete a listing |
| `GET /api/horses/mine/` | Your own listings |
| `POST /api/horses/{id}/toggle_favorite/` | Favorite / unfavorite |
| `POST /api/inquiries/` | Message a seller about a horse |
| `GET /api/forum/categories/` | Forum categories (Tent Pegging, Health & Care, etc.) |
| `GET/POST /api/forum/topics/` | List / create discussion topics |
| `GET/POST /api/forum/comments/` | Reply to a topic |

Seeded breeds include Marwari, Kathiawari, Baluchi, Arabian, Thoroughbred,
Akhal-Teke, Andalusian, Friesian, Quarter Horse and more — edit
`backend/horses/management/commands/seed_data.py` to add your own.

## 2. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` and talks to the API at
`http://127.0.0.1:8000` (set in `src/api/client.js` — change `API_BASE` if
you deploy the backend elsewhere).

## 3. Using the app

1. Register an account (tick "I'm registering as a seller" if you plan to list horses).
2. Go to **Sell a Horse** to publish a listing with breed, pedigree, price and photos.
3. Browse **Marketplace** and filter by breed, gender, purpose, price or location.
4. Open a listing to message the seller directly.
5. Visit **Community** to discuss Tent Pegging, health issues, training, breeding, and general topics — start a new topic or reply to existing ones.

## Notes for production use

- Change `SECRET_KEY` in `backend/horseproject/settings.py` and set `DEBUG = False`.
- Swap SQLite for Postgres by updating `DATABASES` in `settings.py`.
- Configure `ALLOWED_HOSTS`, `CORS_ALLOW_ALL_ORIGINS` (restrict to your frontend domain), and serve media via S3 or similar rather than local disk.
- Add rate limiting / email verification for registration if opening this publicly.
