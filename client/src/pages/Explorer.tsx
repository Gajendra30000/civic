import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { setIssues, setLoading, setError } from '../store/issueSlice';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Heart, Bookmark, MapPin, Clock } from 'lucide-react';
import { STATUS_COLORS } from '../lib/constants';
import { cn } from '../lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { Link } from 'react-router-dom';

const Explorer = () => {
    const dispatch = useAppDispatch();
    const { issues, loading } = useAppSelector((state) => state.issues);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [filterDistrict, setFilterDistrict] = useState('');

    const fetchIssues = async () => {
        dispatch(setLoading(true));
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/issues`);
            dispatch(setIssues(res.data.data));
        } catch (err: any) {
            dispatch(setError(err.message));
        } finally {
            dispatch(setLoading(false));
        }
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    const handleUpvote = async (issueId: string) => {
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/issues/${issueId}/upvote`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            fetchIssues();
        } catch (err) {
            console.error(err);
        }
    };

    // Calculate unique districts from loaded issues
    const districts = Array.from(new Set(issues.map(i => i.location?.district).filter(Boolean)));

    const filteredIssues = issues.filter(issue => {
        const matchesSearch = issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            issue.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === 'All' || issue.status === filterStatus;
        const matchesDistrict = !filterDistrict || issue.location?.district === filterDistrict;

        return matchesSearch && matchesStatus && matchesDistrict;
    });

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-[#0a0a0a] font-inter text-white overflow-hidden relative">

            {/* Ambient Background */}
            <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header & Search */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">
                            Community <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Feed</span>
                        </h1>
                        <p className="text-gray-400 font-medium text-lg">See what's happening in your neighborhood.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* District Filter */}
                        <div className="relative">
                            <select
                                value={filterDistrict}
                                onChange={(e) => setFilterDistrict(e.target.value)}
                                className="appearance-none pl-6 pr-10 py-3.5 bg-[#121212]/80 border border-white/10 rounded-2xl w-full sm:w-48 shadow-lg focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all font-bold text-white cursor-pointer"
                            >
                                <option value="">All Cities</option>
                                {districts.map(d => (
                                    <option key={d} value={d} className="bg-[#121212]">{d}</option>
                                ))}
                            </select>
                            <MapPin className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={16} />
                        </div>

                        {/* Search Bar */}
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-500 transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search reports..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 pr-6 py-3.5 bg-[#121212]/80 border border-white/10 rounded-2xl w-full sm:w-80 shadow-lg focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all font-bold text-white placeholder:text-gray-600"
                            />
                        </div>
                    </div>
                </div>

                {/* Status Filters */}
                <div className="flex flex-wrap gap-2 mb-10 overflow-x-auto pb-2 scrollbar-hide">
                    {['All', 'Submitted', 'In Progress', 'Resolved'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={cn(
                                "px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] border transition-all shrink-0",
                                filterStatus === status
                                    ? "bg-white border-white text-black shadow-lg shadow-white/10"
                                    : "bg-white/5 border-transparent text-gray-400 hover:bg-white/10 hover:text-white"
                            )}
                        >
                            {status === 'All' ? 'Explore All' : status}
                        </button>
                    ))}
                </div>

                {/* Content Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="bg-[#121212] rounded-[2.5rem] border border-white/5 p-6 animate-pulse">
                                <div className="h-48 bg-white/5 rounded-2xl mb-6" />
                                <div className="h-6 bg-white/5 rounded-lg w-3/4 mb-4" />
                                <div className="h-4 bg-white/5 rounded-lg w-full mb-2" />
                                <div className="h-4 bg-white/5 rounded-lg w-2/3" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <AnimatePresence mode='popLayout'>
                            {filteredIssues.length > 0 ? filteredIssues.map((issue) => (
                                <motion.div
                                    key={issue._id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="bg-[#121212]/80 backdrop-blur-xl p-2 rounded-[2.5rem] border border-white/5 shadow-lg hover:border-purple-500/30 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 transition-all duration-500 group"
                                >
                                    <div className="relative h-56 rounded-[1.8rem] overflow-hidden m-1">
                                        <img
                                            src={issue.media[0] || 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2069'}
                                            alt={issue.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                                        />
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10 shadow-lg">
                                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: STATUS_COLORS[issue.status] }} />
                                                <span className="text-[10px] font-black uppercase tracking-wider text-white">{issue.status}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-6 pt-4 pb-6">
                                        <div className="flex items-start justify-between mb-4 mt-2">
                                            <h3 className="text-xl font-black text-white tracking-tight leading-tight group-hover:text-purple-400 transition-colors uppercase">{issue.title}</h3>
                                            <button className="text-gray-600 hover:text-purple-500 transition-all active:scale-95">
                                                <Bookmark size={22} />
                                            </button>
                                        </div>

                                        <p className="text-gray-400 text-sm font-medium leading-relaxed mb-6 line-clamp-2">
                                            {issue.description}
                                        </p>

                                        <div className="flex flex-wrap gap-4 mb-8">
                                            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                                                <MapPin size={12} className="text-purple-400" />
                                                <span className="text-[10px] font-black uppercase text-gray-300 tracking-wider font-inter">{issue.location.district}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                                                <Clock size={12} className="text-gray-500" />
                                                <span className="text-[10px] font-black uppercase text-gray-500 tracking-wider">{formatDistanceToNow(new Date(issue.createdAt))} ago</span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                                            <button
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    handleUpvote(issue._id);
                                                }}
                                                className={cn(
                                                    "flex items-center gap-3 px-5 py-2.5 rounded-2xl transition-all duration-300 font-black text-xs uppercase tracking-widest",
                                                    issue.upvotedBy.includes(localStorage.getItem('userId') || '')
                                                        ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30"
                                                        : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                                                )}
                                            >
                                                <Heart size={16} fill={issue.upvotedBy.includes(localStorage.getItem('userId') || '') ? "currentColor" : "none"} />
                                                <span>{issue.upvotes}</span>
                                            </button>

                                            <Link
                                                to={`/issues/${issue._id}`}
                                                className="text-purple-400 font-black text-[10px] uppercase tracking-[0.2em] hover:tracking-[0.3em] transition-all flex items-center gap-2 hover:text-purple-300"
                                            >
                                                View Details
                                                <ArrowUpRight size={14} />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            )) : (
                                <div className="col-span-full py-20 text-center">
                                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-600">
                                        <Search size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">No Reports Found</h3>
                                    <p className="text-gray-500 font-medium">Try changing your filters or searching for something else.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </div>
    );
};

const ArrowUpRight = ({ size }: { size: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <line x1="7" y1="17" x2="17" y2="7"></line>
        <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
);

export default Explorer;
