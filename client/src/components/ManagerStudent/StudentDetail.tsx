export default function StudentDetail() {
  const student = {
    id: "SV00123",
    name: "Trần Văn B",
    dob: "23/06/2006",
    class: "CNTT2",
    address: "Hà Nội, Việt Nam",
    phone: "012345678",
    email: "tranvanb@gmail.com",
    avatar:
      "https://i.pinimg.com/736x/8e/b2/41/8eb241f7bb5f002abbd23ed7ac740e17.jpg",
    guardian: "Trần Văn A (Bố)",
  };

  return (
    <div className="p-8 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Student Detail</h1>
          <p className="text-gray-500">More information about the student</p>
        </div>

        <a
          href="/students"
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-gray-700"
        >
          ← Back to List
        </a>
      </div>

      {/* Main Card */}
      <div className="bg-white shadow-lg rounded-xl p-6">
        {/* Avatar + Basic Info */}
        <div className="flex gap-8 items-center mb-8">
          <img
            src={student.avatar}
            alt="avatar"
            className="w-32 h-32 rounded-full shadow-md object-cover"
          />

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {student.name}
            </h2>
            <p className="text-gray-500">Student ID: {student.id}</p>

            <span className="inline-block mt-3 bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
              {student.class}
            </span>
          </div>
        </div>

        {/* Grid information section */}
        <div className="grid grid-cols-2 gap-6">
          {/* Card */}
          <div className="bg-gray-50 p-5 rounded-xl border">
            <p className="text-sm text-gray-500">Ngày sinh</p>
            <p className="text-lg font-semibold text-gray-700">{student.dob}</p>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl border">
            <p className="text-sm text-gray-500">Email</p>
            <p className="text-lg font-semibold text-gray-700">{student.email}</p>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl border">
            <p className="text-sm text-gray-500">Số điện thoại</p>
            <p className="text-lg font-semibold text-gray-700">{student.phone}</p>
          </div>

          <div className="bg-gray-50 p-5 rounded-xl border">
            <p className="text-sm text-gray-500">Người giám hộ</p>
            <p className="text-lg font-semibold text-gray-700">
              {student.guardian}
            </p>
          </div>

          <div className="col-span-2 bg-gray-50 p-5 rounded-xl border">
            <p className="text-sm text-gray-500">Địa chỉ</p>
            <p className="text-lg font-semibold text-gray-700">
              {student.address}
            </p>
          </div>
        </div>
      </div>

      {/* Enrolled Classes */}
      <div className="mt-10">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Enrolled Classes</h2>

        <div className="grid grid-cols-3 gap-5">
          <div className="bg-white p-5 rounded-xl shadow border hover:shadow-md transition">
            <h3 className="font-semibold text-gray-800">Web Programming</h3>
            <p className="text-gray-500 text-sm">Thứ 2 – Thứ 4</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow border hover:shadow-md transition">
            <h3 className="font-semibold text-gray-800">Database Systems</h3>
            <p className="text-gray-500 text-sm">Thứ 3 – Thứ 6</p>
          </div>

          <div className="bg-white p-5 rounded-xl shadow border hover:shadow-md transition">
            <h3 className="font-semibold text-gray-800">English B1</h3>
            <p className="text-gray-500 text-sm">Thứ 5 – Thứ 7</p>
          </div>
        </div>
      </div>
    </div>
  );
}
