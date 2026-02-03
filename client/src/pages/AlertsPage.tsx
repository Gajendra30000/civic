import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, XCircle, Bell, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

interface Alert {
    _id: string;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'danger';
    district?: string;
    createdAt: string;
    active: boolean;
}

import { useAppSelector } from '../store/hooks'; // Import hooks
import type { RootState } from '../store'; // Import RootState

const AlertsPage = () => {
    const [allAlerts, setAllAlerts] = useState<Alert[]>([]);
    const { currentCity } = useAppSelector((state: RootState) => state.city);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/alerts`);
                setAllAlerts(res.data.data);
            } catch (err) {
                console.error("Failed to fetch alerts", err);
            } finally {
                setLoading(false);
            }
        };
        fetchAlerts();
    }, []);

    const [showAll, setShowAll] = useState(false);

    // Filter alerts based on current city selection
    const alerts = allAlerts.filter(alert =>
        showAll || // Show all if toggle is on
        !alert.district?.trim() || // Show global alerts
        (currentCity && alert.district.trim().toLowerCase() === currentCity.trim().toLowerCase()) // Show city-specific alerts
    );

    const getAlertIcon = (type: string) => {
        switch (type) {
            case 'danger': return <XCircle className="text-red-400" size={24} />;
            case 'warning': return <AlertTriangle className="text-amber-400" size={24} />;
            default: return <Info className="text-blue-400" size={24} />;
        }
    };

    const getAlertStyle = (type: string) => {
        switch (type) {
            case 'danger': return 'bg-red-500/10 border-red-500/20 hover:border-red-500/40';
            case 'warning': return 'bg-amber-500/10 border-amber-500/20 hover:border-amber-500/40';
            default: return 'bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40';
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] pt-32 px-6 font-inter text-white relative overflow-hidden">
            {/* Ambient Background */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-2 rounded-full mb-6"
                    >
                        <Bell className="text-amber-500" size={20} />
                        <span className="text-sm font-bold uppercase tracking-widest text-amber-500">City Approvals & Alerts</span>
                    </motion.div>
                    <h1 className="text-5xl font-black text-white mb-6 tracking-tight uppercase">
                        Active <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-red-500">Alerts</span>
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Stay informed about critical city updates, emergency notifications, and community announcements in your area.
                    </p>
                </div>

                <div className="flex justify-center mb-8">
                    <button
                        onClick={() => setShowAll(!showAll)}
                        className={cn(
                            "flex items-center gap-2 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all border",
                            showAll
                                ? "bg-amber-500 text-black border-amber-500"
                                : "bg-white/5 text-gray-400 border-white/10 hover:bg-white/10"
                        )}
                    >
                        {showAll ? <CheckCircle2 size={16} /> : <div className="w-4 h-4 rounded-full border-2 border-gray-500" />}
                        Show All Cities
                    </button>
                </div>

                {loading ? (
                    <div className="flex flex-col gap-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="h-32 bg-white/5 rounded-3xl animate-pulse" />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-6 pb-20">
                        {alerts.length === 0 ? (
                            <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
                                <Info className="mx-auto text-gray-500 mb-4" size={48} />
                                <h3 className="text-xl font-bold text-gray-300">No Active Alerts</h3>
                                <p className="text-gray-500 mt-2">Everything looks good in the city!</p>
                            </div>
                        ) : (
                            <AnimatePresence>
                                {alerts.map((alert, index) => (
                                    <motion.div
                                        key={alert._id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        className={cn(
                                            "p-8 rounded-[2rem] border transition-all duration-300 relative overflow-hidden group backdrop-blur-xl",
                                            getAlertStyle(alert.type)
                                        )}
                                    >
                                        <div className="flex flex-col md:flex-row gap-6">
                                            <div className="shrink-0 pt-1">
                                                <div className="w-14 h-14 rounded-2xl bg-black/40 flex items-center justify-center shadow-lg border border-white/5">
                                                    {getAlertIcon(alert.type)}
                                                </div>
                                            </div>
                                            <div className="flex-grow">
                                                <div className="flex flex-wrap items-center gap-3 mb-3">
                                                    <span className={cn(
                                                        "px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border border-white/5",
                                                        alert.type === 'danger' ? "bg-red-500/20 text-red-300" :
                                                            alert.type === 'warning' ? "bg-amber-500/20 text-amber-300" :
                                                                "bg-blue-500/20 text-blue-300"
                                                    )}>
                                                        {alert.type}
                                                    </span>
                                                    {alert.district && (
                                                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-wide text-gray-300">
                                                            <MapPin size={12} />
                                                            {alert.district}
                                                        </span>
                                                    )}
                                                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-bold uppercase tracking-wide text-gray-400 ml-auto">
                                                        <Clock size={12} />
                                                        {format(new Date(alert.createdAt), 'MMM dd, h:mm a')}
                                                    </span>
                                                </div>
                                                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">{alert.title}</h3>
                                                <p className="text-gray-300 text-base leading-relaxed font-medium">
                                                    {alert.message}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlertsPage;
