import React, { useState, useEffect, useRef } from 'react';
import { Figma, Play, ArrowRight, Layout, Users, FileText, CheckCircle, Database, ChevronRight, ChevronLeft, Sparkles, Layers, Lightbulb, GitBranch } from 'lucide-react';
import { MockScreen } from './MockScreen';

// Data Structure for IA
interface IA_Node {
    label: string;
    children?: IA_Node[];
}

const iaData: IA_Node = {
    label: "Navigation",
    children: [
        { label: "Welcome message & Logo" },
        {
            label: "Teams",
            children: [
                { label: "Universal Search bar" },
                {
                    label: "Add New user",
                    children: [
                        { label: "New Role" },
                        { label: "New User" }
                    ]
                },
                {
                    label: "Role Categories",
                    children: [{ label: "All" }, { label: "Viewer" }, { label: "Reviewer" }, { label: "Approver" }]
                },
                {
                    label: "Filter",
                    children: [{ label: "Recently added" }, { label: "A to Z" }]
                },
                {
                    label: "View mode",
                    children: [{ label: "List" }, { label: "Grid" }]
                },
                {
                    label: "Card",
                    children: [
                        {
                            label: "User",
                            children: [{ label: "Profile img" }, { label: "Name" }, { label: "Gmail" }]
                        },
                        { label: "Role" },
                        {
                            label: "Permission",
                            children: [{ label: "On/Off" }]
                        },
                        {
                            label: "Action",
                            children: [{ label: "Edit" }, { label: "Delete" }]
                        }
                    ]
                }
            ]
        },
        {
            label: "Workflow",
            children: [
                { label: "Universal search bar" },
                {
                    label: "Add card button",
                    children: [
                        {
                            label: "Information",
                            children: [
                                { label: "Task Name" },
                                { label: "Instructions" },
                                {
                                    label: "Assign role",
                                    children: [{ label: "Team Role" }, { label: "Individual user" }]
                                }
                            ]
                        },
                        {
                            label: "Logic",
                            children: [
                                {
                                    label: "Connect",
                                    children: [{ label: "Choose task 1" }, { label: "Choose task 2" }]
                                },
                                {
                                    label: "Operations",
                                    children: [{ label: "Choose task 1", children: [{ label: "IF/Else", children: [{ label: "Choose Task 2" }] }] }]
                                }
                            ]
                        },
                        {
                            label: "Lists",
                            children: [
                                { label: "Connect", children: [{ label: "Show T1 connect T2" }] },
                                { label: "Operations", children: [{ label: "Show T1 op T2" }] }
                            ]
                        },
                        {
                            label: "Canvas",
                            children: [
                                { label: "Cards", children: [{ label: "Edit" }, { label: "Delete" }] },
                                { label: "Wire" }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            label: "Monitoring",
            children: [
                { label: "Universal search bar" },
                { label: "By Date View" },
                {
                    label: "Kanban board",
                    children: [
                        {
                            label: "Active",
                            children: [
                                {
                                    label: "Card",
                                    children: [
                                        { label: "Order id" },
                                        { label: "Reason" },
                                        { label: "Assistant" },
                                        { label: "Date/Day" },
                                        { label: "Options", children: [{ label: "Note" }, { label: "Delete" }] }
                                    ]
                                }
                            ]
                        },
                        { label: "Pending" },
                        { label: "Approved" },
                        { label: "Reject/Blocked" }
                    ]
                }
            ]
        },
        { label: "Settings" },
        { label: "Logout" }
    ]
};

// Recursive Tree Node Component
const TreeNode: React.FC<{ node: IA_Node; isRoot?: boolean }> = ({ node, isRoot = false }) => {
    // Only expand the root by default. All sub-nodes start collapsed.
    const [expanded, setExpanded] = useState(isRoot);
    const prevExpanded = useRef(expanded);
    const nodeRef = useRef<HTMLDivElement>(null);
    const hasChildren = node.children && node.children.length > 0;

    const handleToggle = (e: React.MouseEvent) => {
        if (hasChildren) {
            e.stopPropagation();
            setExpanded(!expanded);
        }
    };

    useEffect(() => {
        if (prevExpanded.current !== expanded) {
            if (expanded && nodeRef.current) {
                // Delay slightly to allow layout to update (children to render)
                const timer = setTimeout(() => {
                    nodeRef.current?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center'
                    });
                }, 100);
                return () => clearTimeout(timer);
            }
            prevExpanded.current = expanded;
        }
    }, [expanded]);

    return (
        <div ref={nodeRef} className="flex items-center">
            {/* Node Content */}
            <div
                onClick={handleToggle}
                className={`
                flex items-center justify-center px-5 py-3 rounded-2xl border text-sm font-bold whitespace-nowrap shadow-sm transition-all z-20 relative
                ${hasChildren ? 'cursor-pointer hover:scale-105 hover:border-[#EBCDA6] hover:shadow-md' : ''}
                ${isRoot
                        ? 'bg-[#2C2520] text-white border-[#2C2520] text-base py-4 px-8 shadow-xl hover:bg-[#2C2520]'
                        : 'bg-white text-[#2C2520] border-[#2C2520]/10 hover:bg-[#FDFBF7]'
                    }
            `}>
                {node.label}

                {hasChildren && (
                    <div className={`ml-2 transition-transform duration-200 ${expanded ? 'rotate-90' : ''}`}>
                        <ChevronRight size={16} className={isRoot ? "text-[#EBCDA6]" : "text-[#2C2520]/40"} />
                    </div>
                )}

                {/* Horizontal Connector (Output from Parent to Children Container) */}
                {hasChildren && expanded && (
                    <div className="absolute right-0 top-1/2 -mr-12 w-12 h-0.5 bg-[#2C2520]/20 pointer-events-none" />
                )}
            </div>

            {/* Children Container */}
            {hasChildren && expanded && (
                <div className="flex flex-col ml-12 relative">
                    {node.children!.map((child, idx) => {
                        const isFirst = idx === 0;
                        const isLast = idx === node.children!.length - 1;
                        const isSingle = isFirst && isLast;

                        return (
                            <div key={idx} className="flex items-center relative pl-8 py-3 animate-in fade-in slide-in-from-left-2 duration-300">
                                {/* Horizontal Wire (Input to Child) */}
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-0.5 bg-[#2C2520]/20 pointer-events-none" />

                                {/* Vertical Spine Segments (To prevent overflow/extra lines) */}
                                {!isSingle && (
                                    <>
                                        {/* Line from top to center (for non-first items, or specifically to connect from above) */}
                                        {!isFirst && (
                                            <div className="absolute left-0 top-0 h-1/2 w-0.5 bg-[#2C2520]/20 pointer-events-none" />
                                        )}
                                        {/* Line from center to bottom (for non-last items, to connect to below) */}
                                        {!isLast && (
                                            <div className="absolute left-0 top-1/2 bottom-0 w-0.5 bg-[#2C2520]/20 pointer-events-none" />
                                        )}
                                    </>
                                )}

                                <TreeNode node={child} />
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};


export const CaseStudy: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Section Refs for Navigation
    const introRef = useRef<HTMLElement>(null);
    const mockupsRef = useRef<HTMLElement>(null);
    const designRef = useRef<HTMLDivElement>(null);

    // Scroll to top on load
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const scrollToSection = (ref: React.RefObject<HTMLElement | HTMLDivElement>) => {
        ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // Data for the slides
    const slides = [
        {
            id: 'dashboard',
            title: 'Dashboard Interface',
            desc: 'Centralized view of all invoice statuses with real-time metrics and team activity monitoring.',
            image: 'Teams 3.png'
        },
        {
            id: 'details',
            title: 'Task Detail View',
            desc: 'Granular control over line items, warranty checks, and assignee management in a focused view.',
            image: 'Workflow 1.png'
        },
        {
            id: 'settlement',
            title: 'Settlement Processing',
            desc: 'Automated payment processing flow with final vendor settlement and inventory synchronization.',
            image: 'Monitoring.png'
        }
    ];

    // Auto-play functionality
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // 5 seconds per slide

        return () => clearInterval(interval);
    }, [isPaused, slides.length]);

    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') {
                setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
            } else if (e.key === 'ArrowRight') {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [slides.length]);

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="min-h-screen w-full bg-[#FDFBF7] text-[#2C2520] font-sans overflow-x-hidden selection:bg-[#EBCDA6] selection:text-[#2C2520] pb-32">

            {/* Bottom Dock Navigation */}
            <nav className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50">
                <div className="flex items-center p-2 gap-1 bg-[#2C2520]/90 backdrop-blur-xl rounded-full border border-[#FDFBF7]/10 shadow-2xl shadow-[#2C2520]/40 text-[#FDFBF7]">
                    {/* Intro */}
                    <button
                        onClick={() => scrollToSection(introRef)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full hover:bg-white/10 transition-all font-bold text-sm group"
                    >
                        <Sparkles size={18} className="text-[#EBCDA6] group-hover:scale-110 transition-transform" />
                        <span>Introduction</span>
                    </button>

                    <div className="w-px h-6 bg-white/10 mx-1"></div>

                    {/* Mockups */}
                    <button
                        onClick={() => scrollToSection(mockupsRef)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full hover:bg-white/10 transition-all font-bold text-sm group"
                    >
                        <Layers size={18} className="text-[#EBCDA6] group-hover:scale-110 transition-transform" />
                        <span>Mockups</span>
                    </button>

                    <div className="w-px h-6 bg-white/10 mx-1"></div>

                    {/* Design Thinking */}
                    <button
                        onClick={() => scrollToSection(designRef)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full hover:bg-white/10 transition-all font-bold text-sm group"
                    >
                        <Lightbulb size={18} className="text-[#EBCDA6] group-hover:scale-110 transition-transform" />
                        <span>Design Thinking</span>
                    </button>
                </div>
            </nav>

            <div className="max-w-[1280px] mx-auto pt-32 px-12 space-y-40">

                {/* SECTION 1: Introduction */}
                <section ref={introRef} className="flex flex-col items-center text-center gap-10 scroll-mt-32">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EBCDA6]/30 text-[#2C2520] text-sm font-bold uppercase tracking-widest border border-[#EBCDA6]">
                        Product Design Case Study
                    </div>

                    <h1 className="text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight max-w-6xl">
                        B2B SaaS Admin Dashboard: <br />
                        <span className="text-[#EBCDA6] mix-blend-multiply italic pr-4">User Management</span>
                        & Workflow System
                    </h1>

                    <p className="text-2xl text-[#2C2520]/60 max-w-3xl leading-relaxed font-medium">
                        A modern B2B SaaS solution designed to streamline Warranty Claim operations, empowering Admin users to manage teams and define workflows with ease.
                    </p>

                    <div className="flex items-center gap-6 mt-8">
                        <a
                            href="https://www.figma.com/design/vDpFphgge9xKV7pRwZGesP/Invoice-management?node-id=0-1&t=UhhYWOZmCed2ahhj-1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-10 py-5 bg-[#2C2520] text-[#FDFBF7] rounded-2xl font-bold text-lg hover:bg-black hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#2C2520]/30 transition-all duration-300 group"
                        >
                            <Figma size={24} className="group-hover:scale-110 transition-transform" />
                            <span>View Design File</span>
                        </a>
                        <a
                            href="https://www.figma.com/proto/vDpFphgge9xKV7pRwZGesP/Invoice-management?page-id=0%3A1&node-id=4-8&p=f&viewport=101%2C255%2C0.19&t=NfLRhZuDouB1a1j2-1&scaling=contain&content-scaling=fixed&starting-point-node-id=4%3A8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 px-10 py-5 bg-[#EBE5DA] text-[#2C2520] rounded-2xl font-bold text-lg border-2 border-[#2C2520]/10 hover:bg-[#EBCDA6] hover:-translate-y-1 hover:shadow-lg hover:shadow-[#EBCDA6]/50 transition-all duration-300 group"
                        >
                            <Play size={24} fill="currentColor" className="group-hover:scale-110 transition-transform" />
                            <span>Try Prototype</span>
                        </a>
                    </div>
                </section>

                {/* SECTION 2: Mockups (Carousel) */}
                <section
                    ref={mockupsRef}
                    className="relative group/carousel select-none scroll-mt-24"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="flex items-end gap-6 mb-12">
                        <h2 className="text-5xl font-bold leading-none">Design <br />Preview</h2>
                        <div className="h-px flex-1 bg-[#2C2520]/10 mb-4 ml-8"></div>
                        {/* Manual Controls - Visible Top Right only */}
                        <div className="flex gap-3">
                            <button
                                onClick={prevSlide}
                                className="w-12 h-12 rounded-full border-2 border-[#2C2520]/10 flex items-center justify-center hover:bg-[#2C2520] hover:text-white transition-colors"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="w-12 h-12 rounded-full border-2 border-[#2C2520]/10 flex items-center justify-center hover:bg-[#2C2520] hover:text-white transition-colors"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </div>
                    </div>

                    {/* Carousel Container */}
                    <div className="w-full overflow-hidden rounded-[18px] border-[3px] border-[#2C2520] shadow-2xl bg-[#F5EFE6] relative">
                        {/* Sliding Track */}
                        <div
                            className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] will-change-transform"
                            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                        >
                            {slides.map((slide) => (
                                <div key={slide.id} className="w-full flex-shrink-0 relative">
                                    <img
                                        src={slide.image}
                                        className="w-full h-auto block p-1 rounded-[14px]"
                                        alt={slide.title}
                                    />
                                </div>
                            ))}
                        </div>
                        {/* Bottom Indicators - Centered */}
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                            {slides.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentSlide(idx)}
                                    className={`h-1.5 rounded-full transition-all duration-300 shadow-sm ${currentSlide === idx
                                        ? 'w-12 bg-white'
                                        : 'w-4 bg-white/50 hover:bg-white/80'
                                        }`}
                                    aria-label={`Go to slide ${idx + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 3: Design Thinking (Includes Approval Workflow & Research) */}
                <div ref={designRef} className="space-y-24 scroll-mt-24">

                    <div className="flex items-center gap-6">
                        <h2 className="text-4xl font-bold">Design Thinking</h2>
                        <div className="h-px flex-1 bg-[#2C2520]/10"></div>
                    </div>

                    {/* Approval Workflow Visualization */}
                    <section className="bg-[#EBE5DA]/30 p-12 md:p-20 rounded-[4rem] border border-[#2C2520]/5 relative overflow-hidden">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none"></div>

                        <div className="relative z-10">
                            <div className="flex items-center gap-6 mb-20">
                                <h3 className="text-3xl font-bold opacity-80">Admin Operations & Workflow</h3>
                            </div>

                            <div className="flex flex-col gap-24">

                                {/* Step 1 */}
                                <div className="flex flex-col items-center gap-8 w-full group cursor-default">
                                    <div className="relative w-full bg-white rounded-3xl border-2 border-[#2C2520]/10 shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:border-[#2C2520]/20">
                                        <img src="admin-workflow.gif" alt="Entry & Team Setup" className="w-full h-auto block" />
                                    </div>
                                    <span className="font-bold text-lg bg-white px-8 py-3 rounded-full border border-[#2C2520]/10 shadow-sm">1. Entry & Team Setup</span>
                                </div>

                                {/* Step 2 */}
                                <div className="flex flex-col items-center gap-8 w-full group cursor-default">
                                    <div className="relative w-full bg-white rounded-3xl border-2 border-[#2C2520]/10 shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:border-[#2C2520]/20">
                                        <img src="canva.gif" alt="Process Configuration" className="w-full h-auto block" />
                                    </div>
                                    <span className="font-bold text-lg bg-white px-8 py-3 rounded-full border border-[#2C2520]/10 shadow-sm">2. Process Configuration</span>
                                </div>

                                {/* Step 3 */}
                                <div className="flex flex-col items-center gap-8 w-full group cursor-default">
                                    <div className="relative w-full bg-white rounded-3xl border-2 border-[#2C2520]/10 shadow-lg overflow-hidden transition-transform duration-300 hover:shadow-xl hover:border-[#2C2520]/20">
                                        <img src="monitor.gif" alt="Live Tracking" className="w-full h-auto block" />
                                    </div>
                                    <span className="font-bold text-lg bg-white px-8 py-3 rounded-full border border-[#2C2520]/10 shadow-sm">3. Live Tracking</span>
                                </div>

                            </div>
                        </div>
                    </section>

                    {/* Research & Architecture Cards */}
                    <div className="flex flex-col gap-8">

                        {/* The Goal */}
                        <div className="bg-white p-12 rounded-[2.5rem] border border-[#2C2520]/5 shadow-sm hover:shadow-xl hover:border-[#2C2520]/10 transition-all duration-300 w-full">
                            <div className="flex flex-col md:flex-row gap-12 items-start">
                                <div className="md:w-1/3 flex-shrink-0">
                                    <div className="w-16 h-16 bg-[#F5EFE6] rounded-2xl flex items-center justify-center mb-6 text-[#2C2520]">
                                        <CheckCircle size={32} />
                                    </div>
                                    <h3 className="text-3xl font-bold mb-4">The Goal</h3>
                                    <p className="text-[#2C2520]/60 text-lg leading-relaxed">
                                        Manual Override feature that empowers the Admin as the final authority.
                                    </p>
                                </div>
                                <div className="flex-1 bg-[#FDFBF7] p-8 rounded-3xl border-l-8 border-[#EBCDA6] h-full flex flex-col justify-center">
                                    <strong className="block mb-2 text-xl text-[#2C2520]">System Transparency</strong>
                                    <p className="text-lg text-[#2C2520]/80">
                                        Ensuring the system never becomes a "black box" allowing the Admin to bypass automated logic and manually rectify "Actions" instantly.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Information Architecture (Replaces User Flow) */}
                        <div className="bg-white p-12 rounded-[2.5rem] border border-[#2C2520]/5 shadow-sm hover:shadow-xl hover:border-[#2C2520]/10 transition-all duration-300 w-full overflow-hidden">
                            <div className="flex flex-col gap-12 items-start h-full">
                                <div className="w-full flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-[#EBCDA6] rounded-2xl flex items-center justify-center text-[#2C2520]">
                                            <GitBranch size={32} />
                                        </div>
                                        <div>
                                            <h3 className="text-3xl font-bold">Information Architecture</h3>
                                            <p className="text-[#2C2520]/60 text-lg">System Mapping & Structure</p>
                                        </div>
                                    </div>
                                    <div className="text-sm font-bold uppercase tracking-widest text-[#2C2520]/30 border border-[#2C2520]/10 px-4 py-2 rounded-full">Sitemap Visualization</div>
                                </div>

                                {/* Interactive Tree Container */}
                                <div className="w-full overflow-x-auto pb-12 pt-4">
                                    <div className="min-w-max pr-12">
                                        <TreeNode node={iaData} isRoot={true} />
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                {/* Footer */}
                <footer className="border-t border-[#2C2520]/10 pt-16 pb-24 text-center">
                    <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="w-8 h-8 bg-[#2C2520] text-[#FDFBF7] rounded-lg flex items-center justify-center">
                            <Layout size={16} />
                        </div>
                        <span className="font-bold text-lg tracking-tight">InvoiceFlow</span>
                    </div>
                    <p className="text-[#2C2520]/40 text-sm">© 2026 InvoiceFlow Case Study. Designed with ❤️</p>
                </footer>

            </div>
        </div>
    );
};