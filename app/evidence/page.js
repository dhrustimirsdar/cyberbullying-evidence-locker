"use client";
import { useState } from "react";

export default function EvidenceLocker() {

  const [unlocked, setUnlocked] = useState(false);
  const [password, setPassword] = useState("");

  let files =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("evidence")) || []
      : [];

  function unlock() {
    if (password === "1234") {
      setUnlocked(true);
    } else {
      alert("Wrong Password ❌");
    }
  }

  function deleteEvidence(index) {
    let updated = [...files];
    updated.splice(index, 1);
    localStorage.setItem("evidence", JSON.stringify(updated));
    alert("Deleted");
    window.location.reload();
  }

  function downloadEvidence(file) {
    const a = document.createElement("a");
    a.href = file.data;
    a.download = file.name;
    a.click();
  }

  // ---------------- LOCK SCREEN ----------------
  if (!unlocked) {
    return (
      <main className="p-10">
        <h1 className="text-2xl font-bold text-blue-400 mb-6">
          Secure Evidence Locker 🔐
        </h1>

        <input
          type="password"
          placeholder="Enter Password"
          className="bg-gray-800 text-white p-3 rounded-lg w-full"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={unlock}
          className="bg-green-600 px-5 py-2 rounded-lg mt-4"
        >
          Unlock
        </button>
      </main>
    );
  }

  // ---------------- AFTER UNLOCK ----------------
  return (
    <main className="p-10">
      <h1 className="text-2xl font-bold text-blue-400 mb-6">
        Saved Evidence
      </h1>

      {files.length === 0 ? (
        <p className="text-gray-300">
          No evidence saved yet. Upload from Upload Page.
        </p>
      ) : (
        files.map((file, index) => (
          <div key={index} className="bg-gray-800 p-4 rounded-lg mb-4">
            <p className="text-white mb-2">{file.name}</p>

            <div className="flex gap-3">
              <button
                onClick={() => window.open(file.data, "_blank")}
                className="bg-blue-500 px-4 py-2 rounded-lg"
              >
                View
              </button>

              <button
                onClick={() => downloadEvidence(file)}
                className="bg-green-500 px-4 py-2 rounded-lg"
              >
                Download
              </button>

              <button
                onClick={() => deleteEvidence(index)}
                className="bg-red-500 px-4 py-2 rounded-lg"
              >
                Delete
              </button>

              <button
                onClick={() =>
                  navigator.clipboard.writeText(file.data)
                }
                className="bg-yellow-500 px-4 py-2 rounded-lg"
              >
                Share Link
              </button>
            </div>
          </div>
        ))
      )}
    </main>
  );
}