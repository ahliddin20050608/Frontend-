import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Brain, BarChart3, ShieldCheck, Zap, Globe } from 'lucide-react';
import Card from './Card';

const features = [
    { icon: Scan, title: 'Neural OCR Matrix', desc: 'Reads erratic handwriting, cross-outs, and geometric optical marks perfectly with custom neural networks.' },
    { icon: Brain, title: 'Context Grading AI', desc: 'Validates non-structured long form technical text by matching vector embeddings against target rubrics.' },
    { icon: BarChart3, title: 'Predictive Analytics', desc: 'Identifies class-wide comprehension deficiencies and forecasts optimization curves automatically.' },
    { icon: ShieldCheck, title: 'Error Guard Infrastructure', desc: 'Flags edge-case evaluation discrepancies or missing metrics for manual administrative override.' },
    { icon: Zap, title: 'Instant Output Pipelines', desc: 'Generates structured JSON schemas, Excel matrices, and clean PDF report arrays instantly.' },
    { icon: Globe, title: 'Multi-Lingual Resolution', desc: 'Natively processes and evaluates across 40+ global academic lexicons seamlessly.' }
];

const Features = () => {
    return (
        <section className="bg-slate-50/60 py-24 px-6 lg:px-20 border-t border-b border-slate-100 relative overflow-hidden">
            <div className="max-w-7xl mx-auto space-y-16">
                <div className="text-center space-y-3">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">Engineered for Academic Infrastructure</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-base">A production-level system designed to replace traditional manual grading pipelines with instant analytics infrastructure.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feat, index) => (
                        <Card key={index} hoverEffect={true} className="!bg-white">
                            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 mb-5">
                                <feat.icon className="size-5" />
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mb-2">{feat.title}</h3>
                            <p className="text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;