import { useState } from 'react';
import { MapPin, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { JHARKHAND_DISTRICTS } from '../lib/constants';
import { cn } from '../lib/utils';

interface DistrictSelectorProps {
    selected: string;
    onSelect: (district: string) => void;
}

export const DistrictSelector = ({ selected, onSelect }: DistrictSelectorProps) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center gap-2 bg-slate-100/50 hover:bg-slate-100 px-4 py-3 rounded-xl border border-slate-200/50 transition-all text-left"
            >
                <div className="w-6 h-6 rounded-lg bg-white flex items-center justify-center text-brand-600 shadow-sm border border-slate-200">
                    <MapPin size={12} />
                </div>
                <span className="text-sm font-bold text-slate-700 flex-1 truncate">{selected || "Select District"}</span>
                <ChevronDown size={14} className={cn("text-slate-400 transition-transform flex-shrink-0", isOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-40 bg-black/5" onClick={() => setIsOpen(false)} />
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            className="absolute top-full mt-2 left-1/2 -translate-x-1/2 md:left-0 md:translate-x-0 w-64 max-h-[400px] overflow-y-auto bg-white/95 backdrop-blur-2xl border border-white/50 rounded-2xl shadow-glass z-50 p-2 scrollbar-thin scrollbar-thumb-slate-200"
                        >
                            {JHARKHAND_DISTRICTS.map((district) => (
                                <button
                                    key={district}
                                    onClick={() => {
                                        onSelect(district);
                                        setIsOpen(false);
                                    }}
                                    className={cn(
                                        "w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-bold transition-all mb-1",
                                        selected === district
                                            ? "bg-brand-600 text-white shadow-lg shadow-brand-500/20"
                                            : "hover:bg-slate-50 text-slate-600 hover:text-brand-600"
                                    )}
                                >
                                    {district}
                                    {selected === district && <Check size={14} />}
                                </button>
                            ))}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};
