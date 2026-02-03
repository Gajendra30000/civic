import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '../store/hooks';
import { setCredentials as setCredentialsAction } from '../store/authSlice';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Loader2, Eye, EyeOff, Check, Github, Facebook, Chrome, Key } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { toast } from 'sonner';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState<'citizen' | 'admin'>('citizen');
    const [adminCode, setAdminCode] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/users/login`, {
                email,
                password
            });

            dispatch(setCredentialsAction({
                user: res.data.data.user,
                token: res.data.data.accessToken
            }));

            toast.success(`Welcome back, ${res.data.data.user.fullName}!`);

            if (res.data.data.user.role === 'admin') {
                navigate('/admin');
            } else {
                navigate('/citizen');
            }
        } catch (err: any) {
            console.error("Login Error:", err);
            // Improve error message readability
            const errorMessage = err.response?.data?.message || 'Invalid email or password. Please try again.';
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
                <div className="hidden lg:block space-y-8 pl-12">
                    <motion.h1
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-7xl font-black tracking-tighter leading-tight"
                    >
                        Welcome<br />
                        Back <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">.!</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="flex items-center gap-4"
                    >
                        <div className="h-px bg-white/20 w-32" />
                        <span className="border border-white/20 px-6 py-2 rounded-full text-sm font-medium text-white/80 cursor-default">
                            Empowering Citizens
                        </span>
                    </motion.div>
                </div>

                {/* Right Side - Login Card */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="w-full max-w-md mx-auto"
                >
                    <Card className="bg-[#121212]/80 backdrop-blur-xl border-white/5 p-8 rounded-[2rem] shadow-2xl relative overflow-hidden">
                        {/* Inner Gradient Border Effect (Optional visual) */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                        <div className="relative z-10">
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-white mb-2">Login</h2>
                                <p className="text-gray-400">Glad you're back!</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Role Toggle */}
                                <div className="grid grid-cols-2 p-1 bg-[#1a1a1a] rounded-xl border border-white/10 mb-2">
                                    <button
                                        type="button"
                                        onClick={() => setRole('citizen')}
                                        className={`py-2 rounded-lg text-sm font-bold transition-all ${role === 'citizen' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Citizen
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRole('admin')}
                                        className={`py-2 rounded-lg text-sm font-bold transition-all ${role === 'admin' ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/20' : 'text-gray-400 hover:text-white'}`}
                                    >
                                        Admin
                                    </button>
                                </div>

                                <div className="space-y-2">
                                    <Input
                                        type="email"
                                        placeholder="Username"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="h-14 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4"
                                    />
                                </div>
                                <div className="space-y-2 relative">
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="h-14 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4 pr-12"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>

                                {role === 'admin' && (
                                    <div className="space-y-2 relative">
                                        <Input
                                            type="password"
                                            placeholder="Admin Code (Optional)"
                                            value={adminCode}
                                            onChange={(e) => setAdminCode(e.target.value)}
                                            className="h-14 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4 pl-12"
                                        />
                                        <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    </div>
                                )}

                                <div className="flex items-center gap-2">
                                    <div className="flex items-center gap-2">
                                        <div className="relative flex items-center">
                                            <input type="checkbox" id="remember" className="peer w-4 h-4 appearance-none border border-white/20 rounded bg-[#1a1a1a] checked:bg-purple-500 checked:border-purple-500 transition-colors cursor-pointer" />
                                            <Check size={12} className="absolute inset-0 m-auto text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                                        </div>
                                        <Label htmlFor="remember" className="text-gray-400 text-sm cursor-pointer hover:text-gray-200 transition-colors">Remember me</Label>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full h-12 bg-gradient-to-r from-[#4f46e5] to-[#9333ea] hover:from-[#4338ca] hover:to-[#7e22ce] text-white font-bold rounded-xl shadow-lg shadow-purple-500/20 transition-all transform hover:scale-[1.02]"
                                >
                                    {loading ? <Loader2 className="animate-spin" /> : "Login"}
                                </Button>

                                <div className="text-center">
                                    <Link to="/forgot-password" className="text-sm text-gray-500 hover:text-white transition-colors">Forgot password ?</Link>
                                </div>
                            </form>

                            <div className="my-8 flex items-center gap-4">
                                <div className="h-px bg-white/10 flex-1" />
                                <span className="text-gray-600 text-xs uppercase tracking-widest">Or</span>
                                <div className="h-px bg-white/10 flex-1" />
                            </div>

                            <div className="flex justify-center gap-6">
                                {[
                                    { icon: Chrome, color: "hover:text-red-500" }, // Google placeholder
                                    { icon: Facebook, color: "hover:text-blue-500" },
                                    { icon: Github, color: "hover:text-white" }
                                ].map((Item, i) => (
                                    <button key={i} className={`p-3 bg-[#1a1a1a] rounded-full text-gray-400 ${Item.color} transition-all border border-white/5 hover:border-white/20 hover:bg-[#252525]`}>
                                        <Item.icon size={20} />
                                    </button>
                                ))}
                            </div>

                            <div className="mt-8 text-center space-y-4">
                                <p className="text-gray-500 text-sm">
                                    Don't have an account ? <Link to="/register" className="text-white font-bold hover:underline">Signup</Link>
                                </p>

                                <div className="flex justify-center gap-6 text-[10px] text-gray-600 uppercase tracking-wider font-bold">
                                    <Link to="#" className="hover:text-gray-400">Terms & Conditions</Link>
                                    <Link to="#" className="hover:text-gray-400">Support</Link>
                                    <Link to="#" className="hover:text-gray-400">Customer Care</Link>
                                </div>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default Login;

