# Cocktail Recipe API

Express API for managing cocktail recipes with:

- User registration and login with JWT authentication
- MongoDB persistence with Mongoose
- Cocktail CRUD scoped to the logged-in user
- Drink image upload to Cloudinary

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create `.env` from `.env.example` and fill in your real values:

   ```bash
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/cocktail_recipes
   JWT_SECRET=replace_with_a_long_random_secret
   CLOUDINARY_CLOUD_NAME=dooi0ftkt
   CLOUDINARY_API_KEY=555336972161739
   CLOUDINARY_API_SECRET=replace_with_your_cloudinary_api_secret
   ```

3. Start MongoDB locally or use a MongoDB Atlas connection string.

4. Run the app:

   ```bash
   npm start
   ```

5. Check the API:

   ```bash
   curl http://localhost:5000
   ```

## API

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/cocktails`
- `GET /api/cocktails/:id`
- `POST /api/cocktails`
- `PUT /api/cocktails/:id`
- `DELETE /api/cocktails/:id`

Cocktail create and update requests use `multipart/form-data` with an optional `image` file field.

## Security Note

Keep `.env` private. If a Cloudinary API secret has been shared in screenshots or chat, rotate that key in Cloudinary before using the app in production.
