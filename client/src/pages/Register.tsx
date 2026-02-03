import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Eye, EyeOff, Check, Github, Facebook, Chrome, MapPin, X, Key, Building } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { LeafletMap } from '../components/LeafletMap';
import { toast } from 'sonner';

const Register = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showMap, setShowMap] = useState(false);

    // Form State
    const [form, setForm] = useState({
        fullName: '',
        email: '',
        password: '',
        phoneNumber: '',
        localArea: '',
        role: 'citizen',
        adminSecret: '',
        department: ''
    });

    const handleLocationSelect = async (lat: number, lng: number) => {
        try {
            // Simple reverse geocoding to get district/city
            const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
            const data = await response.json();
            const district = data.address.state_district || data.address.city || data.address.town || data.address.village || 'Unknown Location';
            setForm({ ...form, localArea: district });
            toast.success(`Location set to ${district}`);
            setShowMap(false);
        } catch (error) {
            console.error("Error fetching location name:", error);
            setForm({ ...form, localArea: `${lat.toFixed(4)}, ${lng.toFixed(4)}` }); // Fallback
            toast.info('Could not fetch location name, using coordinates.');
            setShowMap(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/users/register`, form);
            toast.success('Registration successful! Please login.');
            navigate('/login');
        } catch (err: any) {
            console.error("Registration Error:", err);
            const errorMessage = err.response?.data?.message || 'Registration failed. Please try again.';
            toast.error(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 md:p-8 font-inter overflow-hidden relative text-white">

            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none translate-y-1/2 -translate-x-1/2" />

            <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Side - Hero Text */}
                <div className="hidden lg:block space-y-8 pl-12 order-2 lg:order-1">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-7xl font-black tracking-tighter leading-tight"
                    >
                        Join The<br />
                        Movement <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">.!</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="flex items-center gap-4"
                    >
                        <div className="h-px bg-white/20 w-32" />
                        <p className="text-gray-400">Be a part of the change.</p>
                    </motion.div>
                </div>

                {/* Right Side - Register Card */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md mx-auto order-1 lg:order-2"
                >
                    <Card className="bg-[#121212]/80 backdrop-blur-xl border-white/5 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
                        {/* Inner Gradient Border Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                        <div className="relative z-10">
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-white mb-2">Sign Up</h2>
                                <p className="text-gray-400">Create your account to get started.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Role Toggle */}
                                <div className="grid grid-cols-2 p-1 bg-[#1a1a1a] rounded-xl border border-white/10 mb-6">
                                    <button
                                        type="button"
                                        onClick={() => setForm({ ...form, role: 'citizen' })}
                                        className={`py-2 rounded-lg text-sm font-bold transition-all ${form.role === 'citizen' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Citizen
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setForm({ ...form, role: 'admin' })}
                                        className={`py-2 rounded-lg text-sm font-bold transition-all ${form.role === 'admin' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Admin
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <Input
                                            type="text"
                                            placeholder="Full Name"
                                            value={form.fullName}
                                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                                            className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Input
                                            type="email"
                                            placeholder="Email Address"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4"
                                            required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <Input
                                            type="tel"
                                            placeholder="Phone Number"
                                            value={form.phoneNumber}
                                            onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                                            className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4"
                                        />
                                    </div>

                                    {/* Password */}
                                    <div className="space-y-2 relative">
                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Password"
                                            value={form.password}
                                            onChange={(e) => setForm({ ...form, password: e.target.value })}
                                            className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4 pr-12"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </div>

                                    {/* Conditional Fields */}
                                    {form.role === 'citizen' ? (
                                        <div className="space-y-2 relative">
                                            <Input
                                                type="text"
                                                placeholder="Home District (Type or Select on Map)"
                                                value={form.localArea}
                                                onChange={(e) => setForm({ ...form, localArea: e.target.value })}
                                                className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4 pr-12"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowMap(true)}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 bg-purple-600 p-1.5 rounded-lg text-white hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/20"
                                                title="Pick from Map"
                                            >
                                                <MapPin size={16} />
                                            </button>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="space-y-2 relative">
                                                <select
                                                    value={form.department}
                                                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                                                    className="h-12 w-full bg-[#1a1a1a] border-white/10 rounded-xl text-white focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4 pl-12 appearance-none cursor-pointer"
                                                    required
                                                >
                                                    <option value="" disabled className="text-gray-500">Select Department</option>
                                                    <option value="Roads & Transport">Roads & Transport</option>
                                                    <option value="Sanitation">Sanitation</option>
                                                    <option value="Water Works">Water Works</option>
                                                    <option value="Police/Safety">Police/Safety</option>
                                                </select>
                                                <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                            </div>
                                            <div className="space-y-2 relative">
                                                <Input
                                                    type="password"
                                                    placeholder="Admin Secret Code"
                                                    value={form.adminSecret}
                                                    onChange={(e) => setForm({ ...form, adminSecret: e.target.value })}
                                                    className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4 pl-12"
                                                    required
                                                />
                                                <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                            </div>
                                        </>
                                    )}
                                </div>

                                <div className="flex items-center gap-2 pt-2">
                                    <div className="relative flex items-center">
                                        <input type="checkbox" id="terms" className="peer w-4 h-4 appearance-none border border-white/20 rounded bg-[#1a1a1a] checked:bg-purple-500 checked:border-purple-500 transition-colors cursor-pointer" required />
                                        <Check size={12} className="absolute inset-0 m-auto text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                                    </div>
                                    <Label htmlFor="terms" className="text-gray-400 text-xs cursor-pointer hover:text-white transition-colors">I agree to the Terms & Conditions</Label>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-12 bg-gradient-to-r from-[#4f46e5] to-[#9333ea] hover:from-[#4338ca] hover:to-[#7e22ce] text-white font-bold rounded-xl shadow-lg shadow-purple-500/20 transition-all transform hover:scale-[1.02] mt-4"
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : "Register"}
                                </Button>
                            </form>

                            <div className="my-6 flex items-center gap-4">
                                <div className="h-px bg-white/10 flex-1" />
                                <span className="text-gray-600 text-xs uppercase tracking-widest">Or</span>
                                <div className="h-px bg-white/10 flex-1" />
                            </div>

                            <div className="flex justify-center gap-6">
                                {[
                                    { icon: Chrome, color: "hover:text-red-500" },
                                    { icon: Facebook, color: "hover:text-blue-500" },
                                    { icon: Github, color: "hover:text-white" }
                                ].map((Item, i) => (
                                    <button key={i} className={`p-3 bg-[#1a1a1a] rounded-full text-gray-400 ${Item.color} transition-all border border-white/5 hover:border-white/20 hover:bg-[#252525]`}>
                                        <Item.icon size={20} />
                                    </button>
                                ))}
                            </div>

                            <div className="mt-6 text-center">
                                <p className="text-gray-500 text-sm">
                                    Already have an account ? <Link to="/login" className="text-white font-bold hover:underline">Login</Link>
                                </p>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>

            {/* Map Modal */}
            <AnimatePresence>
                {showMap && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="bg-white rounded-3xl w-full max-w-3xl h-[80vh] overflow-hidden relative shadow-2xl"
                        >
                            <button
                                onClick={() => setShowMap(false)}
                                className="absolute top-4 right-4 z-[9999] bg-white text-slate-900 p-2 rounded-full shadow-lg hover:bg-slate-100 transition-colors"
                            >
                                <X size={24} />
                            </button>
                            <div className="h-full">
                                <LeafletMap onLocationSelect={handleLocationSelect} />
                            </div>
                            <div className="absolute bottom-6 left-6 right-6 z-[9998] bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-lg border border-slate-100">
                                <p className="text-slate-600 font-bold text-center">Click on the map to select your district/location</p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Register;

