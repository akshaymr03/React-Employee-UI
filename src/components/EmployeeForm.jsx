import InputField from './InputField';

export default function EmployeeForm() {
  return (
    <div className="bg-white rounded shadow p-6 mb-6 px-4">
      <div className="bg-blue-100 px-5 py-2 font-semibold text-sm border-b flex items-center justify-between">
        <span>Employee Creation</span>
      </div>

      <div className="flex justify-between items-center border-b mt-4 px-4">
        <div className="flex space-x-6">
          <button className="text-blue-600 border-b-2 border-blue-600 font-medium py-2 px-1 text-sm">
            Employee Details
          </button>
          <button className="text-gray-500 py-2 px-1 text-sm hover:text-blue-600">
            Address
          </button>
          <button className="text-gray-500 py-2 px-1 text-sm hover:text-blue-600">
            Skill Set
          </button>
        </div>

        <button className="text-gray-500 hover:text-gray-700 px-2 py-1">
          ⋮
        </button>
      </div>


      <div className="flex flex-wrap gap-4 mt-6 px-4">
        <InputField label="Employee ID (Not yet created)" disabled />
        <div className="flex flex-col mb-4 w-full lg:w-1/5 md:w-1/3">
          <label className="text-sm text-gray-700 mb-1">Employee Type</label>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none">
            <option>Own</option>
          </select>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 px-4">
        <InputField label="First Name" required />
        <InputField label="Middle Name" />
        <InputField label="Last Name" required />
      </div>

      <h3 className="bg-blue-50 px-4 py-2 font-semibold text-sm border-b flex items-center justify-between">Personal Details</h3>
      <div className="flex flex-wrap gap-4 mt-2 px-4">
        <InputField label="Mobile Phone" />
        <InputField label="Home Phone" />
        <InputField label="Personal Email" type="email" />
        <div className="flex flex-col mb-4 w-full lg:w-1/5 md:w-1/3">
          <label className="text-sm text-gray-700 mb-1">Physically Handicapped</label>
          <select className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none">
            <option>Select</option>
            <option>Yes</option>
            <option>No</option>
          </select>
        </div>
      </div>

      <div className="bg-blue-50 px-4 py-2 font-semibold text-sm border-b flex items-center justify-between">
        <p className="text-xs text-gray-600 flex-1 text-left">
          <strong>Note:</strong> You acknowledge that you have read and understood our Privacy Policy,
          outlining how we collect, use, and protect your personal information.
        </p>

        <div className="flex gap-4 shrink-0">
          <button className="bg-red-100 text-red-600 border border-red-300 rounded px-4 py-2 text-sm hover:bg-red-200">
            Cancel
          </button>
          <button className="bg-green-500 text-white rounded px-4 py-2 text-sm hover:bg-green-600">
            Create Employee
          </button>
        </div>
      </div>

    </div>
  );
}

