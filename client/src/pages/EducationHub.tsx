import { motion } from 'framer-motion';
import { BookOpen, Scale, FileText, Phone, ArrowUpRight, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '../components/ui/card';
import { Badge } from '../components/ui/textarea-badge';

const EducationHub = () => {
    const resources = [
        {
            title: "Know Your Rights",
            description: "Understand your fundamental rights as a citizen regarding public services and grievances.",
            icon: Scale,
            variant: "default" as const,
            bg: "bg-blue-50 text-blue-600"
        },
        {
            title: "How to File a Report",
            description: "A step-by-step guide to submitting an effective issue report with visual evidence.",
            icon: FileText,
            variant: "secondary" as const,
            bg: "bg-emerald-50 text-emerald-600"
        },
        {
            title: "Emergency Contacts",
            description: "Important helpline numbers for police, fire, ambulance, and disaster management.",
            icon: Phone,
            variant: "destructive" as const,
            bg: "bg-red-50 text-red-600"
        }
    ];

    return (
        <div className="pt-32 pb-20 px-6 min-h-screen bg-[#0a0a0a] font-inter text-white overflow-hidden relative">

            {/* Ambient Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="w-16 h-16 bg-gradient-to-br from-pink-500 to-purple-600 rounded-2xl flex items-center justify-center text-white mx-auto mb-8 shadow-lg shadow-pink-500/20"
                    >
                        <BookOpen size={32} />
                    </motion.div>
                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-black mb-6 tracking-tight"
                    >
                        Civic <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">Education Hub</span>
                    </motion.h1>
                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 font-medium text-lg leading-relaxed"
                    >
                        Empowering citizens with knowledge. Learn about your rights, duties, and how to effectively use the CivicSense platform.
                    </motion.p>
                </div>

                {/* Resource Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {resources.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <Card className="group hover:scale-[1.02] transition-all duration-300 bg-[#121212]/80 backdrop-blur-xl border-white/5 h-full flex flex-col justify-between hover:border-white/20 hover:shadow-2xl hover:shadow-purple-500/10">
                                    <div className="p-8">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-white/5 border border-white/10 group-hover:bg-white/10 transition-colors`}>
                                            <Icon size={28} className="text-white" />
                                        </div>
                                        <CardTitle className="text-xl font-bold text-white mb-3">{item.title}</CardTitle>
                                        <CardDescription className="text-base font-medium leading-relaxed text-gray-400">
                                            {item.description}
                                        </CardDescription>
                                    </div>
                                    <div className="px-8 pb-8 pt-0">
                                        <Button variant="link" className="p-0 font-bold uppercase tracking-widest text-xs text-pink-500 hover:text-pink-400 flex gap-2 items-center hover:no-underline">
                                            Learn More <ArrowUpRight size={14} />
                                        </Button>
                                    </div>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Content Section Example */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <Card className="overflow-hidden bg-[#121212] border-white/5 shadow-2xl rounded-[2.5rem]">
                        <div className="flex flex-col md:flex-row items-center gap-0">
                            <div className="flex-1 w-full h-80 md:h-auto self-stretch relative group overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?auto=format&fit=crop&q=80&w=2070" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 hover:opacity-100" alt="Community meeting" />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#121212] via-transparent to-transparent md:block hidden" />
                            </div>
                            <div className="flex-1 p-10 md:p-16">
                                <Badge variant="outline" className="mb-6 uppercase tracking-widest font-black text-pink-500 border-pink-500/20 bg-pink-500/10 hover:bg-pink-500/20">Community Guidelines</Badge>
                                <h2 className="text-3xl font-black mb-6 tracking-tight text-white">Building a Better Community Together</h2>
                                <p className="text-gray-400 font-medium leading-relaxed mb-8 text-lg">
                                    CivicSense works best when we all participate constructively. Report genuine issues, provide accurate details, and respect the process. Together, we can transform our neighborhoods.
                                </p>
                                <Button size="lg" className="rounded-xl px-8 bg-white text-black hover:bg-gray-200 font-bold">
                                    Read Guidelines <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default EducationHub;
