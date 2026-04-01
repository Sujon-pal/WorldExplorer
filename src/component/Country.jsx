import React from "react";

const Country = ({ country }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-200 text-sm">
      {/* Flag */}
      <img
        src={country.flags.png}
        alt={country.name.common}
        className="w-full h-35 object-cover"
      />

      {/* Content */}
      <div className="p-3">
        <h2 className="text-sm font-semibold text-gray-800 mb-1 ">
          {country.name.common}
        </h2>

        <p className="text-gray-600">
          <span className="font-medium">Population:</span>{" "}
          {country.population.toLocaleString()}
        </p>

        <p className="text-gray-600">
          <span className="font-medium">Region:</span> {country.region}
        </p>

        <p className="text-gray-600">
          <span className="font-medium">Capital:</span>{" "}
          {country.capital?.[0] || "N/A"}
        </p>
      </div>
    </div>
  );
};

export default Country;
