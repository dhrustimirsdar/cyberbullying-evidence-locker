"use client";
import { useState } from "react";

export default function UploadPage() {

  const [file, setFile] = useState(null);

  function saveEvidence() {

    if (!file) {
      alert("Please select a file first");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      let saved = JSON.parse(localStorage.getItem("evidence")) || [];

      saved.push({
        name: file.name,
        data: reader.result   // <-- stores file data
      });

      localStorage.setItem("evidence", JSON.stringify(saved));

      alert("Evidence Saved Successfully!");
      window.location.href = "/evidence";
    };

    reader.readAsDataURL(file);
  }

  return (
    <main className="p-10">
      <h2 className="text-xl text-blue-400 mb-4">Upload Evidence</h2>

      <p className="text-gray-400 mb-4">
        Upload screenshots, chats, images, or proof of cyberbullying.
      </p>

      <input
        type="file"
        className="bg-gray-800 border border-gray-600 p-3 rounded-lg w-full"
        onChange={(e)=> setFile(e.target.files[0])}
      />

      <button
        onClick={saveEvidence}
        className="mt-5 bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg text-lg"
      >
        Save Evidence
      </button>
    </main>
  );
}
