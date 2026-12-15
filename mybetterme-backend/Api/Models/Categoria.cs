using System.Text.Json.Serialization;

namespace Api.Models
{
	public class Categoria
	{
		[JsonPropertyName("id")]
		public Guid Id { get; set; }

		[JsonPropertyName("nombre")]
		public string Nombre { get; set; } = default!;

		[JsonPropertyName("icono_url")]
		public string Icono_Url { get; set; } = default!;
	}
}
