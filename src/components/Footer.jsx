import React from "react";
const Footer =() =>{
    return(
        <footer className="bg-gray-900 text-white text-center py-6">
         <p className="cursor-pointer">🌎@2025 Mywebsite.All Rights Reserved</p>
         <div className="flex justify-center space-x-2 mt-4">
            <a href="#" className="text-blue-400 hover:underline">ⓕFacebook</a>
            <a href="#" className="text-blue-400 hover:underline">𝕏Twitter</a>
            <a href="#" className="text-blue-400 hover:underline">🅾Instagram</a>
         </div>
        </footer>
    )
}

export default Footer