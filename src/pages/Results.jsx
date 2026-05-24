import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import { Download, CheckCircle, XCircle, AlertTriangle, ArrowLeft } from 'lucide-react';

const Results = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50/40">
            <Navbar />
            <main className="max-w-4xl mx-auto px-6 py-12 space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <Button onClick={() => navigate('/scanner')} variant="secondary" className="!py-1.5 !px-3 text-xs mb-3"><ArrowLeft className="size-3.5" /> Return to Parse Loop</Button>
                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Vector Score Report Node</h1>
                        <p className="text-sm text-slate-400 font-mono">Execution GUID Reference: 8f2e1e-ocr-compiled</p>
                    </div>
                    <Button variant="glass"><Download className="size-4" /> Export Structured Output Schema</Button>
                </div>

                {/* Scoring Distribution Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <Card className="text-center space-y-1">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Aggregate Score</p>
                        <h2 className="text-4xl font-black text-slate-900">84 <span className="text-lg font-medium text-slate-400">/ 100</span></h2>
                    </Card>
                    <Card className="text-center space-y-1 border-l-4 border-l-emerald-500">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Validated Correct</p>
                        <h2 className="text-4xl font-black text-emerald-600">42 <span className="text-lg font-medium text-slate-400">Nodes</span></h2>
                    </Card>
                    <Card className="text-center space-y-1 border-l-4 border-l-rose-500">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Identified Errors</p>
                        <h2 className="text-4xl font-black text-rose-600">8 <span className="text-lg font-medium text-slate-400">Nodes</span></h2>
                    </Card>
                </div>

                {/* AI Synthetic Evaluation Critique Block */}
                <Card className="bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 border border-blue-100/60 space-y-3">
                    <h4 className="font-bold text-slate-900 text-sm tracking-wide uppercase text-blue-700">AI Context Evaluation Critique</h4>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">
                        Candidate displays hyper-functional execution structural understanding down question sequences 1 through 4. However, sudden critical semantic errors emerge inside long-form architectural question 5. Conceptual comprehension degradation specifically aligns with missing distributed computing consensus matrices. Suggest local remedial training loops matching Raft and Paxos synchronization structures.
                    </p>
                </Card>

                {/* Individual Line Response Vector Table Breakdown */}
                <Card className="space-y-4">
                    <h4 className="font-bold text-slate-900">Response Line Matrix Resolution Check</h4>
                    <div className="space-y-2">
                        {[
                            { id: "Vector Item 1", type: "Multiple Choice Vector", status: "correct", val: "Option C matched reference exactly." },
                            { id: "Vector Item 2", type: "Multiple Choice Vector", status: "correct", val: "Option A matched reference exactly." },
                            { id: "Vector Item 3", type: "Structured Text Block", status: "incorrect", val: "Missing primary criteria tracking elements." },
                            { id: "Vector Item 4", type: "Multiple Choice Vector", status: "warning", val: "Ambiguous OMR mark resolved via high-confidence fallback selection." }
                        ].map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center p-4 rounded-xl bg-slate-50 border border-slate-100 text-sm">
                                <div className="space-y-0.5">
                                    <p className="font-bold text-slate-900">{item.id} <span className="text-xs font-normal text-slate-400 ml-2">[{item.type}]</span></p>
                                    <p className="text-xs text-slate-500">{item.val}</p>
                                </div>
                                <div>
                                    {item.status === 'correct' && <CheckCircle className="text-emerald-600 size-5" />}
                                    {item.status === 'incorrect' && <XCircle className="text-rose-600 size-5" />}
                                    {item.status === 'warning' && <AlertTriangle className="text-amber-500 size-5" />}
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </main>
        </div>
    );
};

export default Results;