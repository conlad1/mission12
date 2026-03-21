using Bookstore.API.Data;
using Microsoft.AspNetCore.Mvc;

namespace Bookstore.API.Controllers;

// Route matches /Bookstore based on the controller name
[Route("[controller]")]
[ApiController]
public class BookstoreController : ControllerBase
{
    private readonly BookstoreDbContext _context;

    // Inject the database context via dependency injection
    public BookstoreController(BookstoreDbContext context)
    {
        _context = context;
    }

    // GET /Bookstore?pageSize=5&pageNumber=1&sortBooks=default
    [HttpGet]
    public IActionResult GetBooks(int pageSize=5, int pageNumber=1, string sortBooks="default")
    {
        var bookQuery = _context.Books.AsQueryable();

        // Apply sort order before pagination so the full dataset is sorted first
        if (sortBooks == "title")
            bookQuery = bookQuery.OrderBy(x => x.Title);
        else if (sortBooks == "author")
            bookQuery = bookQuery.OrderBy(x => x.Author);
        else
            bookQuery = bookQuery.OrderBy(x => x.BookId);

        // Skip/Take implements server-side pagination
        var books = bookQuery
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        // Total count is needed by the frontend to render page number buttons
        var totalBooks = _context.Books.Count();

        var results = new
        {
            Books = books,
            TotalBooks = totalBooks
        };

        return Ok(results);
    }
}