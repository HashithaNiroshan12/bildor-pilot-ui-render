import { useState } from "react";
import "./App.css";
import Gallery from "./Gallery";
import ButtonPage from "./bildor-pilot-ui/ButtonPage";

type Page = "gallery" | "button";

function App() {
  const [page, setPage] = useState<Page>("gallery");

  return (
    <div>
      <nav style={{ display: "flex", gap: "1rem", padding: "1rem", borderBottom: "1px solid #e5e7eb" }}>
        <button
          onClick={() => setPage("gallery")}
          style={{ fontWeight: page === "gallery" ? "bold" : "normal" }}
        >
          Gallery
        </button>
        <button
          onClick={() => setPage("button")}
          style={{ fontWeight: page === "button" ? "bold" : "normal" }}
        >
          Button
        </button>
      </nav>

      {page === "gallery" && (
        <section>
          <h1>Hello World</h1>
          <Gallery />
        </section>
      )}

      {page === "button" && <ButtonPage />}
    </div>
  );
}

export default App;
