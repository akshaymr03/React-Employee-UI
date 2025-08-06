import {
  FaEdit,
  FaTrash,
  FaPlus,
  FaDownload,
  FaUpload,
  FaFilter,
  FaSearch
} from "react-icons/fa";

export default function EmployeeTable() {
  return (
    <div className="p-4 bg-white shadow-sm rounded-md">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-2 mb-4">
        <h2 className="font-semibold text-sm text-gray-700">Added Employee Details</h2>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
              <FaSearch size={14} />
            </span>
            <input
              type="text"
              placeholder="Search By"
              className="border rounded pl-8 pr-4 py-1 text-sm outline-none"
            />
          </div>

          <button className="p-2 hover:bg-gray-100 rounded">
            <FaFilter size={16} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded">
            <FaPlus size={16} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded">
            <FaDownload size={16} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded">
            <FaUpload size={16} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded">
            <FaTrash size={16} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded text-lg">
            ⋮
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-[600px] w-full text-sm border border-gray-200">
          <thead className="bg-blue-50 text-left">
            <tr>
              <th className="px-3 py-2 border-r">
                <input type="checkbox" />
              </th>
              <th className="px-3 py-2 border-r">No</th>
              <th className="px-3 py-2 border-r">
                Employee Type <span className="inline-block text-blue-500">🔍</span>
              </th>
              <th className="px-3 py-2 border-r">
                First Name <span className="inline-block text-blue-500">🔍</span>
              </th>
              <th className="px-3 py-2 border-r">
                Last Name <span className="inline-block text-blue-500">🔍</span>
              </th>
              <th className="px-3 py-2">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="px-3 py-2 border-r">
                <input type="checkbox" />
              </td>
              <td className="px-3 py-2 border-r">01</td>
              <td className="px-3 py-2 border-r">XXXX</td>
              <td className="px-3 py-2 border-r">XXXXX</td>
              <td className="px-3 py-2 border-r">XXXXX</td>
              <td className="px-3 py-2 border-r">
                <div className="flex space-x-2">
                  <button>
                    <FaEdit size={16} />
                  </button>
                  <button>
                    <FaTrash size={16} />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
