{
  "name": "Book",
  "type": "object",
  "properties": {
    "title": {
      "type": "string",
      "description": "Book title"
    },
    "author": {
      "type": "string",
      "description": "Author name"
    },
    "isbn": {
      "type": "string",
      "description": "ISBN number"
    },
    "publication_year": {
      "type": "integer",
      "description": "Year of publication"
    },
    "category": {
      "type": "string",
      "enum": [
        "fiction",
        "non-fiction",
        "science",
        "history",
        "biography",
        "philosophy",
        "art",
        "technology",
        "self-help",
        "poetry"
      ],
      "description": "Book category"
    },
    "description": {
      "type": "string",
      "description": "Book description"
    },
    "cover_image": {
      "type": "string",
      "description": "URL to book cover image"
    },
    "pages": {
      "type": "integer",
      "description": "Number of pages"
    },
    "rating": {
      "type": "number",
      "minimum": 0,
      "maximum": 5,
      "description": "Personal rating out of 5"
    },
    "reading_status": {
      "type": "string",
      "enum": [
        "want-to-read",
        "reading",
        "completed"
      ],
      "default": "want-to-read",
      "description": "Reading progress status"
    },
    "notes": {
      "type": "string",
      "description": "Personal notes about the book"
    },
    "purchase_date": {
      "type": "string",
      "format": "date",
      "description": "Date when book was acquired"
    },
    "location": {
      "type": "string",
      "description": "Physical location of the book"
    }
  },
  "required": [
    "title",
    "author"
  ]
}