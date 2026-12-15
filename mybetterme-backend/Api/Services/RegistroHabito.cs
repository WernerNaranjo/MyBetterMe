using Api.Models;
using Api.Services;

public class RegistroHabitoService(SupabaseService supabase)
{
    public async Task<RegistroHabito?> RegistrarCumplimientoAsync(Guid habitoId)
    {
        var ahora = DateTime.UtcNow;
        var registros = await supabase.ConsultarAsync<RegistroHabito>("registro_habito", HttpMethod.Post, new
        {
            habito_id = habitoId,
            fecha = DateOnly.FromDateTime(ahora),
            registrado_en = ahora,
            cumplido = true,
        });
        return registros.FirstOrDefault();
    }
}
