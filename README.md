# GameStore API

A .NET 10 minimal API practice project. Covers EF Core with SQLite, route groups, DTOs, and input validation.

## Stack

- **ASP.NET Core Minimal APIs** (.NET 10)
- **Entity Framework Core 10** with SQLite
- **Built-in validation** via `AddValidation()`

## Project Structure

```
GameStore.Api/
├── Data/
│   ├── GameStoreContext.cs     # EF Core DbContext (Games, Genres)
│   ├── DataExtension.cs        # DB migration on startup + genre seed data
│   └── Migrations/
├── DTOs/
│   ├── CreateGameDTOs.cs
│   ├── UpdateGameDTOs.cs
│   ├── GameSummaryDTO.cs
│   ├── GameDetailsDTO.cs
│   └── GenreDTO.cs
├── Endpoints/
│   ├── GameEndpoints.cs        # CRUD endpoints for /games
│   └── GenreEndpoints.cs       # GET /genres
├── Models/
│   ├── Game.cs
│   └── Genre.cs
└── Program.cs
```

## Endpoints

### Games

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/games` | List all games (includes genre name) |
| GET | `/games/{id}` | Get a single game by ID |
| POST | `/games` | Create a new game |
| PUT | `/games/{id}` | Update an existing game |
| DELETE | `/games/{id}` | Delete a game |

### Genres

| Method | Route | Description |
|--------|-------|-------------|
| GET | `/genres` | List all genres |

## Getting Started

**Prerequisites:** .NET 10 SDK

```bash
cd GameStore.Api
dotnet run
```

The database is created and migrated automatically on startup. Genres are seeded if the table is empty: RPG, Fighting, Platformer, Racing, Sports.

The API listens on `http://localhost:5047` by default.

## Example Requests

```bash
# List genres
GET http://localhost:5047/genres

# List games
GET http://localhost:5047/games

# Create a game
POST http://localhost:5047/games
Content-Type: application/json

{
  "name": "Street Fighter II",
  "genreId": 2,
  "price": 19.99,
  "releaseDate": "1992-07-15"
}

# Update a game
PUT http://localhost:5047/games/1
Content-Type: application/json

{
  "name": "Street Fighter II Turbo",
  "genreId": 2,
  "price": 24.99,
  "releaseDate": "1993-09-10"
}

# Delete a game
DELETE http://localhost:5047/games/1
```

## Concepts Practiced

- Minimal API route groups (`MapGroup`)
- EF Core `DbContext`, `DbSet`, and relationships (Genre → Game)
- Code-first migrations
- Database seeding with `UseSeeding`
- DTO pattern to separate API contracts from models
- `AsNoTracking` for read-only queries
- Bulk delete with `ExecuteDeleteAsync`
- `CreatedAtRoute` response for POST
