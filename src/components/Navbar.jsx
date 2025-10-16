import { FaHome, FaInfoCircle, FaServicestack, FaEnvelope } from "react-icons/fa";


const navlist = [
    {
        name: "Home",
        icon: <FaHome />,
        href: "#"
    },
    {
        name: "About",
        icon: <FaInfoCircle />,
        href: "#"
    },
    {
        name: "Services",
        icon: <FaServicestack />,
        href: "#"
    },
    {
        name: "Contact",
        icon: <FaEnvelope />,
        href: "#"
    }
]

function Navbar() {

    return (

        <nav className="bg-gray-900 text-white p-4">
            <div className=" container flex items-center justify-between mx-auto" >
                <h1 className="text-2xl font-bold">🚀MyWebsite</h1>
                <ul className="flex items-center space-x-6">
                    {navlist.map((list, index) => {
                       return <li key={index}><a href={list.href} className="flex items-center gap-1 hover:text-blue-400">{list.icon} {list.name}</a></li>
                    })}
                </ul>
            </div>
        </nav>

    )
}

export default Navbar;