import { useEffect, useState } from "react";
import { getAllQuotes, getQuotesByCategory } from "../api/quoteService";
import QuoteCard from "../components/QuoteCard";
import FilterBar from "../components/FilterBar";

export default function Home() {
  const [quotes, setQuotes] = useState([]);
  const [randomQuote, setRandomQuote] = useState(null);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    const fetchQuotes = async () => {
      const data =
        category === "all"
          ? await getAllQuotes()
          : await getQuotesByCategory(category);

      setQuotes(data);
    };

    fetchQuotes();
  }, [category]);

  useEffect(() => {
    if (quotes.length > 0) {
      pickRandomQuote();
    }
  }, [quotes]);

  const pickRandomQuote = () => {
    const index = Math.floor(Math.random() * quotes.length);
    setRandomQuote(quotes[index]);
  };

  return (
    <div>
      <FilterBar
        currentCategory={category}
        onFilterChange={setCategory}
      />

      {randomQuote && <QuoteCard quote={randomQuote} />}

      <button onClick={pickRandomQuote}>
        Get Another Quote
      </button>
    </div>
  );
}
