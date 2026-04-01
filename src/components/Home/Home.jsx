import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import sofa from "../../assets/sofa.png";
import lamp from "../../assets/image 32.png";
import cap from "../../assets/header.png";
import img1 from "../../assets/img1.png";
import img4 from "../../assets/discount sofa.png";

const MAIN_CATEGORIES = [
  {
    name: "Furniture",
    slug: "furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=500&fit=crop",
    description: "Discover elegant furniture for your home",
  },
  {
    name: "Electronics",
    slug: "electronics",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=500&fit=crop",
    description: "Latest gadgets and tech accessories",
  },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      {/* HERO */}
      <div className="hero">
        <div className="col-2">
          <img src={lamp} alt="" className="w-75 ms-5" />
        </div>
        <div className="col-6">
          <div className="cap mt-5">
            <img src={cap} alt="" className="mt-5 w-75" />
          </div>
          <div className="button">
            <button
              type="button"
              className="btn mt-5 w-25"
              style={{ backgroundColor: "#FB2E86", borderColor: "#FB2E86", color: "white" }}
            >
              shop now
            </button>
          </div>
        </div>
        <div className="col-4">
          <img src={sofa} alt="" className="w-75 mt-3" />
        </div>
      </div>

      {/* FEATURED PRODUCTS */}
      <div className="featured py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Featured Products</h2>
          <div className="row g-4">
            {
            [
              { name: "Comfortable Chair", price: "From $99", badge: "New", color: "primary" },
              { name: "Comfortable Chair", price: "From $120", badge: "Sale", color: "danger" },
              { name: "Comfortable Chair", price: "From $85", badge: "New", color: "primary" },
              { name: "Comfortable Chair", price: "From $150" },
            ]
            
            .map((item, i) => (
              <div key={i} className="col-lg-3 col-md-6">
                <div className="card border-0 shadow-sm h-100 text-center position-relative">
                  {item.badge && (
                    <span className={`badge bg-${item.color} position-absolute top-0 start-0 m-3`}>
                      {item.badge}
                    </span>
                  )}
                  <div className="p-4" style={{ height: "220px", background: "#f8f9fa", borderRadius: "8px" }}>
                    <img src={img1} alt={item.name} className="img-fluid h-100 object-fit-contain" />
                  </div>
                  <div className="card-body">
                    <h6 className="fw-bold">{item.name}</h6>
                    <p className="text-muted mb-0">{item.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* LATEST PRODUCTS */}
      <div className="latest py-5 bg-light">
        <div className="container">
          <h2 className="text-center fw-bold mb-5">Latest Products</h2>
          <div className="row g-4">
            {[
              { name: "Comfortable Pink Cloth", price: "From $230", badge: "New Arrival" },
              { name: "Comfortable Yellow Cloth", price: "From $180", badge: "Hot" },
              { name: "Comfortable White Cloth", price: "From $99" },
              { name: "Comfortable Black Cloth", price: "From $120" },
              { name: "Comfortable Grey Cloth", price: "From $150" },
              { name: "Comfortable Beige Cloth", price: "From $140" },
            ].map((item, i) => (
              <div key={i} className="col-lg-4 col-md-6">
                <div className="card border-0 shadow-sm h-100 overflow-hidden">
                  <div className="position-relative">
                    <img
                      src={`https://picsum.photos/id/${40 + i}/400/280`}
                      className="card-img-top"
                      alt={item.name}
                      style={{ height: "240px", objectFit: "cover" }}
                    />
                    {item.badge && (
                      <span className="badge bg-danger position-absolute top-0 end-0 m-3 fs-6">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div className="card-body text-center py-4">
                    <h6 className="fw-bold">{item.name}</h6>
                    <p className="text-primary fw-semibold mb-0">{item.price}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DISCOUNT BANNER */}
      <div className="container mx-auto">
        <div className="mx-5 w-100">
          <img src={img4} alt="" className="d-block mx-auto img-fluid" />
        </div>
      </div>

      {/* SHOP BY CATEGORY */}
      <div className="top-categories-section py-5">
        <div className="container">
          <h2 className="text-center fw-bold mb-2" style={{ color: "#1a1a1a" }}>
            Shop by Category
          </h2>
          <p className="text-center text-muted mb-5">
            Browse our collections and find your perfect match
          </p>

          {/* Big 2 Cards */}
          <div className="row g-4 mb-5">
            {MAIN_CATEGORIES.map((cat) => (
              <div className="col-md-6" key={cat.slug}>
                <div
                  className="position-relative overflow-hidden rounded-4 shadow-lg"
                  style={{ cursor: "pointer", height: "380px" }}
                  onClick={() => navigate(`/products?category=${cat.slug}`)}
                >
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-100 h-100"
                    style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.07)")}
                    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                  />
                  <div
                    className="position-absolute bottom-0 start-0 w-100 text-white p-4"
                    style={{ background: "linear-gradient(to top, rgba(0,0,0,0.75), transparent)" }}
                  >
                    <h3 className="fw-bold mb-1">{cat.name}</h3>
                    <p className="mb-2 small">{cat.description}</p>
                    <button
                      className="btn btn-light btn-sm px-4 rounded-pill"
                      style={{ fontWeight: 500 }}
                      onMouseEnter={(e) => {
                        e.target.style.backgroundColor = "#FB2E86";
                        e.target.style.color = "white";
                        e.target.style.borderColor = "#FB2E86";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.backgroundColor = "white";
                        e.target.style.color = "black";
                        e.target.style.borderColor = "white";
                      }}
                    >
                      Shop Now →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>


        </div>
      </div>

    </div>
  );
}
