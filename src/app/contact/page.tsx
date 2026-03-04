"use client";
import React from "react";
import { Meteors } from "../../components/ui/meteors";

export default function page() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <div className="relative w-full h-screen">
        <div className="absolute inset-0 h-full w-full scale-[0.80] transform rounded-full bg-red-500 bg-gradient-to-r from-blue-500 to-teal-500 blur-3xl" />
        <div className="relative w-full flex h-full flex-col overflow-hidden rounded-2xl border border-gray-800 bg-gray-900 px-4 py-8 shadow-xl">
          {/* Meaty part - Meteor effect */}
          <Meteors number={20} />
          <div className="flex items-center justify-center h-screen w-full flex-col space-y-5 pt-15">
            <h1 className="text-5xl font-semibold ">Contact Us</h1>
            <p className="text-sm text-gray-300">
              We are here to help with any questions about our courses, programs
              or events. Reach out and let us know how we can assist you in your
              musical journey.
            </p>
            <input
              type="text"
              title="email"
              placeholder="Enter your email"
              className="border border-white rounded-md px-2 py-3 text-md bg-black w-sm sm:w-xl focus:border-blue-400"
            />
            <textarea
              name="about"
              id="about"
              title="about"
              rows={8}
              placeholder="Enter your business"
              className="w-sm sm:w-xl bg-black border mt-2 border-white rounded-md px-2 py-2 text-sm focus:border-blue-400"
            ></textarea>

            <button
              className="flex items-center justify-center px-4 py-2 rounded-md cursor-pointer color-white bg-blue-400 border-white hover:opacity-85"
              onClick={() => {
                const value: string | null = window.prompt(
                  "Are you sure you want to send?",
                );

                if (value?.toLowerCase() === "yes") {
                  window.alert("Okay");
                } else {
                  window.alert("Good Choice");
                }
              }}
            >
              Send a message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
