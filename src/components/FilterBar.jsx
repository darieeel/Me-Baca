const FilterBar = ({ onSearch }) => {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Cari judul buku atau penulis..."
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default FilterBar;
