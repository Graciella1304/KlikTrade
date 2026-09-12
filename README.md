# KlikTrade Shop — Rwanda Peer-to-Peer Marketplace

## Stack
- **Frontend**: Vue.js 3 + Vite + Pinia + Vue Router + Axios
- **Backend**: Express.js + nedb-promises (100% JavaScript, no Python / node-gyp!)
- **Auth**: JWT (bcryptjs)
- **Currency**: RWF (Rwandan Francs)
- **Uploads**: Multer (local disk storage)

## Quick Start

### 1. Backend
```bash
cd backend
npm install
npm run dev        # runs on http://localhost:3001
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev        # runs on http://localhost:5000
```

### Or start both together
From the `kliktrade` folder, run:
```bash
./start.sh
```
The script installs dependencies if needed, then starts the API on port `3001` and the Vue app on port `5000`.

### Downloaded source archives
- `downloads/kliktrade-backend.tar.gz` — backend source
- `downloads/kliktrade-frontend.tar.gz` — Vue.js frontend source
- `downloads/kliktrade-full-project.tar.gz` — both projects and startup files

After downloading and extracting, you must have Node.js 18+ and npm installed. Run `npm install` inside both `backend` and `frontend` before starting them, unless you use `./start.sh`, which does this automatically. Do not download or create a database manually; the backend creates `backend/data/` and seeds sample data on its first run.

## Admin Credentials
- **Email**: kliktradeshop@gmail.com  
- **Password**: cortis2005  
- **Admin Panel**: http://localhost:5000/admin  

## Routes (Frontend)
| Path | Page |
|------|------|
| `/` | Home |
| `/listing` | All listings |
| `/products/:id` | Product detail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/signin` | Sign in / Registration |
| `/wishlist` | Favorites |
| `/become-seller` | Become a seller |
| `/sell` | Post a product |
| `/notifications` | Notifications |
| `/settings` | Settings |
| `/admin` | Admin login |
| `/admin/dashboard` | Dashboard |
| `/admin/products` | Product management |
| `/admin/orders` | Order management |
| `/admin/categories` | Category management |
| `/admin/users` | User management |

## API Endpoints
- `POST /api/auth/register` — Register user
- `POST /api/auth/user-login` — User login
- `POST /api/auth/login` — Admin login
- `PUT /api/auth/profile` — Update profile and notification preferences (auth required)
- `PUT /api/auth/password` — Change password (auth required)
- `GET /api/auth/profile` — Current user (auth required)
- `GET /api/auth/users` — All users (admin)
- `GET /api/products` — List products (?search=&categoryId=&page=&limit=)
- `GET /api/products/:id` — Product detail
- `POST /api/products` — Create product (auth)
- `PUT /api/products/:id` — Update product (auth)
- `DELETE /api/products/:id` — Delete product (auth)
- `GET /api/categories` — List categories
- `POST /api/categories` — Create category (admin)
- `GET /api/orders` — List orders (auth)
- `POST /api/orders` — Create order
- `PUT /api/orders/:id` — Update order status (admin)
- `GET /api/wishlist` — Get wishlist (auth)
- `POST /api/wishlist` — Add to wishlist (auth)
- `DELETE /api/wishlist/:id` — Remove from wishlist (auth)

## Notes
- DB files auto-created in `backend/data/` on first run (nedb — no installation needed!)
- Delete `backend/data/*.db` to reset and re-seed with sample Rwandan products
- All prices in RWF (integer), displayed with the `en-RW` locale
- Designed to match kliktradeshop.lovable.app + klik-trade-shop.base44.app/admin/dashboard
