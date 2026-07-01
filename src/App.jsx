import React, {
  Suspense,
  lazy,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useTransition,
} from "react";

const LazyProfile = lazy(() => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        default: function Profile() {
          return <h3>Lazy Profile Loaded</h3>;
        },
      });
    }, 1500);
  });
});

function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return width;
}

const Child = memo(function Child({ onClick }) {
  console.log("Child rendered");

  return (
    <button onClick={onClick}>
      Child Button
    </button>
  );
});

function Header() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function handleCartUpdate(event) {
      setCartCount(event.detail.count);
    }

    window.addEventListener("cartUpdated", handleCartUpdate);

    return () => {
      window.removeEventListener("cartUpdated", handleCartUpdate);
    };
  }, []);

  return <h2>Header Cart Count: {cartCount}</h2>;
}

function Cart() {
  const [count, setCount] = useState(0);

  function addToCart() {
    const newCount = count + 1;
    setCount(newCount);

    window.dispatchEvent(
      new CustomEvent("cartUpdated", {
        detail: { count: newCount },
      })
    );
  }

  return (
    <div>
      <h3>Cart App Count: {count}</h3>
      <button onClick={addToCart}>Add To Cart</button>
    </div>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  const width = useWindowWidth();

  const products = Array.from({ length: 20000 }, (_, index) => {
    return `Product ${index + 1}`;
  });

  const filteredProducts = useMemo(() => {
    console.log("Filtering products...");

    return products.filter((product) =>
      product.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  const handleChildClick = useCallback(() => {
    console.log("Child clicked");
  }, []);

  function handleSearchChange(event) {
    const value = event.target.value;

    setSearch(value);

    startTransition(() => {
      setQuery(value);
    });
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Interview Practice App</h1>

      <hr />

      <h2>1. useState + Re-render</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increase Count
      </button>

      <hr />

      <h2>2. React.memo + useCallback</h2>
      <p>
        Open console. Child will not re-render unnecessarily because of
        React.memo and useCallback.
      </p>
      <Child onClick={handleChildClick} />

      <hr />

      <h2>3. useMemo + useTransition</h2>
      <input
        value={search}
        onChange={handleSearchChange}
        placeholder="Search products..."
      />

      {isPending && <p>Updating list...</p>}

      <p>Results: {filteredProducts.length}</p>

      <hr />

      <h2>4. Suspense</h2>
      <Suspense fallback={<p>Loading Profile...</p>}>
        <LazyProfile />
      </Suspense>

      <hr />

      <h2>5. Custom Hook</h2>
      <p>Window width: {width}px</p>

      <hr />

      <h2>6. Micro Frontend Style Event Communication</h2>
      <Header />
      <Cart />
    </div>
  );
}

export default App;