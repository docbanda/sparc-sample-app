# sparc-sample-app

Tiny test app for Sparc Cloud. No dependencies, no build step.

- `/` shows a status page (container name, port, host and forwarded headers)
- `/api/info` returns the same details as JSON
- `/healthz` returns `ok` (use it as the health check path)

It listens on `$PORT` (default `8080`). Optional environment variables:
`APP_NAME`, `GREETING`, `APP_VERSION`. Change them in the platform and redeploy
to test environment variables and rollouts.

## Run locally
```
node server.js        # http://localhost:8080
docker build -t sparc-sample-app . && docker run -p 8080:8080 sparc-sample-app
```
