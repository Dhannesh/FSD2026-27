import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";

import StudentForm from "../components/StudentForm";
import { getStudentById, updateStudent } from "../services/student.service";

function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const data = await getStudentById(id);
        setStudent(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setFetching(false);
      }
    };

    fetchStudent();
  }, [id]);

  const handleSubmit = async (studentData) => {
    try {
      setLoading(true);
      setError("");

      await updateStudent(id, studentData);

      navigate("/students");
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return <p className="p-8 text-center">Loading student...</p>;
  }

  if (!student) {
    return (
      <div>
        <p className="mb-4 text-red-500">{error || "Student not found"}</p>

        <Link to="/students" className="text-blue-600">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to="/students" className="text-sm text-blue-600">
        ← Back to Students
      </Link>

      <h1 className="my-5 text-2xl font-bold text-slate-800">Edit Student</h1>

      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        {error && (
          <p className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <StudentForm
          initialData={student}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default EditStudent;
