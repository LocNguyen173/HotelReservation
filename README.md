# Hotel Reservation

Hotel reservation web application with a Vue/Vite frontend and Node.js/Express backend.

## Requirements

- Node.js 18 or newer
- npm
- MySQL, only required when running the real backend

## Quick Demo Without Backend

The frontend includes mock data for rooms and services. Use this mode when you only need to demo the UI without running the API or database.

1. Open a terminal in the frontend folder:

```sh
cd frontend
```

2. Install dependencies if needed:

```sh
npm install
```

3. Make sure `frontend/.env` contains:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_USE_MOCK_DATA=true
```

4. Start the frontend:

```sh
npm run dev
```

5. Open the Vite URL shown in the terminal, usually:

```txt
http://localhost:5173
```

Main demo pages:

- Home: `http://localhost:5173/`
- Rooms: `http://localhost:5173/rooms`
- Services: `http://localhost:5173/services`

## Run With Real Backend

To make the frontend call the real API, disable mock data:

```env
VITE_API_BASE_URL=http://localhost:3000
VITE_USE_MOCK_DATA=false
```

Then run the backend and frontend in two separate terminals.

### Backend

1. Open a terminal in the backend folder:

```sh
cd backend-api
```

2. Install dependencies:

```sh
npm install
```

3. Create `backend-api/.env` and configure the database:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASS=your_password
DB_NAME=hotel_reservation
JWT_SECRET=b2112012
FRONTEND_URL=http://localhost:5173
```

If Google login or Firebase is used, add the corresponding environment variables required by the backend config files.

4. Start the backend:

```sh
npm run dev
```

The API runs at:

```txt
http://localhost:3000
```

Swagger docs:

```txt
http://localhost:3000/api-docs
```

### Frontend

1. Open another terminal:

```sh
cd frontend
```

2. Start the frontend:

```sh
npm run dev
```

The frontend usually runs at:

```txt
http://localhost:5173
```

## Build Frontend

```sh
cd frontend
npm run build
```

The production build is generated in:

```txt
frontend/dist
```

## Demo Notes

- Use `VITE_USE_MOCK_DATA=true` for UI-only demos.
- Use `VITE_USE_MOCK_DATA=false` when testing real login, booking, admin features, or database-backed data.
- Restart `npm run dev` after changing frontend `.env` values.
