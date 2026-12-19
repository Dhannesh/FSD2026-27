import { useState } from "react";

function StudentForm({ initialData, onSubmit, loading }) {
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    email: initialData?.email || "",
    rollNumber: initialData?.rollNumber || "",
    branch: initialData?.branch || "CSE",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="font-medium text-slate-700">Student Name</label>

        <input
          className={inputClass}
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter student name"
          required
        />
      </div>

      <div>
        <label className="font-medium text-slate-700">Email Address</label>

        <input
          className={inputClass}
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />
      </div>

      <div>
        <label className="font-medium text-slate-700">Roll Number</label>

        <input
          className={inputClass}
          type="text"
          name="rollNumber"
          value={formData.rollNumber}
          onChange={handleChange}
          placeholder="Enter roll number"
          required
        />
      </div>

      <div>
        <label className="font-medium text-slate-700">Branch</label>

        <select
          className={inputClass}
          name="branch"
          value={formData.branch}
          onChange={handleChange}
        >
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {loading ? "Saving..." : initialData ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;
