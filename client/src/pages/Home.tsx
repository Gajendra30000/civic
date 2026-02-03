import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    MapPin,
    ArrowRight,
    Activity,
    Camera,
    ShieldCheck,
    Users,
    CheckCircle2,
    Bell,
    BookOpen
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/textarea-badge';

const Home = () => {
    return (
        <div className="bg-[#0a0a0a] min-h-screen pt-32 pb-20 font-inter text-white overflow-hidden relative">

            {/* Background Ambient Effects */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

            {/* Hero Section */}
            <section className="px-6 mb-24 text-center max-w-4xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 flex justify-center"
                >
                    <Badge variant="secondary" className="px-4 py-1.5 text-sm gap-2 bg-white/5 border-white/10 hover:bg-white/10 text-white transition-colors backdrop-blur-md">
                        <div className="relative flex items-center justify-center w-2.5 h-2.5">
                            <div className="absolute w-full h-full bg-emerald-500 rounded-full animate-ping opacity-75" />
                            <div className="relative w-2 h-2 bg-emerald-500 rounded-full" />
                        </div>
                        Connecting Citizens to Governance
                    </Badge>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.1]"
                >
                    The Platform for <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 animate-gradient-x">Better Cities.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-gray-400 mb-10 leading-relaxed font-medium max-w-2xl mx-auto"
                >
                    Report issues, track developments, and shape your neighborhood's future—empowering you to make a difference.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button asChild size="lg" className="rounded-full h-14 px-8 text-base bg-white text-black hover:bg-gray-200 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] transition-all hover:scale-105 font-bold">
                        <Link to="/report">
                            Start Reporting <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full h-14 px-8 text-base border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm transition-all hover:scale-105 font-bold">
                        <Link to="/education">
                            Explore Hub
                        </Link>
                    </Button>
                </motion.div>
            </section>

            {/* Bento Grid Section */}
            <section className="px-6 max-w-6xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    {/* Card 1: Real-Time Impact */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="md:col-span-2 group"
                    >
                        <Card className="h-full rounded-[2.5rem] bg-[#121212]/80 backdrop-blur-xl border-white/5 overflow-hidden hover:border-purple-500/30 transition-all duration-500 hover:shadow-[0_0_50px_-12px_rgba(168,85,247,0.2)]">
                            <CardContent className="p-8 md:p-10 relative h-full">
                                <div className="relative z-10">
                                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center text-purple-400 mb-6 border border-white/5 shadow-inner">
                                        <Activity size={28} />
                                    </div>
                                    <h3 className="text-3xl font-bold mb-3 text-white">Real-Time Impact</h3>
                                    <p className="text-gray-400 font-medium max-w-sm text-lg leading-relaxed">Watch your city transform. Track every report from submission to resolution with live updates.</p>

                                    <div className="mt-8 flex items-center gap-4">
                                        <div className="flex -space-x-3">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="w-12 h-12 rounded-full border-2 border-[#121212] bg-gray-800 flex items-center justify-center text-xs font-bold text-gray-400">
                                                    {i === 3 ? '+' : <Users size={16} />}
                                                </div>
                                            ))}
                                        </div>
                                        <span className="text-base font-bold text-white">12k+ Citizens Active</span>
                                    </div>
                                </div>

                                {/* Abstract Visual */}
                                <div className="absolute top-1/2 right-[-18%] w-[50%] h-[120%] bg-white/5 rounded-l-[3rem] -translate-y-1/2 group-hover:bg-white/10 transition-all duration-500 flex flex-col justify-center p-6 gap-5 opacity-40 md:opacity-100 backdrop-blur-sm border-l border-white/5">
                                    <motion.div whileHover={{ x: 10 }} className="bg-[#2a2a2a]/90 p-4 rounded-2xl shadow-xl flex items-center gap-4 transform translate-x-8 border border-white/5">
                                        <div className="bg-emerald-500/20 p-2 rounded-lg"><CheckCircle2 size={24} className="text-emerald-500" /></div>
                                        <span className="text-sm font-bold text-white">Issue Resolved</span>
                                    </motion.div>
                                    <motion.div whileHover={{ x: 10 }} className="bg-[#2a2a2a]/90 p-4 rounded-2xl shadow-xl flex items-center gap-4 transform translate-x-4 border border-white/5">
                                        <div className="bg-blue-500/20 p-2 rounded-lg"><Activity size={24} className="text-blue-500" /></div>
                                        <span className="text-sm font-bold text-white">In Progress</span>
                                    </motion.div>
                                    <motion.div whileHover={{ x: 10 }} className="bg-[#2a2a2a]/90 p-4 rounded-2xl shadow-xl flex items-center gap-4 transform translate-x-12 border border-white/5">
                                        <div className="bg-amber-500/20 p-2 rounded-lg"><Bell size={24} className="text-amber-500" /></div>
                                        <span className="text-sm font-bold text-white">New Report</span>
                                    </motion.div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Card 2: Quick Action */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="h-full group"
                    >
                        <Card className="h-full bg-gradient-to-br from-blue-600 to-blue-800 border-none text-white p-8 rounded-[2.5rem] flex flex-col justify-between overflow-hidden relative shadow-2xl hover:shadow-blue-600/30 transition-all duration-500">
                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6 backdrop-blur-md border border-white/10 shadow-inner">
                                    <Camera size={28} />
                                </div>
                                <h3 className="text-3xl font-bold mb-3">Snap & Solve</h3>
                                <p className="text-blue-100/80 font-medium text-lg leading-relaxed">See it. Snap it. Solved. AI location tagging makes it instant.</p>
                            </div>

                            <div className="relative z-10 mt-8">
                                <Button asChild className="w-full bg-white text-blue-700 hover:bg-white/90 rounded-2xl h-14 font-bold text-base shadow-lg transition-transform active:scale-95">
                                    <Link to="/report">
                                        Open Camera <ArrowRight className="ml-2 w-5 h-5" />
                                    </Link>
                                </Button>
                            </div>

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-white/20 rounded-full blur-[80px] group-hover:bg-white/30 transition-colors" />
                        </Card>
                    </motion.div>

                    {/* Card 3: Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="group"
                    >
                        <Card className="h-full bg-[#121212]/80 backdrop-blur-xl border-white/5 rounded-[2.5rem] hover:border-amber-500/30 transition-all duration-500 p-8 flex flex-col justify-center relative overflow-hidden">
                            <div className="absolute inset-0 bg-amber-500/5 group-hover:bg-amber-500/10 transition-colors" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-500 mb-6 border border-amber-500/10 shadow-inner">
                                    <ShieldCheck size={28} />
                                </div>
                                <h3 className="text-6xl font-black text-white mb-2 tracking-tighter">98<span className="text-3xl text-amber-500">%</span></h3>
                                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Resolution Rate</p>
                            </div>
                        </Card>
                    </motion.div>

                    {/* Card 4: Education/Explore */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="md:col-span-2 group"
                    >
                        <Card className="h-full bg-[#121212]/80 backdrop-blur-xl border-white/5 rounded-[2.5rem] hover:border-pink-500/30 transition-all duration-500 p-8 flex items-center justify-between relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                            <div className="relative z-10 max-w-lg">
                                <div className="w-14 h-14 rounded-2xl bg-pink-500/20 flex items-center justify-center text-pink-500 mb-4 border border-pink-500/10 shadow-inner">
                                    <BookOpen size={28} />
                                </div>
                                <h3 className="text-2xl font-black text-white mb-3">Education Explorer</h3>
                                <p className="text-gray-400 font-medium text-lg mb-6">Learn about civic duties, governance, and how you can contribute to a better society through interactive visual modules.</p>
                                <Button variant="link" className="p-0 h-auto font-black uppercase tracking-widest text-pink-500 hover:no-underline hover:text-pink-400 text-sm flex items-center gap-2" asChild>
                                    <Link to="/education">Start Learning <ArrowRight size={16} /></Link>
                                </Button>
                            </div>

                            <div className="hidden md:flex w-32 h-32 bg-gradient-to-br from-pink-500 to-purple-600 rounded-full shadow-[0_0_50px_-10px_rgba(236,72,153,0.5)] items-center justify-center text-white group-hover:scale-110 transition-transform duration-500 animate-pulse">
                                <MapPin size={48} className="text-white drop-shadow-md" />
                            </div>
                        </Card>
                    </motion.div>

                </div>
            </section>
        </div>
    );
};

export default Home;
