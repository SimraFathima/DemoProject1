# Portfolio API

## Run locally

1. Copy `.env.example` to `.env` and set `MONGODB_URI`.
2. Start MongoDB locally.
3. Run `npm install` and `npm run dev` from this directory.

The API is available at `http://localhost:5000/api/v1`.

## Resources

Every resource supports `GET /`, `POST /`, `GET /:id`, `PATCH /:id`, and `DELETE /:id`:

- `profile`
- `projects`
- `experience`
- `skills`
- `blog`
- `contact`

Media uses multipart upload and GridFS:

- `GET /media`
- `POST /media` with form field `image` and optional `alt`
- `GET /media/:id`
- `DELETE /media/:id`

Images are rotated, resized to a maximum 2400px edge, converted to WebP, and streamed with immutable cache headers. Configure SMTP variables to receive contact notifications; messages are still persisted when SMTP is not configured.