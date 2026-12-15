using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class RecordatorioController : ControllerBase
{
	private readonly RecordatorioService _recordatorioService;

	public RecordatorioController(RecordatorioService recordatorioService)
	{
		_recordatorioService = recordatorioService;
	}

	[HttpPost("enviar")]
	public async Task<IActionResult> Enviar()
	{
		await _recordatorioService.EnviarRecordatoriosAsync();
		return Ok("Recordatorios enviados.");
	}
}
