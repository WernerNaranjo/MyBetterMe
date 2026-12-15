using System;
using System.Text.Json.Serialization;

namespace Api.Models
{
	public class Usuario
	{
		[JsonPropertyName("id")]
		public Guid Id { get; set; }

		[JsonPropertyName("nombre")]
		public string? Nombre { get; set; }

		[JsonPropertyName("apellido1")]
		public string Apellido1 { get; set; } = default!;

		[JsonPropertyName("apellido2")]
		public string? Apellido2 { get; set; }

		[JsonPropertyName("correo")]
		public string Correo { get; set; } = default!;
	}
}

