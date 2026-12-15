using Api.Models;
using Api.Services;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class UsuarioController(SupabaseService supabase) : ControllerBase
{
    [HttpPatch("id/{id}")]
    public async Task<IActionResult> Patch(Guid id, [FromBody] Usuario usuario)
    {
        var perfiles = await supabase.ConsultarAsync<Usuario>($"perfiles?id=eq.{id}", HttpMethod.Patch, new
        {
            nombre = usuario.Nombre,
            apellido1 = usuario.Apellido1,
            apellido2 = usuario.Apellido2,
        });
        return perfiles.Count > 0
            ? Ok(new { message = "Usuario actualizado correctamente." })
            : NotFound(new { message = "Usuario no encontrado." });
    }
}
