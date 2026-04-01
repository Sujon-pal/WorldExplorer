import React, { use, useState } from "react";
import Country from "./Country";

const Countries = ({ countriesPromise }) => {
  const countries = use(countriesPromise);

  const [search, setSearch] = useState("");
  const filteredCountries = countries.filter((country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-fuchsia-50">
      {/* Navbar */}
      <div className="bg-white shadow-md px-10 py-4 flex justify-between items-center">
        <h2 className="text-xl md:text-2xl font-bold text-gray-800">
          🌍 Where in the world?
        </h2>

        <button className="flex items-center gap-2 text-gray-700 hover:text-black transition">
          🌙 Dark Mode
        </button>
      </div>

      {/* Search + Filter */}
      <div className="px-12 py-6 flex justify-between">
        <div className="relative w-70">
          {/* Input */}
          <input
            type="text"
            placeholder="Search for a country..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white pl-10 pr-4 py-2 rounded-lg text-gray-700 shadow-md outline-none focus:ring-1 focus:ring-blue-400 font-semibold"
          />

          {/* Icon */}
          <span className="absolute left-3 top-2 text-gray-400">🔍</span>
        </div>

        {/* Filter Dropdown */}
        <select className="bg-white px-4 py-2 rounded-lg shadow-md outline-none focus:ring-1 focus:ring-blue-400 font-semibold text-gray-700">
          <option>Filter by Region</option>
          <option>Africa</option>
          <option>America</option>
          <option>Asia</option>
          <option>Europe</option>
          <option>Oceania</option>
        </select>
      </div>

      {/* Content */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 px-12 cursor-pointer ">
        {filteredCountries.length > 0 ? (
          filteredCountries.map((country) => (
            <Country key={country.cca3} country={country}></Country>
          ))
        ) : (
          // when search are not matched
          <div className="col-span-full flex justify-center">
            <div className="bg-white shadow-md rounded-2xl p-8 text-center max-w-sm w-full">
              <div className="text-5xl mb-3">🔍</div>

              <h2 className="text-lg font-semibold text-gray-800 mb-2">
                No Country Found
              </h2>

              <p className="text-gray-500 text-sm">
                We couldn't find any country matching your search.
              </p>

              <button
                onClick={() => setSearch("")} // clear search bar
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600 transition"
              >
                Clear Search
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Countries;
