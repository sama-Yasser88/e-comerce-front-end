import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const category = searchParams.get("category");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        let url = "https://dummyjson.com/products";

        if (category === "furniture") {
          url = "https://dummyjson.com/products/category/furniture";
        } else if (category === "electronics") {
          // Electronics = laptops + smartphones
          const [laptops, phones] = await Promise.all([
            axios.get("https://dummyjson.com/products/category/laptops"),
            axios.get("https://dummyjson.com/products/category/smartphones"),
          ]);
          setProducts([...laptops.data.products, ...phones.data.products]);
          return;
        } else if (category) {
          url = `https://dummyjson.com/products/category/${category}`;
        }

        const response = await axios.get(url);
        setProducts(response.data.products || response.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  const title = category
    ? category.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
    : "All Products";

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex align-items-center mb-4 gap-3">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
        <h2 className="fw-bold mb-0">{title}</h2>
        {!loading && (
          <span className="badge bg-light text-dark border">
            {products.length} products
          </span>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status" />
          <p className="mt-3 text-muted">Loading products...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="alert alert-danger">
          {error}
          <button className="btn btn-sm btn-outline-danger ms-3" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      )}

      {/* Products Grid */}
      {!loading && !error && (
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-6 col-md-4 col-lg-3" key={product.id}>
              <div
                className="card border-0 shadow-sm h-100"
                style={{ borderRadius: "12px", overflow: "hidden", transition: "transform 0.3s, box-shadow 0.3s", cursor: "pointer" }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.08)";
                }}
              >
                {/* Discount Badge */}
                {product.discountPercentage > 10 && (
                  <span
                    className="badge bg-danger position-absolute m-2"
                    style={{ top: 0, left: 0, zIndex: 1 }}
                  >
                    -{Math.round(product.discountPercentage)}%
                  </span>
                )}

                {/* Image */}
                <div style={{ height: "200px", overflow: "hidden", background: "#f8f9fa" }}>
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", transition: "transform 0.4s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                </div>

                {/* Info */}
                <div className="card-body px-3 py-3">
                  <p className="text-muted mb-1 small text-capitalize">{product.category}</p>
                  <h6 className="fw-bold mb-1" style={{ fontSize: "0.9rem", lineHeight: 1.3 }}>
                    {product.title}
                  </h6>
                  <div className="d-flex align-items-center justify-content-between mt-2">
                    <span className="fw-bold" style={{ color: "#FB2E86" }}>
                      ${product.price}
                    </span>
                    <span className="text-warning small">
                      {"★".repeat(Math.round(product.rating))} {product.rating}
                    </span>
                  </div>
                  <button
                    className="btn btn-sm w-100 mt-3"
                    style={{ backgroundColor: "#FB2E86", color: "white", borderRadius: "8px", border: "none" }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#d4246e")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#FB2E86")}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && !error && products.length === 0 && (
        <div className="text-center py-5">
          <p className="text-muted">No products found in this category.</p>
        </div>
      )}
    </div>
  );
}
