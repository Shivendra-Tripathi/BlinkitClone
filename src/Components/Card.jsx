import React from "react";

export default function Card({
  image,
  title,
  description,
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow-md transition duration-200 cursor-pointer">
      
      {/* Image */}
      <div className="w-full h-36 flex items-center justify-center overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain"
        />
      </div>

      {/* Content */}
      <div className="mt-3">
        <h3 className="font-semibold text-gray-900 text-sm">
          {title}
        </h3>

        <p className="mt-1 text-xs text-gray-500 line-clamp-2">
          {description}
        </p>
      </div>

    </div>
  );
}


