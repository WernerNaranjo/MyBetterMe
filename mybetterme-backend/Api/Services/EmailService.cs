using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Configuration;

public class EmailService
{
	private readonly IConfiguration _config;

	public EmailService(IConfiguration config)
	{
		_config = config;
	}

	public async Task EnviarCorreoAsync(string destinatario, string asunto, string mensajeHtml)
	{
		var smtp = new SmtpClient("smtp.gmail.com")
		{
			Port = 587,
			Credentials = new NetworkCredential(
						Environment.GetEnvironmentVariable("APP_EMAIL"),
						Environment.GetEnvironmentVariable("APP_PASSWORD")
				),
			EnableSsl = true,
		};

		var appEmail = Environment.GetEnvironmentVariable("APP_EMAIL");
		if (string.IsNullOrWhiteSpace(appEmail))
		{
			throw new InvalidOperationException("APP_EMAIL environment variable is not set.");
		}

		var correo = new MailMessage
		{
			From = new MailAddress(appEmail, "MyBetterMe"),
			Subject = asunto,
			Body = mensajeHtml,
			IsBodyHtml = true,
		};

		correo.To.Add(destinatario);

		await smtp.SendMailAsync(correo);
	}
}
