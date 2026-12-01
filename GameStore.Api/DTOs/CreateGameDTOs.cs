using System.ComponentModel.DataAnnotations;

namespace GameStore.Api.DTOs;

public record CreateGameDTOs(
    [Required][StringLength(50)] string Name,
    [Range (1, 50)] int GenreId,
    [Range(1, 10000)] decimal Price,
    DateOnly ReleaseDate
);
