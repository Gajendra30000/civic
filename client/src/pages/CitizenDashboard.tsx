import { useEffect, useState } from 'react';
import { useAppSelector } from '../store/hooks';
import axios from 'axios';
import { motion } from 'framer-motion';
import { User, MapPin, Phone, Award, ChevronRight, FileText, Heart, ShieldCheck } from 'lucide-react';
import { STATUS_COLORS } from '../lib/constants';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

const CitizenDashboard = () => {
    const { user } = useAppSelector((state) => state.auth);
    const [myIssues, setMyIssues] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('reports');

    useEffect(() => {
        const fetchMyIssues = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL} /issues/my - issues`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')} ` }
                });
                setMyIssues(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchMyIssues();
    }, []);

    return (
        <div className="pt-32 pb-20 px-6 bg-[#0a0a0a] min-h-screen font-inter text-white overflow-hidden relative">
            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                    {/* Profile Section */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-[#121212]/80 backdrop-blur-xl rounded-[2.5rem] border border-white/5 p-8 shadow-2xl flex flex-col items-center text-center"
                        >
                            <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-purple-500 to-blue-600 p-1 mb-6 shadow-xl shadow-purple-500/20">
                                <div className="w-full h-full bg-[#151515] rounded-[2.3rem] flex items-center justify-center text-white">
                                    <User size={48} />
                                </div>
                            </div>
                            <h2 className="text-2xl font-black text-white mb-1 uppercase tracking-tight">{user?.fullName}</h2>
                            <p className="text-purple-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-8">Active Citizen</p>

                            <div className="w-full space-y-4 text-left">
                                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 shadow-sm flex items-center justify-center text-purple-400 border border-white/5">
                                        <MapPin size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">District</p>
                                        <p className="font-bold text-gray-200">{user?.localArea || 'Not Set'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 shadow-sm flex items-center justify-center text-purple-400 border border-white/5">
                                        <Phone size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Phone</p>
                                        <p className="font-bold text-gray-200">{user?.phoneNumber || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full mt-10 bg-white text-black py-4 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-200 transition-colors shadow-lg">
                                Edit Profile
                            </button>
                        </motion.div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {/* Stats Hub */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                            {[
                                { label: 'Reports filed', value: myIssues.length, icon: FileText, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                                { label: 'Issues Resolved', value: myIssues.filter(i => i.status === 'Resolved').length, icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                                { label: 'Upvotes gained', value: myIssues.reduce((acc, i) => acc + i.upvotes, 0), icon: Heart, color: 'text-pink-400', bg: 'bg-pink-500/10' }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-[#121212]/80 backdrop-blur-xl p-6 rounded-[2rem] border border-white/5 shadow-lg flex items-center gap-6"
                                >
                                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner border border-white/5", stat.bg, stat.color)}>
                                        <stat.icon size={32} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-1">{stat.label}</p>
                                        <p className="text-3xl font-black text-white tracking-tight">{stat.value}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Tabs */}
                        <div className="bg-[#121212]/80 backdrop-blur-xl rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden min-h-[400px]">
                            <div className="flex border-b border-white/5">
                                {['reports', 'saved'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={cn(
                                            "flex-1 py-6 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative",
                                            activeTab === tab ? "text-purple-400 bg-purple-500/5" : "text-gray-500 hover:text-white"
                                        )}
                                    >
                                        {tab === 'reports' ? 'My Submissions' : 'Saved Issues'}
                                        {activeTab === tab && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500" />}
                                    </button>
                                ))}
                            </div>

                            <div className="p-8">
                                {loading ? (
                                    <div className="space-y-4 animate-pulse">
                                        {[1, 2, 3].map(i => <div key={i} className="h-24 bg-white/5 rounded-3xl" />)}
                                    </div>
                                ) : myIssues.length > 0 ? (
                                    <div className="space-y-4">
                                        {myIssues.map((issue) => (
                                            <Link
                                                key={issue._id}
                                                to={`/ issues / ${issue._id} `}
                                                className="flex items-center gap-6 p-4 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-purple-500/20 transition-all group"
                                            >
                                                <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-white/5">
                                                    <img src={issue.media[0] || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2069'} alt="" className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-purple-400">{issue.issueType}</span>
                                                        <div className="w-1 h-1 rounded-full bg-gray-600" />
                                                        <span className="text-[10px] font-bold text-gray-500">{format(new Date(issue.createdAt), 'MMM dd, yyyy')}</span>
                                                    </div>
                                                    <h4 className="font-black text-white uppercase text-sm tracking-tight group-hover:text-purple-300 transition-colors">{issue.title}</h4>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <div className="bg-white/5 px-4 py-2 rounded-xl flex items-center gap-2 border border-white/5">
                                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[issue.status] }} />
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{issue.status}</span>
                                                    </div>
                                                    <ChevronRight className="text-gray-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" size={20} />
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-20 text-center">
                                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-600">
                                            <FileText size={32} />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-2">No Reports Found</h3>
                                        <p className="text-gray-500 font-medium max-w-xs mx-auto mb-8">You haven't submitted any reports yet. Take action to improve your community.</p>
                                        <Link to="/report" className="px-8 py-3 bg-white text-black rounded-xl font-bold text-sm uppercase tracking-wider hover:bg-gray-200 transition-colors">File a Report</Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CitizenDashboard;
