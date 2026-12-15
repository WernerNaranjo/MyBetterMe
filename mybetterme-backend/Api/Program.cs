using Api.Models;
using Api.Services;
using DotNetEnv;

Env.NoClobber().Load();
var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<SupabaseConfig>(builder.Configuration.GetSection("Supabase"));
builder.Services.AddHttpContextAccessor();
builder.Services.AddHttpClient<SupabaseService>(client =>
    client.Timeout = TimeSpan.FromSeconds(15));
builder.Services.AddCors(options => options.AddPolicy("AllowFrontendDev", policy =>
    policy.WithOrigins("http://localhost:5173", "http://127.0.0.1:5173")
        .AllowAnyHeader()
        .AllowAnyMethod()));

builder.Services.AddScoped<CategoriaService>();
builder.Services.AddScoped<HabitoService>();
builder.Services.AddScoped<RegistroHabitoService>();
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<EmailService>();
builder.Services.AddScoped<RecordatorioService>();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
else
{
    app.UseHttpsRedirection();
}

app.UseCors("AllowFrontendDev");
app.Use(async (context, next) =>
{
    try
    {
        await next(context);
    }
    catch (SupabaseException exception)
    {
        context.Response.StatusCode = exception.StatusCode;
        await context.Response.WriteAsJsonAsync(new { message = exception.Message });
    }
});
app.MapGet("/health", () => Results.Ok(new { status = "ok" }));
app.MapControllers();

app.Run();
