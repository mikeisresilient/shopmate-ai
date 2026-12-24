
import { useMemo, useState } from "react";
import AIChatPanel from "./AIChatPanel";

import {
  Search,
  ShoppingBag,
  MessageCircle,
  Sparkles,
  Laptop,
  Headphones,
  Smartphone,
  Watch,
  Heart,
  Star,
  ArrowRight,
  Menu,
  X,
  Bot,
  SlidersHorizontal,
} from "lucide-react";

import "./App.css";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  icon: typeof Laptop;
  color: string;
  tag?: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "MacBook Air M3",
    category: "Laptops",
    price: 850000,
    rating: 4.9,
    description: "Lightweight laptop for productivity and development.",
    icon: Laptop,
    color: "blue",
    tag: "Popular",
  },
  {
    id: 2,
    name: "Sony WH-1000XM5",
    category: "Audio",
    price: 420000,
    rating: 4.8,
    description: "Premium wireless headphones with noise cancellation.",
    icon: Headphones,
    color: "purple",
    tag: "Best seller",
  },
  {
    id: 3,
    name: "Samsung Galaxy S24",
    category: "Phones",
    price: 690000,
    rating: 4.7,
    description: "Powerful smartphone with an excellent camera.",
    icon: Smartphone,
    color: "green",
  },
  {
    id: 4,
    name: "Apple Watch Series 9",
    category: "Wearables",
    price: 380000,
    rating: 4.6,
    description: "Smart features and everyday activity tracking.",
    icon: Watch,
    color: "orange",
  },
  {
    id: 5,
    name: "Dell XPS 13",
    category: "Laptops",
    price: 920000,
    rating: 4.8,
    description: "A compact premium laptop for demanding workflows.",
    icon: Laptop,
    color: "blue",
  },
  {
    id: 6,
    name: "JBL Tune 770NC",
    category: "Audio",
    price: 145000,
    rating: 4.5,
    description: "Comfortable headphones with adaptive noise cancelling.",
    icon: Headphones,
    color: "purple",
  },
];

const categories = [
  { name: "All products", icon: ShoppingBag },
  { name: "Laptops", icon: Laptop },
  { name: "Audio", icon: Headphones },
  { name: "Phones", icon: Smartphone },
  { name: "Wearables", icon: Watch },
];

function formatPrice(price: number) {
  return `₦${price.toLocaleString("en-NG")}`;
}

function App() {
  const [activeCategory, setActiveCategory] = useState("All products");
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All products" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  function toggleFavorite(id: number) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function openAssistant() {
    document.getElementById("assistant")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <div className="app-shell">
      {/* NAVIGATION */}
      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon">
            <ShoppingBag size={21} />
          </span>

          <span>
            shopmate<span className="brand-ai">.ai</span>
          </span>
        </a>

        <nav className={`nav-links ${mobileMenu ? "nav-open" : ""}`}>
          <a href="#products" onClick={() => setMobileMenu(false)}>
            Explore
          </a>

          <a href="#assistant" onClick={() => setMobileMenu(false)}>
            AI Assistant
          </a>

          <a href="#about" onClick={() => setMobileMenu(false)}>
            About
          </a>
        </nav>

        <div className="topbar-actions">
          <span className="demo-status">
            <span />
            AI Connect Preview
          </span>

          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero">
          <div className="hero-content">
            <div className="eyebrow">
              <Sparkles size={15} />
              SMARTER SHOPPING STARTS HERE
            </div>

            <h1>
              Find what you need.
              <br />
              <span>Love what you buy.</span>
            </h1>

            <p>
              Discover products, compare options and get helpful
              recommendations with your personal AI shopping assistant.
            </p>

            <div className="hero-search">
              <Search size={19} />

              <input
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                placeholder="Search products..."
                aria-label="Search products"
              />

              <button
                onClick={() =>
                  document
                    .getElementById("products")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Search
              </button>
            </div>

            <div className="hero-note">
              <span>
                <Star size={14} fill="currentColor" />
                Curated products
              </span>

              <span>
                <Sparkles size={14} />
                AI-powered discovery
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />

            <div className="hero-product-card">
              <div className="hero-product-icon">
                <Laptop size={76} strokeWidth={1.2} />
              </div>

              <span className="floating-label">
                Your next favourite
              </span>

              <div className="hero-product-info">
                <span>FEATURED PICK</span>
                <strong>MacBook Air M3</strong>
                <small>Power meets portability.</small>
              </div>
            </div>

            <div className="floating-sparkle">
              <Sparkles size={24} />
            </div>

            <div className="floating-chat">
              <MessageCircle size={22} />
              <span>Let's find your perfect match!</span>
            </div>
          </div>
        </section>

        {/* PRODUCT CATALOGUE */}
        <section className="catalogue section-wrap" id="products">
          <div className="section-heading">
            <div>
              <span className="section-kicker">
                THE COLLECTION
              </span>

              <h2>Explore our products</h2>

              <p>
                Thoughtfully selected products for everyday life.
              </p>
            </div>

            <span className="result-count">
              {filteredProducts.length} products
            </span>
          </div>

          <div className="catalogue-layout">
            {/* CATEGORY FILTERS */}
            <aside className="category-panel">
              <div className="category-title">
                <SlidersHorizontal size={17} />
                Categories
              </div>

              {categories.map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  className={`category-button ${
                    activeCategory === name ? "active" : ""
                  }`}
                  onClick={() => setActiveCategory(name)}
                >
                  <Icon size={17} />

                  {name}

                  {activeCategory === name && (
                    <ArrowRight size={15} />
                  )}
                </button>
              ))}
            </aside>

            {/* PRODUCT CARDS */}
            <div className="product-grid">
              {filteredProducts.map((product) => {
                const Icon = product.icon;

                return (
                  <article className="product-card" key={product.id}>
                    <div className={`product-art ${product.color}`}>
                      {product.tag && (
                        <span className="product-tag">
                          {product.tag}
                        </span>
                      )}

                      <button
                        className={`favorite-button ${
                          favorites.includes(product.id)
                            ? "favorited"
                            : ""
                        }`}
                        onClick={() => toggleFavorite(product.id)}
                        aria-label={
                          favorites.includes(product.id)
                            ? "Remove from favourites"
                            : "Add to favourites"
                        }
                      >
                        <Heart
                          size={18}
                          fill={
                            favorites.includes(product.id)
                              ? "currentColor"
                              : "none"
                          }
                        />
                      </button>

                      <Icon size={75} strokeWidth={1.15} />
                    </div>

                    <div className="product-details">
                      <div className="product-category">
                        {product.category}
                      </div>

                      <h3>{product.name}</h3>

                      <p>{product.description}</p>

                      <div className="product-bottom">
                        <strong>
                          {formatPrice(product.price)}
                        </strong>

                        <span className="rating">
                          <Star size={14} fill="currentColor" />
                          {product.rating}
                        </span>
                      </div>

                      <button
                        className="ask-button"
                        onClick={openAssistant}
                      >
                        Ask AI about this
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </article>
                );
              })}

              {filteredProducts.length === 0 && (
                <div className="empty-state">
                  <Search size={30} />

                  <h3>No products found</h3>

                  <p>
                    Try another search or category.
                  </p>

                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveCategory("All products");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* AI ASSISTANT SECTION */}
        <section className="assistant-section" id="assistant">
          <div className="assistant-intro">
            <div className="assistant-icon">
              <Bot size={27} />
            </div>

            <span className="section-kicker">
              MEET YOUR SHOPPING COMPANION
            </span>

            <h2>
              Good choices start
              <br />
              with a good conversation.
            </h2>

            <p>
              Not sure what to buy? Describe what you need,
              and let ShopMate help you narrow down your options.
            </p>

            <div className="assistant-benefits">
              <span>
                <Sparkles size={16} />
                Personalised suggestions
              </span>

              <span>
                <Search size={16} />
                Easier product discovery
              </span>

              <span>
                <MessageCircle size={16} />
                Natural conversations
              </span>
            </div>
          </div>

          {/* REAL TENSORPASS AI CHAT */}
          <AIChatPanel />
        </section>

        {/* BOTTOM CALL TO ACTION */}
        <section className="bottom-cta" id="about">
          <div>
            <Sparkles size={22} />

            <h2>Shopping, made simpler.</h2>

            <p>
              Discover a better way to find the things you love.
            </p>
          </div>

          <a href="#products">
            Explore products
            <ArrowRight size={17} />
          </a>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <a className="brand" href="#">
          <span className="brand-icon">
            <ShoppingBag size={18} />
          </span>

          <span>
            shopmate<span className="brand-ai">.ai</span>
          </span>
        </a>

        <span>
          © 2026 ShopMate AI. Built for smarter shopping.
        </span>

        <span className="footer-demo">
          TensorPass AI Connect Prototype
        </span>
      </footer>
    </div>
  );
}

export default App;
