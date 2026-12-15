using Api.Models;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class HabitoController : ControllerBase
{
	private readonly HabitoService _service;

	public HabitoController(HabitoService service)
	{
		_service = service;
	}

	[HttpGet("{userId}")]
	public async Task<IActionResult> GetHabitosUsuario(Guid userId)
	{
		var response = await _service.ObtenerHabitosAsync(userId);
		return Ok(response);
	}

	[HttpPost]
	public async Task<IActionResult> CrearHabito([FromBody] Habito nuevoHabito)
	{
		if (nuevoHabito.Id == Guid.Empty)
			nuevoHabito.Id = Guid.NewGuid();

		var response = await _service.InsertarHabitoAsync(nuevoHabito);
		return Ok(response);
	}

	[HttpGet("correo/{correo}")]
	public async Task<IActionResult> GetHabitosPorCorreo(string correo)
	{
		var response = await _service.ObtenerHabitosPorCorreoAsync(correo);
		return Ok(response);
	}

	[HttpGet("pendientes/{usuarioId}")]
	public async Task<IActionResult> GetHabitosDelDia(Guid usuarioId)
	{
		var lista = await _service.ObtenerHabitosDelDiaAsync(usuarioId);
		return Ok(lista);
	}

	[HttpPut("{id}")]
	public async Task<IActionResult> EditarHabito(Guid id, [FromBody] Habito habito)
	{
		var actualizado = await _service.ActualizarHabitoAsync(id, habito);
		if (actualizado == null)
			return NotFound();
		return Ok(actualizado);
	}

	[HttpDelete("{id}")]
	public async Task<IActionResult> EliminarHabito(Guid id)
	{
		var eliminado = await _service.EliminarHabitoAsync(id);
		if (!eliminado)
			return NotFound();
		return NoContent();
	}

}
