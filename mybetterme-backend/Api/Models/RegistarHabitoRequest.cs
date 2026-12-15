using System;
using System.Text.Json.Serialization;

namespace Api.Models
{
	public class RegistroHabitoRequest
	{
		[JsonPropertyName("habito_id")]
		public Guid HabitoId { get; set; }
	}
}
