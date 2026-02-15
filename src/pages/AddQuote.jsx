import { useNavigate } from "react-router-dom";
import AddQuoteForm from "../components/AddQuoteForm";
import { addQuote } from "../api/quoteService";

export default function AddQuote() {
  const navigate = useNavigate();

  const handleAddQuote = async (quote) => {
    await addQuote(quote);
    alert("Quote added!");
    navigate("/");
  };

  return <AddQuoteForm onAdd={handleAddQuote} />;
}
