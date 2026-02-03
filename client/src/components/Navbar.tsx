import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import type { RootState } from '../store';
import { logout } from '../store/authSlice';
import { ShieldCheck, User, LogOut, Menu, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';

import { setCity } from '../store/citySlice'; // Import action

const Navbar = () => {
    const { isAuthenticated, user } = useAppSelector((state: RootState) => state.auth);
    const { currentCity } = useAppSelector((state: RootState) => state.city); // Select city
    const dispatch = useAppDispatch();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    // Initialize city from user profile if available, on mount only
    useEffect(() => {
        if (user?.localArea && currentCity === 'Ranchi') {
            dispatch(setCity(user.localArea));
        }
    }, [user, dispatch]);



    const handleSearch = () => {
        // Optional: Trigger specific search/navigation on Enter
    };

    return (
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50">
            <div className="bg-[#121212]/80 backdrop-blur-2xl border border-white/10 shadow-2xl rounded-full px-6 py-3 flex items-center justify-between font-inter">

                {/* Logo & Search Section */}
                <div className="flex items-center gap-8">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                            <ShieldCheck size={20} />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white hidden sm:inline-block">
                            Civic<span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Sense</span>
                        </span>
                    </Link>

                    <div className="hidden lg:flex items-center relative">
                        <Search className="absolute left-3 text-gray-400" size={16} />
                        <Input
                            value={currentCity}
                            onChange={(e) => dispatch(setCity(e.target.value))}
                            onKeyDown={handleSearch}
                            className="h-10 w-64 rounded-full bg-white/5 border-white/10 pl-10 text-white placeholder:text-gray-500 hover:bg-white/10 focus-visible:ring-purple-500 focus-visible:border-purple-500 transition-all font-medium"
                            placeholder="Find your city..."
                        />
                    </div>
                </div>

                {/* Navigation Links */}
                <div className="hidden md:flex items-center gap-1">
                    <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-full px-4 text-sm font-medium transition-colors">
                        <Link to="/">Home</Link>
                    </Button>
                    <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-full px-4 text-sm font-medium transition-colors">
                        <Link to="/issues">Explorer</Link>
                    </Button>
                    <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-full px-4 text-sm font-medium transition-colors">
                        <Link to="/education">Hub</Link>
                    </Button>
                    <Button variant="ghost" asChild className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 rounded-full px-4 text-sm font-medium transition-colors flex items-center gap-2">
                        <Link to="/alerts">
                            Alerts
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
                            </span>
                        </Link>
                    </Button>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-4">

                    {isAuthenticated ? (
                        <div className="flex items-center gap-2">
                            <Button variant="ghost" asChild className="hidden sm:flex rounded-full pl-2 pr-4 gap-3 border border-white/10 hover:bg-white/5 hover:text-white h-10 text-gray-300">
                                <Link to={user?.role === 'admin' ? '/admin' : '/citizen'}>
                                    <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white text-xs">
                                        <User size={12} />
                                    </div>
                                    <span className="text-sm font-bold">{user?.fullName.split(' ')[0]}</span>
                                </Link>
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => dispatch(logout())}
                                className="text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-full w-10 h-10 transition-colors"
                            >
                                <LogOut size={18} />
                            </Button>
                        </div>
                    ) : (
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="text-sm font-bold text-gray-300 hover:text-white transition-colors hidden sm:block">
                                Sign In
                            </Link>
                            <Button asChild className="rounded-full bg-white text-black hover:bg-gray-200 font-bold px-6 shadow-lg shadow-white/10 transition-transform hover:scale-105 active:scale-95">
                                <Link to="/register">Join Now</Link>
                            </Button>
                        </div>
                    )}

                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden text-white hover:bg-white/10 rounded-full"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <Menu size={24} />
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-full right-0 mt-2 w-64 bg-[#121212]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden">
                    <div className="flex flex-col gap-1">
                        <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-xl px-4 py-2 text-sm font-medium transition-colors justify-start">
                            <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
                        </Button>
                        <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-xl px-4 py-2 text-sm font-medium transition-colors justify-start">
                            <Link to="/issues" onClick={() => setMobileMenuOpen(false)}>Explorer</Link>
                        </Button>
                        <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-xl px-4 py-2 text-sm font-medium transition-colors justify-start">
                            <Link to="/education" onClick={() => setMobileMenuOpen(false)}>Hub</Link>
                        </Button>
                        <Button variant="ghost" asChild className="text-amber-500 hover:text-amber-400 hover:bg-amber-500/10 rounded-xl px-4 py-2 text-sm font-medium transition-colors justify-start">
                            <Link to="/alerts" onClick={() => setMobileMenuOpen(false)}>Alerts</Link>
                        </Button>

                        <div className="h-px bg-white/10 my-1" />

                        {isAuthenticated ? (
                            <>
                                <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-xl px-4 py-2 text-sm font-medium transition-colors justify-start">
                                    <Link to={(user?.role === 'admin' || user?.role === 'superadmin') ? '/admin' : '/citizen'} onClick={() => setMobileMenuOpen(false)}>
                                        Dashboard
                                    </Link>
                                </Button>
                                <Button
                                    variant="ghost"
                                    onClick={() => { dispatch(logout()); setMobileMenuOpen(false); }}
                                    className="text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl px-4 py-2 text-sm font-medium transition-colors justify-start"
                                >
                                    <LogOut size={16} className="mr-2" />
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button variant="ghost" asChild className="text-gray-300 hover:text-white hover:bg-white/5 rounded-xl px-4 py-2 text-sm font-medium transition-colors justify-start">
                                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                                </Button>
                                <Button asChild className="rounded-xl bg-white text-black hover:bg-gray-200 font-bold px-4 py-2 text-sm justify-center mt-2">
                                    <Link to="/register" onClick={() => setMobileMenuOpen(false)}>Join Now</Link>
                                </Button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
