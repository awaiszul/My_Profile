"use client";
import React from "react";
import Image from "next/image";
import { assets } from "../assets/assets";

export default function Contact({ darkMode }) {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "3d229251-3b7a-4335-be18-b6e8f1ecb0d4");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <div
      className={`max-w-2xl mx-auto p-3 rounded-lg `}
    >
      <form onSubmit={onSubmit} className="space-y-6">
        {/* Name & Email */}
        <div className="flex flex-col sm:flex-row sm:space-x-2 space-y-4 sm:space-y-0">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className={`flex-1 p-2 border rounded bg-transparent ${
              darkMode
                ? "border-gray-300 text-white"
                : "border-black text-gray-800"
            }`}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className={`flex-1 p-3 border rounded bg-transparent ${
              darkMode
                ? "border-gray-300 text-white"
                : "border-black text-gray-800"
            }`}
          />
        </div>

        {/* Textarea */}
        <textarea
          name="message"
          rows="6"
          placeholder="Your Message"
          required
          className={`w-full p-3 border rounded bg-transparent ${
            darkMode
              ? "border-gray-300 text-white"
              : "border-black text-gray-800"
          }`}
        ></textarea>

        {/* Submit Button */}
        <div className="text-center">
          <button
            type="submit"
            className={`px-6 py-3 border rounded-4xl transition duration-300 flex items-center justify-center mx-auto ${
              darkMode
                ? "border-white bg-white text-black hover:bg-black hover:text-white"
                : "border-black bg-black text-white hover:bg-white hover:text-black"
            }`}
          >
            Submit Form
            <Image
              src={assets.right_arrow}
              alt="Send Icon"
              width={20}
              height={20}
              className="inline-block ml-2"
            />
          </button>
        </div>
      </form>

      {/* Result Message */}
      <span
        className={`block mt-4 text-center text-sm ${
          darkMode ? "text-gray-300" : "text-gray-600"
        }`}
      >
        {result}
      </span>
    </div>
  );
}
