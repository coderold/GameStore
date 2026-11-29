using System;
using GameStore.Api.Data;
using GameStore.Api.DTOs;
using GameStore.Api.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.VisualBasic;

namespace GameStore.Api.Endpoints;

public static class GameEndpoints
{
    const string GetGameEndpointName = "GetGame";

    public static readonly List<GameSummaryDTO> games = [
        new (
            0,
            "Echoes",
            "MMORPG",
            99.99M,
            new DateOnly(2026, 11, 7)
        ),
        new (
            1,
            "Tindahan",
            "Horror",
            1.95M,
            new DateOnly(2026, 05, 1)
        ),
    ];

    public static void MapGameEndpoint(this WebApplication app)
    {
        var group = app.MapGroup("/games");

        // GET /games
        group.MapGet("/", async (GameStoreContext dbContext) 
            => await dbContext.Games
                                .Include(game => game.Genre)
                                .Select(game => new GameSummaryDTO(
                                    game.Id,
                                    game.Name,
                                    game.Genre!.Name,
                                    game.Price,
                                    game.ReleaseDate
                                ))
                                .AsNoTracking()
                                .ToListAsync());

        // GET /games/{id}
        group.MapGet("/{id}", async (int id, GameStoreContext dbContext) => {
            var game = await dbContext.Games.FindAsync(id);
            
            return game is null? Results.NotFound() : Results.Ok(
                new GameDetailsDTO(
                    game.Id,
                    game.Name,
                    game.GenreId,
                    game.Price,
                    game.ReleaseDate
                )
            );
            })
        .WithName(GetGameEndpointName);

        // POST /games
        group.MapPost("/", async (CreateGameDTOs newGame, GameStoreContext dbContext) =>
        {
            var newId = games[games.Count-1].Id + 1;

            Game game = new Game()
            {
                Name = newGame.Name,
                GenreId = newGame.GenreId,
                Price = newGame.Price,
                ReleaseDate = newGame.ReleaseDate
            };

            // GameDTO game = new (
            //     newId,
            //     newGame.Name,
            //     newGame.Genre,
            //     newGame.Price,
            //     newGame.ReleaseDate
            // );

            // games.Add(game);

            dbContext.Games.Add(game);
            await dbContext.SaveChangesAsync();

            GameDetailsDTO gameDTO = new(
                game.Id,
                game.Name,
                game.GenreId,
                game.Price,
                game.ReleaseDate
            );

            return Results.CreatedAtRoute(GetGameEndpointName,new {id = gameDTO.Id} ,gameDTO);
        });

        // PUT /games/{id}
        group.MapPut("/{id}", async (
            int id, 
            UpdateGameDTOs updatedGame, 
            GameStoreContext dbContext) =>
        {
            // var index = games.FindIndex(g => g.Id == id);

            var existingGame = await dbContext.Games.FindAsync(id);

            if (existingGame is null)
            {
                return Results.NotFound();
            }
            // games[index] = new (
            //     id,
            //     updatedGame.Name,
            //     updatedGame.Genre,
            //     updatedGame.Price,
            //     updatedGame.ReleaseDate
            // );

            existingGame.Name = updatedGame.Name;
            existingGame.GenreId = updatedGame.GenreId;
            existingGame.Price = updatedGame.Price;
            existingGame.ReleaseDate = updatedGame.ReleaseDate;

            await dbContext.SaveChangesAsync();

            return Results.NoContent();
        });

        // DELETE /games/{id}

        group.MapDelete("/{id}", async (int id, GameStoreContext dbContext) =>
        {
            // games.RemoveAll(g => g.Id == id);

            // Bulk Deletion Pattern
            await dbContext.Games
                            .Where(game => game.Id == id)
                            .ExecuteDeleteAsync();

            return Results.NoContent();
        });

    }

}