"use client";
import React, { useState, useEffect } from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";
import { LoadingSkeleton } from "./ui/LoadingSkeleton";
import { div } from "motion/react-client";

function WhyChooseUs() {
  const [musicSchoolContent, setMusicSchoolContent] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("/data/musicSchoolContent.json");
        if (!response.ok) {
          throw new Error("Failed to fetch courses data");
        }
        const data = await response.json();
        setMusicSchoolContent(data);
      } catch (error) {
        setError("Error fetching courses: " + error);
        console.error("Error fetching courses:", error);
      } finally {
        setTimeout(() => {
          setLoading(false);
        }, 100);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen">
      <StickyScroll content={musicSchoolContent} />
    </div>
  );
}

export default WhyChooseUs;
