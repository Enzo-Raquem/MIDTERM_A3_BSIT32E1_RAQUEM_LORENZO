export default function QuoteCard({ quote }) {
  return (
    <div>
      <h3>"{quote.text}"</h3>
      <p>- {quote.author}</p>
      <small>{quote.category}</small>
    </div>
  );
}
