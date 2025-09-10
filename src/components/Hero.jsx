import React from "react"

function Hero()
{
    return(
       <section className="bg-gray-100 text-center py-16 cursor-pointer">
        <img src="https://plus.unsplash.com/premium_photo-1685086785054-d047cdc0e525?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvZGluZ3xlbnwwfDB8MHx8fDA%3D" className="mx-auto w-80 rounded-lg shadow-lg" />
        <h2 className="text-3xl font-bold mt-4">Build Amazing UIs with React & Vite</h2>
        <p className="text-gray-600">Fast, Lightweight and modern froentend development </p>
        <button className="bg-blue-400 px-6 py-2 rounded-lg hover:bg-blue-700 transition text-white mt-2">🚀 Get Started</button>
       </section>
    )
}

export default Hero