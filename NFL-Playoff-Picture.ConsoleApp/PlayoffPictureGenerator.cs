using System;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Text.Json;
using System.Threading.Tasks;

using NFL_Playoff_Picture.ConsoleApp.Models;
using NFL_Playoff_Picture.ConsoleApp.Services;

namespace NFL_Playoff_Picture.ConsoleApp;

public class PlayoffPictureGenerator
{
    private static readonly HttpClient _httpClient = new HttpClient();
    private const string EspnStandingsUrl = "https://site.api.espn.com/apis/v2/sports/football/nfl/standings";

    public static async Task Main(string[] args)
    {
        var currentDir = new DirectoryInfo(AppContext.BaseDirectory);
        while (currentDir != null &&
               !currentDir.GetFiles("*.sln").Any() &&
               !currentDir.GetDirectories(".git").Any())
        {
            currentDir = currentDir.Parent;
        }

        string repoRoot = currentDir?.FullName ?? Directory.GetCurrentDirectory();
        string dataDir = Path.Combine(repoRoot, "wwwroot", "data");
        string dumpPath = Path.Combine(dataDir, "espn_dump.json");
        string standingsPath = Path.Combine(dataDir, "standings.json");

        Directory.CreateDirectory(dataDir);

        _httpClient.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0");
        string response = await _httpClient.GetStringAsync(EspnStandingsUrl);

        await File.WriteAllTextAsync(dumpPath, response);
        Console.WriteLine($"Saved dump to: {dumpPath}");

        StandingsOutput standingsOutput = EspnStandingsParser.Parse(response);

        string standingsJson = JsonSerializer.Serialize(standingsOutput, EspnJsonContext.Default.StandingsOutput);
        await File.WriteAllTextAsync(standingsPath, standingsJson);
        Console.WriteLine($"Saved standings to: {standingsPath}");
    }
}