using Api.Models;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class CategoriasController : ControllerBase
{
	private readonly CategoriaService _service;

	public CategoriasController(CategoriaService service)
	{
		_service = service;
	}

	[HttpGet]
	public async Task<IActionResult> GetAllCategorías()
	{
		var categorias = await _service.ObtenerCategoriasAsync();
		return Ok(categorias);
	}

	[HttpGet("{id}/nombre")]
	public async Task<IActionResult> GetNombreCategoria(Guid id)
	{
		var nombre = await _service.ObtenerNombreCategoriaPorIdAsync(id);
		if (nombre == null)
			return NotFound();
		return Ok(nombre);
	}

}
