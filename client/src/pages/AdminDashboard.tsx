import { useEffect, useState } from 'react';
import { useAppSelector } from '../store/hooks';
import axios from 'axios';
import { motion } from 'framer-motion';
import { ShieldAlert, CheckCircle2, Building2, BarChart3, Users, Clock, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils';

import { toast } from 'sonner';

const UsersTable = () => {
    const [users, setUsers] = useState<any[]>([]);

    const fetchUsers = async () => {
        try {
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/users/admin/users`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setUsers(res.data.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const toggleBan = async (userId: string) => {
        try {
            await axios.post(`${import.meta.env.VITE_API_URL}/users/admin/ban/${userId}`, {}, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            toast.success("User status updated");
            fetchUsers();
        } catch (err) {
            toast.error("Failed to update status");
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="text-xs font-black text-gray-500 uppercase tracking-widest border-b border-white/10">
                        <th className="p-4">Name</th>
                        <th className="p-4">Role</th>
                        <th className="p-4">Department / Area</th>
                        <th className="p-4">Status</th>
                        <th className="p-4">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map(u => (
                        <tr key={u._id} className="border-b border-white/5 hover:bg-white/5 transition-colors text-sm text-gray-300">
                            <td className="p-4 font-bold text-white">{u.fullName}</td>
                            <td className="p-4 uppercase text-xs font-bold text-indigo-400">{u.role}</td>
                            <td className="p-4">{u.department || u.localArea || '-'}</td>
                            <td className="p-4">
                                <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase", u.isActive ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500")}>
                                    {u.isActive ? 'Active' : 'Banned'}
                                </span>
                            </td>
                            <td className="p-4">
                                <button
                                    onClick={() => toggleBan(u._id)}
                                    className="text-white bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg text-xs font-bold transition-colors"
                                >
                                    {u.isActive ? 'Ban' : 'Unban'}
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const AdminDashboard = () => {
    const { user } = useAppSelector((state) => state.auth);
    const [stats, setStats] = useState({
        pending: 0,
        resolved: 0,
        total: 0,
        activeCitizens: 0
    });
    const [recentIssues, setRecentIssues] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAdminData = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/issues`);
                const allIssues = res.data.data;

                setStats({
                    pending: allIssues.filter((i: any) => i.status === 'Submitted' || i.status === 'In Progress').length,
                    resolved: allIssues.filter((i: any) => i.status === 'Resolved').length,
                    total: allIssues.length,
                    activeCitizens: 124 // Mock data for now
                });
                setRecentIssues(allIssues.slice(0, 5));
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchAdminData();
    }, []);

    return (
        <div className="pt-32 pb-20 px-6 bg-[#0a0a0a] min-h-screen font-inter text-white overflow-hidden relative">
            {/* Ambient Background */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                    {/* Admin Profile Section */}
                    <div className="lg:col-span-1">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-[#121212]/80 backdrop-blur-xl rounded-[2.5rem] border border-white/5 p-8 shadow-2xl flex flex-col items-center text-center"
                        >
                            <div className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-indigo-500 to-fuchsia-600 p-1 mb-6 shadow-xl shadow-indigo-500/20">
                                <div className="w-full h-full bg-[#151515] rounded-[2.3rem] flex items-center justify-center text-white">
                                    <ShieldAlert size={48} />
                                </div>
                            </div>
                            <h2 className="text-2xl font-black text-white mb-1 uppercase tracking-tight">{user?.fullName || 'Admin User'}</h2>
                            <p className="text-indigo-400 font-bold text-[10px] uppercase tracking-[0.2em] mb-8">System Administrator</p>

                            <div className="w-full space-y-4 text-left">
                                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 shadow-sm flex items-center justify-center text-indigo-400 border border-white/5">
                                        <Building2 size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Department</p>
                                        <p className="font-bold text-gray-200">{user?.department || 'Central Command'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                                    <div className="w-10 h-10 rounded-xl bg-white/10 shadow-sm flex items-center justify-center text-indigo-400 border border-white/5">
                                        <Users size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Role</p>
                                        <p className="font-bold text-gray-200">Administrator</p>
                                    </div>
                                </div>
                            </div>

                            <button className="w-full mt-10 bg-white text-black py-4 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-gray-200 transition-colors shadow-lg">
                                Settings
                            </button>
                        </motion.div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        {/* Stats Hub */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                            {[
                                { label: 'Pending', value: stats.pending, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/10' },
                                { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                                { label: 'Total Reports', value: stats.total, icon: BarChart3, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                                { label: 'Critical', value: 3, icon: AlertTriangle, color: 'text-red-400', bg: 'bg-red-500/10' }
                            ].map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-[#121212]/80 backdrop-blur-xl p-6 rounded-[2rem] border border-white/5 shadow-lg flex flex-col items-start gap-4"
                                >
                                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shadow-inner border border-white/5", stat.bg, stat.color)}>
                                        <stat.icon size={24} />
                                    </div>
                                    <div>
                                        <p className="text-3xl font-black text-white tracking-tight mb-1">{stat.value}</p>
                                        <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">{stat.label}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Alert Broadcast Section */}
                        <div className="mb-10 bg-[#121212]/80 backdrop-blur-xl rounded-[2.5rem] border border-white/5 shadow-2xl p-8 border-l-4 border-l-amber-500">
                            <div className="flex items-center gap-3 mb-6">
                                <AlertTriangle className="text-amber-500" />
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">Broadcast City Alert</h3>
                            </div>

                            <form onSubmit={async (e) => {
                                e.preventDefault();
                                const form = e.target as HTMLFormElement;
                                const formData = new FormData(form);
                                const data = {
                                    title: (formData.get('title') as string).trim(),
                                    message: (formData.get('message') as string).trim(),
                                    type: formData.get('type'),
                                    district: (formData.get('district') as string).trim()
                                };
                                try {
                                    await axios.post(`${import.meta.env.VITE_API_URL}/alerts`, data, {
                                        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                                    });
                                    // Reset form and maybe show success toast
                                    form.reset();
                                    alert('Alert Broadcasted!');
                                } catch (err) {
                                    console.error(err);
                                }
                            }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input name="title" placeholder="Alert Title (e.g. Heavy Rain)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500" required />
                                <select name="type" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-500">
                                    <option value="info" className="bg-[#121212]">Info</option>
                                    <option value="warning" className="bg-[#121212]">Warning</option>
                                    <option value="danger" className="bg-[#121212]">Danger (Red)</option>
                                </select>
                                <input name="district" placeholder="Target District (Leave empty for All)" className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500 md:col-span-2" />
                                <textarea name="message" placeholder="Alert Message..." rows={2} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500 md:col-span-2" required />

                                <button type="submit" className="md:col-span-2 bg-amber-600 hover:bg-amber-700 text-white font-bold py-3 rounded-xl uppercase tracking-widest transition-colors shadow-lg shadow-amber-900/20">
                                    Broadcast Alert
                                </button>
                            </form>
                        </div>

                        {/* User Management Section */}
                        <div className="mb-10 bg-[#121212]/80 backdrop-blur-xl rounded-[2.5rem] border border-white/5 shadow-2xl p-8 border-l-4 border-l-red-500">
                            <div className="flex items-center gap-3 mb-6">
                                <Users className="text-red-500" />
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">User Management</h3>
                            </div>

                            <UsersTable />
                        </div>

                        {/* Recent Issues List */}
                        <div className="bg-[#121212]/80 backdrop-blur-xl rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden min-h-[400px]">
                            <div className="flex items-center justify-between p-8 border-b border-white/5">
                                <h3 className="text-xl font-black text-white uppercase tracking-tight">System Overview</h3>
                                <Link to="/issues" className="text-xs font-bold text-indigo-400 hover:text-white transition-colors uppercase tracking-widest">View All Issues</Link>
                            </div>

                            <div className="p-8">
                                {loading ? (
                                    <div className="space-y-4 animate-pulse">
                                        {[1, 2, 3].map(i => <div key={i} className="h-20 bg-white/5 rounded-3xl" />)}
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {recentIssues.map((issue) => (
                                            <Link
                                                key={issue._id}
                                                to={`/issues/${issue._id}`}
                                                className="flex items-center justify-between p-5 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-indigo-500/20 transition-all group"
                                            >
                                                <div className="flex items-center gap-6">
                                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 border border-white/5">
                                                        {issue.status === 'Resolved' ? <CheckCircle2 size={24} className="text-emerald-500" /> : <Clock size={24} />}
                                                    </div>
                                                    <div>
                                                        <h4 className="font-black text-white uppercase text-sm tracking-tight group-hover:text-indigo-300 transition-colors mb-1">{issue.title}</h4>
                                                        <div className="flex items-center gap-2 text-xs text-gray-500 font-medium">
                                                            <span>{issue.location.district}</span>
                                                            <span className="w-1 h-1 rounded-full bg-gray-700" />
                                                            <span>{format(new Date(issue.createdAt), 'MMM dd')}</span>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-4">
                                                    <div className="bg-white/5 px-4 py-2 rounded-xl border border-white/5">
                                                        <span className="text-[10px] font-black uppercase tracking-widest text-gray-300">{issue.status}</span>
                                                    </div>
                                                </div>
                                            </Link>
                                        ))}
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

export default AdminDashboard;
