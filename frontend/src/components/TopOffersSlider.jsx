import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useApi } from "../api/client";
import { normalizeOffer, DEFAULT_IMAGES } from "../utils/images.js";
import SafeImage from "./SafeImage.jsx";

<<<<<<< HEAD
// Demo data for top 5 offers
const DEMO_TOP_OFFERS = [
  {
    id: 1,
    title: "50% OFF on All Pizzas",
    description:
      "Amazing deal on all pizzas at Pizza Palace - Fresh, Hot & Delicious",
    image_url:
      "https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg",
    discount: 50,
    price: 499,
    is_trending: true,
    shop: {
      id: 1,
      name: "Pizza Palace",
      logo: "https://images.pexels.com/photos/315755/pexels-photo-315755.jpeg",
      area: "Downtown",
    },
  },
  {
    id: 2,
    title: "Flat 60% OFF on Designer Dresses",
    description:
      "Exclusive collection of Designer Dresses - Latest Fashion Trends",
    image_url:
      "https://images.pexels.com/photos/994523/pexels-photo-994523.jpeg",
    discount: 60,
    price: 2999,
    is_trending: true,
    shop: {
      id: 2,
      name: "Fashion Fiesta",
      logo: "https://images.pexels.com/photos/1884584/pexels-photo-1884584.jpeg",
      area: "Mall Road",
    },
  },
  {
    id: 3,
    title: "Buy 1 Get 1 FREE on Coffee",
    description: "Hot & Fresh Coffee with Free Pastries - Limited Time Offer",
    image_url:
      "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
    discount: 50,
    price: 150,
    is_trending: true,
    shop: {
      id: 3,
      name: "Coffee Brew Co.",
      logo: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
      area: "City Center",
    },
  },
  {
    id: 4,
    title: "Smart Watches - 45% OFF",
    description: "Latest SmartWatch Technology - Fitness & Health Tracking",
    image_url:
      "https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg",
    discount: 45,
    price: 8999,
    is_trending: true,
    shop: {
      id: 4,
      name: "Tech Hub",
      logo: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg",
      area: "Tech Park",
    },
  },
  {
    id: 5,
    title: "Spa & Wellness - Upto 70% OFF",
    description: "Relaxing Spa Services - Massage, Facial & Complete Body Care",
    image_url:
      "https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg",
    discount: 70,
    price: 1999,
    is_trending: true,
    shop: {
      id: 5,
      name: "Serenity Spa",
      logo: "https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg",
      area: "Wellness Zone",
    },
  },
];

=======
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
export default function TopOffersSlider() {
  const [offers, setOffers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const api = useApi();

  // ✅ FETCH ADMIN SELECTED TOP 5
  useEffect(() => {
    const fetchTopOffers = async () => {
      try {
<<<<<<< HEAD
        const response = await api.get("/offers/top"); // 👈 THIS LINE
        if (
          response.data &&
          (response.data.offers || response.data.length > 0)
        ) {
          const raw = response.data.offers || response.data;
          const normalized = raw.map((o) =>
            normalizeOffer({
              ...o,
              discount:
                o.discount ||
                (o.originalPrice && o.price
                  ? Math.round(
                      ((o.originalPrice - o.price) / o.originalPrice) * 100,
                    )
                  : null),
              price: o.price || null,
              shop:
                o.shop ||
                (o.shopName
                  ? {
                      id: o.shopId || null,
                      name: o.shopName,
                      logo: o.shopImage || null,
                      area: o.area,
                    }
                  : o.shop),
            }),
          );
=======
        const response = await api.get('/admin/offers/top5');; // ✅ FIXED API

        if (response.data && response.data.length > 0) {
          const normalized = response.data.map((o) => ({
            ...o,
            image_url: o.image_url || o.imageUrl,
            discount:
              o.discount ||
              (o.originalPrice && o.price
                ? Math.round(((o.originalPrice - o.price) / o.originalPrice) * 100)
                : null),
            price: o.price || null,
            shop:
              o.shop ||
              (o.shopName
                ? {
                    id: o.shopId || null,
                    name: o.shopName,
                    logo: o.shopImage || null,
                    area: o.area,
                  }
                : null),
          }));

>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
          setOffers(normalized);
        } else {
          setOffers([]);
        }
      } catch (error) {
<<<<<<< HEAD
        console.error("Error fetching top offers, using demo data:", error);
        // Keep demo data on error - don't disrupt UI
=======
        console.error('Error fetching top offers:', error);
        setOffers([]);
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
      }
    };

    fetchTopOffers();
  }, [api]);

  // ✅ AUTO SLIDE
  useEffect(() => {
    if (offers.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % offers.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [offers]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + offers.length) % offers.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % offers.length);
  };

  // ❌ EMPTY STATE
  if (offers.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        No Top Offers Available
      </div>
    );
  }

  const currentOffer = offers[currentIndex];

  return (
    <div className="relative h-96 rounded-2xl overflow-hidden group">
<<<<<<< HEAD
      {/* Slider Container */}
      <div className="relative h-full">
        {/* Main Slide */}
        <div className="absolute inset-0 transition-all duration-500 ease-out">
          <SafeImage
            src={
              currentOffer?.image_url ||
              currentOffer?.imageUrl ||
              currentOffer?.image
            }
            alt={currentOffer.title}
            fallback={DEFAULT_IMAGES.offer}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />
        </div>
=======
      
      {/* IMAGE */}
      <img
        src={
          currentOffer.image_url ||
          'https://images.unsplash.com/photo-1516321318423-f06f70b504b5?q=80&w=1600'
        }
        alt={currentOffer.title}
        className="w-full h-full object-cover"
      />
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2

      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

      {/* CONTENT */}
      <div className="absolute inset-0 flex items-center z-10">
        <div className="p-8 text-white max-w-2xl">

          <span className="px-4 py-2 bg-red-500 text-sm rounded-full font-bold">
            🔥 Top Offer
          </span>

          <h2 className="text-4xl font-bold mt-4">
            {currentOffer.title}
          </h2>

          <p className="mt-2 text-gray-200">
            {currentOffer.description}
          </p>

          {currentOffer.shop && (
            <p className="mt-3 text-sm">
              {currentOffer.shop.name} • {currentOffer.shop.area}
            </p>
          )}

          <div className="mt-4 flex items-center gap-4">
            {currentOffer.discount && (
              <span className="text-2xl text-green-400 font-bold">
                {currentOffer.discount}% OFF
              </span>
<<<<<<< HEAD
            </div>
            <h2 className="text-5xl font-bold mb-3 leading-tight">
              {currentOffer.title}
            </h2>
            <p className="text-lg text-gray-100 mb-6 max-w-xl">
              {currentOffer.description}
            </p>

            {currentOffer.shop && (
              <div className="mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-white rounded-full overflow-hidden">
                  <SafeImage
                    src={
                      currentOffer.shop?.logo ||
                      currentOffer.shop?.shopImage ||
                      currentOffer.shop?.image_url
                    }
                    alt={currentOffer.shop.name}
                    fallback={DEFAULT_IMAGES.shopLogo}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">
                    {currentOffer.shop.name}
                  </p>
                  <p className="text-xs text-gray-200">
                    {currentOffer.shop.area || "Local Shop"}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-center gap-6">
              {currentOffer.discount && (
                <div>
                  <p className="text-sm text-gray-200">Discount</p>
                  <p className="text-3xl font-bold text-green-400">
                    {currentOffer.discount}% Off
                  </p>
                </div>
              )}
              <Link
                to={`/offers/${currentOffer.id}`}
                state={{ offer: currentOffer }}
                className="inline-block px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-100 transition"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/20 hover:bg-white/40 rounded-full transition backdrop-blur-sm group-hover:opacity-100 opacity-0"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/20 hover:bg-white/40 rounded-full transition backdrop-blur-sm group-hover:opacity-100 opacity-0"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {offers.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex
                  ? "w-8 bg-white"
                  : "w-2 bg-white/50 hover:bg-white/75"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
=======
            )}

            <Link
              to={`/offers/${currentOffer.id}`}
              state={{ offer: currentOffer }}
              className="px-6 py-2 bg-white text-black rounded"
            >
              Shop Now
            </Link>
          </div>
        </div>
>>>>>>> 0176f62706c5614379426626cf887ebd5466c3a2
      </div>

      {/* NAVIGATION */}
      <button onClick={goToPrevious} className="absolute left-4 top-1/2 text-white">
        <ChevronLeft />
      </button>

      <button onClick={goToNext} className="absolute right-4 top-1/2 text-white">
        <ChevronRight />
      </button>

      {/* DOTS */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {offers.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2 ${
              i === currentIndex ? 'w-6 bg-white' : 'w-2 bg-white/50'
            } rounded-full`}
          />
        ))}
      </div>
    </div>
  );
}