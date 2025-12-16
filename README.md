# Mini Event Platform

A full-stack Event Management Platform built with the MERN stack (MongoDB, Express, React, Node.js). This application allows users to create, browse, and register for events.

## Features

-   **User Authentication**: Secure Login and Registration using JWT.
-   **Event Management**: Create, Read, Update, and Delete events.
-   **Dashboard**: User dashboard to manage created events.
-   **RSVP System**: Users can register for events.
-   **Image Upload**: Cloudinary integration for event image uploads.
-   **Responsive Design**: Built with Tailwind CSS for mobile-friendly UI.
-   **Security**: Rate limiting, Helmet (headers), Mongo Sanitize, and XSS protection.

## Tech Stack

### Frontend
-   **React** (Vite)
-   **Tailwind CSS**
-   **Redux Toolkit** (State Management)
-   **React Router DOM**
-   **Axios**
-   **React Hook Form**

### Backend
-   **Node.js** & **Express**
-   **MongoDB** (Mongoose)
-   **JWT** (Authentication)
-   **Cloudinary** (Image Storage)
-   **Multer** (File Handling)

## Prerequisites

-   Node.js (>= 16.0.0)
-   MongoDB (Local or Atlas URI)
-   Cloudinary Account (for image uploads)

## Environment Variables

Create a .env file in the `backend` directory with the following variables:

```env
NODE_ENV=development
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRE=30d
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/srinu2616/Mini-Event-Platform-website.git
    cd Mini-Event-Platform-website/mern-event-platform
    ```

2.  **Install Backend Dependencies**
    ```bash
    cd backend
    npm install
    ```

3.  **Install Frontend Dependencies**
    ```bash
    cd ../frontend
    npm install
    ```

## Running the Application

### Development Mode (Run both concurrently)

If you have a root script for concurrent execution (optional), or run them separately:

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

The frontend will usually run on `http://localhost:5173` and the backend on `http://localhost:5000`.

### Production Build

To build the frontend for production:

```bash
cd frontend
npm run build
```

The backend is configured to serve the static frontend files in production (if configured in `app.js` or `server.js`).

## Deployment

The application is ready for deployment on platforms like Render, Vercel, or Heroku.

**Render Deployment (Example):**
1.  Connect your GitHub repository to Render.
2.  Set the Build Command: `npm install --prefix backend && npm install --prefix frontend && npm run build --prefix frontend` (Configured in root `package.json`).
3.  Set the Start Command: `node backend/server.js`.
4.  Add Environment Variables in the Render dashboard.
