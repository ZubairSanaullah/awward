export default function FontTest() {
  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-4xl font-bold mb-6 text-blue-300">🎨 Font Preview Test</h1>

      <p className="font-robert text-2xl text-blue-100">
        This is Robert Regular — “Enter the metaverse of the future”
      </p>

      <p className="font-robert-medium text-2xl text-green-200">
        This is Robert Medium — “Unleash your creativity”
      </p>

      <p className="font-general text-2xl text-yellow-300">
        This is General Font — “The future is open-source”
      </p>

      <p className="font-circular text-2xl text-pink-300">
        This is Circular Web — “Bold, modern, and circular”
      </p>

      <p className="font-zentry text-3xl text-purple-300 uppercase">
        This is Zentry — “Welcome to the metaverse”
      </p>

      <p className="text-lg text-gray-400 mt-10">
        If these lines look different from each other, all fonts are loaded correctly ✅
      </p>
    </div>
  );
}
