import { useEffect, useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Info, XCircle } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAppSelector } from '../store/hooks'; // Import hooks
import type { RootState } from '../store'; // Import RootState

interface Alert {
    _id: string;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'danger';
    district?: string;
}

export const AlertBanner = () => {
    const [allAlerts, setAllAlerts] = useState<Alert[]>([]);
    const { currentCity } = useAppSelector((state: RootState) => state.city); // Get current city
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const res = await axios.get(`${import.meta.env.VITE_API_URL}/alerts`);
                setAllAlerts(res.data.data);
            } catch (err) {
                console.error("Failed to fetch alerts", err);
            }
        };
        fetchAlerts();
    }, []);

    // Filter alerts based on current city selection
    const displayedAlerts = allAlerts.filter(alert =>
        !alert.district || // Show global alerts
        (currentCity && alert.district.toLowerCase() === currentCity.toLowerCase()) // Show city-specific alerts
    );

    useEffect(() => {
        const interval = setInterval(() => {
            // Use functional update and modulo with dynamic length of filtered alerts
            setCurrentIndex(prev => (prev + 1) % (displayedAlerts.length || 1));
        }, 5000);

        return () => clearInterval(interval);
    }, [displayedAlerts.length]); // Depend on filtered length

    if (displayedAlerts.length === 0) return null;

    const currentAlert = displayedAlerts[currentIndex];

    const getAlertStyle = (type: string) => {
        switch (type) {
            case 'danger': return 'bg-red-500/20 border-red-500/50 text-red-200';
            case 'warning': return 'bg-amber-500/20 border-amber-500/50 text-amber-200';
            default: return 'bg-blue-500/20 border-blue-500/50 text-blue-200';
        }
    };

    return (
        <div className="w-full relative z-50">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className={cn(
                        "w-full px-4 py-3 border-b backdrop-blur-md flex items-center justify-center gap-3 text-sm font-medium",
                        getAlertStyle(currentAlert.type)
                    )}
                >
                    {currentAlert.type === 'danger' && <XCircle size={18} className="animate-pulse" />}
                    {currentAlert.type === 'warning' && <AlertTriangle size={18} className="animate-pulse" />}
                    {currentAlert.type === 'info' && <Info size={18} />}

                    <span className="font-bold uppercase tracking-wider text-[10px] opacity-80 border border-white/20 px-2 py-0.5 rounded">
                        {currentAlert.district || 'CITY WIDE'}
                    </span>

                    <span>
                        <span className="font-bold mr-2">{currentAlert.title}:</span>
                        {currentAlert.message}
                    </span>
                </motion.div>
            </AnimatePresence>
        </div>
    );
};
