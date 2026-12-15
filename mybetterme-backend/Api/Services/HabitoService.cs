using Api.Models;
using Api.Services;

public class HabitoService(SupabaseService supabase)
{
    public Task<List<Habito>> ObtenerHabitosAsync(Guid userId) =>
        supabase.ConsultarAsync<Habito>(
            $"habitos?usuario_id=eq.{userId}&select=id,nombre,creado_en,actualizado_en,id_categoria");

    public async Task<Habito?> InsertarHabitoAsync(Habito habito)
    {
        var resultado = await supabase.ConsultarAsync<Habito>("habitos", HttpMethod.Post, new
        {
            id = habito.Id,
            usuario_id = habito.UsuarioId,
            nombre = habito.Nombre,
            descripcion = habito.Descripcion,
            id_categoria = habito.CategoriaId,
            frecuencia_tipo = habito.FrecuenciaTipo,
            hora = habito.Hora,
            dias_semana = habito.DiasSemana,
            intervalo = habito.Intervalo,
        });
        return resultado.FirstOrDefault();
    }

    public async Task<List<Habito>> ObtenerHabitosPorCorreoAsync(string correo)
    {
        var perfiles = await supabase.ConsultarAsync<Usuario>(
            $"perfiles?correo=eq.{Uri.EscapeDataString(correo)}&select=id");
        var perfil = perfiles.FirstOrDefault();
        return perfil == null ? [] : await ObtenerHabitosAsync(perfil.Id);
    }

    public async Task<List<HabitoEstadoDto>> ObtenerHabitosDelDiaAsync(Guid usuarioId)
    {
        var ahora = DateTime.UtcNow;
        var hoy = ahora.Date;
        var habitos = await supabase.ConsultarAsync<Habito>(
            $"habitos?usuario_id=eq.{usuarioId}&select=id,nombre,descripcion,id_categoria,frecuencia_tipo,hora,dias_semana,intervalo");
        if (habitos.Count == 0)
            return [];

        var registros = await supabase.ConsultarAsync<RegistroHabito>(
            $"registro_habito?habitos.usuario_id=eq.{usuarioId}&select=habito_id,fecha,registrado_en,cumplido,habitos!inner(usuario_id)&order=registrado_en.desc");

        var resultados = new List<HabitoEstadoDto>();

        // recorrer cada hábito del usuario para decidir si se debe mostrar hoy y si está completado
        foreach (var h in habitos)
        {
            bool completado = false;

            if (h.FrecuenciaTipo == "diaria")
            {
                // si ya fue registrado hoy
                completado = registros.Any(r => r.HabitoId == h.Id && r.Fecha == hoy && r.Cumplido);
            }
            else if (h.FrecuenciaTipo == "semanal")
            {
                // ignorar hábitos mal definidos
                if (h.DiasSemana == null || h.DiasSemana.Count == 0)
                    continue;

                // si hoy es uno de los días en que aplica el hábito
                var diaHoy = ((int)hoy.DayOfWeek).ToString();

                if (h.DiasSemana?.Contains(diaHoy) == true)
                {
                    // si ya fue registrado hoy
                    completado = registros.Any(r => r.HabitoId == h.Id && r.Fecha == hoy && r.Cumplido);
                }
                else
                {
                    // si no aplica, no mostramos este hábito
                    continue;
                }
            }
            else if (h.FrecuenciaTipo == "por_hora")
            {
                if (h.Intervalo == null || h.Intervalo <= 0)
                    continue;

                // último registro del hábito
                var ultimo = registros
                        .Where(r => r.HabitoId == h.Id && r.Cumplido)
                        .OrderByDescending(r => r.RegistradoEn)
                        .FirstOrDefault();

                if (ultimo != null)
                {
                    // cuántas horas han pasado desde el último registro
                    var horasPasadas = (ahora - ultimo.RegistradoEn).TotalHours;

                    // no han pasado suficientes horas, lo consideramos aún como completado
                    completado = horasPasadas < h.Intervalo;
                }
            }

            // se agrega al resultado con su estado de cumplimiento
            resultados.Add(
                    new HabitoEstadoDto
                    {
                        Id = h.Id,
                        Nombre = h.Nombre,
                        Descripcion = h.Descripcion,
                        CategoriaId = h.CategoriaId,
                        Completado = completado,
                        FrecuenciaTipo = h.FrecuenciaTipo,
                        Hora = h.Hora,
                        DiasSemana = h.DiasSemana,
                        Intervalo = h.Intervalo,
                    }
            );
        }

        return resultados;
    }


    public async Task<Habito?> ActualizarHabitoAsync(Guid id, Habito habito)
    {
        var resultado = await supabase.ConsultarAsync<Habito>($"habitos?id=eq.{id}", HttpMethod.Patch, new
        {
            nombre = habito.Nombre,
            descripcion = habito.Descripcion,
            id_categoria = habito.CategoriaId,
            frecuencia_tipo = habito.FrecuenciaTipo,
            hora = habito.Hora,
            dias_semana = habito.DiasSemana,
            intervalo = habito.Intervalo,
            actualizado_en = DateTime.UtcNow,
        });
        return resultado.FirstOrDefault();
    }

    public async Task<bool> EliminarHabitoAsync(Guid id)
    {
        var resultado = await supabase.ConsultarAsync<Habito>($"habitos?id=eq.{id}", HttpMethod.Delete);
        return resultado.Count > 0;
    }
}
