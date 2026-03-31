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

    // GET /Bookstore?pageSize=5&pageNumber=1&sortBooks=default&category=
    [HttpGet]
    public IActionResult GetBooks(int pageSize=5, int pageNumber=1, string sortBooks="default", string? category=null)
    {
        var bookQuery = _context.Books.AsQueryable();

        // Filter by category if one is provided
        if (!string.IsNullOrEmpty(category))
        {
            bookQuery = bookQuery.Where(x => x.Category == category);
        }

        // Apply sort order before pagination so the full dataset is sorted first
        if (sortBooks == "title")
            bookQuery = bookQuery.OrderBy(x => x.Title);
        else if (sortBooks == "author")
            bookQuery = bookQuery.OrderBy(x => x.Author);
        else
            bookQuery = bookQuery.OrderBy(x => x.BookId);

        // Total count respects the category filter
        var totalBooks = bookQuery.Count();

        // Skip/Take implements server-side pagination
        var books = bookQuery
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToList();

        var results = new
        {
            Books = books,
            TotalBooks = totalBooks
        };

        return Ok(results);
    }

    // GET /Bookstore/categories - returns all distinct category names
    [HttpGet("categories")]
    public IActionResult GetCategories()
    {
        var categories = _context.Books
            .Select(x => x.Category)
            .Distinct()
            .OrderBy(x => x)
            .ToList();

        return Ok(categories);
    }
}