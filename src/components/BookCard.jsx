const BookCard = ({ book }) => {
  const info = book.volumeInfo;

  return (
    <div className="card">
      <img
        src={info.imageLinks?.thumbnail || "https://via.placeholder.com/128x180"}
        alt={info.title}
      />
      <h3>{info.title}</h3>
      <p>{info.authors?.join(", ")}</p>
      <p className="year">{info.publishedDate?.slice(0, 4)}</p>
    </div>
  );
};

export default BookCard;
