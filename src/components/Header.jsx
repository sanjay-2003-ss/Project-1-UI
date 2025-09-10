import React from "react"

const Header = () =>
{
    return(
       <header className="h-96 bg-cover bg-center flex items-center justify-center text-black cursor-pointer"
       style={{backgroundImage:"url(' https://plus.unsplash.com/premium_photo-1664304160128-ca5a08ac46ce?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzgyfHx0ZWNofGVufDB8MHwwfHx8MA%3D%3D')" }}>
            <h1 className="text-4xl font-bold bg-black/15 rounded-lg backdrop-blur-sm p-4 cursor-pointer">🚀Welcome To My Website</h1>
       </header>
    )
}

export default Header
   