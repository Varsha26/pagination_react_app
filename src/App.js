import "./styles.css";
import { useEffect, useState } from "react";

export default function App() {
  const [products, setData] = useState([]);
  const [page, setPage] = useState(1);

  const fetchData = async () => {
    const resp = await fetch("https://dummyjson.com/products?limit=100");
    const data = await resp.json();
    if (data && data.products) {
      setData(data.products);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const setPaginationHandler = (selectedPage) => {
    if (
      selectedPage >= 1 &&
      selectedPage <= Math.ceil(products.length / 10) &&
      selectedPage !== page
    ) {
      setPage(selectedPage);
    }
  };

  return (
    <div className="App">
      {products.length > 0 && (
        <div className="products">
          {products.slice(page * 10 - 10, page * 10).map((item) => {
            return (
              <span className="products__single" key={item.id}>
                <img src={item.thumbnail} alt={item.title} />
                <span>{item.title}</span>
              </span>
            );
          })}
        </div>
      )}
      {products.length > 0 && (
        <div className="pagination">
          <span
            onClick={() => setPaginationHandler(page - 1)}
            style={{ opacity: page === 1 ? 0.5 : 1 }}
          >
            ⬅️
          </span>
          {[...Array(Math.ceil(products.length / 10))].map((_, index) => {
            return (
              <span
                className={page === index + 1 ? "pagination__selected" : ""}
                onClick={() => setPaginationHandler(index + 1)}
                key={index}
              >
                {index + 1}
              </span>
            );
          })}
          <span
            onClick={() => setPaginationHandler(page + 1)}
            style={{ opacity: page === products.length / 10 ? 0.5 : 1 }}
          >
            ➡️
          </span>
        </div>
      )}
    </div>
  );
}
