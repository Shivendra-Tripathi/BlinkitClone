export default function SimpleCard({
  productName,
  price,
  imageUrl,
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      
      <img
        src={imageUrl}
        alt={productName}
        className="w-full h-32 object-contain mb-3"
      />

      <h3 className="text-sm font-semibold text-gray-900 mb-3">
        {productName}
      </h3>

      <div className="flex items-center justify-between">
        <span className="font-bold text-gray-800">
          ₹{price}
        </span>

        <button className="px-4 py-1.5 text-sm font-semibold text-green-600 border border-green-600 rounded-lg hover:bg-green-50">
          ADD
        </button>
      </div>
    </div>
  );
}