import React from "react"

const Article = () =>
{
    return(
      <article className="container mx-auto p-6 cursor-pointer">
        <h2 className="text-2xl font-bold cursor-pointer">📰Latest News</h2>
        <div className="flex shadow-2xl bg-white p-4 rounded-lg">
            <img className="rounded-lg w-96" src="https://plus.unsplash.com/premium_photo-1707080369554-359143c6aa0b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bmV3cyUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D" alt="" />
            <div className="ml-4">
                <h3 className="text-xl font-semibold">🚀Vite is Revolutionizing Froentend</h3>
                <p className="text-gray-600 mt-2">Vite ios a next-gen froentend tool that delivers fast development</p>
            </div>
        </div>
      </article>
    )
}

export default Article