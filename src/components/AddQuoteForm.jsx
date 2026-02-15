import { useState } from "react";

export default function AddQuoteForm({ onAdd }) {
  const [text, setText] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("sweet");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text || !author) return;

    onAdd({ text, author, category });

    setText("");
    setAuthor("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        placeholder="Quote"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <input
        placeholder="Author"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="sweet">Sweet</option>
        <option value="funny">Funny</option>
        <option value="dark">Dark</option>
        <option value="sarcastic">Sarcastic</option>
      </select>

      <button type="submit">Add Quote</button>
    </form>
  );
}
