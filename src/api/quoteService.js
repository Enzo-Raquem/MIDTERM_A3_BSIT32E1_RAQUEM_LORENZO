const API_URL = import.meta.env.VITE_API_URL;

export const getAllQuotes = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Network error");
  return await response.json();
};

export const getQuotesByCategory = async (category) => {
  const url =
    category === "all"
      ? API_URL
      : `${API_URL}?category=${category}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error("Network error");
  return await response.json();
};

export const addQuote = async (quote) => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(quote),
  });

  if (!response.ok) throw new Error("Network error");
  return await response.json();
};
