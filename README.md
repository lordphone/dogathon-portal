# Dogathon

Shared adoption pipeline so a dog’s found date, medical record, foster moves, and applications stay on one record instead of getting lost between shelters, centers, and homes.

Next.js app. The UI is a stub. The useful part is the role-gated API.

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in as a demo user.

## Portals

| Role | Who | Path | Sees |
| --- | --- | --- | --- |
| `seeker` | Adopters, fosters, sitters | `/portals/seekers` | Published dogs, own applications |
| `shelter` | Rescue / intake | `/portals/shelter` | Full roster, medical, timeline, intake |
| `center` | Postings / marketing / desk | `/portals/center` | Postings, application review, full records |
| `volunteer` | Transport and extra hands | `/portals/volunteers` | Open + claimed tasks |

Demo login is `POST /api/auth/login` with `{ "userId": "user_maya" }` (or any seeded user). Session cookie: `dogathon_session`.

## API

All of these require a session except login.

| Method | Path | Roles | Notes |
| --- | --- | --- | --- |
| `POST` | `/api/auth/login` | public | `{ userId }` |
| `POST` | `/api/auth/logout` | session | |
| `GET` | `/api/me` | session | Current user + portal path |
| `GET` | `/api/orgs` | session | Shelters and centers |
| `GET` | `/api/dogs` | session | Filtered by role. `?status=` |
| `POST` | `/api/dogs` | shelter | Intake. Writes `found` + `intake` timeline events |
| `GET` | `/api/dogs/:id` | session | 404 if not visible to that role |
| `PATCH` | `/api/dogs/:id` | shelter, center | Status / location changes append timeline |
| `GET` | `/api/dogs/:id/medical` | shelter, center | Full medical record |
| `PATCH` | `/api/dogs/:id/medical` | shelter | Conditions, meds, vaccines — also logged |
| `GET` | `/api/dogs/:id/timeline` | session | Seekers/volunteers get a public subset |
| `POST` | `/api/dogs/:id/timeline` | shelter, center, volunteer | `{ summary, type? }` |
| `GET` | `/api/applications` | seeker, shelter, center | Seekers see their own |
| `POST` | `/api/applications` | seeker | `{ dogId, type?, message? }` |
| `PATCH` | `/api/applications/:id` | seeker (withdraw), staff (approve/reject) | |
| `GET` | `/api/postings` | session | Seekers only see `published` |
| `POST` | `/api/postings` | center | `{ dogId, title, body?, status? }` |
| `PATCH` | `/api/postings/:id` | center | |
| `GET` | `/api/tasks` | volunteer, shelter, center | Volunteers: open + own |
| `POST` | `/api/tasks` | shelter, center | Transport / clinic / event |
| `PATCH` | `/api/tasks/:id` | volunteer (`claim`/`complete`), staff | |

The dog record is the source of truth. Mutations that matter (intake, medical, status, posting, transport) append a timeline event so history is not dropped when the dog changes hands.

## Data

In-memory store in `lib/store.ts`. Restarts wipe writes. Seeded dogs: **Noodle** (available, listed), **Pepper** (medical hold), **Moose** (fostered, needs a ride).

Swap the store for a real database when you are ready; route handlers should stay the same.
