# `server/src/utils/`

Small, dependency-light helpers.

| File | Purpose |
|---|---|
| `asyncHandler.js` | Wraps async Express handlers so rejections reach `errorHandler` |
| `tokens.js` | `signAccess`, `verifyAccess`, `newRefreshToken`, `hashToken` |
| `pagination.js` | Cursor pagination helpers (`parseLimit`, `buildPage`) |
