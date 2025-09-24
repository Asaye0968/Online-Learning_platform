import React from "react";

 function SearchBar() {
  return (
    <section className="py-10 text-center">
      <div className="container mx-auto px-6">
        <input
          type="text"
          placeholder="Search for over 50+ courses"
          className="w-80 px-4 py-2 border rounded-l-md focus:outline-none"
        />
        <button className="px-4 py-2 bg-purple-600 text-white rounded-r-md hover:bg-purple-700">
          Search
        </button>
      </div>
    </section>
  );
}
export default SearchBar