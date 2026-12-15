using Api.Models;
using Api.Services;

public class CategoriaService(SupabaseService supabase)
{
    public Task<List<Categoria>> ObtenerCategoriasAsync() =>
        supabase.ConsultarAsync<Categoria>("categorias?select=id,nombre,icono_url&order=nombre");

    public async Task<string?> ObtenerNombreCategoriaPorIdAsync(Guid id)
    {
        var categorias = await supabase.ConsultarAsync<Categoria>($"categorias?id=eq.{id}&select=nombre");
        return categorias.FirstOrDefault()?.Nombre;
    }
}
