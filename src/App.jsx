import React, { useState } from "react";

export default function HomePage() {
  const [bookName, setBookName] = useState("");
  const [careerPath, setCareerPath] = useState("");
  const [description, setDescription] = useState("");
  const [matchedBooks, setMatchedBooks] = useState([]);
  const [aiSuggestions, setAiSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function cleanDescription(raw) {
    if (!raw) return "";
    let text = raw;
    if (text.startsWith('"') && text.endsWith('"')) {
      text = text.slice(1, -1);
    }
    text = text.replace(/\\n/g, "\n").replace(/\\t/g, "\t").replace(/\\"/g, '"');
    return text.trim();
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setMatchedBooks([]);
    setAiSuggestions([]);

    try {
      const response = await fetch("http://localhost:8080/api/student-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookName, careerPath, description }),
      });

      if (!response.ok) throw new Error("Failed to fetch from backend");
      const data = await response.json();
      setMatchedBooks(data.matchedBooks || []);
      setAiSuggestions(data.aiSuggestions || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  function DescriptionWithToggle({ text }) {
    const [showMore, setShowMore] = useState(false);
    const maxChars = 250;

    if (!text) return null;
    const cleanedText = cleanDescription(text);

    if (cleanedText.length <= maxChars) {
      return <p className="description-text">{cleanedText}</p>;
    }

    return (
      <>
        <p className="description-text">
          {showMore ? cleanedText : cleanedText.substring(0, maxChars) + "..."}
        </p>
        <button
          onClick={() => setShowMore((prev) => !prev)}
          className="toggle-btn"
          aria-label={showMore ? "Show less" : "Show more"}
        >
          {showMore ? "Show Less ▲" : "Show More ▼"}
        </button>
      </>
    );
  }

  return (
    <>
      <style>{`
        /* Global and container */
        * {
          box-sizing: border-box;
        }
        body {
          margin: 0;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f0f2f5;
          color: #333;
        }
     .container {
  max-width: 900px;
  width: 90%;          /* allow responsive shrink */
  margin: 30px auto;   /* top/bottom 30px, left/right auto centers it */
  padding: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
  box-sizing: border-box;  /* just in case */
}

        h1 {
          text-align: center;
          color: #2c3e50;
          margin-bottom: 30px;
          font-weight: 700;
          user-select: none;
        }
        form {
          max-width: 100%;
          margin-bottom: 30px;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        label {
          font-weight: 600;
          margin-bottom: 5px;
          color: #34495e;
        }
        input[type="text"],
        textarea {
          padding: 12px 15px;
          font-size: 16px;
          border: 2px solid #ccc;
          border-radius: 6px;
          transition: border-color 0.3s ease;
          resize: vertical;
        }
        input[type="text"]:focus,
        textarea:focus {
          border-color: #4caf50;
          outline: none;
          box-shadow: 0 0 5px #4caf50;
        }
        button[type="submit"] {
          background-color: #4caf50;
          color: white;
          padding: 14px 0;
          font-size: 18px;
          font-weight: 700;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.3s ease;
          user-select: none;
        }
        button[type="submit"]:hover:not(:disabled) {
          background-color: #45a049;
        }
        button[type="submit"]:disabled {
          background-color: #a5d6a7;
          cursor: not-allowed;
        }
        .error-message {
          color: #e74c3c;
          font-weight: 600;
          margin-bottom: 20px;
          text-align: center;
          user-select: none;
        }

        /* Book sections */
        h2 {
          color: #2c3e50;
          border-bottom: 3px solid #48d14cff;
          padding-bottom: 6px;
          margin-bottom: 20px;
          font-weight: 700;
          user-select: none;
        }
        .book-card {
          background: #fafafa;
          border: 1px solid #ddd;
          border-radius: 10px;
          padding: 15px;
          margin-bottom: 20px;
          display: flex;
          gap: 20px;
          align-items: flex-start;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          transition: box-shadow 0.3s ease;
        }
        .book-card:hover {
          box-shadow: 0 8px 20px rgba(0,0,0,0.12);
        }
        .book-image {
          width: 100px;
          height: 130px;
          object-fit: cover;
          border-radius: 8px;
          flex-shrink: 0;
          box-shadow: 0 3px 10px rgba(0,0,0,0.15);
          user-select: none;
        }
        .book-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .book-info h3 {
          margin: 0 0 8px 0;
          color: #27ae60;
          font-weight: 700;
        }
        .book-info p {
          margin: 4px 0;
          line-height: 1.4;
          user-select: text;
        }
        .description-text {
          white-space: pre-line;
          margin-top: 8px;
          font-size: 15px;
          color: #555;
          line-height: 1.5;
          user-select: text;
        }
        .toggle-btn {
          background: none;
          border: none;
          color: #2980b9;
          cursor: pointer;
          padding: 0;
          margin-top: 6px;
          font-size: 14px;
          font-weight: 600;
          user-select: none;
          align-self: flex-start;
        }
        .toggle-btn:hover {
          text-decoration: underline;
        }

        /* Responsive Mobile */
        @media (max-width: 700px) {
          .book-card {
            flex-direction: column;
            align-items: center;
            text-align: center;
          }
          .book-image {
            width: 150px;
            height: 200px;
            margin-bottom: 15px;
          }
          .book-info h3 {
            font-size: 20px;
          }
          button[type="submit"] {
            font-size: 20px;
            padding: 16px 0;
          }
        }
      `}</style>

      <div className="container">
        <h1>📚 RGMCET Library Book Suggester</h1>

        <form onSubmit={handleSubmit} aria-label="Book query form">
          <label htmlFor="bookName">Book Name:</label>
          <input
            id="bookName"
            type="text"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            required
            placeholder="Enter book name"
            autoComplete="off"
          />

          <label htmlFor="careerPath">Career Path:</label>
          <input
            id="careerPath"
            type="text"
            value={careerPath}
            onChange={(e) => setCareerPath(e.target.value)}
            required
            placeholder="Enter career path"
            autoComplete="off"
          />

          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            rows={4}
            placeholder="What do you want to learn from the book?"
          />

          <button type="submit" disabled={loading}>
            {loading ? "Processing..." : "Submit"}
          </button>
        </form>

        {error && <p className="error-message">{error}</p>}

        {aiSuggestions.length > 0 && (
          <>
            <h2>AI Suggested Top Books</h2>
            {aiSuggestions.map((book, idx) => (
              <article className="book-card" key={idx}>
                {book.bookImage && (
                  <img
                    className="book-image"
                    src={book.bookImage}
                    alt={book.title}
                    loading="lazy"
                    draggable={false}
                  />
                )}
                <section className="book-info">
                  <h3>{book.title}</h3>
                  <p>
                    <strong>Author:</strong> {book.author}
                  </p>
                  <p>
                    <strong>Count:</strong> {book.count}
                  </p>
                  <h4
                    style={{
                      marginTop: "8px",
                      marginBottom: "4px",
                      color: "#333",
                      fontWeight: "600",
                      userSelect: "none",
                    }}
                  >
                    AI Summary:
                  </h4>
                  <DescriptionWithToggle text={book.description} />
                </section>
              </article>
            ))}
          </>
        )}

        {matchedBooks.length > 0 && (
          <>
            <h2>Related Books from Rgmcet-Library</h2>
            {matchedBooks.map((book, idx) => (
              <article
                className="book-card"
                key={idx}
                style={{ background: "#f9f9f9", borderColor: "#bbb" }}
              >
                {book.bookImage && (
                  <img
                    className="book-image"
                    src={book.bookImage}
                    alt={book.title}
                    loading="lazy"
                    draggable={false}
                  />
                )}
                <section className="book-info">
                  <h3>{book.title}</h3>
                  <p>Author: {book.author}</p>
                </section>
              </article>
            ))}
          </>
        )}
      </div>
    </>
  );
}
