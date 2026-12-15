using System;
using System.Text.Json.Serialization;

namespace Api.Models
{
	public class HabitoEstadoDto
	{
		[JsonPropertyName("id")]
		public Guid Id { get; set; }

		[JsonPropertyName("nombre")]
		public string? Nombre { get; set; }

		[JsonPropertyName("descripcion")]
		public string? Descripcion { get; set; }

		[JsonPropertyName("id_categoria")]
		public Guid? CategoriaId { get; set; }

		[JsonPropertyName("completado")]
		public bool Completado { get; set; }

		[JsonPropertyName("frecuencia_tipo")]
		public string FrecuenciaTipo { get; set; } = string.Empty;

		[JsonPropertyName("hora")]
		public TimeSpan? Hora { get; set; }

		[JsonPropertyName("dias_semana")]
		public List<string>? DiasSemana { get; set; }

		[JsonPropertyName("intervalo")]
		public int? Intervalo { get; set; }
	}
}
