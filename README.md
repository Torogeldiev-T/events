## Events Booking API

Minimal service to reserve seats on events.

### Prerequisites
- Node.js 16+
- PostgreSQL

### Configuration
Create a `.env` file in the project root with your database URL:

```
DATABASE_URL=postgres://user:password@host:5432/db_name
PORT=3000
```

### Install
```
npm install
```

### Database
Apply migrations and  seed sample events:
```
npm run db:migrate
npm run db:seed
```


### Run

```
npm start
```

Server starts on `http://localhost:${PORT}` (default 3000).

### API
- POST `/api/bookings/reserve`

Request body:
```
{
  "event_id": 1,
  "user_id": "user123"
}
```

Possible responses:
- 201 Created: booking successful
- 400 Bad Request: no available seats
- 404 Not Found: event not found
- 409 Conflict: user already booked this event

Example:
```
curl -X POST http://localhost:3000/api/bookings/reserve \
  -H "Content-Type: application/json" \
  -d '{"event_id":1,"user_id":"user123"}'
```

### Tests
```
npm test
```

### Notes
- Schema is managed with Sequelize migrations (no `sequelize.sync` at runtime).
- Constraints:
  - Capacity: enforced in a transaction with row lock
  - No double booking per user: unique index on `(event_id, user_id)`



