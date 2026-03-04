// Part 2: IdCard Component - Presentational component that visually represents a single ID card
// Part 3: Receives and displays props (id, name, role, department, avatar)
export default function IdCard({ id, name, role, department, avatar }) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow hover:shadow-lg transition-transform transform hover:scale-105 w-full max-w-sm mx-auto">
      {/* header text similar to screenshot */}
      <div className="bg-gray-900 text-white py-2 px-4 rounded-t-lg">
        <span className="text-sm font-semibold">SHECAN CODE ID</span>
      </div>
      <div className="flex p-6">
        <div className="flex-shrink-0">
          <img
            src={avatar}
            alt={name}
            className="w-20 h-20 rounded-lg object-cover bg-gray-100"
          />
        </div>
        <div className="ml-4 flex-1">
          <h2 className="text-lg font-bold text-gray-800">{name}</h2>
          <p className="text-sm text-gray-500">{role}</p>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold uppercase">ID Number:</span>
              <span className="text-gray-900 font-mono font-bold">{id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-700 font-semibold uppercase">Department:</span>
              <span className="text-gray-900">{department}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

