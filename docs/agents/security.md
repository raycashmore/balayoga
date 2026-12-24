# Security

- `/api/*` serves every published document to anonymous visitors. Fields that a hook adds to a document are public too, so copy only named, safe fields from `users`.
- The admin login cookie is accepted only from `src/payload/utils/trustedOrigins.ts`. Add each new production domain there, or saving in the CMS fails on it.
- Response headers live in `next.config.js`. Same-origin framing must stay allowed for the CMS live preview.
