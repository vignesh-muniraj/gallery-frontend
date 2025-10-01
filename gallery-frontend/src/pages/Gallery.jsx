import React, { useState, useEffect } from "react";
import ImageCard from "../components/ImageCard";
import SearchBar from "../components/SearchBar";
import { API_BASE } from "./Global";

function Gallery() {
  const [imagesList, setImagesList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchImages = async (query = "", tag = "") => {
    try {
      setLoading(true);
      let url = `${API_BASE}/images`;
      const params = [];
      if (query) params.push(`q=${encodeURIComponent(query)}`);
      if (tag) params.push(`tag=${encodeURIComponent(tag)}`);
      if (params.length) url += `?${params.join("&")}`;

      const res = await fetch(url);
      const data = await res.json();
      setImagesList(data);
    } catch (err) {
      console.error(err);
      setImagesList([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages(searchQuery, selectedTag);
  }, [searchQuery, selectedTag]);

  const deleteImage = async (id) => {
    if (!user || user.role !== "admin") return alert("Admin only");
    try {
      const res = await fetch(`${API_BASE}/images/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${user.token}` }
      });
      if (!res.ok) throw new Error("Failed to delete");
      setImagesList((prev) => prev.filter((img) => img.id !== id));
      alert("Image deleted successfully!");
    } catch (err) {
      console.error(err);
      alert(err.message);
    }
  };

  return (
    <div>
      <SearchBar onSearch={(q, tag) => { setSearchQuery(q); setSelectedTag(tag); }} />
      {loading ? <p>Loading...</p> : (
        <div>
          {imagesList.map((img) => (
            <ImageCard key={img.id} image={img} onDelete={deleteImage} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Gallery;
