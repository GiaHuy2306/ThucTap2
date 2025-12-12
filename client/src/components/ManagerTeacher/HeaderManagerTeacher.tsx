export default function HeaderManagerTeacher() {
  return (
    <div className="flex items-center justify-between px-6 py-4 border-b">
      <div>
        <h1 className="text-2xl font-bold">Teachers</h1>
        <p className="text-sm text-gray-500">Manager your teachers</p>
      </div>

      <div className="flex items-center gap-5">
        <button className="bg-blue-500 text-white px-4 py-1 rounded-md">Add Teacher</button>
      </div>
    </div>
  );
}
