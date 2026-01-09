const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export const getBooks = async (query, startIndex = 0) => {
  const q = query ? query : "subject:fiction";

  const response = await fetch(
    `${BASE_URL}?q=${q}&startIndex=${startIndex}&maxResults=12`
  );

  return response.json();
};
