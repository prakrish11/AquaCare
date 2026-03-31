import {useEffect, useState} from "react";
import Navbar from "../../components/Navbar";
import {baseUrl} from "../../constant";
import ProductCard from "../../components/ProductCard";
import {useNavigate} from "react-router";

const HomePage = () => {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const sliderImages = [
    {
      title: "Arowana",
      description:
        "Arowana adds prestige and calm beauty to your aquarium with its graceful movement.",
      image:
        "/assets/arowana.jpg",
    },
    {
      title: "Kribensis",
      description:
        "Kribensis is colorful, peaceful, and perfect for hobbyists who want a lively tank.",
      image:
        "/assets/kribensis.webp",
    },
    {
      title: "Jaguar Fish",
      description:
        "Jaguar fish brings bold patterns and a powerful presence for a standout display.",
      image:
        "/assets/jaguar.jpeg",
    },
  ];

  async function getProducts() {
    const token = localStorage.getItem("token");

    const formData = new FormData();
    formData.append("token", token);

    const result = await fetch(`${baseUrl}/getProducts.php`, {
      method: "POST",
      body: formData,
    });

    const data = await result.json();

    if (data.success) {
      setProducts(data.data);
      console.log(data.data);
    } else {
      toast.error(data.message);
    }
  }

  useEffect(() => {
    if (localStorage.getItem("token")) {
      getProducts();
    } else {
      navigate("/login", {
        replace: true,
      });
    }
  }, []);

  useEffect(() => {
    if (search) {
      setProducts(
        products.filter(
          (product) =>
            product.product_title
              .toLowerCase()
              .includes(search.toLowerCase()) ||
            product.category_name
              .toLowerCase()
              .includes(search.toLowerCase()) ||
            product.description.toLowerCase().includes(search.toLowerCase()) ||
            product.price.toString().includes(search)
        )
      );
    } else {
      getProducts();
    }
  }, [search]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [sliderImages.length]);

  return (
    <>
      <Navbar />

      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            width: "90%",
            maxWidth: "1100px",
            position: "relative",
            height: "320px",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0, 0, 0, 0.2)",
          }}
        >
          <img
            src={sliderImages[currentSlide].image}
            alt={sliderImages[currentSlide].title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "all 0.4s ease",
            }}
          />

          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0.15) 45%, rgba(0, 0, 0, 0) 100%)",
              display: "flex",
              alignItems: "flex-end",
            }}
          >
            <div
              style={{
                color: "white",
                padding: "24px",
                maxWidth: "620px",
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: "32px",
                  lineHeight: 1.2,
                }}
              >
                {sliderImages[currentSlide].title}
              </h2>
              <p
                style={{
                  margin: "10px 0 0",
                  fontSize: "16px",
                  lineHeight: 1.5,
                }}
              >
                {sliderImages[currentSlide].description}
              </p>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: "14px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "8px",
            }}
          >
            {sliderImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  border: "none",
                  cursor: "pointer",
                  backgroundColor:
                    currentSlide === index ? "#ffffff" : "rgba(255, 255, 255, 0.6)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontWeight: "bold",
              fontSize: "24px",
            }}
          >
            Search products{" "}
          </span>

          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "50%",
              padding: "10px",
              borderRadius: "5px",
              border: "1px solid gray",
            }}
          />
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          padding: "40px",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {products.map((product) => (
          <ProductCard product={product} />
        ))}
      </div>

      <footer
        style={{
          marginTop: "30px",
          backgroundColor: "#0f1b2d",
          color: "#ffffff",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            gap: "30px",
            justifyContent: "space-between",
          }}
        >
          <div style={{flex: "1 1 320px"}}>
            <h3 style={{margin: 0, fontSize: "24px"}}>About Us</h3>
            <p style={{marginTop: "10px", lineHeight: 1.7, color: "#d7e4ff"}}>
              We provide healthy, high-quality ornamental fish with trusted care guidance to
              help you build an aquarium you are proud to show at home.
            </p>
          </div>

          <div style={{flex: "1 1 320px"}}>
            <h3 style={{margin: 0, fontSize: "24px"}}>Contact</h3>
            <p style={{margin: "10px 0 6px", color: "#d7e4ff"}}>
              Email: support@aquashop.com
            </p>
            <p style={{margin: "0 0 6px", color: "#d7e4ff"}}>Phone: +60 12-345 6789</p>
            <p style={{margin: 0, color: "#d7e4ff"}}>
              Address: 12 Ocean Street, Kuala Lumpur, Malaysia
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default HomePage;
