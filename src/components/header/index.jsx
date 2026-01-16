export function Header() {
    return <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4 md:py-6">

                {/* Logo */}
                <div className="flex-shrink-0">
                    <a href="#home" className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent hover:from-gray-800 hover:to-gray-600 transition-all">
                        BR Architects
                    </a>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <a href="#home" className="text-lg font-medium text-gray-700 hover:text-gray-900 px-3 py-2 transition-colors border-b-2 border-transparent hover:border-black">
                        Home
                    </a>
                    <a href="#projects" className="text-lg font-medium text-gray-700 hover:text-gray-900 px-3 py-2 transition-colors border-b-2 border-transparent hover:border-black">
                        Projects
                    </a>
                    <a href="#about" className="text-lg font-medium text-gray-700 hover:text-gray-900 px-3 py-2 transition-colors border-b-2 border-transparent hover:border-black">
                        About
                    </a>
                    <a href="#contact" className="text-lg font-medium text-gray-700 hover:text-gray-900 px-3 py-2 transition-colors border-b-2 border-transparent hover:border-black">
                        Contact
                    </a>
                </div>

                {/* Mobile menu button */}
                <div className="md:hidden">
                    <button className="p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    </header>

}