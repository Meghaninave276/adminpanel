import React from "react";

export default function ReviewCard({ review }) {
  return (
    <div className="border p-3 rounded mb-2 bg-gray-50">
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold">{review.user?.name || "Anonymous"}</h4>
        <span className="text-yellow-500 font-bold">⭐ {review.rating}</span>
      </div>
      <p>{review.comment}</p>
      <small className="text-gray-400">{new Date(review.createdAt).toLocaleDateString()}</small>
    </div>
  );
}