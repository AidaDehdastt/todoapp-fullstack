namespace TodoApi.Models;

public class Todo
{
    public int Id { get; set; }

    public string Title { get; set; } = "";

    public string? Category { get; set; }

    public string Priority { get; set; } = "Medium";

    public bool IsCompleted { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.Now;
}