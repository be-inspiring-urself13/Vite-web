import { FaBook, FaReact, FaRocket} from "react-icons/fa"

const links = [{
    icon: <FaBook />,
    title: " Vite Documentation",
    href: "#",
},
{
    icon: <FaReact />,
    title: "React Guide",
    href: "#",
},
{
    icon: <FaRocket />,
    title: "Frontend Trends",
    href: "#"
}
]


function Aside() {
    return(
        <aside className="p-6 bg-gray-200 rounded shadow-md">
            <h2 className="mb-2">Related Links</h2>
            <ul className="space-y-2">
                {links.map((link, index) => {
                    return <li key={index}><a href="{link.href}" className="flex items-center gap-1 hover:underline text-blue-500">{link.icon} {link.title}</a></li>
                })}
            </ul>
        </aside>
    )    
}

export default Aside