import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DistrictSelector } from '../components/DistrictSelector';

import { ISSUE_TYPES } from '../lib/constants';
import { Camera, Send, FileText, MapPin, ChevronRight, ChevronLeft, CheckCircle2, Upload, AlertCircle, Sparkles } from 'lucide-react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea-badge';
import { Label } from '../components/ui/label';
import { Card } from '../components/ui/card';
import { toast } from 'sonner';

const ReportIssue = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        issueType: '',
        district: 'Ranchi',
        address: '',
        latitude: 23.3441, // Default to Ranchi
        longitude: 85.3096,
        files: [] as File[]
    });

    const [filesPreview, setFilesPreview] = useState<string[]>([]);

    // Derived state for issueType selection (to handle string | undefined)
    const currentIssueType = formData.issueType;

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const selectedFiles = Array.from(e.target.files);

            setFormData(prev => {
                const newData = { ...prev, files: [...prev.files, ...selectedFiles] };

                return newData;
            });

            // Generate previews
            const newPreviews = selectedFiles.map(file => URL.createObjectURL(file));
            setFilesPreview(prev => [...prev, ...newPreviews]);
        }
    };

    const removeFile = (index: number) => {
        setFormData(prev => ({ ...prev, files: prev.files.filter((_, i) => i !== index) }));
        setFilesPreview(prev => prev.filter((_, i) => i !== index));
    };

    const [analyzing, setAnalyzing] = useState(false);

    const handleAiAnalyze = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || !e.target.files[0]) return;

        const file = e.target.files[0];
        setAnalyzing(true);
        toast.info("AI is analyzing your image...");

        // Add file to state immediately and keep it

        setFormData(prev => {
            const newFiles = [...prev.files, file];

            return { ...prev, files: newFiles };
        });
        setFilesPreview(prev => [...prev, URL.createObjectURL(file)]);

        try {
            const aiFormData = new FormData();
            aiFormData.append('image', file);

            const res = await axios.post(`${import.meta.env.VITE_API_URL}/ai/analyze`, aiFormData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            const { title, description, issueType } = res.data.data;

            setFormData(prev => ({
                ...prev,
                title: title || prev.title,
                description: description || prev.description,
                issueType: issueType || prev.issueType
            }));

            toast.success("AI auto-filled the details! 🤖");
        } catch (err: any) {
            console.error(err);
            toast.error("AI Analysis failed. Please fill manually.");
        } finally {
            setAnalyzing(false);
        }
    };

    const handleSubmit = async () => {


        if (!formData.title || !formData.issueType || !formData.description) {
            toast.error('Please fill in all required fields.');
            return;
        }

        setLoading(true);

        try {
            const data = new FormData();
            data.append('title', formData.title);
            data.append('description', formData.description);
            data.append('issueType', formData.issueType);

            // Correctly structure location data for backend
            const locationData = {
                address: formData.address || `${formData.district}, Jharkhand`,
                latitude: Number(formData.latitude),
                longitude: Number(formData.longitude),
                district: formData.district
            };
            data.append('location', JSON.stringify(locationData));


            formData.files.forEach((file) => {

                data.append('files', file);
            });


            await axios.post(`${import.meta.env.VITE_API_URL}/issues`, data, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            setStep(4);
            toast.success('Report submitted successfully!');
        } catch (err: any) {
            console.error('❌ Upload error:', err);
            toast.error(err.response?.data?.message || 'Failed to submit report. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] pt-28 pb-20 px-4 md:px-8 font-inter overflow-hidden relative text-white">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2 translate-y-1/2" />

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Header */}
                <div className="text-center mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md"
                    >
                        <Sparkles size={14} className="text-purple-400" />
                        <span className="text-xs font-bold uppercase tracking-widest text-white/80">Civic Action</span>
                    </motion.div>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight"
                    >
                        Report an <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Issue.</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-gray-400 text-lg max-w-xl mx-auto"
                    >
                        Make your voice heard. Help us improve your neighborhood by providing accurate details.
                    </motion.p>
                </div>

                {/* Main Card */}
                <Card className="bg-[#121212]/80 backdrop-blur-xl border-white/5 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[650px] relative">
                    {/* Inner Gradient Border Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                    {/* Sidebar / Stepper */}
                    <div className="w-full md:w-80 bg-[#0f0f0f]/50 border-r border-white/5 p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
                        <div className="relative z-10 space-y-8">
                            {[
                                { id: 1, title: 'Details', icon: FileText, desc: 'What happened?' },
                                { id: 2, title: 'Location', icon: MapPin, desc: 'Where is it?' },
                                { id: 3, title: 'Evidence', icon: Camera, desc: 'Add photos' }
                            ].map((s) => {
                                const Icon = s.icon;
                                const isActive = step === s.id;
                                const isCompleted = step > s.id;

                                return (
                                    <div key={s.id} className={cn("flex items-center gap-4 transition-all duration-300 group", step >= s.id ? "opacity-100" : "opacity-40 grayscale")}>
                                        <div className={cn(
                                            "w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 relative overflow-hidden",
                                            isActive ? "bg-purple-600/20 border-purple-500/50 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]" :
                                                isCompleted ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-400" : "bg-white/5 border-white/10 text-gray-500"
                                        )}>
                                            {isCompleted ? <CheckCircle2 size={20} /> : <Icon size={20} />}
                                            {isActive && <div className="absolute inset-0 bg-purple-500/20 blur-md" />}
                                        </div>
                                        <div>
                                            <p className={cn("font-bold text-base transition-colors", isActive ? "text-white" : "text-gray-400 group-hover:text-gray-200")}>{s.title}</p>
                                            <p className="text-xs text-gray-600">{s.desc}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="relative z-10 mt-auto pt-8 md:block hidden">
                            <div className="p-5 bg-gradient-to-br from-amber-500/5 to-amber-500/10 rounded-2xl border border-amber-500/10 backdrop-blur-sm">
                                <div className="flex items-center gap-3 mb-2">
                                    <AlertCircle className="text-amber-400" size={16} />
                                    <span className="text-amber-400 font-bold text-xs uppercase tracking-wide">Privacy First</span>
                                </div>
                                <p className="text-gray-400 text-xs leading-relaxed">Your report is public, but your identity remains protected. We value your safety.</p>
                            </div>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 p-8 md:p-12 pb-32 md:pb-40 flex flex-col relative overflow-y-auto">

                        <AnimatePresence mode="wait">
                            {step === 1 && (
                                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8 h-full overflow-y-auto pr-2 custom-scrollbar">
                                    <div>
                                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Describe the Issue</h2>
                                        <p className="text-gray-400 font-medium mb-8">Choose a category and tell us more.</p>

                                        {/* AI Auto-Fill CTA */}
                                        <div className="mb-8 relative group">
                                            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                                            <label className="relative flex items-center justify-between px-6 py-4 bg-[#151515] rounded-xl cursor-pointer hover:bg-[#1a1a1a] transition-all">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-white shadow-lg">
                                                        {analyzing ? <Sparkles className="animate-spin" size={20} /> : <Sparkles size={20} />}
                                                    </div>
                                                    <div>
                                                        <h3 className="font-bold text-white text-lg">Auto-fill with AI</h3>
                                                        <p className="text-gray-400 text-sm">{analyzing ? "Analyzing image..." : "Upload a photo and let AI write the details."}</p>
                                                    </div>
                                                </div>
                                                <span className="bg-white/10 text-white px-4 py-2 rounded-lg text-sm font-bold border border-white/5 group-hover:bg-white group-hover:text-black transition-colors">
                                                    Start Here
                                                </span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={handleAiAnalyze}
                                                    disabled={analyzing}
                                                />
                                            </label>
                                        </div>

                                        <div className="space-y-8">
                                            <div className="space-y-4">
                                                <Label className="uppercase text-xs font-bold text-gray-500 tracking-widest ml-1">Category</Label>
                                                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                                    {ISSUE_TYPES.map(type => (
                                                        <button
                                                            key={type}
                                                            onClick={() => setFormData({ ...formData, issueType: type })}
                                                            className={cn(
                                                                "py-4 px-4 rounded-xl text-xs font-bold text-left transition-all border relative overflow-hidden group hover:scale-[1.02] active:scale-[0.98]",
                                                                currentIssueType === type
                                                                    ? "border-purple-500 bg-purple-600 text-white shadow-lg shadow-purple-500/20"
                                                                    : "border-white/10 bg-[#1a1a1a] text-gray-400 hover:border-white/20 hover:text-white hover:bg-[#202020]"
                                                            )}
                                                        >
                                                            {type}
                                                            {currentIssueType === type && <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent pointer-events-none" />}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-4">
                                                <Label htmlFor="title" className="uppercase text-xs font-bold text-gray-500 tracking-widest ml-1">Title</Label>
                                                <Input
                                                    id="title"
                                                    value={formData.title}
                                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                    placeholder="e.g., Broken Street Light"
                                                    className="h-14 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4 text-base"
                                                />
                                            </div>

                                            <div className="space-y-4">
                                                <Label htmlFor="desc" className="uppercase text-xs font-bold text-gray-500 tracking-widest ml-1">Details</Label>
                                                <Textarea
                                                    id="desc"
                                                    rows={4}
                                                    value={formData.description}
                                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                    placeholder="Provide specific details..."
                                                    className="p-4 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 text-base resize-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 2 && (
                                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full flex flex-col">
                                    <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Pinpoint Location</h2>
                                    <p className="text-gray-400 font-medium mb-8">Help us find the exact spot.</p>

                                    <div className="grid grid-cols-1 gap-4 mb-6">
                                        <div className="space-y-3">
                                            <Label className="uppercase text-xs font-bold text-gray-500 tracking-widest ml-1">District</Label>
                                            <DistrictSelector selected={formData.district} onSelect={(d) => setFormData({ ...formData, district: d })} />
                                        </div>
                                        <div className="space-y-3">
                                            <Label htmlFor="address" className="uppercase text-xs font-bold text-gray-500 tracking-widest ml-1">Address / Landmark</Label>
                                            <Input
                                                id="address"
                                                value={formData.address}
                                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                                placeholder="e.g., Near City Hospital, Main Road"
                                                className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4"
                                            />
                                        </div>
                                    </div>

                                    {/* Location Options */}
                                    <div className="space-y-4 mb-6">
                                        <Label className="uppercase text-xs font-bold text-gray-500 tracking-widest ml-1">Location Coordinates</Label>

                                        {/* Use Current Location Button */}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (navigator.geolocation) {
                                                    toast.info('Getting your location...');
                                                    navigator.geolocation.getCurrentPosition(
                                                        (position) => {
                                                            setFormData({
                                                                ...formData,
                                                                latitude: position.coords.latitude,
                                                                longitude: position.coords.longitude
                                                            });
                                                            toast.success('Location captured!');
                                                        },
                                                        (error) => {
                                                            toast.error('Could not get location. Please enter manually.');
                                                            console.error(error);
                                                        }
                                                    );
                                                } else {
                                                    toast.error('Geolocation not supported by your browser.');
                                                }
                                            }}
                                            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/20"
                                        >
                                            <MapPin size={20} />
                                            Use My Current Location
                                        </button>

                                        {/* Manual Coordinates Input */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="latitude" className="text-xs font-bold text-gray-400">Latitude</Label>
                                                <Input
                                                    id="latitude"
                                                    type="number"
                                                    step="any"
                                                    value={formData.latitude}
                                                    onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) || 0 })}
                                                    placeholder="23.3441"
                                                    className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4"
                                                />
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="longitude" className="text-xs font-bold text-gray-400">Longitude</Label>
                                                <Input
                                                    id="longitude"
                                                    type="number"
                                                    step="any"
                                                    value={formData.longitude}
                                                    onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) || 0 })}
                                                    placeholder="85.3096"
                                                    className="h-12 bg-[#1a1a1a] border-white/10 rounded-xl text-white placeholder:text-gray-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 px-4"
                                                />
                                            </div>
                                        </div>

                                        {/* Current Location Display */}
                                        <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex items-center gap-3">
                                            <MapPin size={20} className="text-purple-400 flex-shrink-0" />
                                            <div className="text-sm">
                                                <p className="text-gray-400 font-medium">Current coordinates:</p>
                                                <p className="text-white font-mono font-bold">
                                                    {formData.latitude.toFixed(6)}, {formData.longitude.toFixed(6)}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 3 && (
                                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="h-full flex flex-col">
                                    <div>
                                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Upload Evidence</h2>
                                        <p className="text-gray-400 font-medium mb-8">Photos help prioritize the issue.</p>
                                    </div>

                                    <div className="flex-1 flex flex-col">
                                        {filesPreview.length === 0 ? (
                                            <label className="flex-1 border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center gap-6 cursor-pointer hover:border-purple-500/50 hover:bg-purple-500/5 transition-all group relative overflow-hidden bg-[#1a1a1a]/50">
                                                <input type="file" multiple accept="image/*" className="hidden" onChange={handleFileChange} />

                                                <div className="w-24 h-24 bg-[#202020] rounded-3xl flex items-center justify-center text-gray-500 group-hover:text-purple-400 group-hover:scale-110 group-hover:bg-[#252525] transition-all relative z-10 shadow-lg">
                                                    <Upload size={40} />
                                                </div>
                                                <div className="text-center relative z-10">
                                                    <span className="font-bold text-gray-300 group-hover:text-white text-xl block mb-2">Click to Upload</span>
                                                    <span className="text-xs font-bold text-gray-600 uppercase tracking-wider bg-black/20 px-3 py-1 rounded-full">JPG, PNG supported</span>
                                                </div>
                                            </label>
                                        ) : (
                                            <div className="flex-1 bg-[#1a1a1a]/50 rounded-3xl border border-white/5 p-6 overflow-y-auto custom-scrollbar">
                                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                                    {filesPreview.map((src, i) => (
                                                        <div key={i} className="aspect-square rounded-2xl overflow-hidden relative group shadow-sm border border-white/5">
                                                            <img src={src} alt="Preview" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                                                <button
                                                                    onClick={() => removeFile(i)}
                                                                    className="p-3 bg-red-500/20 text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-all transform hover:scale-110 border border-red-500/20"
                                                                >
                                                                    <Sparkles size={18} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ))}
                                                    <label className="aspect-square border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-purple-500/50 hover:bg-purple-500/5 transition-all group bg-[#151515]">
                                                        <input type="file" multiple accept="image/*" className="hidden" onChange={handleFileChange} />
                                                        <div className="w-12 h-12 bg-[#202020] rounded-xl flex items-center justify-center text-gray-500 group-hover:text-purple-400 transition-colors">
                                                            <Upload size={24} />
                                                        </div>
                                                        <span className="text-[10px] font-bold text-gray-500 group-hover:text-purple-400 uppercase tracking-wider">Add More</span>
                                                    </label>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            )}

                            {step === 4 && (
                                <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center h-full text-center p-8 bg-gradient-to-b from-emerald-500/10 to-transparent rounded-[2.5rem] border border-emerald-500/20">
                                    <div className="w-40 h-40 bg-[#151515] rounded-full flex items-center justify-center text-emerald-500 mb-8 shadow-[0_0_40px_rgba(16,185,129,0.2)] relative border border-white/5">
                                        <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping" />
                                        <CheckCircle2 size={80} className="relative z-10" />
                                    </div>
                                    <h2 className="text-5xl font-black text-white mb-6 tracking-tight">Received!</h2>
                                    <p className="text-gray-400 text-lg max-w-sm mx-auto mb-12 font-medium leading-relaxed">
                                        Thank you for being an active citizen. We have logged your report and will investigate shortly.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 w-full max-w-sm">
                                        <Button size="lg" onClick={() => navigate('/issues')} className="h-14 flex-1 rounded-xl text-lg font-bold bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg shadow-emerald-500/20">
                                            View Feed
                                        </Button>
                                        <Button size="lg" variant="outline" onClick={() => { setStep(1); setFormData({ ...formData, title: '', description: '', files: [] }); setFilesPreview([]); }} className="h-14 flex-1 rounded-xl text-lg font-bold border-white/10 bg-transparent text-white hover:bg-white/5">
                                            Report Another
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Navigation Buttons for Form */}
                        {step < 4 && (
                            <div className="fixed bottom-0 left-0 right-0 md:absolute p-6 md:px-12 md:py-10 bg-[#121212]/98 backdrop-blur-xl border-t border-white/5 flex justify-between items-center md:rounded-b-[2.5rem] z-30 shadow-2xl">
                                <Button
                                    variant="ghost"
                                    onClick={() => step > 1 && setStep(step - 1)}
                                    className={cn("text-gray-400 hover:text-white hover:bg-white/5 px-6 rounded-xl h-12", step === 1 && "opacity-0 pointer-events-none")}
                                >
                                    <ChevronLeft size={18} className="mr-2" /> Back
                                </Button>

                                {step === 3 ? (
                                    <div className="flex flex-col items-end gap-2">
                                        {formData.files.length > 0 && (
                                            <span className="text-xs font-bold text-green-400 px-3 py-1 bg-green-500/20 rounded-full">
                                                ✓ {formData.files.length} file{formData.files.length > 1 ? 's' : ''} ready
                                            </span>
                                        )}
                                        <Button
                                            size="lg"
                                            onClick={handleSubmit}
                                            disabled={loading}
                                            className="rounded-xl px-10 h-14 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold shadow-lg shadow-purple-500/20 transition-all transform hover:scale-[1.02]"
                                        >
                                            {loading ? (
                                                <>Processing...</>
                                            ) : (
                                                <>Submit Report <Send size={18} className="ml-2" /></>
                                            )}
                                        </Button>
                                    </div>
                                ) : (
                                    <Button
                                        size="lg"
                                        onClick={() => setStep(step + 1)}
                                        className="rounded-xl px-10 h-14 bg-white text-black hover:bg-gray-200 font-bold shadow-lg transition-all transform hover:scale-[1.02]"
                                    >
                                        Continue <ChevronRight size={18} className="ml-2" />
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ReportIssue;

