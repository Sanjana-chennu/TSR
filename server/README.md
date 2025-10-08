TSR Backend (Node + MySQL)

This folder contains a minimal Express backend that stores clients in a MySQL database. It exposes the REST endpoints the frontend expects:

- GET /api/clients
- POST /api/clients
- PUT /api/clients/:id
- DELETE /api/clients/:id

Quick setup (local MySQL)

1. Copy .env.example -> .env and edit credentials.
2. Create the database and table:
   - Run the SQL in `schema.sql` (for example: `mysql -u root -p < schema.sql`).
3. Install dependencies and run:
   - npm install
   - npm run dev

Docker (MySQL) quickstart

1. Start a MySQL container:
   docker run --name tsr-mysql -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=tsr -p 3306:3306 -d mysql:8
2. Run the schema inside the container or connect with a MySQL client and run `schema.sql`.
3. Set .env DB_HOST=host.docker.internal (or your machine IP) and DB_PASSWORD=secret.

How teammates can access the data

Option A — On your LAN
 - Run the backend on a machine with a stable LAN IP (e.g. 192.168.1.100).
 - Ensure the machine firewall allows inbound on the backend port (default 4000) and MySQL port (3306) if they need direct DB access.
 - Share the backend base URL: http://192.168.1.100:4000. Teammates can point their frontend's `API_BASE_URL` to that host.

Option B — Use a tunnel (recommended for temporary sharing)
 - Install ngrok (https://ngrok.com).
 - Run: `ngrok http 4000` and share the generated https URL. This forwards the public URL to your local server.

Option C — Host in the cloud
 - Deploy to a cloud VM / managed DB + app service. This is the production-ready approach.

Security notes

- If exposing MySQL directly to the network, secure it with strong passwords and whitelist IPs.
- For sharing APIs with ngrok, be mindful anyone with the URL can hit the endpoints.
