using System.Text.Json.Serialization;

namespace NFL_Playoff_Picture.ConsoleApp.Models;

[JsonSourceGenerationOptions(GenerationMode = JsonSourceGenerationMode.Default, WriteIndented = true)]
[JsonSerializable(typeof(EspnStandingsPayload))]
[JsonSerializable(typeof(StandingsOutput))]
public sealed partial class EspnJsonContext : JsonSerializerContext
{
}