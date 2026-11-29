using System;
using GameStore.Api.Data;
using GameStore.Api.DTOs;
using GameStore.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace GameStore.Api.Endpoints;

public static class GenreEndpoints
{
    public static void MapGenresEndpoint(this WebApplication app)
    {
        var group = app.MapGroup("/genres");

        // GET /genres
        group.MapGet("/", async (GameStoreContext dbContext) => 
            await dbContext.Genres
                            .Select(genre => new GenreDTO(genre.Id, genre.Name))
                            .AsNoTracking()
                            .ToListAsync()
        );
    }
}
