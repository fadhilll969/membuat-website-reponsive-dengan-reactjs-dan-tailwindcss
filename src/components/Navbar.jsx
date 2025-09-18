
const Navbar = () => {
    return (
        <div className="navbar fixed w-full transition-all py-4">
            <div className="container mx-auto px-4 ">
                <div className="navbar-box flex items-center justify-between">
                    <div className="logo"></div>
                    <h1 className="text-2xl font-bold">Ngoding.</h1>
                    <ul className="flex lg:gap-12  gap-8 fixed left-0 top-1/2 -translate-y-1/2 flex-col px-8 py-6 rounded shadow-lg shadow-slate-300">
                        <li>
                            <a href="#" className="font-medium opacity-75">Beranda</a>
                        </li>
                        <li>
                            <a href="#" className="font-medium opacity-75">Tentang Kami</a>
                        </li>
                        <li>
                            <a href="#" className="font-medium opacity-75">Layanan</a>
                        </li>
                        <li>
                            <a href="#" className="font-medium opacity-75">Proyek</a>
                        </li>
                    </ul>
                    <div className="social"></div>
                    <a href="#" className="bg-sky-400 px-5 py-2 rounded-full text-white font-bold hover:bg-sky-500 transition-all">Social Media</a>
                </div>
            </div>
        </div>
    )
};

export default Navbar;
