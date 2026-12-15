using System.Text.Json.Serialization;

namespace Api.Models
{
	public class RegistroHabito
	{
		[JsonPropertyName("id")]
		public Guid Id { get; set; }

		[JsonPropertyName("habito_id")]
		public Guid HabitoId { get; set; }

		[JsonPropertyName("fecha")]
		public DateTime Fecha { get; set; }

		[JsonPropertyName("registrado_en")]
		public DateTime RegistradoEn { get; set; }

		[JsonPropertyName("cumplido")]
		public bool Cumplido { get; set; }
	}
}
