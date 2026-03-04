"use client";
import React from "react";

// Skeleton 1: Pulsing Skeleton
const PulsingSkeleton = () => (
  <div className="w-full max-w-md h-32 bg-gray-300 animate-pulse rounded-lg flex items-center justify-center">
    <div className="w-16 h-16 bg-gray-400 animate-bounce rounded-full"></div>
  </div>
);

// Skeleton 2: Shaking Skeleton
const ShakingSkeleton = () => (
  <div className="w-full max-w-md h-32 bg-gray-300 animate-shake rounded-lg flex items-center justify-center">
    <div className="w-16 h-16 bg-gray-400 rounded-full"></div>
  </div>
);

// Skeleton 3: Squiggly Skeleton (a wavy loader)
const SquigglySkeleton = () => (
  <div className="w-full max-w-md h-32 bg-gray-300 animate-squiggly rounded-lg flex items-center justify-center">
    <div className="w-16 h-16 bg-gray-400 rounded-full"></div>
  </div>
);

export const LoadingSkeleton = () => (
  <div className="space-y-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 w-full px-4 py-4">
    <PulsingSkeleton />
    <ShakingSkeleton />
    <SquigglySkeleton />
  </div>
);
