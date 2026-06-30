# 🐄 FarmTrack — Livestock Farming Management System

A full-stack system for managing livestock operations: animal registry, health records, feeding logs, and production tracking.

---

## Tech Stack

| Layer    | Technology                            |
|----------|---------------------------------------|
| Backend  | Spring Boot 3.2, Java 17, JPA, Lombok |
| Database | PostgreSQL                            |
| Frontend | React 18, React Router, Recharts      |
| Styling  | Custom CSS (dark farm theme)          |

---

## Project Structure

```
livestock-system/
├── backend/
│   ├── pom.xml
│   └── src/main/java/com/example/livestock/
│       ├── model/          # Animal, HealthRecord, FeedRecord, ProductionRecord
│       ├── repository/     # JPA repositories with custom queries
│       ├── service/        # Business logic
│       ├── controller/     # REST API endpoints
│       └── LivestockApplication.java
└── frontend/
    ├── package.json
    └── src/
        ├── components/     # Sidebar
        ├── pages/          # Dashboard, Animals, Health, Feeding, Production
        ├── utils/api.js    # Axios API client
        └── styles.css      # Global theme
```

---

## 🗄️ Database Setup (PostgreSQL)

```sql
CREATE DATABASE livestock_db;
CREATE USER postgres WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE livestock_db TO postgres;
```

Update `backend/src/main/resources/application.properties` with your credentials.

---

## 🚀 Running the Backend

```bash
cd backend
./mvnw spring-boot:run
```

API runs on: `http://localhost:8080`

---

## 🌐 Running the Frontend

```bash
cd frontend
npm install
npm start
```

UI runs on: `http://localhost:3000`

---

## 📡 API Endpoints

### Animals
| Method | Endpoint                     | Description           |
|--------|------------------------------|-----------------------|
| GET    | /api/animals                 | All animals           |
| GET    | /api/animals/{id}            | Get by ID             |
| GET    | /api/animals/species/{type}  | Filter by species     |
| GET    | /api/animals/stats/dashboard | Dashboard stats       |
| POST   | /api/animals                 | Register animal       |
| PUT    | /api/animals/{id}            | Update animal         |
| DELETE | /api/animals/{id}            | Remove animal         |

### Health Records
| Method | Endpoint                                  | Description        |
|--------|-------------------------------------------|--------------------|
| GET    | /api/health-records                       | All records        |
| GET    | /api/animals/{id}/health-records          | By animal          |
| GET    | /api/health-records/upcoming?days=30      | Upcoming due dates |
| GET    | /api/health-records/overdue               | Overdue care       |
| POST   | /api/animals/{id}/health-records          | Add record         |
| DELETE | /api/health-records/{id}                  | Remove record      |

### Feed Records
| Method | Endpoint                            | Description    |
|--------|-------------------------------------|----------------|
| GET    | /api/feed-records                   | All records    |
| GET    | /api/animals/{id}/feed-records      | By animal      |
| GET    | /api/feed-records/stats             | Feed stats     |
| POST   | /api/animals/{id}/feed-records      | Log feeding    |
| DELETE | /api/feed-records/{id}              | Remove record  |

### Production Records
| Method | Endpoint                                | Description        |
|--------|-----------------------------------------|--------------------|
| GET    | /api/production-records                 | All records        |
| GET    | /api/animals/{id}/production-records    | By animal          |
| GET    | /api/production-records/stats           | Production stats   |
| POST   | /api/animals/{id}/production-records    | Log production     |
| DELETE | /api/production-records/{id}            | Remove record      |

---

## 🐾 Supported Data

### Species
- `CATTLE` — Cows, Bulls
- `POULTRY` — Chickens, Ducks, Turkeys
- `PIG` — Pigs, Boars
- `GOAT_SHEEP` — Goats, Sheep

### Health Record Types
- `VACCINATION`, `TREATMENT`, `CHECKUP`, `DEWORMING`

### Feed Types
- `HAY`, `GRAIN`, `PELLETS`, `GRASS`, `SUPPLEMENT`

### Product Types
- `MILK` (liters), `EGGS` (units), `WOOL` (kg), `MEAT_WEIGHT` (kg)
