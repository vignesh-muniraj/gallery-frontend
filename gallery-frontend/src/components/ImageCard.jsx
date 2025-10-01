import React from "react";

function ImageCard({ image, onDelete }) {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>
      <img src={image.image_url} alt={image.title} />
      <h4>{image.title}</h4>
      <p>{image.description}</p>
      {image.tags && <p>Tags: {image.tags}</p>}
      {user?.role === "admin" && (
        <button onClick={() => onDelete(image.id)}>Delete</button>
      )}
    </div>
  );
}

export default ImageCard;
