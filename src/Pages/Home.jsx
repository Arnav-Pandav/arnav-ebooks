import React, { useState } from "react";
import BookCard from "../components/BookCard";
import logo from "../assets/Logo.png";
import tilly from "../assets/books/tilly-magic-shoes.png";
import dash from "../assets/books/dash-sheldon-race.png";
import sleepy from "../assets/books/starlight-sleepytime.png";
import rainbow from "../assets/books/rainbow-garden.png";
import milo from "../assets/books/milo-moonlight-adventure.png";
import luna from "../assets/books/luna-secret-treehouse.png";
import oliver from "../assets/books/oliver-cloud-castle.png";
import forest from "../assets/books/whispering-forest.png";
import heroBG from "../assets/hero/hero-bg.png";
import popSound from "../assets/sounds/pop.wav";

// ------------------ BOOK DATA ------------------
const books = [
  {
    id: 1,
    title: "Tilly and the Magic Shoes",
    tagline: "A heartwarming tale of Tilly the Turtle discovering magic.",
    priceUSD: 4.99,
    oldPrice: 6.99,
    bestseller: true,
    rating: 5,
    category: "adventure",
    cover: tilly,
  },
  {
    id: 2,
    title: "Dash & Sheldon: The Big Meadow Race",
    tagline: "A playful twist on 'slow and steady' — for ages 3–8.",
    priceUSD: 6.99,
    rating: 4,
    category: "animals",
    cover: dash,
  },
  {
    id: 3,
    title: "Starlight Sleepytime",
    tagline: "A calming bedtime poem for young dreamers.",
    priceUSD: 5.49,
    rating: 5,
    category: "bedtime",
    cover: sleepy,
  },
  {
    id: 4,
    title: "The Rainbow Garden",
    tagline: "A magical story of colors, friendship, and kindness.",
    priceUSD: 7.99,
    rating: 4,
    category: "fantasy",
    cover: rainbow,
  },
  {
    id: 5,
    title: "Milo and the Moonlight Adventure",
    tagline: "A mouse’s journey into the night sky.",
    priceUSD: 5.99,
    rating: 5,
    category: "adventure",
    cover: milo,
  },
  {
    id: 6,
    title: "Luna's Secret Treehouse",
    tagline: "A magical hideout where wishes come alive.",
    priceUSD: 6.49,
    rating: 5,
    category: "fantasy",
    cover: luna,
  },
  {
    id: 7,
    title: "Oliver & The Cloud Castle",
    tagline: "A dreamy adventure high above the sky.",
    priceUSD: 7.29,
    rating: 4,
    category: "adventure",
    cover: oliver,
  },
  {
    id: 8,
    title: "The Whispering Forest",
    tagline: "A gentle tale of nature, bravery, and friendship.",
    priceUSD: 5.79,
    rating: 5,
    category: "animals",
    cover: forest,
  }
];

// -------------------------------------------------

export default function Home() {

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const popAudio = new Audio(popSound);

  const scrollToSection = (id) => {
    const sec = document.getElementById(id);
    if (sec) sec.scrollIntoView({ behavior: "smooth" });
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) &&
      (filter === "all" || b.category === filter)
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">

      {/* ---------------- NAVBAR ---------------- */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-lg shadow-lg border border-white/50 rounded-full px-6 py-3 w-[90%] max-w-6xl flex items-center justify-between z-50">
        
        <div
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollToSection("hero")}
        >
          <img src={logo} className="w-12 h-12 rounded-full border object-cover" />
          <h1 className="text-xl font-semibold tracking-tight">Arnav Books</h1>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-10 text-gray-800">
          <button onClick={() => scrollToSection("books")} className="hover:text-purple-600 transition">Storybooks</button>
          <button onClick={() => scrollToSection("about")} className="hover:text-purple-600 transition">About Arnav</button>
          <button onClick={() => scrollToSection("contact")} className="hover:text-purple-600 transition">Contact</button>
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-3xl"
          onClick={() => {
            popAudio.currentTime = 0;
            popAudio.play();
            setMenuOpen(!menuOpen);
          }}
        >
          ☰
        </button>

      </nav>

      {/* Mobile Bubble Menu */}
      {menuOpen && (
        <div 
          onClick={() => setMenuOpen(false)} 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        >
          <div className="absolute top-[90px] right-6 flex flex-col gap-7 z-50">

            <div
              onClick={() => {
                popAudio.currentTime = 0; popAudio.play();
                scrollToSection("books");
                setMenuOpen(false);
              }}
              className="bubble-menu"
            >
              📚 <span className="bubble-label">Storybooks</span>
            </div>

            <div
              onClick={() => {
                popAudio.currentTime = 0; popAudio.play();
                scrollToSection("about");
                setMenuOpen(false);
              }}
              className="bubble-menu"
            >
              👦 <span className="bubble-label">About</span>
            </div>

            <div
              onClick={() => {
                popAudio.currentTime = 0; popAudio.play();
                scrollToSection("contact");
                setMenuOpen(false);
              }}
              className="bubble-menu"
            >
              ✉️ <span className="bubble-label">Contact</span>
            </div>

          </div>
        </div>
      )}

      {/* ---------------- HERO SECTION ---------------- */}
      <header
        id="hero"
        className="
          h-screen w-full 
          flex flex-col justify-center items-center text-center
          relative overflow-hidden bg-white
        "
        style={{
          backgroundImage: `url(${heroBG})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Parallax Aura */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-200 via-pink-200 to-blue-200 blur-[120px] opacity-50 animate-hero-cloud"></div>

        {/* Floating Stars */}
        <div className="absolute inset-0 pointer-events-none z-10">
          {[...Array(22)].map((_, i) => (
            <div
              key={i}
              className="star absolute w-[3px] h-[3px] bg-white/80 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
              }}
            />
          ))}
        </div>

        {/* Floating Icons */}
        <div className="float-book absolute top-[25%] left-[12%] text-4xl z-20">📘</div>
        <div className="float-turtle absolute bottom-[40%] right-[12%] text-5xl z-20">🐢</div>
        <div className="float-book absolute top-[10%] left-[55%] text-4xl z-20">✨</div>

        {/* Content */}
        <div className="relative z-30 px-6">
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-6 leading-tight tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 animate-text-shine">
            Magical Stories <br /> for Little Dreamers ✨
          </h1>

          {/* Rainbow Line */}
          <div className="w-72 h-[6px] mx-auto mb-10 rounded-full bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400 animate-pulse"></div>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10">
            Magical stories created with heart — made to inspire imagination,
            joy, and unforgettable childhood moments.
          </p>

          <button
            onClick={() => scrollToSection("books")}
            className="px-8 py-4 text-lg rounded-full bg-black text-white shadow hover:scale-105 transition-transform"
          >
            Browse Storybooks
          </button>
        </div>

      </header>

      {/* ---------------- BOOK SECTION ---------------- */}
      <section id="books" className="w-full px-8 sm:px-20 lg:px-32 py-28">
        <h3 className="text-4xl font-bold text-center">Explore Our Storybooks</h3>
        <div className="mx-auto mt-3 w-28 h-[3px] bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500"></div>

        {/* Search + Filter */}
        <div className="flex flex-col md:flex-row justify-center gap-4 mt-14">
          <input
            type="text"
            placeholder="Search books..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-[350px] px-4 py-3 border rounded-xl"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full md:w-[180px] px-4 py-3 border rounded-xl"
          >
            <option value="all">All Categories</option>
            <option value="adventure">Adventure</option>
            <option value="animals">Animals</option>
            <option value="bedtime">Bedtime</option>
            <option value="fantasy">Fantasy</option>
          </select>
        </div>

        {/* GRID */}
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-items-center mt-24">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* ---------------- ABOUT SECTION ---------------- */}
      <section
        id="about"
        className="relative w-full px-6 sm:px-16 lg:px-32 py-32 bg-white overflow-hidden"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-200/30 via-pink-200/25 to-blue-200/30 blur-3xl opacity-70"></div>

        {/* Doodles */}
        <div className="pointer-events-none">
          <div className="absolute top-[18%] left-[12%] text-xl opacity-70 animate-bounce-slow">✨</div>
          <div className="absolute top-[40%] right-[10%] text-xl opacity-60 animate-bounce-slower">⭐</div>
          <div className="absolute bottom-[25%] left-[18%] text-3xl opacity-70 animate-float-soft">📚</div>
          <div className="absolute top-[28%] right-[20%] text-4xl opacity-80 animate-float-soft">🐢</div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-20">
          <h2 className="text-4xl font-bold mb-6">
            About Arnav
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed">
            Hi, I’m <span className="font-semibold">Arnav</span> — the creator behind
            <strong> Arnav Books</strong>.
            I write and design magical children's storybooks filled with imagination,
            kindness, and adventure.
            My mission is simple: to make every child smile and dream a little bigger. ✨
          </p>

          <p className="mt-6 text-gray-700 text-lg leading-relaxed">
            Every book is crafted with love — from the characters, to the colors,
            to the inspiring life lessons hidden inside each story.
            Whether it’s bedtime or adventure time, I hope these books bring joy to
            families around the world. 🌍📚
          </p>

          {/* Signature */}
          <p className="mt-10 text-2xl font-light text-gray-600 italic">
            — Arnav
          </p>
        </div>
      </section>

      {/* ---------------- CONTACT SECTION ---------------- */}
      <section
        id="contact"
        className="relative w-full px-6 sm:px-16 lg:px-32 py-32 bg-white overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-purple-200/30 via-pink-200/25 to-blue-200/30 blur-3xl opacity-70"></div>

        {/* Floating Icons */}
        <div className="pointer-events-none">
          <div className="absolute top-[20%] right-[18%] text-4xl opacity-70 animate-float-soft">💬</div>
          <div className="absolute bottom-[22%] left-[15%] text-4xl opacity-80 animate-bounce-slow">✨</div>
          <div className="absolute top-[35%] left-[22%] text-4xl opacity-70 animate-bounce-slower">📮</div>
        </div>

        <div className="max-w-3xl mx-auto text-center relative z-20">
          <h2 className="text-4xl font-bold mb-6">
            Get In Touch
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed mb-12">
            Have a story idea, collaboration request, or a question?  
            I’d love to hear from you! Let’s create something magical together. ✨
          </p>

          {/* Contact Card */}
          <div className="rounded-3xl p-10 bg-white/70 backdrop-blur-xl shadow-xl border border-white/30">
            
            <p className="text-xl font-medium mb-4">
              📧 Email Me Anytime
            </p>

            {/* RESPONSIVE EMAIL BUTTON (Option A) */}
            <a
              href="mailto:pandavarnav.work09@gmail.com"
              className="
                w-full sm:w-auto block text-center
                mt-8 px-8 py-4 rounded-full
                bg-black text-white
                text-lg shadow hover:opacity-90 transition
                flex items-center justify-center gap-2
              "
            >
              <span className="text-2xl">📧</span>
              <span className="hidden sm:inline">pandavarnav.work09@gmail.com</span>
              <span className="sm:hidden">Email Me</span>
            </a>

            {/* Social Icons */}
            <div className="flex justify-center gap-8 mt-10">
              <a href="https://instagram.com/arnavbooks" target="_blank" className="hover:scale-110 transition">
                <img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" className="w-10 opacity-80 hover:opacity-100" />
              </a>
              <a href="#" className="hover:scale-110 transition">
                <img src="https://cdn-icons-png.flaticon.com/512/3670/3670147.png" className="w-10 opacity-80 hover:opacity-100" />
              </a>
              <a href="#" className="hover:scale-110 transition">
                <img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" className="w-10 opacity-80 hover:opacity-100" />
              </a>
            </div>

          </div>
        </div>

      </section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className="relative w-full bg-white border-t border-gray-200 py-16 mt-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 blur-3xl opacity-40"></div>

        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="sparkle absolute w-[6px] h-[6px] bg-white/80 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            />
          ))}
        </div>

        <div className="relative max-w-6xl mx-auto px-6 sm:px-16 lg:px-32 text-center z-20">

          <h3 className="text-2xl font-semibold mb-3 tracking-tight">Arnav Books</h3>

          <p className="text-gray-600 text-sm max-w-md mx-auto mb-8">
            Magical storybooks created with love, imagination, and creativity.
          </p>

          <div className="flex justify-center gap-6 text-gray-600 text-sm mb-8">
            <a href="#hero" className="hover:text-black transition">Home</a>
            <a href="#books" className="hover:text-black transition">Storybooks</a>
            <a href="#about" className="hover:text-black transition">About</a>
            <a href="#contact" className="hover:text-black transition">Contact</a>
          </div>

          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Arnav Books — Dream. Read. Grow. 🌱
          </p>

        </div>
      </footer>

    </div>
  );
}
