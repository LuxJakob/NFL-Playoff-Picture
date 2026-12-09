using System.Text.Json.Serialization;

namespace NFL_Playoff_Picture.ConsoleApp.Models;

public class EspnStandingsPayload
{
    [JsonPropertyName("children")]
    public List<Conference>? Conferences { get; set; }

    public class Conference
    {
        [JsonPropertyName("name")]
        public string? Name { get; set; }

        [JsonPropertyName("standings")]
        public Standings? Standings { get; set; }
    }

    public class Standings
    {
        [JsonPropertyName("displayName")]
        public string? DisplayName { get; set; }

        [JsonPropertyName("entries")]
        public List<TeamEntry>? Entries { get; set; }
    }

    public class TeamEntry
    {
        [JsonPropertyName("team")]
        public Team? Team { get; set; }

        [JsonPropertyName("stats")]
        public List<Stat>? Stats { get; set; }
    }

    public class Team
    {
        [JsonPropertyName("name")]
        public string? Name { get; set; }

        [JsonPropertyName("abbreviation")]
        public string? Abbreviation { get; set; }

        [JsonPropertyName("displayName")]
        public string? DisplayName { get; set; }

        [JsonPropertyName("logos")]
        public List<Logo>? Logos { get; set; }
    }

    public class Logo
    {
        [JsonPropertyName("href")]
        public string? Href { get; set; }
    }

    public class Stat
    {
        [JsonPropertyName("name")]
        public string? Name { get; set; }

        [JsonPropertyName("value")]
        public double Value { get; set; }
    }
}