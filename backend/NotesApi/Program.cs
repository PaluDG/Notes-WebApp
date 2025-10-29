using Microsoft.EntityFrameworkCore;
using NotesApi.Data;
using NotesApi.Models;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<NotesDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("DefaultConnection") ?? "Data Source=notes.db"));

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAngularDev", policy =>
        policy.AllowAnyHeader().AllowAnyMethod().WithOrigins("http://localhost:4200"));
});

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<NotesDbContext>();
    db.Database.EnsureCreated();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAngularDev");
app.UseAuthorization();

app.MapControllers();

app.MapGet("/api/notes", async (NotesDbContext db) =>
    await db.Notes.OrderByDescending(n => n.CreatedAt).ToListAsync());

app.MapGet("/api/notes/{id:int}", async (int id, NotesDbContext db) =>
    await db.Notes.FindAsync(id) is { } note ? Results.Ok(note) : Results.NotFound());

app.MapPost("/api/notes", async (Note note, NotesDbContext db) =>
{
    note.CreatedAt = DateTime.UtcNow;
    db.Notes.Add(note);
    await db.SaveChangesAsync();
    return Results.Created($"/api/notes/{note.Id}", note);
});

app.MapPut("/api/notes/{id:int}", async (int id, Note updated, NotesDbContext db) =>
{
    var note = await db.Notes.FindAsync(id);
    if (note is null) return Results.NotFound();
    note.Title = updated.Title;
    note.Content = updated.Content;
    note.UpdatedAt = DateTime.UtcNow;
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.MapDelete("/api/notes/{id:int}", async (int id, NotesDbContext db) =>
{
    var note = await db.Notes.FindAsync(id);
    if (note is null) return Results.NotFound();
    db.Remove(note);
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.Run();



