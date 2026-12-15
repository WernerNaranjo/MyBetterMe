using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using Api.Models;
using Microsoft.Extensions.Options;

namespace Api.Services;

public class SupabaseService(
    HttpClient client,
    IOptions<SupabaseConfig> options,
    IHttpContextAccessor context,
    ILogger<SupabaseService> logger)
{
    public async Task<List<T>> ConsultarAsync<T>(string recurso, HttpMethod? metodo = null, object? datos = null)
    {
        var config = options.Value;
        if (!Uri.TryCreate(config.Url, UriKind.Absolute, out var url) ||
            (url.Scheme != "https" && url.Scheme != "http") ||
            string.IsNullOrWhiteSpace(config.AnonKey))
        {
            throw new SupabaseException(503, "Configura Supabase__Url y Supabase__AnonKey en la API.");
        }

        using var request = new HttpRequestMessage(metodo ?? HttpMethod.Get,
            $"{url.AbsoluteUri.TrimEnd('/')}/rest/v1/{recurso}");
        request.Headers.Add("apikey", config.AnonKey);
        var authorization = context.HttpContext?.Request.Headers.Authorization.ToString();
        if (AuthenticationHeaderValue.TryParse(authorization, out var token)
            && token.Scheme.Equals("Bearer", StringComparison.OrdinalIgnoreCase))
        {
            request.Headers.Authorization = token;
        }
        if (request.Method != HttpMethod.Get)
            request.Headers.Add("Prefer", "return=representation");
        if (datos != null)
            request.Content = JsonContent.Create(datos);

        var cancellationToken = context.HttpContext?.RequestAborted ?? CancellationToken.None;
        try
        {
            using var response = await client.SendAsync(request, cancellationToken);
            if (!response.IsSuccessStatusCode)
            {
                int status = (int)response.StatusCode;
                logger.LogWarning("Supabase respondió con HTTP {Status} para {Method}.", status, request.Method);
                throw new SupabaseException(status < 500 ? status : 502, "Supabase rechazó la operación.");
            }

            return await response.Content.ReadFromJsonAsync<List<T>>(cancellationToken: cancellationToken) ?? [];
        }
        catch (HttpRequestException)
        {
            throw new SupabaseException(503, "No se pudo conectar con Supabase.");
        }
        catch (OperationCanceledException) when (!cancellationToken.IsCancellationRequested)
        {
            throw new SupabaseException(504, "Supabase tardó demasiado en responder.");
        }
        catch (JsonException)
        {
            throw new SupabaseException(502, "Supabase devolvió una respuesta inesperada.");
        }
    }
}

public class SupabaseException(int statusCode, string message) : Exception(message)
{
    public int StatusCode { get; } = statusCode;
}
