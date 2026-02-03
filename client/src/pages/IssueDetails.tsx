import { useParams, Link, useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { useAppSelector } from '../store/hooks';
import axios from 'axios';
import { motion } from 'framer-motion';
import { MapPin, Clock, User, Building2, CheckCircle2, ArrowLeft, Share2, MessageSquare, Send, Sparkles, Trash2, ShieldAlert } from 'lucide-react';
import { STATUS_COLORS } from '../lib/constants';
import { format } from 'date-fns';
import { cn } from '../lib/utils';
import { toast } from 'sonner';

const IssueDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user, isAuthenticated } = useAppSelector((state) => state.auth);
    const [issue, setIssue] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [comments, setComments] = useState<any[]>([]);
    const [newComment, setNewComment] = useState('');

    const [translating, setTranslating] = useState(false);
    const messagesContainerRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        if (messagesContainerRef.current) {
            messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
        }
    };



    const handleVerification = async (isVerified: boolean) => {
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/issues/${id}/verify`, { isVerified }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            toast.success(isVerified ? "Great! Issue closed. 🎉" : "Thanks! We've reopened the issue. 🔧");

            // Refresh logic
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/issues/${id}`);
            setIssue(res.data.data);
        } catch (err) {
            toast.error("Failed to submit verification");
        }
    };

    const handleDelete = async () => {
        if (!confirm("Are you sure you want to delete this issue? This action cannot be undone.")) return;

        try {
            await axios.delete(`${import.meta.env.VITE_API_URL}/issues/${id}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            toast.success("Issue deleted successfully");
            navigate('/issues');
        } catch (err) {
            toast.error("Failed to delete issue");
        }
    };

    const handleTranslate = async () => {
        if (!issue.description) return;
        setTranslating(true);
        toast.info("Translating with AI...");

        try {
            const res = await axios.post(`${import.meta.env.VITE_API_URL}/ai/translate`, {
                text: issue.description,
                targetLang: "Hindi"
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });

            setIssue((prev: any) => ({ ...prev, description: res.data.data.translated }));
            toast.success("Translated to Hindi! 🇮🇳");
        } catch (err) {
            console.error(err);
            toast.error("Translation failed.");
        } finally {
            setTranslating(false);
        }
    };

    const fetchComments = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/comments/${id}`);
            // Sort comments by createdAt to show oldest first (like Telegram)
            const sortedComments = res.data.data.sort((a: any, b: any) =>
                new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
            );
            setComments(sortedComments);
        } catch (err) {
            console.error("Error fetching comments", err);
        }
    };

    const handleCommentSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/comments/${id}`, { content: newComment }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setNewComment('');
            fetchComments();
            toast.success('Comment added!');
        } catch (err) {
            toast.error('Failed to post comment. Please login.');
        }
    };

    useEffect(() => {
        const fetchIssue = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/issues/${id}`);
                console.log('Issue data:', res.data.data);
                console.log('Media array:', res.data.data.media);
                setIssue(res.data.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchIssue();
        fetchComments();
    }, [id]);

    // Auto-scroll to bottom when comments change
    useEffect(() => {
        scrollToBottom();
    }, [comments]);

    if (loading) return (
        <div className="min-h-screen bg-[#0a0a0a] pt-32 px-6 flex justify-center text-white">
            <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
        </div>
    );

    if (!issue) return <div className="min-h-screen bg-[#0a0a0a] pt-32 text-center text-gray-500">Issue not found</div>;

    return (
        <div className="pt-32 pb-20 px-6 bg-[#0a0a0a] min-h-screen font-inter text-white overflow-hidden relative">
            {/* Ambient Background */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-5xl mx-auto relative z-10">
                <Link to="/issues" className="inline-flex items-center gap-2 text-gray-400 hover:text-white font-bold text-sm mb-8 transition-colors group">
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back to Feed
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Left Column - Details */}
                    <div className="lg:col-span-2">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-[#121212]/80 backdrop-blur-xl rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl"
                        >
                            <div className="h-[250px] relative">
                                <img
                                    src={issue.media && issue.media.length > 0 ? issue.media[0] : 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2069'}
                                    alt={issue.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        // Fallback if image fails to load
                                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2069';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] to-transparent opacity-60" />

                                <div className="absolute top-6 left-6 flex gap-3">
                                    <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-3 border border-white/10 shadow-xl">
                                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: STATUS_COLORS[issue.status] }} />
                                        <span className="text-xs font-black uppercase tracking-widest text-white">{issue.status}</span>
                                    </div>
                                </div>
                                <button className="absolute top-6 right-6 w-12 h-12 bg-black/60 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shadow-xl border border-white/10 hover:bg-white/20 transition-colors">
                                    <Share2 size={20} />
                                </button>

                                {user?.role === 'admin' && (
                                    <button
                                        onClick={handleDelete}
                                        className="absolute top-6 right-20 w-12 h-12 bg-red-600/80 backdrop-blur-md rounded-2xl flex items-center justify-center text-white shadow-xl border border-white/10 hover:bg-red-700 transition-colors"
                                        title="Delete Issue (Superadmin)"
                                    >
                                        <Trash2 size={20} />
                                    </button>
                                )}
                            </div>

                            <div className="p-6 -mt-8 relative z-10">
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <div className="bg-white/5 px-4 py-2 rounded-xl text-xs font-black text-purple-400 uppercase tracking-widest border border-white/5">{issue.issueType}</div>
                                    <div className="bg-white/5 px-4 py-2 rounded-xl text-xs font-black text-gray-400 uppercase tracking-widest border border-white/5 flex items-center gap-2">
                                        <MapPin size={14} />
                                        {issue.location.district}
                                    </div>
                                </div>

                                <h1 className="text-2xl font-black text-white mb-3 tracking-tight uppercase leading-tight">{issue.title}</h1>
                                <p className="text-gray-400 font-medium leading-relaxed text-sm mb-3">
                                    {issue.description}
                                </p>

                                <button
                                    onClick={handleTranslate}
                                    disabled={translating}
                                    className="mb-4 text-xs font-bold uppercase tracking-widest text-purple-400 hover:text-purple-300 flex items-center gap-2 transition-colors disabled:opacity-50"
                                >
                                    {translating ? <Sparkles className="animate-spin" size={14} /> : <Sparkles size={14} />}
                                    {translating ? "Translating..." : "Translate to Hindi (AI)"}
                                </button>

                                <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 shadow-sm flex items-center justify-center text-purple-400 border border-white/5">
                                        <User size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-0.5">Reported By</p>
                                        <p className="font-black text-white uppercase flex items-center gap-2">
                                            {issue.reporter?.fullName || 'Anonymous Citizen'}
                                            {user?.role === 'admin' && issue.reporter && issue.reporter?.role !== 'admin' && (
                                                <button
                                                    onClick={async (e) => {
                                                        e.stopPropagation();
                                                        if (!confirm(`Are you sure you want to ${issue.reporter.isActive ? 'BAN' : 'UNBAN'} this user?`)) return;
                                                        try {
                                                            await axios.post(`${import.meta.env.VITE_API_URL}/users/admin/ban/${issue.reporter._id}`, {}, {
                                                                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                                                            });
                                                            toast.success(`User ${issue.reporter.isActive ? 'banned' : 'unbanned'} successfully`);
                                                            // Refresh issue to get updated user status
                                                            const res = await axios.get(`${import.meta.env.VITE_API_URL}/issues/${id}`);
                                                            setIssue(res.data.data);
                                                        } catch (err: any) {
                                                            toast.error(err.response?.data?.message || "Failed to update user status");
                                                        }
                                                    }}
                                                    className={cn(
                                                        "ml-2 px-2 py-1 rounded-lg text-[10px] uppercase font-bold tracking-wider transition-colors border",
                                                        issue.reporter.isActive
                                                            ? "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20"
                                                            : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20"
                                                    )}
                                                    title={issue.reporter.isActive ? "Ban User" : "Unban User"}
                                                >
                                                    {issue.reporter.isActive ? "Ban" : "Unban"}
                                                </button>
                                            )}
                                        </p>
                                    </div>
                                    <div className="ml-auto text-right">
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-0.5">Date</p>
                                        <p className="font-black text-white uppercase">{format(new Date(issue.createdAt), 'MMM dd, yyyy')}</p>
                                    </div>
                                </div>
                            </div>

                        </motion.div>

                        {/* Admin Actions Panel */}
                        {user?.role === 'admin' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#121212]/80 backdrop-blur-xl rounded-2xl border border-white/5 p-6 shadow-2xl mt-6 border-l-4 border-l-indigo-500"
                            >
                                <h2 className="text-base font-black text-white mb-4 uppercase tracking-tight flex items-center gap-3">
                                    <ShieldAlert className="text-indigo-500" size={24} />
                                    Admin Actions
                                </h2>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest block mb-2">Update Status</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            {['Submitted', 'In Progress', 'Resolved', 'Rejected'].map((s) => (
                                                <button
                                                    key={s}
                                                    onClick={async () => {
                                                        try {
                                                            await axios.patch(`${import.meta.env.VITE_API_URL}/issues/${id}/status`, {
                                                                status: s,
                                                                description: `Status updated to ${s} by Admin`
                                                            }, {
                                                                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                                                            });
                                                            toast.success(`Status updated to ${s}`);
                                                            // Refresh
                                                            const res = await axios.get(`${import.meta.env.VITE_API_URL}/issues/${id}`);
                                                            setIssue(res.data.data);
                                                        } catch (err) {
                                                            toast.error("Failed to update status");
                                                        }
                                                    }}
                                                    className={cn(
                                                        "px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all border",
                                                        issue.status === s
                                                            ? "bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-900/20"
                                                            : "bg-white/5 text-gray-400 border-white/5 hover:bg-white/10 hover:text-white"
                                                    )}
                                                >
                                                    {s}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Citizen Verification Card */}
                        {issue.status === 'Resolved' && user?._id === issue.reporter?._id && issue.verificationStatus !== 'Verified' && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-[#121212]/80 backdrop-blur-xl rounded-2xl border border-white/5 p-5 shadow-2xl mt-6 border-l-4 border-l-purple-500"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                                        <CheckCircle2 size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-base font-black text-white uppercase tracking-tight">Is this fixed?</h3>
                                        <p className="text-gray-400 text-xs">Help us verify the resolution provided by the authorities.</p>
                                    </div>
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handleVerification(true)}
                                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 text-sm rounded-xl uppercase tracking-widest transition-colors shadow-lg shadow-emerald-900/20"
                                    >
                                        Yes, It's Fixed
                                    </button>
                                    <button
                                        onClick={() => handleVerification(false)}
                                        className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 text-sm rounded-xl uppercase tracking-widest transition-colors shadow-lg shadow-red-900/20"
                                    >
                                        No, Still Broken
                                    </button>
                                </div>
                            </motion.div>
                        )}


                        {/* Discussion Section */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-[#121212]/80 backdrop-blur-xl rounded-2xl border border-white/5 p-6 shadow-2xl mt-6"
                        >
                            <h2 className="text-base font-black text-white mb-4 uppercase tracking-tight flex items-center gap-3">
                                <MessageSquare className="text-blue-500" size={24} />
                                Community Discussion
                            </h2>

                            {isAuthenticated ? (
                                <>
                                    <div ref={messagesContainerRef} className="space-y-3 mb-4 max-h-[400px] overflow-y-auto scroll-smooth">
                                        {comments.length === 0 ? (
                                            <p className="text-gray-500 italic text-sm text-center">No comments yet. Start the discussion!</p>
                                        ) : (
                                            comments.map((comment: any) => {
                                                const isOwnMessage = user?._id === comment.author?._id;
                                                return (
                                                    <div
                                                        key={comment._id}
                                                        className={cn(
                                                            "flex",
                                                            isOwnMessage ? "justify-end" : "justify-start"
                                                        )}
                                                    >
                                                        <div className={cn(
                                                            "max-w-[75%] p-3 rounded-2xl",
                                                            isOwnMessage
                                                                ? "bg-blue-600 text-white rounded-br-sm"
                                                                : "bg-white/10 text-white rounded-bl-sm border border-white/5"
                                                        )}>
                                                            {!isOwnMessage && (
                                                                <span className="text-xs font-bold text-blue-400 block mb-1">
                                                                    {comment.author?.fullName || 'Anonymous'}
                                                                </span>
                                                            )}
                                                            <p className="text-sm leading-relaxed break-words">{comment.content}</p>
                                                            <span className={cn(
                                                                "text-[10px] block mt-1 text-right",
                                                                isOwnMessage ? "text-blue-200" : "text-gray-400"
                                                            )}>
                                                                {format(new Date(comment.createdAt), 'h:mm a')}
                                                            </span>
                                                        </div>
                                                    </div>
                                                );
                                            })
                                        )}
                                    </div>

                                    <form onSubmit={handleCommentSubmit} className="relative">
                                        <textarea
                                            value={newComment}
                                            onChange={(e) => setNewComment(e.target.value)}
                                            placeholder="Add to the discussion..."
                                            className="w-full bg-black/40 border border-white/10 rounded-xl p-3 pr-12 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 min-h-[60px]"
                                            required
                                        />
                                        <button
                                            type="submit"
                                            disabled={!newComment.trim()}
                                            className="absolute bottom-3 right-3 p-2 bg-blue-600 rounded-xl text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <Send size={18} />
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center py-8 bg-white/5 rounded-xl border border-white/5">
                                    <p className="text-gray-400 text-sm mb-4">Join the community to see discussions and share your thoughts.</p>
                                    <Link to="/login" className="inline-block px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition-colors text-sm">
                                        Log In to Participate
                                    </Link>
                                </div>
                            )}
                        </motion.div>
                    </div>

                    {/* Right Column - Timeline */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-[#121212]/80 backdrop-blur-xl rounded-2xl border border-white/5 p-5 shadow-2xl h-full"
                        >
                            <h2 className="text-base font-black text-white mb-5 uppercase tracking-tight flex items-center gap-3">
                                <Clock className="text-purple-500" size={24} />
                                Resolution Timeline
                            </h2>

                            <div className="space-y-0 relative before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
                                {issue.timeline?.map((step: any, index: number) => (
                                    <div key={index} className="relative pl-12 pb-6 last:pb-0 group">
                                        <div className={cn(
                                            "absolute left-2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-[#121212] shadow-md z-10 transition-colors duration-500",
                                            index === 0 ? "bg-purple-500" : "bg-gray-700"
                                        )} />

                                        <div className="flex flex-col gap-1.5">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
                                                    {format(new Date(step.timestamp), 'MMM dd, h:mm a')}
                                                </span>
                                                {step.status === 'Resolved' && <CheckCircle2 size={16} className="text-emerald-500" />}
                                            </div>
                                            <h4 className="font-black text-white uppercase text-sm group-hover:text-purple-400 transition-colors">{step.status}</h4>
                                            <p className="text-gray-400 text-xs font-semibold leading-relaxed">{step.description}</p>

                                            {step.department && (
                                                <div className="mt-3 bg-white/5 p-3 rounded-xl border border-white/5 flex items-center gap-2">
                                                    <Building2 size={14} className="text-purple-400" />
                                                    <span className="text-[10px] font-black text-gray-300 uppercase tracking-wider">{step.department}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default IssueDetails;
