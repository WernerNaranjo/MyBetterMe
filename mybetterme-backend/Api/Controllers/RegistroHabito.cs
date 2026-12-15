using Api.Models;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class RegistroHabitoController : ControllerBase
{
	private readonly RegistroHabitoService _service;

	public RegistroHabitoController(RegistroHabitoService service)
	{
		_service = service;
	}

	[HttpPost]
	public async Task<IActionResult> RegistrarCumplimiento([FromBody] RegistroHabitoRequest request)
	{
		if (request == null || request.HabitoId == Guid.Empty)
		{
			return BadRequest("HabitoId inválido.");
		}

		var resultado = await _service.RegistrarCumplimientoAsync(request.HabitoId);
		return Ok(resultado);
	}
}
