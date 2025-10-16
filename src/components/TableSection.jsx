import { use } from "react"

const tableheading = [
    {
        colname: "Avatar",
        icon: "👤",
    },
    {
        colname: "Name",
        icon: "⛔",
    },
    {
        colname: "Status",
        icon: "✅",
    },
]

const tabledata = [{
    icon: "👤",
    name: "Alice",
    status: "Active",
},

{
    icon: "👤",
    name: "Bob",
    status: "Inactive",
}
]

function TableSection() {
    return (
        <div className="container mx-auto p-6 ">
            <h2 className="text-2xl font-bold mb-4">User Data</h2>
            <table className="min-w-full border border-collapse">
                <thead>
                    <tr>
                        {tableheading.map((item) => {
                            return <th className="border border-gray-500 bg-gray-200 px-4 py-2" key={item.colname}>{item.icon} {item.colname} </th>
                        })}
                    </tr>
                </thead>
                <tbody>

                    {tabledata.map((user, index) => {
                        return <tr key={index}>

                            <td className="border border-gray-500 px-4 py-2">{user.icon}</td>
                            <td className="border border-gray-500 px-4 py-2">{user.name}</td>
                            <td className={`border border-gray-500 px-4 py-2 ${user.status === "Active" ? `text-green-500` : `text-red-500`}`}>{user.status}</td>
                        </tr>
                    })}

                </tbody>
            </table>
        </div>
    )
}

export default TableSection