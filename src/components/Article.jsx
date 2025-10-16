function Article() {
    return (
        <article className="container mx-auto p-6 ">
            <h2 className="text-2xl font-bold">📰Latest News</h2>
            <div className="flex shadow-lg bg-white p-4">
                <img className="rounded-lg" src="https://tse1.mm.bing.net/th/id/OIP.G18_CzK0wvLvX151D7AiPQHaEe?pid=Api&P=0&h=180" alt="news" />
                <div className="ml-4">
                    <h2 className="text-3xl font-semibold "> 🚀Vite is Revolutionizing Frontend</h2>
                    <p className="text-gray-600 mt-2">Vite is a next-gen frontend tool that delivers fast development.</p>
                </div>
            </div>
        </article>
    )
}

export default Article