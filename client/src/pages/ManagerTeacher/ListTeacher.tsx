import editIcon from '../../assets/icon/edit.png'
import trashIcon from '../../assets/icon/trash.png'

export function ListTeacher() {
  return (
    <div className="overflow-x-auto p-2">
      <table className="w-full border-collapse bg-white shadow-md rounded-sm overflow-hidden">
        <thead>
          <tr className="bg-gray-200 text-black text-left">
            <th className="p-2">Mã GV</th>
            <th className="p-2">Tên giảng viên</th>
            <th className="p-2">Ngày sinh</th>
            <th className="p-2">Thông tin liên lạc</th>
            <th className="p-2">Địa chỉ</th>
            <th className="p-2 text-center">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b hover:bg-gray-50">
            <td className="p-2">GV00111</td>
            <td className="p-2">Nguyễn Văn A</td>
            <td className="p-2">10/06/1990</td>
            <td className="p-2">087654321</td>
            <td className="p-2">Hà Nội, Việt Nam</td>
            <td className="p-2 text-center flex gap-2 justify-center">
                <button><img src={editIcon} alt="Edit"className='w-6'/></button> 
                <button><img src={trashIcon} alt="Delete" className='w-5'/></button> 
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
