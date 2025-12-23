export default function Home() {
  return (
    <main className="p-10">
      <div className="bg-gray-900 p-6 rounded-xl border border-gray-700">
        <h2 className="text-xl font-semibold text-blue-400 mb-2">
          Download & Share
        </h2>

        <p className="text-gray-400">
          Download evidence to show parents, school authority or police.
        </p>
      </div>

      <button className="mt-10 bg-red-500 hover:bg-red-700 px-6 py-3 rounded-lg text-lg">
        Upload Evidence
      </button>
    </main>
  );
}