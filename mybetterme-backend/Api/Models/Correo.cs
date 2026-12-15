using System.Text.Json.Serialization;

namespace Api.Models
{

	public class Correo
	{
		[JsonPropertyName("correo")]
		public string? Email { get; set; }
	}
}