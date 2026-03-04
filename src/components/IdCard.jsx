export default function IdCard({ id, name, role, department, avatar }) {
  return (
    <div className="bg-white rounded-lg border-2 border-gray-300 shadow-lg overflow-hidden w-full max-w-sm">
      {/* Card Header with Blue Background */}
      <div className="bg-blue-600 h-12"></div>

      {/* Card Content */}
      <div className="p-6">
        {/* Avatar and Text Info */}
        <div className="flex items-center gap-4 mb-4">
          {/* Avatar Image */}
          <img
            src={avatar}
            alt={name}
            className="w-20 h-20 rounded-full object-cover border-2 border-blue-600"
          />

          {/* Basic Info */}
          <div className="flex-1">
            <h2 className="text-lg font-bold text-gray-800">{name}</h2>
            <p className="text-sm text-gray-600">{role}</p>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-4 border-gray-300" />

        {/* ID and Department Info */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-600">ID Number:</span>
            <span className="text-sm text-gray-800 font-mono">{id}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-600">Department:</span>
            <span className="text-sm text-gray-800">{department}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

