import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE } from "./Global";

function Upload() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [tags, setTags] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")); // must include token

  const handleUpload = async () => {
    if (!user || !user.token) return alert("Login required");

    try {
      const res = await fetch(`${API_BASE}/images`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${user.token}`, // JWT header
        },
        body: JSON.stringify({
          title,
          description,
          image_url: imageUrl,
          tags: tags.split(",").map((tag) => tag.trim()), // convert to array
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      alert("Image uploaded successfully!");
      navigate("/"); // redirect after upload
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <h3>Upload Image (URL)</h3>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      /><br />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      /><br />
      <input
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      /><br />
      <input
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
      /><br />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default Upload;
