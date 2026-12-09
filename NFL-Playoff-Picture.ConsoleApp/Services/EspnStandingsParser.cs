using System;
using System.Linq;
using System.Text.Json;
using NFL_Playoff_Picture.ConsoleApp.Models;

namespace NFL_Playoff_Picture.ConsoleApp.Services;

public static class EspnStandingsParser
{
	public static StandingsOutput Parse(string rawJson)
	{
		EspnStandingsPayload? payload = JsonSerializer.Deserialize(
			rawJson,
			EspnJsonContext.Default.EspnStandingsPayload);

		var output = new StandingsOutput();

		if (payload?.Conferences == null)
			return output;

		foreach (var conference in payload.Conferences)
		{
			if (conference.Standings?.Entries == null) continue;

			foreach (var entry in conference.Standings.Entries)
			{
				if (entry.Team == null) continue;

				int playoffSeed = (int)(entry.Stats?
					.FirstOrDefault(s => string.Equals(s.Name, "playoffSeed", StringComparison.OrdinalIgnoreCase))?
					.Value ?? 0);

				output.Teams.Add(new TeamSummary
				{
					ConferenceName = conference.Name,
					DisplayName = entry.Team.DisplayName,
					Abbreviation = entry.Team.Abbreviation,
					PlayoffSeed = playoffSeed
				});
			}
		}

		return output;
	}
}