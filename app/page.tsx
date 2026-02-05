"use client";

export default function AnniversarySite() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-100 to-red-100 flex flex-col items-center p-6">
      <h1 className="text-5xl md:text-6xl font-bold text-rose-700 text-center mt-6">
        Happy Anniversary ❤️
      </h1>

      <p className="text-lg text-center max-w-2xl mt-4">
        Celebrating the love, laughter, and life you've built together.
      </p>

      <div className="mt-10 max-w-3xl bg-white rounded-2xl shadow-xl p-8 text-center">
        <div className="text-4xl mb-4">❤️</div>
        <p className="text-xl font-medium">
          Our beautiful vacations, fire food spots, and all the family laughs ❤️
        </p>
      </div>

      <div className="mt-12">
        <button
          onClick={() => alert("I love you guys so much! Happy Anniversary!")}
          className="text-lg px-8 py-4 bg-rose-500 hover:bg-rose-600 text-white rounded-2xl shadow-lg transition"
        >
          Click for a Surprise 🎉
        </button>
      </div>

      <p className="mt-16 text-sm text-gray-500">Made with love by Rihen 💖</p>
    </div>
  );
}
