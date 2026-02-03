import { ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { Button } from './ui/button';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 py-20 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex items-center gap-2 mb-8">
                        <div className="w-10 h-10 grad-brand rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/10">
                            <ShieldCheck size={24} />
                        </div>
                        <span className="text-2xl font-black tracking-tight text-white uppercase">
                            Civic<span className="text-brand-500">Sense</span>
                        </span>
                    </div>
                    <p className="max-w-sm text-base leading-relaxed mb-10 text-slate-400 font-medium">
                        Accelerating urban progress through data-driven transparency. Built by citizens, for smarter cities.
                    </p>
                    <div className="flex gap-4">
                        {[Mail, Phone, MapPin].map((Icon, i) => (
                            <Button
                                key={i}
                                size="icon"
                                variant="secondary"
                                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 hover:bg-primary hover:text-primary-foreground transition-all group shadow-sm"
                            >
                                <Icon size={20} className="group-hover:scale-110 transition-transform" />
                            </Button>
                        ))}
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Platform</h4>
                    <ul className="space-y-4 text-sm font-semibold">
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">How it works</li>
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">Safety Protocols</li>
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">Data Privacy</li>
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">Civic Guidelines</li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold text-sm uppercase tracking-widest mb-8">Resources</h4>
                    <ul className="space-y-4 text-sm font-semibold">
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">Documentation</li>
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">City Council API</li>
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">Merchant Portal</li>
                        <li className="hover:text-brand-500 cursor-pointer transition-colors">Press Kit</li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto border-t border-slate-800/50 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                <span>© 2026 CivicSense Infrastructure Platform</span>
                <div className="flex gap-8">
                    <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms</span>
                    <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy</span>
                    <span className="hover:text-slate-300 cursor-pointer transition-colors">Status: System Online</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
