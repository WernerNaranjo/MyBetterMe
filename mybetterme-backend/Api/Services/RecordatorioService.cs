using Api.Models;
using Api.Services;

public class RecordatorioService
{
	private readonly HabitoService _habitoService;
	private readonly EmailService _emailService;
	private readonly SupabaseService _supabaseService;

	public RecordatorioService(
			HabitoService habitoService,
			EmailService emailService,
			SupabaseService supabaseService
	)
	{
		_habitoService = habitoService;
		_emailService = emailService;
		_supabaseService = supabaseService;
	}

	private string FormatoFrecuencia(string tipo) =>
			tipo switch
			{
				"diaria" => "Diaria",
				"semanal" => "Semanal",
				"por_hora" => "Por hora",
				_ => tipo,
			};

	public async Task EnviarRecordatoriosAsync()
	{
		var usuarios = await _supabaseService.ConsultarAsync<Usuario>("perfiles?select=id,correo");

		foreach (var usuario in usuarios)
		{
			var habitos = await _habitoService.ObtenerHabitosDelDiaAsync(usuario.Id);

			foreach (var habito in habitos)
			{
				if (!habito.Completado)
				{
					var fecha = DateOnly.FromDateTime(DateTime.UtcNow);
					var enviados = await _supabaseService.ConsultarAsync<object>(
						$"recordatorio_enviado?habito_id=eq.{habito.Id}&fecha=eq.{fecha:yyyy-MM-dd}");
					if (enviados.Count > 0)
						continue;

					string mensaje =
							$@"
    <div style='font-family: Arial, sans-serif; background-color: #f9f4fb; padding: 24px; border-radius: 12px; max-width: 600px; margin: auto; border: 1px solid #D783FF;'>
        <h2 style='color: #7D3C98; margin-top: 0;'>✨ ¡Hola desde <span style=""color: #6A0DAD"">MyBetterMe</span>!</h2>
        <p style='font-size: 16px; color: #333;'>Este es un recordatorio para continuar con tus hábitos</p>

        <div style='background-color: #ffffff; border-left: 6px solid #6A0DAD; padding: 16px; border-radius: 8px; margin: 24px 0; box-shadow: 0 2px 5px rgba(0,0,0,0.05);'>
            <p style='margin: 0; font-size: 16px; color: #333;'><strong>Hábito pendiente:</strong> {habito.Nombre}</p>
            <p style='margin: 0; font-size: 16px; color: #333;'><strong>Frecuencia:</strong> {FormatoFrecuencia(habito.FrecuenciaTipo)}</p>
        </div>

        <p style='font-size: 16px; color: #333;'>¡Aún estás a tiempo de completarlo!</p>

        <hr style='margin: 32px 0; border: none; border-top: 1px solid #D783FF;' />

        <p style='font-size: 13px; color: #666; text-align: center;'>Este correo fue enviado automáticamente por <strong>MyBetterMe</strong>. Si no reconocés este hábito, simplemente ignorá este mensaje.</p>
    </div>";

					await _emailService.EnviarCorreoAsync(
							usuario.Correo,
							"Recordatorio de hábito pendiente",
							mensaje
					);

					await _supabaseService.ConsultarAsync<object>("recordatorio_enviado", HttpMethod.Post,
						new { habito_id = habito.Id, fecha });
				}
			}
		}
	}
}
