using System.Collections.Generic;
using System.Text.Json.Serialization;

namespace NFL_Playoff_Picture.ConsoleApp.Models;

public class StandingsOutput
{
    [JsonPropertyName("teams")]
    public List<TeamSummary> Teams { get; set; } = new();
}

public class TeamSummary
{
    [JsonPropertyName("conferenceName")]
    public string? ConferenceName { get; set; }

    [JsonPropertyName("displayName")]
    public string? DisplayName { get; set; }

    [JsonPropertyName("abbreviation")]
    public string? Abbreviation { get; set; }

    [JsonPropertyName("playoffseed")]
    public int PlayoffSeed { get; set; }
}