
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Plus,
  Minus,
  X,
  Menu,
  Camera,
  Star,
  Leaf,
  Clock,
} from "lucide-react";

type Dish = {
  id: number;
  category: string;
  name: string;
  subtitle: string;
  description: string;
  ingredients: string;
  price: number;
  tag: string;
  image: string;
};

const dishes: Dish[] = [
  // STARTERS
  {
    id: 1,
    category: "STARTERS",
    name: "Burrata & Heirloom",
    subtitle: "A beautiful beginning.",
    description: "Fresh burrata, heirloom tomatoes, basil oil, aged balsamic and toasted sourdough.",
    ingredients: "Burrata · Tomato · Basil oil · Balsamic · Sourdough",
    price: 429,
    tag: "FRESH PICK",
    image: "photo-1608039829572-78524f79c4c7",
  },
  {
    id: 2,
    category: "STARTERS",
    name: "Bruschetta al Pomodoro",
    subtitle: "A little taste of Italy.",
    description: "Grilled country bread topped with ripe tomatoes, fresh basil, garlic and olive oil.",
    ingredients: "Sourdough · Tomato · Basil · Garlic · Olive oil",
    price: 329,
    tag: "ITALIAN CLASSIC",
    image: "photo-1572695157366-5e585ab2b69f",
  },
  {
    id: 3,
    category: "STARTERS",
    name: "Truffle Parmesan Fries",
    subtitle: "A little indulgence.",
    description: "Golden crisp fries tossed with truffle oil, parmesan and fresh herbs.",
    ingredients: "Potato · Truffle oil · Parmesan · Parsley",
    price: 349,
    tag: "HOUSE FAVOURITE",
    image: "photo-1573080496219-bb080dd4f877",
  },

  // PASTA
  {
    id: 4,
    category: "PASTA",
    name: "Truffle Tagliatelle",
    subtitle: "A little luxury on a plate.",
    description: "Fresh ribbon pasta, wild mushroom, black truffle, parmesan cream and thyme.",
    ingredients: "Tagliatelle · Wild mushroom · Black truffle · Parmesan · Thyme",
    price: 649,
    tag: "CHEF'S SIGNATURE",
    image: "photo-1473093295043-cdd812d0e601",
  },
  {
    id: 5,
    category: "PASTA",
    name: "Burrata Pomodoro",
    subtitle: "The Italian summer classic.",
    description: "Slow-roasted cherry tomatoes, creamy burrata, basil pesto and handmade spaghetti.",
    ingredients: "Spaghetti · Burrata · Cherry tomato · Basil · Olive oil",
    price: 549,
    tag: "BESTSELLER",
    image: "photo-1551183053-bf91a1d81141",
  },
  {
    id: 6,
    category: "PASTA",
    name: "Penne alla Vodka",
    subtitle: "Creamy, comforting, unforgettable.",
    description: "Penne tossed in a silky tomato cream sauce with parmesan and fresh basil.",
    ingredients: "Penne · Tomato · Cream · Parmesan · Basil",
    price: 499,
    tag: "COMFORT FOOD",
    image: "photo-1473093295043-cdd812d0e601",
  },

  // PIZZA
  {
    id: 7,
    category: "PIZZA",
    name: "The Margherita",
    subtitle: "Simple. Timeless. Perfect.",
    description: "Tomato sauce, fior di latte mozzarella and fresh basil on a slow-fermented base.",
    ingredients: "Neapolitan dough · Tomato · Mozzarella · Basil",
    price: 449,
    tag: "CLASSIC",
    image: "photo-1579751626657-72bc17010498",
  },
  {
    id: 8,
    category: "PIZZA",
    name: "Funghi & Tartufo",
    subtitle: "Earthy, rich and unforgettable.",
    description: "Roasted mushrooms, truffle oil, mozzarella, parmesan and fresh herbs.",
    ingredients: "Sourdough base · Mushroom · Mozzarella · Truffle · Parmesan",
    price: 599,
    tag: "HOUSE FAVOURITE",
    image: "photo-1571407970349-bc81e7e96d47",
  },

  // MAIN COURSES
  {
    id: 9,
    category: "MAIN COURSES",
    name: "Tuscan Herb Chicken",
    subtitle: "A plate worth slowing down for.",
    description: "Pan-seared chicken with rosemary jus, roasted vegetables and creamy mashed potato.",
    ingredients: "Chicken · Rosemary · Seasonal vegetables · Potato",
    price: 699,
    tag: "CHEF'S PICK",
    image: "photo-1532550907401-a500c9a57435",
  },
  {
    id: 10,
    category: "MAIN COURSES",
    name: "Wild Mushroom Risotto",
    subtitle: "Rich, creamy and full of soul.",
    description: "Slow-cooked arborio rice with wild mushrooms, parmesan and a touch of thyme.",
    ingredients: "Arborio rice · Wild mushroom · Parmesan · Thyme",
    price: 579,
    tag: "VEGETARIAN",
    image: "photo-1476124369491-e7addf5db371",
  },
  {
    id: 11,
    category: "MAIN COURSES",
    name: "Eggplant Parmigiana",
    subtitle: "An Italian kitchen favourite.",
    description: "Layers of roasted eggplant, tomato sugo, mozzarella and parmesan, baked until golden.",
    ingredients: "Eggplant · Tomato · Mozzarella · Parmesan · Basil",
    price: 549,
    tag: "MEAT FREE",
    image: "photo-1512621776951-a57141f2eefd",
  },

  // BEVERAGES
  {
    id: 12,
    category: "BEVERAGES",
    name: "Blood Orange Spritz",
    subtitle: "A little sunshine in a glass.",
    description: "Blood orange, sparkling water, rosemary and a citrus twist.",
    ingredients: "Blood orange · Sparkling water · Rosemary · Citrus",
    price: 249,
    tag: "REFRESHING",
    image: "photo-1514362545857-3bc16c4c7d1b",
  },
  {
    id: 13,
    category: "BEVERAGES",
    name: "Strawberry Basil Fizz",
    subtitle: "Fresh, fruity and sparkling.",
    description: "Fresh strawberry, basil, lime and sparkling water.",
    ingredients: "Strawberry · Basil · Lime · Sparkling water",
    price: 269,
    tag: "FRESH FAVOURITE",
    image: "photo-1546173159-315724a31696",
  },
  {
    id: 14,
    category: "BEVERAGES",
    name: "Classic Italian Lemonade",
    subtitle: "A little sunshine, served cold.",
    description: "Freshly squeezed lemon, a hint of sweetness and chilled sparkling water.",
    ingredients: "Lemon · Sparkling water · Mint",
    price: 199,
    tag: "HOUSE CLASSIC",
    image: "photo-1656936637945-571e3f0893f9",
  },
  {
    id: 15,
    category: "BEVERAGES",
    name: "Iced Vanilla Latte",
    subtitle: "Your afternoon companion.",
    description: "Double espresso, cold milk, vanilla and plenty of ice.",
    ingredients: "Espresso · Milk · Vanilla",
    price: 229,
    tag: "COFFEE BAR",
    image: "photo-1461023058943-07fcbe16d735",
  },

  // DESSERTS
  {
    id: 16,
    category: "DESSERTS",
    name: "Classic Tiramisu",
    subtitle: "Save a little room for this.",
    description: "Espresso-soaked savoiardi, mascarpone cream and a delicate cocoa finish.",
    ingredients: "Mascarpone · Espresso · Savoiardi · Cocoa · Vanilla",
    price: 349,
    tag: "MUST TRY",
    image: "photo-1571877227200-a0d98ea607e9",
  },
  {
    id: 17,
    category: "DESSERTS",
    name: "Pistachio Panna Cotta",
    subtitle: "Silky with a little crunch.",
    description: "Vanilla panna cotta, roasted pistachios and seasonal berry compote.",
    ingredients: "Cream · Vanilla · Pistachio · Berry",
    price: 329,
    tag: "HOUSE DESSERT",
    image: "photo-1488477181946-6428a0291777",
  },
  {
    id: 18,
    category: "DESSERTS",
    name: "Chocolate Fondant",
    subtitle: "A warm little love story.",
    description: "Warm chocolate cake with a molten centre, served with vanilla gelato.",
    ingredients: "Dark chocolate · Butter · Vanilla gelato",
    price: 379,
    tag: "INDULGENCE",
    image: "photo-1606313564200-e75d5e30476c",
  },
];

const menuCategories = [
  { name: "STARTERS", number: "01", description: "A lovely beginning." },
  { name: "PASTA", number: "02", description: "Twirl-worthy traditions." },
  { name: "PIZZA", number: "03", description: "Straight from our oven." },
  { name: "MAIN COURSES", number: "04", description: "The heart of the table." },
  { name: "BEVERAGES", number: "05", description: "Something lovely to sip." },
  { name: "DESSERTS", number: "06", description: "Always save room for amore." },
];

const offers = [
  {
    number: "01",
    title: "THE FIRST AMORE",
    description: "A little something for your first ROSSO experience.",
    code: "AMORE10",
    detail: "10% OFF · UP TO ₹150",
  },
  {
    number: "02",
    title: "THE LONG LUNCH",
    description: "Make weekday afternoons taste a little better.",
    code: "LUNCH15",
    detail: "15% OFF · UP TO ₹200",
  },
  {
    number: "03",
    title: "TABLE FOR TWO",
    description: "Good food tastes better when shared.",
    code: "TOGETHER20",
    detail: "20% OFF · UP TO ₹300",
  },
];

const photo = (id: string, width = 1000) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;


function Reveal({
  children,
  className = "",
  variant = "text",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "text" | "image";
  delay?: number;
}) {
  const imageReveal = variant === "image";

  return (
    <motion.div
      className={className}
      initial={
        imageReveal
          ? {
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
              scale: 1.06,
            }
          : {
              opacity: 0,
              y: 55,
              filter: "blur(12px)",
            }
      }
      whileInView={
        imageReveal
          ? {
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              scale: 1,
            }
          : {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
            }
      }
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: imageReveal ? 1.5 : 1.1,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

const films = [
  {
    id: 1,
    name: "Truffle Tagliatelle",
    category: "PASTA",
    video: "/videos/truffle-tagliatelle.mp4",
    dishId: 4,
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "PIZZA",
    video: "/videos/margherita-pizza.mp4",
    dishId: 7,
  },
  {
    id: 3,
    name: "Burrata & Heirloom",
    category: "STARTERS",
    video: "/videos/burrata-heirloom.mp4",
    dishId: 1,
  },
  {
    id: 4,
    name: "Blood Orange Spritz",
    category: "DRINKS",
    video: "/videos/blood-orange-spritz.mp4",
    dishId: 12,
  },
  {
    id: 5,
    name: "Classic Tiramisu",
    category: "DESSERTS",
    video: "/videos/classic-tiramisu.mp4",
    dishId: 16,
  },
  {
    id: 6,
    name: "Chocolate Fondant",
    category: "DESSERTS",
    video: "/videos/chocolate-fondant.mp4",
    dishId: 18,
  },
];


function RossoIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = "";
    }, 3200);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, []);

  

  return (
    <AnimatePresence>
  {visible && (
    <motion.div
      className="rosso-intro"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.025,
        filter: "blur(8px)",
      }}
      transition={{ duration: 1.1, ease: "easeInOut" }}
    >
      <div className="intro-plate">
        <svg viewBox="0 0 240 145">
          <motion.ellipse
            cx="120"
            cy="72"
            rx="77"
            ry="49"
            fill="none"
            stroke="#bd7952"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.8 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          <motion.ellipse
            cx="120"
            cy="72"
            rx="67"
            ry="40"
            fill="none"
            stroke="#bd7952"
            strokeWidth=".5"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ duration: 1.3, delay: 0.3 }}
          />

          <motion.path
            d="M83 81 C78 48 112 34 137 49 C165 66 147 101 120 97 C96 93 96 69 114 62 C129 56 140 69 132 79"
            fill="none"
            stroke="#d69a70"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.8, delay: 0.7, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <motion.div
        className="rosso-intro-logo"
        initial={{ opacity: 0, y: 12, letterSpacing: "12px" }}
        animate={{ opacity: 1, y: 0, letterSpacing: "8px" }}
        transition={{ duration: 1, delay: 1.8 }}
      >
        ROSSO<span>.</span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.3 }}
      >
        THE ART OF ITALIAN DINING
      </motion.p>
        </motion.div>
  )}
</AnimatePresence>
  );
}
export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [reservationName, setReservationName] = useState("");
const [reservationEmail, setReservationEmail] = useState("");
const [reservationDate, setReservationDate] = useState("");
const [reservationTime, setReservationTime] = useState("19:00");
const [reservationGuests, setReservationGuests] = useState("2");
const [reservationMessage, setReservationMessage] = useState("");
const [reservationConfirmed, setReservationConfirmed] = useState(false);
  const [selectedMenuDish, setSelectedMenuDish] = useState<number | null>(null);
  const [complimentaryDessert, setComplimentaryDessert] = useState<number | null>(null);
const [showDessertChoices, setShowDessertChoices] = useState(false);
  const [hoveredMenuDish, setHoveredMenuDish] = useState<number | null>(null);
  const [activeFilmCategory, setActiveFilmCategory] = useState("ALL FILMS");
const [activeFilm, setActiveFilm] = useState<number | null>(null);
  const [cart, setCart] = useState<{ id: number; quantity: number }[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
const [customerPhone, setCustomerPhone] = useState("");
const [customerEmail, setCustomerEmail] = useState("");
const [orderType, setOrderType] = useState("DELIVERY");
const [customerAddress, setCustomerAddress] = useState("");
const [orderConfirmed, setOrderConfirmed] = useState(false);
const [orderNumber, setOrderNumber] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [copiedCode, setCopiedCode] = useState("");
  const [promoCode, setPromoCode] = useState("");
const [appliedPromo, setAppliedPromo] = useState("");
const [promoMessage, setPromoMessage] = useState("");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  

  const total = cart.reduce((sum, item) => {
    const dish = dishes.find((d) => d.id === item.id);
    return sum + (dish ? dish.price * item.quantity : 0);
  }, 0);
  const promoOffers: Record<string, { percent: number; max: number }> = {
  AMORE10: { percent: 10, max: 150 },
  LUNCH15: { percent: 15, max: 200 },
  TOGETHER20: { percent: 20, max: 300 },
};

const discount = appliedPromo && total >= 999
  ? Math.min(
      total * (promoOffers[appliedPromo]?.percent ?? 0) / 100,
      promoOffers[appliedPromo]?.max ?? 0
    )
  : 0;

const finalTotal = Math.max(0, total - discount);

  function showToast(message: string) {
    setToast(message);
    window.setTimeout(() => setToast(""), 2500);
  }

  function addToCart(id: number) {
    setCart((old) => {
      const existing = old.find((item) => item.id === id);

      if (existing) {
        return old.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...old, { id, quantity: 1 }];
    });

    const dish = dishes.find((d) => d.id === id);
    showToast(`${dish?.name} added to your bag`);
  }

  function changeQuantity(id: number, amount: number) {
    setCart((old) =>
      old
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }
  function applyPromo() {
  const code = promoCode.trim().toUpperCase();

  if (!code) {
    setPromoMessage("Enter an offer code first.");
    return;
  }

  if (!promoOffers[code]) {
    setPromoMessage("That code isn't valid. Please check and try again.");
    return;
  }

  if (total < 999) {
    setPromoMessage("Add items worth at least ₹999 to use this offer.");
    return;
  }

  setAppliedPromo(code);
  setPromoCode(code);
  setPromoMessage(`${code} applied successfully!`);
}

  async function copyCode(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(""), 2000);
    } catch {
      showToast(`Your offer code: ${code}`);
    }
  }
  function handleReservation(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!reservationName.trim() || !reservationEmail.trim() || !reservationDate) {
    setReservationMessage("Please complete all required fields.");
    return;
  }

  setReservationConfirmed(true);
  setReservationMessage(
    `Thank you, ${reservationName}! Your table request for ${reservationGuests} guests on ${reservationDate} at ${reservationTime} has been received.`
  );
}
function handleCheckout(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  setOrderNumber(`RS-${Date.now().toString().slice(-6)}`);
  setOrderConfirmed(true);
}

  return (
  <>
    <RossoIntro />

    <main className="rosso">
      {/* ANNOUNCEMENT */}
      <div className="announcement">
        <span>✳</span>
        A LITTLE TASTE OF ITALY, RIGHT HERE IN INDIA
        <span>✳</span>
        <span className="announcement-extra">
          COMPLIMENTARY DESSERT ON ORDERS ABOVE ₹1,499
        </span>
      </div>

      {/* NAVIGATION */}
      
<header className="navbar">
  <a className="logo" href="#">
    ROSSO<span>.</span>
  </a>

  <nav className="desktop-nav">
    <a href="#story">OUR STORY</a>
    <a href="#menu">THE MENU</a>
    <a href="#offers">OFFERS</a>
    <a href="#visit">FIND US</a>
  </nav>

  <div className="nav-actions">
    <button className="bag-button" onClick={() => setBagOpen(true)}>
      <ShoppingBag size={17} />
      <span>YOUR BAG</span>
      <b>{cartCount}</b>
    </button>

    <button
      className="mobile-toggle"
      onClick={() => setMobileOpen(!mobileOpen)}
      aria-label="Toggle catalogue"
    >
      {mobileOpen ? <X /> : <Menu />}
    </button>
  </div>
</header>

<AnimatePresence>
  {mobileOpen && (
    <motion.div
      className="catalogue-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setMobileOpen(false)}
    >
      <motion.div
        className="catalogue-panel"
        initial={{ opacity: 0, y: 35, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.98 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="catalogue-top">
          <span>ROSSO · CUCINA ITALIANA</span>
          <span>EST. 2026</span>
        </div>

        <div className="catalogue-content">
          <div className="catalogue-left">
            <span className="eyebrow">THE ROSSO EXPERIENCE</span>
            <h2>
              Enter our
              <br />
              <em>world.</em>
            </h2>

            {[
              ["01", "OUR STORY", "#story"],
              ["02", "THE MENU", "#menu"],
              ["03", "OFFERS", "#offers"],
              ["04", "FIND US", "#visit"],
            ].map(([number, label, href]) => (
              <a
                className="catalogue-link"
                href={href}
                key={number}
                onClick={() => setMobileOpen(false)}
              >
                <span>{number}</span>
                <strong>{label}</strong>
                <ArrowUpRight size={19} />
              </a>
            ))}
          </div>

          <div className="catalogue-right">
            <span className="eyebrow">EXPLORE THE MENU</span>

            {menuCategories.map((category) => (
              <a
                href={`#category-${category.number}`}
                key={category.name}
                onClick={() => setMobileOpen(false)}
              >
                {category.name}
                <ArrowUpRight size={14} />
              </a>
            ))}

            <p>GOOD FOOD. SLOW MOMENTS. BELLA VITA.</p>
          </div>
        </div>

        <div className="catalogue-bottom">
          <span>MADE WITH AMORE ♡</span>
          <span>ROSSO · THE ART OF GOOD TASTE</span>
        </div>
      </motion.div>
    </motion.div>
  )}
</AnimatePresence>


      
      
      
      
{/* HERO */}
<section className="hero rosso-hero-scene">

  <motion.video
    className="hero-video"
    autoPlay
    muted
    loop
    playsInline
    preload="auto"
    initial={{ scale: 1.12, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 2.2, ease: "easeOut", delay: 0.15 }}
  >
    <source src="/rosso-background.mp4" type="video/mp4" />
  </motion.video>

  <motion.div
    className="hero-overlay"
    initial={{ opacity: 1 }}
    animate={{ opacity: 0.55 }}
    transition={{ duration: 2, delay: 0.2 }}
  />

  <div className="hero-grain" />

  <motion.div
    className="hero-meta"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.2, delay: 0.8 }}
  >
    <span>AN ITALIAN FOOD EXPERIENCE</span>
    <span>FRESHLY MADE · ALWAYS WITH AMORE</span>
  </motion.div>

  <motion.div
    className="hero-copy"
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {},
      visible: {
        transition: { staggerChildren: 0.3, delayChildren: 0.7 }
      }
    }}
  >
    <motion.span
      className="hero-kicker"
      variants={{
        hidden: { opacity: 0, y: 25, filter: "blur(8px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 1.1 }
        }
      }}
    >
      ✳ BENVENUTI A ROSSO
    </motion.span>

    <motion.h1
      className="cheese-pull-heading"
      variants={{
        hidden: { opacity: 0, y: 65, filter: "blur(12px)" },
        visible: {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          transition: { duration: 1.4, ease: "easeOut" }
        }
      }}
    >
      THE ART OF
      <br />
      <em>THE CHEESE PULL.</em>
    </motion.h1>

    <motion.p
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 1.1 }
        }
      }}
    >
      Golden crust. Silky melted cheese.
      A little taste of Italy in every bite.
    </motion.p>

    <motion.div
      className="hero-buttons"
      variants={{
        hidden: { opacity: 0, y: 25 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 1 }
        }
      }}
    >
      <a href="#menu" className="button-cream">
        DISCOVER THE MENU <ArrowUpRight size={16} />
      </a>

      <a href="#story" className="text-link">
        OUR PHILOSOPHY <ArrowRight size={15} />
      </a>
    </motion.div>

    <motion.div
      className="hero-note"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 1.2 }
        }
      }}
    >
      <span>01 — 08</span>
      <span>GOOD FOOD. GREAT MOMENTS.</span>
    </motion.div>
  </motion.div>
</section>


{/* ROSSO FILM ROOM */}
<section className="film-room" id="film-room">
  <div className="film-room-heading">
    <div>
      <span className="eyebrow">02 / BEHIND EVERY BITE</span>
      <h2>
        A taste in <em>motion.</em>
      </h2>
      <p>Little films. Big flavours. A world made with amore.</p>
    </div>

    <span className="film-room-index">ROSSO FILM COLLECTION · 2026</span>
  </div>

  <div className="film-room-tabs">
  {["ALL FILMS", "PASTA", "PIZZA", "STARTERS", "DRINKS", "DESSERTS"].map((tab) => (
    <button
      key={tab}
      className={activeFilmCategory === tab ? "active" : ""}
      onClick={() => setActiveFilmCategory(tab)}
    >
      {tab}
    </button>
  ))}
</div>

  <div className="film-room-grid">
  {films
    .filter(
      (film) =>
        activeFilmCategory === "ALL FILMS" ||
        (film.category === activeFilmCategory ||
  (activeFilmCategory === "DRINKS" && film.category === "DRINKS"))
    )
    .map((film) => (
     <motion.button
  className="film-card"
  key={film.id}
  onClick={() => setActiveFilm(film.id)}
  initial={{ opacity: 0, y: 55, scale: 0.96 }}
  whileInView={{ opacity: 1, y: 0, scale: 1 }}
  viewport={{ once: true, amount: 0.15 }}
  whileHover={{ y: -10, scale: 1.025 }}
  transition={{
    duration: 0.8,
    delay: film.id * 0.08,
    ease: [0.22, 1, 0.36, 1],
  }}
>
        <div className="film-card-video">
          <video
            src={film.video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
          <span className="film-play">▶</span>
          <div className="film-hover-title">
  <span>ROSSO PRESENTS</span>
  <h3>{film.name}</h3>
  <p>AN ITALIAN FOOD FILM</p>
</div>
        </div>
        <div className="film-card-info">
          <span>{film.category}</span>
          <h3>{film.name}</h3>
          <span>WATCH THE FILM ↗</span>
        </div>
      </motion.button>
    ))}
</div>
</section>

<AnimatePresence>
  {activeFilm !== null && (() => {
    const film = films.find((item) => item.id === activeFilm);
    const dish = dishes.find((item) => item.id === film?.dishId);

    if (!film || !dish) return null;

    return (
      <motion.div
        className="film-modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setActiveFilm(null)}
      >
        <motion.div
          className="film-modal"
          initial={{ opacity: 0, y: 35, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 25, scale: 0.97 }}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className="film-modal-close"
            onClick={() => setActiveFilm(null)}
          >
            <X size={22} />
          </button>

          <div className="film-modal-video">
            <video
  src={film.video}
  autoPlay
  muted
  loop
  playsInline
/>
          </div>

          <div className="film-modal-content">
            <span className="eyebrow">ROSSO ORIGINAL FILM · {film.category}</span>
            <h2>{dish.name}</h2>
            <p>{dish.description}</p>
            <div className="film-modal-ingredients">
              {dish.ingredients}
            </div>

            <div className="film-modal-bottom">
              <span>₹{dish.price}</span>
              <button
                onClick={() => {
                  addToCart(dish.id);
                  setActiveFilm(null);
                }}
              >
                ADD TO BAG <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  })()}
</AnimatePresence>

      {/* MARQUEE */}
      <div className="marquee">
        <div className="marquee-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              THE PERFECT CHEESE PULL <b>✳</b> MADE WITH AMORE
              <b>✳</b> A TASTE OF ITALY <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      {/* STORY */}
      <section className="story section-padding" id="story">
        <Reveal className="story-image" variant="image">
          <img
            src={photo("photo-1559339352-11d035aa65de")}
            alt="Elegant Italian dining experience"
          />
          <span className="image-caption">
            AN EXPERIENCE WORTH SLOWING DOWN FOR — ROSSO
          </span>
        </Reveal>

        <div className="story-copy">
          
<Reveal delay={0.1}>
  <span className="eyebrow">01 / THE ROSSO PHILOSOPHY</span>
</Reveal>

<Reveal delay={0.25}>
  <h2>
    Made with passion.
    <br />
    Served with <em>amore.</em>
  </h2>
</Reveal>

<Reveal delay={0.4}>
  <p>
    The first bite, the perfect cheese pull, the conversations
    that last a little longer. At ROSSO, every detail is
    an invitation to savour the moment.
  </p>
</Reveal>

<Reveal delay={0.55}>
  <p>
    Inspired by the soul of Italian kitchens, we bring together
    beautiful ingredients, timeless flavours and the joy
    of sharing something truly delicious.
  </p>
</Reveal>

<Reveal delay={0.7}>
  <a className="underlined-link" href="#menu">
    DISCOVER OUR MENU <ArrowUpRight size={16} />
  </a>
</Reveal>

          <div className="story-signature">con amore, ROSSO</div>
        </div>
      </section>


      {/* VALUES */}
      <section className="values">
        <Reveal>
          <span className="eyebrow">OUR LITTLE PROMISE</span>
          <h2>
            Good ingredients.
            <br />
            <em>Better memories.</em>
          </h2>
        </Reveal>

       
<div className="value-grid">
  <Reveal delay={0.15}>
    <div className="value-item">
      <Leaf size={23} />
      <h3>HONEST INGREDIENTS</h3>
      <p>
        Thoughtfully selected ingredients, with flavour always
        coming first.
      </p>
    </div>
  </Reveal>

  <Reveal delay={0.35}>
    <div className="value-item">
      <Star size={23} />
      <h3>MADE WITH CARE</h3>
      <p>
        Every plate is prepared with attention, patience and passion.
      </p>
    </div>
  </Reveal>

  <Reveal delay={0.55}>
    <div className="value-item">
      <Clock size={23} />
      <h3>TIME WELL SPENT</h3>
      <p>Because a lovely meal deserves a little more time.</p>
    </div>
  </Reveal>
</div>

      </section>

      
      {/* CINEMATIC MENU BOOK */}
      <section className="menu-section section-padding" id="menu">
        <div className="menu-heading">
          <Reveal>
            <span className="eyebrow">02 / IL MENU</span>
            <h2>
              A table full of <em>stories.</em>
            </h2>
            <p>Six chapters. Eighteen little reasons to fall in love.</p>
          </Reveal>
          <span className="menu-aside">
            THE ROSSO COLLECTION
            <br />
            CRAFTED WITH AMORE · PRICES IN INR
          </span>
        </div>

        <div className="rosso-menu-book">
          <div className="menu-book-spine">
            <span>ROSSO · CUCINA ITALIANA</span>
          </div>

          <div className="menu-book-inner">
            <div className="menu-book-intro">
              <span className="eyebrow">BENVENUTI · 2026</span>
              <h3>Our menu, <em>your moment.</em></h3>
              <p>
                Take your time. Find your favourite.
                Every dish has a story worth tasting.
              </p>
            </div>

            <div className="menu-category-list">
              {menuCategories.map((category) => {
                const categoryDishes = dishes.filter(
                  (dish) => dish.category === category.name
                );
                const activeVisualDish =
  categoryDishes.find((dish) => dish.id === hoveredMenuDish) ??
  categoryDishes[0];

                return (
                  <section
                    className="menu-category-section"
                    id={`category-${category.number}`}
                    key={category.name}
                  >
                    <div className="category-heading">
                      <div>
                        <span className="eyebrow">
                          {category.number} / ROSSO COLLECTION
                        </span>
                        <h3>{category.name}</h3>
                        <p>{category.description}</p>
                      </div>
                      <span className="category-count">
                        {String(categoryDishes.length).padStart(2, "0")} DISHES
                      </span>
                    </div>

                   <div className="menu-editorial-layout menu-editorial-cinematic">
                      <div className="menu-dish-list">
                        {categoryDishes.map((dish, index) => (
                          <motion.article
                            className="menu-dish-row"
key={dish.id}
onMouseEnter={() => setHoveredMenuDish(dish.id)}
onMouseLeave={() => setHoveredMenuDish(null)}
                            initial={{ opacity: 0, x: -18 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45, delay: index * 0.08 }}
                          >
                            <div className="menu-dish-number">
                              {String(dish.id).padStart(2, "0")}
                            </div>

                            <div className="menu-dish-copy">
                              <span className="menu-dish-tag">{dish.tag}</span>
                              <button
  className="menu-dish-title-button"
  onClick={() => setSelectedMenuDish(dish.id)}
>
  {dish.name}
</button>
                              <p>{dish.subtitle}</p>
                              <span className="menu-dish-ingredients">
                                {dish.ingredients}
                              </span>
                            </div>

                            <div className="menu-dish-order">
                              <strong>₹{dish.price}</strong>
                              <button
                                onClick={() => addToCart(dish.id)}
                                aria-label={`Add ${dish.name} to bag`}
                              >
                                <Plus size={17} />
                              </button>
                            </div>
                          </motion.article>
                        ))}
                      </div>

                      
<motion.div
  className="menu-category-visual"
  key={activeVisualDish.id}
  initial={{
  opacity: 0,
  clipPath: "inset(0 0 0 100%)",
  scale: 1.04,
}}
animate={{
  opacity: 1,
  clipPath: "inset(0 0 0 0)",
  scale: 1,
}}
transition={{
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1],
}}
>
 <motion.img
  key={activeVisualDish.id}
  src={photo(activeVisualDish.image, 900)}
  alt={activeVisualDish.name}
  initial={{ opacity: 0, scale: 1.12, filter: "blur(8px)" }}
  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
/>

<motion.div
  className="menu-visual-overlay"
  key={`overlay-${activeVisualDish.id}`}
  initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
  transition={{
    duration: 0.9,
    delay: 0.35,
    ease: [0.22, 1, 0.36, 1],
  }}
>
  <span>ROSSO RECOMMENDS</span>
  <h4>{activeVisualDish.name}</h4>
  <p>{activeVisualDish.subtitle}</p>
</motion.div>
</motion.div>

                    </div>
                  </section>
                );
              })}
            </div>

            <div className="menu-book-footer">
              <span>FATTO CON AMORE ♡</span>
              <span>ROSSO · THE ART OF GOOD TASTE</span>
            </div>
          </div>
        </div>

        <p className="menu-disclaimer">
          All dishes are fictional concept offerings. Ingredients and menu
          prices are illustrative. Please inform us of allergies before
          ordering.
        </p>
      </section>
      
<AnimatePresence>
  {selectedMenuDish !== null && (() => {
    const dish = dishes.find(
      (item) => item.id === selectedMenuDish
    );

    if (!dish) return null;

    return (
      <motion.div
        className="dish-detail-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setSelectedMenuDish(null)}
      >
        <motion.div
          className="dish-detail-modal"
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 25, scale: 0.97 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className="dish-detail-close"
            onClick={() => setSelectedMenuDish(null)}
          >
            <X size={21} />
          </button>

          <div className="dish-detail-image">
            <img
              src={photo(dish.image, 1100)}
              alt={dish.name}
            />
          </div>

          <div className="dish-detail-content">
            <span className="eyebrow">
              ROSSO ORIGINAL · {dish.category}
            </span>

            <h2>{dish.name}</h2>

            <p className="dish-detail-subtitle">
              {dish.subtitle}
            </p>

            <p className="dish-detail-description">
              {dish.description}
            </p>

            <div className="dish-detail-ingredients">
              <span>THE INGREDIENTS</span>
              <p>{dish.ingredients}</p>
            </div>

            <div className="dish-detail-bottom">
              <strong>₹{dish.price}</strong>

              <button
                onClick={() => {
                  addToCart(dish.id);
                  setSelectedMenuDish(null);
                }}
              >
                ADD TO BAG <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  })()}
</AnimatePresence>


      {/* SIGNATURE */}
      
<section className="signature signature-experience" id="signature">
  <div className="signature-film">
    <img
      src={photo("photo-1551183053-bf91a1d81141", 1600)}
      alt="Freshly prepared signature truffle pasta"
      loading="lazy"
    />
    <div className="signature-film-shade" />

    <motion.div
      className="signature-film-caption"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
    >
      <span>ROSSO · SIGNATURE NO. 01</span>
      <h2>Made to be<br /><em>remembered.</em></h2>
      <p>AN EXPERIENCE IN EVERY BITE</p>
    </motion.div>

    <span className="film-index">01 — 06</span>
  </div>

  <div className="signature-experience-content">
    <span className="eyebrow">THE ONE EVERYONE TALKS ABOUT</span>

    <h2>
      Truffle, pasta
      <br />
      and <em>a little magic.</em>
    </h2>

    <p className="signature-description">
      Silky ribbons of fresh tagliatelle, earthy wild mushrooms,
      parmesan cream and the unmistakable fragrance of black truffle.
      A little indulgence, made unforgettable.
    </p>

    <div className="signature-chef-note">
      <span>✳ A NOTE FROM OUR CHEF</span>
      <p>
        The secret is in the balance. Rich, earthy and delicate —
        every element has a reason to be on this plate.
      </p>
    </div>

    <div className="signature-ingredients">
      <div className="ingredient-heading">
        <span>THE COMPOSITION</span>
        <span>01 — INGREDIENTS</span>
      </div>

      {[
        ["01", "Fresh tagliatelle", "The silky foundation"],
        ["02", "Wild mushrooms", "Deep, earthy flavour"],
        ["03", "Black truffle", "Our signature aroma"],
        ["04", "Parmigiano Reggiano", "Aged Italian cheese"],
        ["05", "Fresh cream & butter", "The velvet finish"],
        ["06", "Garlic, thyme & olive oil", "The aromatic touch"],
        ["07", "Sea salt & black pepper", "The final balance"],
      ].map(([number, name, detail], index) => (
        <motion.div
          className="signature-ingredient"
          key={number}
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.09 }}
        >
          <span>{number}</span>
          <strong>{name}</strong>
          <small>{detail}</small>
        </motion.div>
      ))}
    </div>

    <div className="signature-order">
      <div>
        <span>THE SIGNATURE PLATE</span>
        <strong>₹649</strong>
      </div>

      <button
        onClick={() => addToCart(4)}
        className="button-cream"
      >
        ADD TO YOUR BAG <ArrowUpRight size={16} />
      </button>
    </div>
  </div>
</section>


      {/* OFFERS */}
      <section className="offers section-padding" id="offers">
        <Reveal>
          <span className="eyebrow">03 / A LITTLE EXTRA AMORE</span>
          <h2>
            Good food.
            <br />
            <em>Lovely little offers.</em>
          </h2>
          <p>
            Because every reason to celebrate deserves something delicious.
          </p>
        </Reveal>

        <div className="offer-grid">
          {offers.map((offer, i) => (
            <Reveal key={offer.code}>
              <article className={`offer-card offer-${i + 1}`}>
                <span className="offer-number">
                  {offer.number} / ROSSO PRIVILEGE
                </span>
                <div className="offer-star">✳</div>
                <h3>{offer.title}</h3>
                <p>{offer.description}</p>
                <strong className="offer-detail">{offer.detail}</strong>

                <div className="offer-code">
                  <span>{offer.code}</span>
                  <button onClick={() => copyCode(offer.code)}>
                    {copiedCode === offer.code ? "COPIED!" : "COPY CODE"}
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="offer-terms">
          Concept offers for the ROSSO demo. Subject to a hypothetical
          minimum order of ₹999. Offers are not stackable.
        </p>
      </section>

      
{/* EXPERIENCE */}
<section className="experience" id="visit">
  <div className="experience-copy">
    <span className="eyebrow">04 / YOUR TABLE AWAITS</span>

    <h2>
      Make time
      <br />
      for <em>amore.</em>
    </h2>

    <p>
      Long lunches, candlelit dinners and conversations that last
      a little longer. There's always room at our table.
    </p>

    {reservationConfirmed ? (
      <div className="reservation-success">
        <span className="eyebrow">ROSSO · YOUR TABLE REQUEST</span>
        <h3>Grazie, {reservationName}.</h3>
        <p>{reservationMessage}</p>
        <button
          className="button-cream"
          onClick={() => {
            setReservationConfirmed(false);
            setReservationMessage("");
          }}
        >
          MAKE ANOTHER REQUEST
        </button>
      </div>
    ) : (
      <form className="reservation-form" onSubmit={handleReservation}>
        <span className="reservation-form-title">
          RESERVE YOUR ROSSO MOMENT
        </span>

        <input
          type="text"
          placeholder="Your full name"
          value={reservationName}
          onChange={(e) => setReservationName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Your email address"
          value={reservationEmail}
          onChange={(e) => setReservationEmail(e.target.value)}
          required
        />

        <div className="reservation-fields">
          <label>
            DATE
            <input
              type="date"
              value={reservationDate}
              onChange={(e) => setReservationDate(e.target.value)}
              required
            />
          </label>

          <label>
            TIME
            <select
              value={reservationTime}
              onChange={(e) => setReservationTime(e.target.value)}
            >
              <option value="12:00">12:00 PM</option>
              <option value="13:00">1:00 PM</option>
              <option value="14:00">2:00 PM</option>
              <option value="18:00">6:00 PM</option>
              <option value="19:00">7:00 PM</option>
              <option value="20:00">8:00 PM</option>
              <option value="21:00">9:00 PM</option>
            </select>
          </label>
        </div>

        <label className="reservation-guests">
          NUMBER OF GUESTS
          <select
            value={reservationGuests}
            onChange={(e) => setReservationGuests(e.target.value)}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5">5 Guests</option>
            <option value="6">6 Guests</option>
            <option value="7">7 Guests</option>
            <option value="8">8 Guests</option>
          </select>
        </label>

        {reservationMessage && (
          <p className="reservation-error">{reservationMessage}</p>
        )}

        <button type="submit" className="button-cream">
          REQUEST A TABLE <ArrowUpRight size={16} />
        </button>

        <span className="reservation-note">
          DEMO RESERVATION · NO REAL BOOKING
        </span>
      </form>
    )}
  </div>

  <div className="experience-image">
    <img
      src={photo("photo-1414235077428-338989a2e8c0", 1200)}
      alt="Elegant candlelit dining table"
      loading="lazy"
    />
    <span>THE ROSSO EXPERIENCE</span>
  </div>
</section>

     {/* NEWSLETTER */}
<section className="newsletter">
  <Reveal>
    <span className="eyebrow">A NOTE FROM OUR KITCHEN</span>

    <h2>
      A little more <em>amore?</em>
    </h2>

    <p>New flavours, seasonal specials and little surprises.</p>

    {newsletterSubscribed ? (
      <motion.div
        className="newsletter-success"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <span>GRAZIE ✳</span>
        <p>You're on the list. Something delicious is coming.</p>
      </motion.div>
    ) : (
      <form
        className="newsletter-form"
        onSubmit={(e) => {
          e.preventDefault();
          setNewsletterSubscribed(true);
        }}
      >
        <input
          type="email"
          placeholder="Your email address"
          value={newsletterEmail}
          onChange={(e) => setNewsletterEmail(e.target.value)}
          required
        />

        <button type="submit">
          JOIN THE LIST <ArrowUpRight size={16} />
        </button>
      </form>
    )}

    <span className="newsletter-note">
      ONLY GOOD THINGS. NO SPAM. EVER.
    </span>
  </Reveal>
</section>
      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <a href="#" className="footer-logo">
              ROSSO<span>.</span>
            </a>
            <p>THE ART OF GOOD TASTE.</p>
          </div>

          <div className="footer-column">
            <span>EXPLORE</span>
            <a href="#story">Our story</a>
            <a href="#menu">The menu</a>
            <a href="#offers">Offers</a>
          </div>

          <div className="footer-column">
            <span>SAY CIAO</span>
            <a href="mailto:ciao@rosso.example">Email us</a>
            <a href="#visit">Table enquiries</a>
            <a href="#visit">Our experience</a>
          </div>

          <div className="footer-column">
            <span>FOLLOW ALONG</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <Camera size={14} />
            </a>
            <span className="footer-note">A FICTIONAL BRAND CONCEPT</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ROSSO CULINARY HOUSE</span>
          <span>MADE WITH AMORE ♡</span>
          <a href="#">BACK TO TOP ↑</a>
        </div>
      </footer>

      

{/* CART DRAWER */}
<AnimatePresence>
  {bagOpen && (
    <>
      <motion.div
        className="cart-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setBagOpen(false)}
      />

      <motion.aside
        className="cart-drawer"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 28 }}
      >
        <div className="cart-header">
          <div>
            <span className="eyebrow">YOUR LITTLE INDULGENCE</span>
            <h2>Your bag.</h2>
          </div>
          <button onClick={() => setBagOpen(false)}>
            <X />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={35} />
              <h3>Nothing in your bag. Yet.</h3>
              <p>Something delicious is waiting for you.</p>
              <button onClick={() => setBagOpen(false)}>
                EXPLORE THE MENU
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const dish = dishes.find((d) => d.id === item.id)!;

              return (
                <div className="cart-item" key={item.id}>
                  <img src={photo(dish.image, 250)} alt={dish.name} />

                  <div className="cart-item-info">
                    <h3>{dish.name}</h3>
                    <span>₹{dish.price}</span>

                    <div className="quantity-control">
                      <button onClick={() => changeQuantity(item.id, -1)}>
                        <Minus size={13} />
                      </button>
                      <b>{item.quantity}</b>
                      <button onClick={() => changeQuantity(item.id, 1)}>
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>

                  <strong>₹{dish.price * item.quantity}</strong>
                </div>
              );
            })
          )}

          {total >= 1499 && (
            <div className="complimentary-dessert">
              <span className="eyebrow">A LITTLE GIFT FROM ROSSO</span>
              <h3>Your order deserves something sweet.</h3>
              <p>Choose one complimentary dessert with your order.</p>

              <div className="complimentary-dessert-options">
                {[16, 18].map((id) => {
                  const dessert = dishes.find((dish) => dish.id === id)!;

                  return (
                    <button
                      key={dessert.id}
                      className={complimentaryDessert === id ? "selected" : ""}
                      onClick={() => setComplimentaryDessert(id)}
                    >
                      <img src={photo(dessert.image, 300)} alt={dessert.name} />
                      <span>{dessert.name}</span>
                      <small>COMPLIMENTARY · ₹0</small>
                    </button>
                  );
                })}
              </div>

              {complimentaryDessert !== null && (
                <p className="dessert-confirmation">
                  ✓ {dishes.find((d) => d.id === complimentaryDessert)?.name} selected!
                </p>
              )}
            </div>
          )}

          {total >= 1499 && complimentaryDessert !== null && (
            <div className="cart-item complimentary-gift-item">
              <img
                src={photo(
                  dishes.find((d) => d.id === complimentaryDessert)!.image,
                  250
                )}
                alt="Complimentary dessert"
              />

              <div className="cart-item-info">
                <h3>
                  {dishes.find((d) => d.id === complimentaryDessert)!.name}
                </h3>
                <span>YOUR ROSSO GIFT · QTY 1</span>
              </div>

              <strong>₹0</strong>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="promo-box">
              <span className="promo-heading">A LITTLE ROSSO PRIVILEGE</span>

              <div className="promo-input-row">
                <input
                  type="text"
                  placeholder="Enter offer code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                />

                <button onClick={applyPromo}>APPLY</button>
              </div>

              {promoMessage && (
                <p className="promo-message">{promoMessage}</p>
              )}

              {appliedPromo && (
                <button
                  className="promo-remove"
                  onClick={() => {
                    setAppliedPromo("");
                    setPromoCode("");
                    setPromoMessage("Offer removed.");
                  }}
                >
                  REMOVE OFFER
                </button>
              )}
            </div>

            <div>
              <span>SUBTOTAL</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            {discount > 0 && (
              <div>
                <span>DISCOUNT · {appliedPromo}</span>
                <strong>-₹{Math.round(discount).toLocaleString("en-IN")}</strong>
              </div>
            )}

            <div>
              <span>TOTAL</span>
              <strong>₹{Math.round(finalTotal).toLocaleString("en-IN")}</strong>
            </div>

            <p>
              Taxes included in concept pricing. Delivery not included.
            </p>

           <button
  onClick={() => {
  if (cart.length === 0) {
    showToast("Your bag is empty. Add something delicious first.");
    return;
  }

  setCheckoutOpen(true);
  setOrderConfirmed(false);
}}
>
  CONTINUE TO CHECKOUT <ArrowRight size={16} />
</button>

            <span className="demo-label">
              DEMO EXPERIENCE · NO REAL PAYMENT
            </span>
          </div>
        )}
      </motion.aside>
    </>
  )}
</AnimatePresence>

{/* CHECKOUT EXPERIENCE */}
<AnimatePresence>
  {checkoutOpen && (
    <>
      <motion.div
        className="drawer-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setCheckoutOpen(false)}
      />

      <motion.section
        className="checkout-panel"
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 80 }}
        transition={{ duration: 0.5 }}
      >
        <button
          className="checkout-close"
          onClick={() => setCheckoutOpen(false)}
          type="button"
        >
          ✕
        </button>

        {orderConfirmed ? (
          <div className="checkout-success">
            <span className="eyebrow">ROSSO · ORDINE RICEVUTO</span>
            <h2>Grazie.</h2>
            <p>
              Thank you, {customerName}. Your demo order has been
              received. We can't wait to serve you.
            </p>
           <span>ORDER REFERENCE · {orderNumber}</span>

<span>
  ORDER TOTAL · ₹{Math.round(finalTotal).toLocaleString("en-IN")}
</span>
            <button
              className="button-cream"
              onClick={() => {
                setCheckoutOpen(false);
                setBagOpen(false);
                setOrderConfirmed(false);
              }}
            >
              BACK TO ROSSO
            </button>
            <small>DEMO ORDER · NO PAYMENT PROCESSED</small>
          </div>
        ) : (
          <div className="checkout-content">
            <span className="eyebrow">ROSSO · THE FINAL TOUCH</span>
            <h2>Almost <em>amore.</em></h2>
            <p className="checkout-intro">
              A few details before your table of Italian goodness arrives.
            </p>

            <form onSubmit={handleCheckout}>
              <span className="checkout-section-title">01 / YOUR DETAILS</span>

              <input
                type="text"
                placeholder="Full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />

              <input
                type="tel"
                placeholder="Phone number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                pattern="[0-9]{10}"
                title="Enter a 10-digit phone number"
                required
              />

              <input
                type="email"
                placeholder="Email address"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
              />

              <span className="checkout-section-title">02 / HOW WOULD YOU LIKE IT?</span>

              <select
                value={orderType}
                onChange={(e) => setOrderType(e.target.value)}
              >
                <option value="DELIVERY">DELIVERY</option>
                <option value="TAKEAWAY">TAKEAWAY</option>
              </select>

              {orderType === "DELIVERY" && (
                <textarea
                  placeholder="Complete delivery address"
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  required
                />
              )}

              <span className="checkout-section-title">03 / YOUR ORDER</span>

              <div className="checkout-summary">
  {cart.map((item) => {
    const dish = dishes.find((d) => d.id === item.id);

    if (!dish) return null;

    return (
      <div className="checkout-summary-item" key={item.id}>
        <span>{dish.name} × {item.quantity}</span>
        <strong>
          ₹{(dish.price * item.quantity).toLocaleString("en-IN")}
        </strong>
      </div>
    );
  })}

  <div className="checkout-summary-breakdown">
    <div>
      <span>SUBTOTAL</span>
      <strong>₹{Math.round(total).toLocaleString("en-IN")}</strong>
    </div>

    {discount > 0 && (
      <div>
        <span>OFFER · {appliedPromo}</span>
        <strong>- ₹{Math.round(discount).toLocaleString("en-IN")}</strong>
      </div>
    )}

    {total >= 1499 && complimentaryDessert !== null && (
  <div>
    <span>
      GIFT · {dishes.find((d) => d.id === complimentaryDessert)?.name}
    </span>
    <strong>₹0 · ON US ✳</strong>
  </div>
)}
    <div>
      <span>DELIVERY</span>
      <strong>Calculated separately</strong>
    </div>
  </div>

  <div className="checkout-summary-total">
    <span>FINAL TOTAL</span>
    <strong>₹{Math.round(finalTotal).toLocaleString("en-IN")}</strong>
  </div>
</div>
              <button type="submit" className="checkout-submit">
                PLACE DEMO ORDER <ArrowRight size={16} />
              </button>

              <small className="checkout-demo-note">
                DEMO EXPERIENCE · NO REAL PAYMENT
              </small>
            </form>
          </div>
        )}
      </motion.section>
    </>
  )}
</AnimatePresence>

{/* TOAST */}
<AnimatePresence>
  {toast && (
    <motion.div
      className="toast"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
    >
      ✳ {toast}
    </motion.div>
  )}
</AnimatePresence>

{/* FLOATING BAG */}
<button
  className="floating-bag"
  onClick={() => setBagOpen(true)}
  aria-label="Open shopping bag"
>
  <ShoppingBag size={19} />
  <span>{cartCount}</span>
</button>
</main>
  </>
  );
}