
"use client";

import { IconInfoCircle } from "@tabler/icons-react";
import { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { IoIosArrowForward } from "react-icons/io";
import { PlusIcon } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import {
  Announcement,
  AnnouncementTag,
  AnnouncementTitle,
} from "@/components/kibo-ui/announcement";
import { ArrowUpRightIcon } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ChevronDown, Search, Trash2 } from "lucide-react"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
export default function BluejaySimulation() {
  const [exiting, setExiting] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [activeSection, setActiveSection] = useState('introduction');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [setupType, setSetupType] = useState<'quick' | 'custom' | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedType, setExpandedType] = useState<string | null>(null);
  const [goals, setGoals] = useState<{ text: string; calls: number }[]>([]);
  const [newGoal, setNewGoal] = useState('');
  const [newGoalCalls, setNewGoalCalls] = useState(1);
  const [personas, setPersonas] = useState<{ name: string; description: string; goal: string; calls: number }[]>([]);
  const [showPersonaForm, setShowPersonaForm] = useState(false);
  const [newPersona, setNewPersona] = useState({ name: '', description: '', goal: '', calls: 1 });
  const [simulations, setSimulations] = useState<Array<{
    id: string;
    name: string;
    date: string;
    totalCalls: number;
    goals: number;
    personas: number;
    status: string;
  }>>([]);
  
  // Configuration Settings State
  const [configSettings, setConfigSettings] = useState({
    enableStepwiseCalling: false,
    maxConcurrentCalls: 5,
    hangUpWhenTransferred: true,
    maxCallDuration: 20,
    digitalHumanNames: 'random',
    digitalHumanPhoneNumbers: 'random',
    defaultTextNumber: '+13146270314',
    defaultLanguage: 'english',
    defaultAccent: 'random',
    audioQuality: 'high',
    defaultVoiceSpeed: 'normal',
    defaultVerbosity: 'medium',
    defaultBackgroundNoise: 'none',
  });
  const [expandedConfigSection, setExpandedConfigSection] = useState<string | null>('simulation');

  const steps = [
    { number: 1, title: 'Setup Type' },
    { number: 2, title: 'Simulation Type' },
    { number: 3, title: 'Configuration' },
    { number: 4, title: 'Review' },
  ];

  const sections = useMemo(() => [
    { id: 'overview', label: 'Overview' },
    {
      id: 'user-flow', label: 'User Flow',
      subSections: [
        { id: 'simulation-type', label: 'Simulation Type Selection' },
        { id: 'configuration', label: 'Configuration Steps' },
        { id: 'review-create', label: 'Review & Create' }
      ]
    },
    { id: 'component-architecture', label: 'Component Architecture' },
    { id: 'state-management', label: 'State Management' },
    { id: 'design-decisions', label: 'Design Decisions' },
    { id: 'implementation', label: 'Implementation Details' },
    { id: 'demo', label: 'Interactive Demo' }
  ], []);

  useEffect(() => {
    // Theme initialization can be added here if needed
    const theme = localStorage.getItem("theme");
    if (theme) {
      // Handle theme
    }
  }, []);

  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => setLoaded(true), 50);
    return () => {
      document.body.style.cursor = "";
      document.body.style.overflow = "";
      clearTimeout(timeout);
    };
  }, []);

  // Intersection Observer for tracking active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };


    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach(section => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }

      if (section.subSections) {
        section.subSections.forEach(subSection => {
          const subElement = document.getElementById(subSection.id);
          if (subElement) {
            observer.observe(subElement);
          }
        });
      }
    });



    return () => observer.disconnect();
  }, [loaded, sections]);

  const handleBack = () => {
    setExiting(true);
    setTimeout(() => {
      router.push("https://devp.ca/innovation");
    }, 200);
  };

  const smoothScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  const textColor = "#ffffff";
  const fadedText = "#9ca3af"; // muted text
  const fadedLabel = "#a1a1aa"; // slightly stronger muted label
  const bgColor = "#0e0e0e";

  const NavigationItem = ({ section, isActive }: { section: { id: string; label: string }, isActive: boolean }) => (
    <li className="relative">
      <button
        onClick={() => smoothScrollToSection(section.id)}
        className="flex items-center w-full text-left transition-all duration-300 ease-out hover:translate-x-1"
        style={{
          color: isActive ? textColor : fadedText,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          paddingLeft: isActive ? "1rem" : "0"
        }}
      >
        <div
          className="absolute left-0 transition-all duration-300 ease-out"
          style={{
            opacity: isActive ? 1 : 0,
            transform: isActive ? 'translateX(0)' : 'translateX(-8px)'
          }}
        >
          <IoIosArrowForward size={12} color="#ffffff" />
        </div>
        <span className="transition-all duration-300">
          {section.label}
        </span>
      </button>
    </li>
  );

  const SubNavigationItem = ({ subSection, isActive }: { subSection: { id: string; label: string }, isActive: boolean }) => (
    <li className="relative ml-4">
      <button
        onClick={() => smoothScrollToSection(subSection.id)}
        className="flex items-center w-full text-left transition-all duration-300 ease-out hover:translate-x-1"
        style={{
          color: isActive ? textColor : fadedText,
          background: "none",
          border: "none",
          cursor: "pointer",
          padding: 0,
          paddingLeft: isActive ? "1rem" : "0",
          fontSize: "0.8rem"
        }}
      >
        <div
          className="absolute left-0 transition-all duration-300 ease-out"
          style={{
            opacity: isActive ? 1 : 0,
            transform: isActive ? 'translateX(0)' : 'translateX(-8px)'
          }}
        >
          <IoIosArrowForward size={10} color="#ffffff" />
        </div>
        <span className="transition-all duration-300">
          {subSection.label}
        </span>
      </button>
    </li>
  );

  return (
    <>
      <style jsx global>{`
        /* Custom scrollbar styles for webkit browsers (Chrome, Safari, Edge) */
        .custom-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
          border-radius: 10px;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #d1d5db;
          border-radius: 10px;
          border: 2px solid transparent;
          background-clip: content-box;
        }
        
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background-color: #9ca3af;
        }
        
        /* Custom scrollbar for Firefox */
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: #d1d5db transparent;
        }
        
        /* For better compatibility across browsers */
        .custom-scrollbar {
          scrollbar-gutter: stable;
        }

        /* Smooth arrow animation */
        .nav-arrow {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
      <div
        className={`h-screen flex flex-col font-sans transition-all duration-700 ease-in-out ${loaded && !exiting ? "opacity-100 blur-none" : "opacity-0 blur-sm"
          }`}
        style={{ background: bgColor, color: textColor }}
      >
        <div className="flex-shrink-0 px-4 sm:px-6 py-6">
          <div className="mx-auto max-w-6xl">
            <button
              onClick={handleBack}
              className="relative group border-none bg-none text-[0.9rem] pb-0.5 cursor-pointer ml-2 sm:ml-6 mt-6 sm:mt-10"
              style={{ color: fadedText }}
              onMouseOver={(e) => (e.currentTarget.style.color = textColor)}
              onMouseOut={(e) => (e.currentTarget.style.color = fadedText)}
            >
              ← Dev Patel
              <span className="absolute left-0 -bottom-0.5 h-0.25 w-full bg-current origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="mx-auto w-full max-w-6xl px-2 sm:px-4 pb-16 flex flex-col lg:flex-row gap-0 lg:gap-8">
            <aside className="hidden lg:block w-64 sticky top-20 self-start">
              <nav>
                <h3 className="inline-flex items-center gap-2" style={{ color: 'white', fontSize: "0.9rem", marginBottom: "1rem" }}>
                  Table of Contents
                </h3>
                <ul style={{ fontSize: "0.85rem" }} className="space-y-3">
                  {sections.map((section) => (
                    <div key={section.id}>
                      <NavigationItem
                        section={section}
                        isActive={activeSection === section.id}
                      />
                      {section.subSections && (
                        <ul className="space-y-2 mt-2">
                          {section.subSections.map((subSection) => (
                            <SubNavigationItem
                              key={subSection.id}
                              subSection={subSection}
                              isActive={activeSection === subSection.id}
                            />
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </ul>
              </nav>
            </aside>
            <div className="flex-1 w-full max-w-3xl p-1" style={{ overflowX: "hidden" }}>

              <p style={{ fontSize: "0.6rem", color: fadedText }}>
                October 7th, 2025
              </p>

              <header className="space-y-4 mt-3">
                <h1 style={{ fontSize: "1.8rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  Bluejay - Simulation Flow

                </h1>


                <p style={{ fontSize: "0.9rem", color: fadedText }}>
                  As a candidate, you are tasked with coming up with and implementing a design for the simulation creation flow on Bluejay. This flow allows users to choose their simulation types and configure new simulations for their needs. The data can be mocked.              </p>

                <div className="flex flex-col gap-2 sm:flex-row sm:gap-x-2 sm:gap-y-0">
                  <Announcement style={{ border: "1px solid #3a3a3a", background: "#111111" }}>
                    <AnnouncementTag>UX Design</AnnouncementTag>
                    <AnnouncementTitle>
                      Multi-Step Flow
                      <ArrowUpRightIcon className="shrink-0 text-muted-foreground" size={16} />
                    </AnnouncementTitle>
                  </Announcement>

                  <Announcement style={{ border: "1px solid #3a3a3a", background: "#111111" }}>
                    <AnnouncementTag>React</AnnouncementTag>
                    <AnnouncementTitle>
                      Component Architecture
                      <ArrowUpRightIcon className="shrink-0 text-muted-foreground" size={16} />
                    </AnnouncementTitle>
                  </Announcement>

                  <Announcement style={{ border: "1px solid #3a3a3a", background: "#111111" }}>
                    <AnnouncementTag>State</AnnouncementTag>
                    <AnnouncementTitle>
                      Form Management
                      <ArrowUpRightIcon className="shrink-0 text-muted-foreground" size={16} />
                    </AnnouncementTitle>
                  </Announcement>
                </div>


              </header>

              <div className="mt-8 rounded-2xl" style={{ background: "#111111" }}>
                <img src="/hero3.png" alt="Bluejay Simulation Hero" className="w-full h-auto object-cover rounded-2xl"></img>
              </div>

              <nav className="mt-10 lg:hidden">
                <h3 className="inline-flex items-center gap-2" style={{ color: fadedLabel, fontSize: "0.8rem", marginBottom: "1rem" }}>
                  <IconInfoCircle size={"0.8rem"} color={textColor} /> Table of Contents
                </h3>
                <ul style={{ fontSize: "0.85rem" }} className="space-y-3">
                  {sections.map((section) => (
                    <div key={section.id}>
                      <NavigationItem
                        section={section}
                        isActive={activeSection === section.id}
                      />
                      {section.subSections && (
                        <ul className="space-y-2 mt-2">
                          {section.subSections.map((subSection) => (
                            <SubNavigationItem
                              key={subSection.id}
                              subSection={subSection}
                              isActive={activeSection === subSection.id}
                            />
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </ul>
              </nav>

              <article className="prose prose-invert max-w-none mt-10">
                <section id="overview">
                  <h2 style={{ fontSize: "1.5rem" }}>Overview</h2>
                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "0.5rem" }}>
                    This design focuses on creating an intuitive, efficient simulation creation flow for Bluejay. The goal is to minimize friction while maintaining flexibility for different simulation types: goal adherence, workflow adherence, and transcript-based simulations.
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Key Objectives:</strong>
                    <br></br>
                    • Reduce clicks in the critical path by intelligently grouping related settings
                    <br></br>
                    • Provide contextual guidance without overwhelming the user
                    <br></br>
                    • Enable quick iteration with smart defaults and templates
                    <br></br>
                    • Support both novice and power users with progressive disclosure
                  </p>
                </section>

                <section id="user-flow">
                  <h2 style={{ fontSize: "1.5rem", marginTop: "2rem" }}>User Flow</h2>

                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "0.5rem" }}>
                    <strong style={{ color: textColor }}>Current Implementation Issues</strong>
                    <br></br>
                    <br></br>
                    The existing simulation creation modal suffers from several UX friction points that hinder adoption. Users encounter an overwhelming single-screen interface that presents all configuration options simultaneously—simulation type, test counts, digital human settings, and metrics—creating a form-filling experience rather than a guided workflow. This approach forces users to make numerous decisions upfront, scroll through dense option lists, and manually configure settings that could be intelligently defaulted. The high click count and cognitive load particularly impact first-time users, who may abandon the flow before completion.
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Proposed Solution</strong>
                    <br></br>
                    <br></br>
                    This redesign addresses these issues through progressive disclosure and intelligent defaults. By breaking the flow into focused steps, pre-selecting common configurations, and surfacing options contextually based on prior selections, we reduce both visual clutter and decision fatigue. Quick-start templates for popular simulation types enable one-click creation, while power users retain full customization through an &quot;Advanced&quot; path. The result is a dramatically lower barrier to entry and faster time-to-value.
                  </p>

                  <p id="simulation-type" style={{ color: fadedText, fontSize: "0.9rem", marginTop: "1.5rem" }}>
                    <strong style={{ color: textColor }}>Step 1: Setup Type</strong>
                    <br></br>
                    <br></br>
                    Users choose between Quick Start (pre-configured templates) or Custom Setup (full control). This initial decision streamlines the flow by setting appropriate defaults.
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Design Decision:</span> Two large, centered cards with clear descriptions reduce cognitive load and help users make confident decisions without reading extensive documentation.
                  </p>

                  <p id="configuration" style={{ color: fadedText, fontSize: "0.9rem", marginTop: "1.5rem" }}>
                    <strong style={{ color: textColor }}>Step 2: Simulation Type Selection & Configuration</strong>
                    <br></br>
                    <br></br>
                    A searchable, scrollable list of 8 simulation types, each expandable to reveal configuration options:
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Goal Adherence</span> - Add goals manually or auto-generate with AI. Each goal includes a call count. Real-time summary panel shows total calls.
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Customer Personas</span> - Create detailed personas with name, description, goal, and call count. Form includes validation and smooth animations.
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Other Types</span> - Workflow Adherence, Natural Language Generation, Replay from Transcript, System Performance, Previous Humans, and Custom Upload options.
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Key Features:</strong>
                    <br></br>
                    • Live search with smooth fade/slide animations
                    <br></br>
                    • Expandable rows prevent overwhelming users with all options at once
                    <br></br>
                    • Side panel summary updates in real-time showing total calls and breakdown by type
                    <br></br>
                    • Counter buttons (+/-) for intuitive call count adjustment
                  </p>

                  <p id="review-create" style={{ color: fadedText, fontSize: "0.9rem", marginTop: "1.5rem" }}>
                    <strong style={{ color: textColor }}>Step 3: Advanced Configuration</strong>
                    <br></br>
                    <br></br>
                    Three collapsible sections with smooth height animations:
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Simulation Settings</span> - Checkboxes for stepwise calling and hang-up behavior. Sliders for max concurrent calls (1-20) and call duration (1-60 min) with live value display.
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Digital Human Settings</span> - Dropdowns for names, phone numbers, language, accent, audio quality, voice speed, verbosity, and background noise. Input field for default text number.
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Custom Metrics</span> - Placeholder for future metric configuration.
                    <br></br>
                    <br></br>
                    Scrollable container (max 500px) prevents overwhelming users with too many options at once.
                  </p>

                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "1.5rem" }}>
                    <strong style={{ color: textColor }}>Step 4: Review & Launch</strong>
                    <br></br>
                    <br></br>
                    Final review screen showing complete configuration before launching the simulation.
                  </p>
                </section>

                <section id="component-architecture">
                  <h2 style={{ fontSize: "1.5rem", marginTop: "2rem" }}>Technical Implementation</h2>
                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "0.5rem" }}>
                    <strong style={{ color: textColor }}>Technology Stack:</strong>
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Next.js 15</span> - React framework with App Router for optimal performance
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">TypeScript</span> - Type-safe development with strict mode enabled
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Framer Motion</span> - Smooth animations for step transitions, expandable sections, and interactive elements
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">shadcn/ui</span> - Accessible component library (Dialog, Input, Textarea, Checkbox, Slider, Select)
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">TailwindCSS</span> - Utility-first styling with custom scrollbar and dark mode support
                  </p>
                </section>

                <section id="state-management">
                  <h2 style={{ fontSize: "1.5rem", marginTop: "2rem" }}>State Management & Architecture</h2>
                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "0.5rem" }}>
                    <strong style={{ color: textColor }}>React State Management:</strong>
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">useState</span> - Local component state for form inputs, step navigation, and UI toggles
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Goals & Personas</span> - Arrays of objects with text/name, description, goal, and call counts
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Configuration Settings</span> - Single object holding all advanced settings with smart defaults
                    <br></br>
                    <br></br>
                    <span className="text-white font-mono bg-white/10 px-1 rounded">Dynamic Calculations</span> - Real-time total call count computed from goals and personas arrays
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Animation Strategy:</strong>
                    <br></br>
                    <br></br>
                    • Step transitions use slide + fade (300ms easeInOut)
                    <br></br>
                    • Expandable sections animate height from 0 to auto with AnimatePresence
                    <br></br>
                    • Search filtering includes exit animations (items slide out to right)
                    <br></br>
                    • Staggered entrance delays (0.1s, 0.2s, 0.3s) for configuration sections
                    <br></br>
                    • Side panel slides in from right when goals/personas are added
                  </p>
                </section>

                <section id="design-decisions">
                  <h2 style={{ fontSize: "1.5rem", marginTop: "2rem" }}>Key Benefits & Design Decisions</h2>
                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "0.5rem" }}>
                    <strong style={{ color: textColor }}>Progressive Disclosure:</strong>
                    <br></br>
                    • Only 3-4 simulation types visible at once (scrollable list prevents overwhelm)
                    <br></br>
                    • Configuration options hidden until user expands a type
                    <br></br>
                    • Advanced settings collapsed by default with smooth animations
                    <br></br>
                    • Side panel summary only appears after adding goals/personas
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Reduced Cognitive Load:</strong>
                    <br></br>
                    • Step-by-step flow breaks complex task into manageable chunks
                    <br></br>
                    • Progress indicator shows current position and remaining steps
                    <br></br>
                    • Dynamic title changes to show current step name
                    <br></br>
                    • Search functionality helps users quickly find relevant simulation types
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Intuitive Interactions:</strong>
                    <br></br>
                    • Counter buttons (+/-) more intuitive than number inputs
                    <br></br>
                    • Sliders for ranges (concurrent calls, duration) with live value display
                    <br></br>
                    • Dropdowns for discrete choices (language, accent, quality)
                    <br></br>
                    • Checkboxes for boolean settings with clear labels
                    <br></br>
                    • Enter key submits forms, reducing mouse dependency
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Real-time Feedback:</strong>
                    <br></br>
                    • Call counts update instantly in side panel summary
                    <br></br>
                    • Smooth animations provide visual confirmation of actions
                    <br></br>
                    • Hover states on all interactive elements
                    <br></br>
                    • Expandable sections show/hide with height animations
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Accessibility & Performance:</strong>
                    <br></br>
                    • shadcn/ui components include built-in ARIA labels
                    <br></br>
                    • Custom scrollbar maintains visual consistency
                    <br></br>
                    • Framer Motion optimized for 60fps animations
                    <br></br>
                    • Modal width increased to 1200px for better content visibility
                  </p>
                </section>

                {/* <section id="implementation">
                  <h2 style={{ fontSize: "1.5rem", marginTop: "2rem" }}>Implementation Details</h2>
                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "0.5rem" }}>
                    <strong style={{ color: textColor }}>Technology Stack:</strong>
                    <br></br>
                    • Next.js 15 with App Router for routing and SSR
                    <br></br>
                    • React Hook Form for form state and validation
                    <br></br>
                    • Zod for schema validation
                    <br></br>
                    • Framer Motion for smooth transitions
                    <br></br>
                    • TailwindCSS for styling
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Performance Considerations:</strong>
                    <br></br>
                    • Code splitting per step (lazy load future steps)
                    <br></br>
                    • Debounced auto-save to reduce localStorage writes
                    <br></br>
                    • Virtualized lists for large digital human collections
                    <br></br>
                    • Memoized expensive computations
                    <br></br>
                    <br></br>
                    <strong style={{ color: textColor }}>Testing Strategy:</strong>
                    <br></br>
                    • Unit tests for validation logic and state management
                    <br></br>
                    • Integration tests for multi-step flow
                    <br></br>
                    • E2E tests for critical paths
                    <br></br>
                    • Accessibility audits with axe-core
                  </p>
                </section> */}

                <section id="demo">
                  <h2 style={{ fontSize: "1.5rem", marginTop: "2rem" }}>Interactive Demo</h2>
                  <p style={{ color: fadedText, fontSize: "0.9rem", marginTop: "0.5rem", marginBottom: "1.5rem" }}>
                    Experience the simulation creation flow firsthand.
                  </p>

                  <div
                    className="rounded-xl border border-dashed p-12 flex flex-col items-center justify-center text-center"
                    style={{ borderColor: '#3a3a3a', background: 'transparent' }}
                  >
                    {simulations.length === 0 ? (
                      <Empty>
                        <EmptyHeader>
                          <EmptyMedia>
                            <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:grayscale">
                              <Avatar>
                                <AvatarImage src="https://media.licdn.com/dms/image/v2/D5635AQEaZ4cbuTdxxw/profile-framedphoto-shrink_800_800/B56ZkBq4gcHUAk-/0/1756669643195?e=1760493600&v=beta&t=jSvUKdejC4zsLoIU_884gdLPvCLtbqSTHmJoWhYNAQU" alt="@shadcn" />
                                <AvatarFallback>RV</AvatarFallback>
                              </Avatar>
                              <Avatar>
                                <AvatarImage
                                  src="https://media.licdn.com/dms/image/v2/D4D03AQEWWHtrtzLctg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1727717224541?e=1762992000&v=beta&t=x9UdnEZa6sTxQ_WGZOtW2iFNx3kyGF94WLJovc2JGTk"
                                  alt="@maxleiter"
                                />
                                <AvatarFallback>LR</AvatarFallback>
                              </Avatar>
                              <Avatar>
                                <AvatarImage
                                  src="https://media.licdn.com/dms/image/v2/D5603AQHZsOksNRx8XQ/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1707184906639?e=1762992000&v=beta&t=Gfk7fRtBbtV37Imv6JIYaMoY1ZYSI84yehZALh6n6Sg"
                                  alt="@evilrabbit"
                                />
                                <AvatarFallback>ER</AvatarFallback>
                              </Avatar>
                            </div>
                          </EmptyMedia>
                          <EmptyTitle>No Existing Simulations</EmptyTitle>
                          <EmptyDescription>
                          Test your voice agent with real-world simulations. Each simulation runs mulitple calls to your agent, measuring performance against selected metrics.

                          </EmptyDescription>
                        </EmptyHeader>
                        <EmptyContent>
                          <Button size="sm" style={{ cursor: "pointer" }} onClick={() => setIsModalOpen(true)}>
                            <PlusIcon />
                            Create
                          </Button>
                        </EmptyContent>
                      </Empty>
                    ) : (
                      <div className="w-full text-left space-y-4">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-medium">Your Simulations</h3>
                          <Button size="sm" onClick={() => setIsModalOpen(true)}>
                            <PlusIcon size={16} />
                            Create New
                          </Button>
                        </div>
                        <div className="grid gap-4">
                          {simulations.map((sim) => (
                            <div key={sim.id} className="border rounded-lg p-6 hover:border-primary/50 transition-colors">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <h4 className="text-lg font-medium mb-2">{sim.name}</h4>
                                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                    <span>Created: {sim.date}</span>
                                    <span>•</span>
                                    <span>{sim.totalCalls} total calls</span>
                                    <span>•</span>
                                    <span>{sim.goals} goals</span>
                                    <span>•</span>
                                    <span>{sim.personas} personas</span>
                                  </div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-500">
                                    {sim.status}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setSimulations(simulations.filter(s => s.id !== sim.id))}
                                    className="text-muted-foreground hover:text-destructive"
                                  >
                                    <Trash2 size={16} />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </section>
                <div className="mt-90"></div>
              </article>

              <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                <DialogContent className="sm:max-w-[1200px]">
                  <div className="flex gap-6">
                    {/* Main Content */}
                    <div className="flex-1">
                      <DialogHeader>
                        <div className="space-y-3">
                          <p className="text-sm text-muted-foreground">Create Your Simulation</p>
                          <DialogTitle className="font-normal">
                            <AnimatePresence mode="wait">
                              <motion.span
                                key={`title-${currentStep}`}
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                transition={{ duration: 0.2 }}
                              >
                                {steps.find(s => s.number === currentStep)?.title}
                              </motion.span>
                            </AnimatePresence>
                          </DialogTitle>
                        </div>
                      </DialogHeader>

                  {/* Progress Tracker */}
                  <div className="py-4">
                    <div className="mb-8">
                      {/* Circles and Lines */}
                      <div className="flex items-center justify-between mb-3">
                        {steps.map((step, index) => (
                          <div key={step.number} className="flex items-center" style={{ flex: index === steps.length - 1 ? '0 0 auto' : '1 1 0' }}>
                            <div
                              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                                currentStep === step.number
                                  ? 'bg-primary text-primary-foreground'
                                  : currentStep > step.number
                                  ? 'bg-primary/20 text-primary'
                                  : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              {currentStep > step.number ? '✓' : step.number}
                            </div>
                            {index < steps.length - 1 && (
                              <div
                                className={`h-[2px] flex-1 mx-2 transition-all ${
                                  currentStep > step.number ? 'bg-primary/20' : 'bg-muted'
                                }`}
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="min-h-[200px]">
                      <AnimatePresence mode="wait">
                        {currentStep === 1 && (
                          <motion.div
                            key="step-1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="space-y-4"
                          >
                            <div className="flex justify-center mt-16">
                              <div className="grid grid-cols-2 gap-4 max-w-xl">
                                <motion.button
                                  whileHover={{ scale: 1.02, borderColor: "hsl(var(--primary))" }}
                                  whileTap={{ scale: 0.98 }}
                                  onClick={() => {
                                    setSetupType('quick');
                                    setCurrentStep(2);
                                  }}
                                  className="p-8 border-2 rounded-lg transition-all text-left space-y-2 flex flex-col justify-center"
                                >
                                 
                                  <div className="font-regular text-md">Quick Start</div>
                                  <div className="text-sm text-muted-foreground">
                                    Pre-configured templates for common use cases
                                  </div>
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.02, borderColor: "hsl(var(--primary))" }}
                                  whileTap={{ scale: 0.98 }}
                                  onClick={() => {
                                    setSetupType('quick');
                                    setCurrentStep(2);
                                  }}
                                  className="p-8 border-2 rounded-lg transition-all text-left space-y-2 flex flex-col justify-center"
                                >
                                 
                                  <div className="font-regular text-md">Custom Setup</div>
                                  <div className="text-sm text-muted-foreground">
                                  Full control over all simulation settings
                                  </div>
                                </motion.button>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 2 && (
                          <motion.div
                            key="step-2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="space-y-4"
                          >
                            {/* Search/Filter */}
                            <div className="relative">
                              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
                              <Input
                                placeholder="Search simulation types..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-9"
                              />
                            </div>

                            {/* Simulation Types List */}
                            <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                              <AnimatePresence mode="popLayout">
                                {(() => {
                                  const goalCalls = goals.reduce((sum, g) => sum + g.calls, 0);
                                  const personaCalls = personas.reduce((sum, p) => sum + p.calls, 0);
                                  
                                  return [
                                    { 
                                      id: 'goal-adherence',
                                      title: 'Goal Adherence', 
                                      desc: 'Track how well your agent adheres to its goals (uses auto-generated digital humans)',
                                      count: goalCalls
                                    },
                                    { 
                                      id: 'workflow-adherence',
                                      title: 'Workflow Adherence', 
                                      desc: 'Test your agent\'s ability to follow defined workflows (test count auto-calculated)',
                                      count: 0
                                    },
                                    { 
                                      id: 'customer-personas',
                                      title: 'Customer Personas', 
                                      desc: 'Generate calls using different customer persona types (uses auto-generated digital humans)',
                                      count: personaCalls
                                    },
                                    { 
                                      id: 'natural-language',
                                      title: 'Generate from Natural Language', 
                                      desc: 'Generate digital humans from custom prompts (uses AI-generated digital humans)',
                                      count: 0
                                    },
                                    { 
                                      id: 'replay-transcript',
                                      title: 'Replay from Transcript', 
                                      desc: 'Replay calls from transcripts with identified problems and success criteria',
                                      count: 0
                                    },
                                    { 
                                      id: 'system-performance',
                                      title: 'System Performance & Security', 
                                      desc: 'Assess technical performance, reliability, and scalability (uses auto-generated digital humans)',
                                      count: 0
                                    },
                                    { 
                                      id: 'previous-humans',
                                      title: 'Use previous humans and communities', 
                                      desc: 'Pick existing communities of digital humans from your org',
                                      count: 0
                                    },
                                    { 
                                      id: 'upload-custom',
                                      title: 'Upload Custom Digital Humans', 
                                      desc: 'Manually upload your own digital humans to our system via CSV file',
                                      count: 0
                                    },
                                  ];
                                })()
                                  .filter(item => 
                                    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
                                  )
                                  .map((item) => (
                                  <motion.div
                                    key={item.id}
                                    layout
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
                                    transition={{ duration: 0.3, ease: "easeOut" }}
                                    className="border rounded-lg overflow-hidden"
                                  >
                                    <button
                                      onClick={() => setExpandedType(expandedType === item.id ? null : item.id)}
                                      className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                                    >
                                      <div className="flex-1">
                                        <div className="font-regular text-md">{item.title}</div>
                                        <div className="text-sm text-muted-foreground mt-1">
                                          {item.desc}
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-3">
                                        <span className="text-sm text-muted-foreground">{item.count}</span>
                                        <ChevronDown 
                                          className={`transition-transform ${expandedType === item.id ? 'rotate-180' : ''}`}
                                          size={20}
                                        />
                                      </div>
                                    </button>
                                    
                                    <AnimatePresence>
                                      {expandedType === item.id && (
                                        <motion.div
                                          initial={{ height: 0, opacity: 0 }}
                                          animate={{ height: 'auto', opacity: 1 }}
                                          exit={{ height: 0, opacity: 0 }}
                                          transition={{ duration: 0.2 }}
                                          className="border-t p-4 bg-muted/20"
                                        >
                                          {item.id === 'goal-adherence' ? (
                                            <div className="space-y-4">
                                              {/* Auto Generate Goals */}
                                              <div className="space-y-2">
                                                <label className="text-sm font-regular">Auto Generate Goals</label>
                                                <div className="flex gap-2 mt-2">
                                                  <Input 
                                                    placeholder="Describe what goals to generate..."
                                                    className="flex-1"
                                                  />
                                                  <Button size="sm" variant="outline">
                                                    Generate
                                                  </Button>
                                                </div>
                                                <p className="text-xs text-muted-foreground">
                                                  AI will generate relevant goals based on your description
                                                </p>
                                              </div>

                                              {/* Divider */}
                                              <div className="relative">
                                                <div className="absolute inset-0 flex items-center">
                                                  <span className="w-full border-t" />
                                                </div>
                                                <div className="relative flex justify-center text-xs uppercase">
                                                  <span className="bg-muted/20 px-2 text-muted-foreground">or</span>
                                                </div>
                                              </div>

                                              {/* Manual Add Goals */}
                                              <div className="space-y-2">
                                                <label className="text-sm font-regular mb-2">Add Goals Manually</label>
                                                <div className="flex gap-2 mt-2">
                                                  <Input 
                                                    placeholder="Enter a goal..."
                                                    value={newGoal}
                                                    onChange={(e) => setNewGoal(e.target.value)}
                                                    onKeyPress={(e) => {
                                                      if (e.key === 'Enter' && newGoal.trim()) {
                                                        setGoals([...goals, { text: newGoal.trim(), calls: newGoalCalls }]);
                                                        setNewGoal('');
                                                        setNewGoalCalls(1);
                                                      }
                                                    }}
                                                    className="flex-1"
                                                  />
                                                  <div className="flex items-center gap-1 border rounded-md px-2">
                                                    <Button
                                                      size="sm"
                                                      variant="ghost"
                                                      className="h-8 w-8 p-0"
                                                      onClick={() => setNewGoalCalls(Math.max(1, newGoalCalls - 1))}
                                                    >
                                                      −
                                                    </Button>
                                                    <span className="w-8 text-center text-sm">{newGoalCalls}</span>
                                                    <Button
                                                      size="sm"
                                                      variant="ghost"
                                                      className="h-8 w-8 p-0"
                                                      onClick={() => setNewGoalCalls(newGoalCalls + 1)}
                                                    >
                                                      +
                                                    </Button>
                                                  </div>
                                                  <Button 
                                                    size="sm" 
                                                    onClick={() => {
                                                      if (newGoal.trim()) {
                                                        setGoals([...goals, { text: newGoal.trim(), calls: newGoalCalls }]);
                                                        setNewGoal('');
                                                        setNewGoalCalls(1);
                                                      }
                                                    }}
                                                  >
                                                    <PlusIcon size={16} />
                                                    Add
                                                  </Button>
                                                </div>

                                                {/* Goals List */}
                                                {goals.length > 0 && (
                                                  <div className="mt-3 space-y-2">
                                                    <p className="text-xs text-muted-foreground">Goals ({goals.length})</p>
                                                    <div className="space-y-1">
                                                      {goals.map((goal, idx) => (
                                                        <motion.div
                                                          key={idx}
                                                          initial={{ opacity: 0, x: -10 }}
                                                          animate={{ opacity: 1, x: 0 }}
                                                          exit={{ opacity: 0, x: 10 }}
                                                          className="flex items-center justify-between p-2 bg-background rounded border text-sm"
                                                        >
                                                          <span className="flex-1">{goal.text}</span>
                                                          <span className="text-xs text-muted-foreground mr-2">{goal.calls} calls</span>
                                                          <button
                                                            onClick={() => setGoals(goals.filter((_, i) => i !== idx))}
                                                            className="text-muted-foreground hover:text-foreground"
                                                          >
                                                            ×
                                                          </button>
                                                        </motion.div>
                                                      ))}
                                                    </div>
                                                  </div>
                                                )}
                                              </div>
                                            </div>
                                          ) : item.id === 'customer-personas' ? (
                                            <div className="space-y-4">
                                              {/* Create Persona Button */}
                                              {!showPersonaForm && (
                                                <Button 
                                                  onClick={() => setShowPersonaForm(true)}
                                                  variant="outline"
                                                  className="w-full"
                                                >
                                                  <PlusIcon size={16} className="mr-2" />
                                                  Create Customer Persona
                                                </Button>
                                              )}

                                              {/* Persona Form */}
                                              {showPersonaForm && (
                                                <motion.div
                                                  initial={{ opacity: 0, y: -10 }}
                                                  animate={{ opacity: 1, y: 0 }}
                                                  className="space-y-4 p-4 border rounded-lg bg-background"
                                                >
                                                  <div className="flex items-center justify-between mb-2">
                                                    <h4 className="text-sm font-medium">Create Customer Persona</h4>
                                                    <button
                                                      onClick={() => {
                                                        setShowPersonaForm(false);
                                                        setNewPersona({ name: '', description: '', goal: '', calls: 1 });
                                                      }}
                                                      className="text-muted-foreground hover:text-foreground"
                                                    >
                                                      ×
                                                    </button>
                                                  </div>
                                                  <p className="text-xs text-muted-foreground">
                                                    Define a customer persona that represents the type of people who will interact with your agent.
                                                  </p>

                                                  {/* Persona Name */}
                                                  <div className="space-y-2">
                                                    <label className="text-sm font-regular">Persona Name</label>
                                                    <Input
                                                      placeholder="e.g., Busy Professional"
                                                      value={newPersona.name}
                                                      onChange={(e) => setNewPersona({ ...newPersona, name: e.target.value })}
                                                    />
                                                    <p className="text-xs text-muted-foreground">
                                                      the name that represents this customer type
                                                    </p>
                                                  </div>

                                                  {/* Description */}
                                                  <div className="space-y-2">
                                                    <label className="text-sm font-regular">Description</label>
                                                    <Textarea
                                                      placeholder="e.g., A working professional with limited time who values efficiency and clear communication. Tends to be direct and prefers quick resolutions. Often multitasking during calls."
                                                      value={newPersona.description}
                                                      onChange={(e) => setNewPersona({ ...newPersona, description: e.target.value })}
                                                      className="min-h-[100px]"
                                                    />
                                                    <p className="text-xs text-muted-foreground">
                                                      psychographics, conversational behaviors, desires, etc.
                                                    </p>
                                                  </div>

                                                  {/* Goal */}
                                                  <div className="space-y-2">
                                                    <label className="text-sm font-regular">Goal</label>
                                                    <Textarea
                                                      placeholder="e.g., Schedule an appointment quickly without having to repeat information multiple times"
                                                      value={newPersona.goal}
                                                      onChange={(e) => setNewPersona({ ...newPersona, goal: e.target.value })}
                                                      className="min-h-[80px]"
                                                    />
                                                    <p className="text-xs text-muted-foreground">
                                                      what they want to accomplish when calling the agent
                                                    </p>
                                                  </div>

                                                  {/* Calls Counter */}
                                                  <div className="space-y-2">
                                                    <label className="text-sm font-regular">Number of Calls</label>
                                                    <div className="flex items-center gap-1 border rounded-md px-2 w-fit">
                                                      <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-8 w-8 p-0"
                                                        onClick={() => setNewPersona({ ...newPersona, calls: Math.max(1, newPersona.calls - 1) })}
                                                      >
                                                        −
                                                      </Button>
                                                      <span className="w-8 text-center text-sm">{newPersona.calls}</span>
                                                      <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="h-8 w-8 p-0"
                                                        onClick={() => setNewPersona({ ...newPersona, calls: newPersona.calls + 1 })}
                                                      >
                                                        +
                                                      </Button>
                                                    </div>
                                                  </div>

                                                  {/* Action Buttons */}
                                                  <div className="flex gap-2 justify-end pt-2">
                                                    <Button
                                                      variant="outline"
                                                      size="sm"
                                                      onClick={() => {
                                                        setShowPersonaForm(false);
                                                        setNewPersona({ name: '', description: '', goal: '', calls: 1 });
                                                      }}
                                                    >
                                                      Cancel
                                                    </Button>
                                                    <Button
                                                      size="sm"
                                                      onClick={() => {
                                                        if (newPersona.name.trim() && newPersona.description.trim() && newPersona.goal.trim()) {
                                                          setPersonas([...personas, newPersona]);
                                                          setShowPersonaForm(false);
                                                          setNewPersona({ name: '', description: '', goal: '', calls: 1 });
                                                        }
                                                      }}
                                                    >
                                                      Create Persona
                                                    </Button>
                                                  </div>
                                                </motion.div>
                                              )}

                                              {/* Personas List */}
                                              {personas.length > 0 && (
                                                <div className="space-y-2">
                                                  <p className="text-xs text-muted-foreground">Personas ({personas.length})</p>
                                                  <div className="space-y-2">
                                                    {personas.map((persona, idx) => (
                                                      <motion.div
                                                        key={idx}
                                                        initial={{ opacity: 0, y: -10 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        className="p-3 border rounded-lg bg-background"
                                                      >
                                                        <div className="flex items-start justify-between">
                                                          <div className="flex-1">
                                                            <div className="font-medium text-sm">{persona.name}</div>
                                                            <div className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                                              {persona.description}
                                                            </div>
                                                            <div className="text-xs text-muted-foreground mt-2">
                                                              {persona.calls} calls
                                                            </div>
                                                          </div>
                                                          <button
                                                            onClick={() => setPersonas(personas.filter((_, i) => i !== idx))}
                                                            className="text-muted-foreground hover:text-foreground ml-2"
                                                          >
                                                            ×
                                                          </button>
                                                        </div>
                                                      </motion.div>
                                                    ))}
                                                  </div>
                                                </div>
                                              )}
                                            </div>
                                          ) : (
                                            <p className="text-sm text-muted-foreground">
                                              Configuration options will go here...
                                            </p>
                                          )}
                                        </motion.div>
                                      )}
                                    </AnimatePresence>
                                  </motion.div>
                                ))}
                              </AnimatePresence>
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 3 && (
                          <motion.div
                            key="step-3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="space-y-4"
                          >
                            <div className="flex items-center justify-between mb-4">
                              <h3 className="text-lg font-regular">Advanced Settings</h3>
                              <Button variant="outline" size="sm">
                                Save as Default
                              </Button>
                            </div>

                            {/* Scrollable Config Container */}
                            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                            {/* Simulation Settings */}
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.1 }}
                              className="border rounded-lg overflow-hidden"
                            >
                              <button
                                onClick={() => setExpandedConfigSection(expandedConfigSection === 'simulation' ? null : 'simulation')}
                                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                              >
                                <div>
                                  <div className="font-medium">Simulation Settings</div>
                                  <div className="text-sm text-muted-foreground">Configure how calls are handled during simulation</div>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-muted-foreground">2 selected</span>
                                  <ChevronDown className={`transition-transform duration-300 ${expandedConfigSection === 'simulation' ? 'rotate-180' : ''}`} size={20} />
                                </div>
                              </button>
                              <AnimatePresence>
                                {expandedConfigSection === 'simulation' && (
                                  <motion.div 
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="border-t"
                                  >
                                    <div className="p-4 space-y-4">
                                  <div className="flex items-center space-x-2">
                                    <Checkbox 
                                      id="stepwise"
                                      checked={configSettings.enableStepwiseCalling}
                                      onCheckedChange={(checked) => setConfigSettings({...configSettings, enableStepwiseCalling: checked as boolean})}
                                    />
                                    <label htmlFor="stepwise" className="text-sm font-regular cursor-pointer">
                                      Enable stepwise calling
                                    </label>
                                  </div>

                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                      <label className="text-sm font-regular">Max concurrent calls:</label>
                                      <div className="flex items-center gap-2">
                                        <span className="text-sm w-8">{configSettings.maxConcurrentCalls}</span>
                                        <span className="text-sm text-muted-foreground">calls</span>
                                      </div>
                                    </div>
                                    <Slider
                                      value={[configSettings.maxConcurrentCalls]}
                                      onValueChange={(value) => setConfigSettings({...configSettings, maxConcurrentCalls: value[0]})}
                                      max={20}
                                      min={1}
                                      step={1}
                                    />
                                  </div>

                                  <div className="flex items-center space-x-2">
                                    <Checkbox 
                                      id="hangup"
                                      checked={configSettings.hangUpWhenTransferred}
                                      onCheckedChange={(checked) => setConfigSettings({...configSettings, hangUpWhenTransferred: checked as boolean})}
                                    />
                                    <label htmlFor="hangup" className="text-sm font-regular cursor-pointer">
                                      Hang up when call is transferred
                                    </label>
                                  </div>

                                  <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                      <label className="text-sm font-regular">Max call duration:</label>
                                      <div className="flex items-center gap-2">
                                        <span className="text-sm w-8">{configSettings.maxCallDuration}</span>
                                        <span className="text-sm text-muted-foreground">minutes</span>
                                      </div>
                                    </div>
                                    <Slider
                                      value={[configSettings.maxCallDuration]}
                                      onValueChange={(value) => setConfigSettings({...configSettings, maxCallDuration: value[0]})}
                                      max={60}
                                      min={1}
                                      step={1}
                                    />
                                  </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>

                            {/* Digital Human Settings */}
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.2 }}
                              className="border rounded-lg overflow-hidden"
                            >
                              <button
                                onClick={() => setExpandedConfigSection(expandedConfigSection === 'digital-human' ? null : 'digital-human')}
                                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                              >
                                <div>
                                  <div className="font-medium">Digital Human Settings</div>
                                  <div className="text-sm text-muted-foreground">Configure default language and environment settings</div>
                                </div>
                                <ChevronDown className={`transition-transform duration-300 ${expandedConfigSection === 'digital-human' ? 'rotate-180' : ''}`} size={20} />
                              </button>
                              <AnimatePresence>
                                {expandedConfigSection === 'digital-human' && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="border-t"
                                  >
                                    <div className="p-4 space-y-4">
                                  <div className="space-y-2">
                                    <label className="text-sm font-regular">Digital Human Names</label>
                                    <Select value={configSettings.digitalHumanNames} onValueChange={(value) => setConfigSettings({...configSettings, digitalHumanNames: value})}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="random">Random</SelectItem>
                                        <SelectItem value="custom">Custom</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-sm font-regular">Digital Human Phone Numbers</label>
                                    <Select value={configSettings.digitalHumanPhoneNumbers} onValueChange={(value) => setConfigSettings({...configSettings, digitalHumanPhoneNumbers: value})}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="random">Random</SelectItem>
                                        <SelectItem value="custom">Custom</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-sm font-regular">Default Text Number</label>
                                    <Input value={configSettings.defaultTextNumber} onChange={(e) => setConfigSettings({...configSettings, defaultTextNumber: e.target.value})} />
                                  </div>

                                  <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                      <label className="text-sm font-regular">Default Language</label>
                                      <Select value={configSettings.defaultLanguage} onValueChange={(value) => setConfigSettings({...configSettings, defaultLanguage: value})}>
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="english">English</SelectItem>
                                          <SelectItem value="spanish">Spanish</SelectItem>
                                          <SelectItem value="french">French</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>

                                    <div className="space-y-2">
                                      <label className="text-sm font-regular">Default Accent</label>
                                      <Select value={configSettings.defaultAccent} onValueChange={(value) => setConfigSettings({...configSettings, defaultAccent: value})}>
                                        <SelectTrigger>
                                          <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                          <SelectItem value="random">Random</SelectItem>
                                          <SelectItem value="american">American</SelectItem>
                                          <SelectItem value="british">British</SelectItem>
                                        </SelectContent>
                                      </Select>
                                    </div>
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-sm font-regular">Audio Quality</label>
                                    <Select value={configSettings.audioQuality} onValueChange={(value) => setConfigSettings({...configSettings, audioQuality: value})}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="high">High</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="low">Low</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-sm font-regular">Default Voice Speed</label>
                                    <Select value={configSettings.defaultVoiceSpeed} onValueChange={(value) => setConfigSettings({...configSettings, defaultVoiceSpeed: value})}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="slow">Slow</SelectItem>
                                        <SelectItem value="normal">Normal - Default speech rate</SelectItem>
                                        <SelectItem value="fast">Fast</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-sm font-regular">Default Verbosity</label>
                                    <Select value={configSettings.defaultVerbosity} onValueChange={(value) => setConfigSettings({...configSettings, defaultVerbosity: value})}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="low">Low</SelectItem>
                                        <SelectItem value="medium">Medium</SelectItem>
                                        <SelectItem value="high">High</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>

                                  <div className="space-y-2">
                                    <label className="text-sm font-regular">Default Background Noise</label>
                                    <Select value={configSettings.defaultBackgroundNoise} onValueChange={(value) => setConfigSettings({...configSettings, defaultBackgroundNoise: value})}>
                                      <SelectTrigger>
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent>
                                        <SelectItem value="none">None</SelectItem>
                                        <SelectItem value="office">Office</SelectItem>
                                        <SelectItem value="street">Street</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>

                            {/* Custom Metrics Settings */}
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.3 }}
                              className="border rounded-lg overflow-hidden"
                            >
                              <button
                                onClick={() => setExpandedConfigSection(expandedConfigSection === 'metrics' ? null : 'metrics')}
                                className="w-full p-4 flex items-center justify-between hover:bg-muted/50 transition-colors text-left"
                              >
                                <div>
                                  <div className="font-medium">Custom Metrics Settings</div>
                                  <div className="text-sm text-muted-foreground">Select which custom metrics to evaluate during simulation</div>
                                </div>
                                <ChevronDown className={`transition-transform duration-300 ${expandedConfigSection === 'metrics' ? 'rotate-180' : ''}`} size={20} />
                              </button>
                              <AnimatePresence>
                                {expandedConfigSection === 'metrics' && (
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className="border-t"
                                  >
                                    <div className="p-4">
                                      <p className="text-sm text-muted-foreground">
                                        Custom metrics configuration will go here...
                                      </p>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </motion.div>
                            </div>
                          </motion.div>
                        )}

                        {currentStep === 4 && (
                          <motion.div
                            key="step-4"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="space-y-4"
                          >
                            <h3 className="text-lg font-semibold">Review & Launch</h3>
                            <p className="text-sm text-muted-foreground">
                              Review your simulation configuration...
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between mt-6 pt-4 border-t">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                        disabled={currentStep === 1}
                      >
                        Back
                      </Button>
                      {currentStep !== 1 && (
                        <Button
                          onClick={() => {
                            if (currentStep < 4) {
                              setCurrentStep(currentStep + 1);
                            } else {
                              // Launch simulation
                              const totalCalls = goals.reduce((sum, g) => sum + g.calls, 0) + personas.reduce((sum, p) => sum + p.calls, 0);
                              const newSimulation = {
                                id: Date.now().toString(),
                                name: `Simulation ${simulations.length + 1}`,
                                date: new Date().toLocaleDateString(),
                                totalCalls: totalCalls,
                                goals: goals.length,
                                personas: personas.length,
                                status: 'Running'
                              };
                              setSimulations([...simulations, newSimulation]);
                              setIsModalOpen(false);
                              setCurrentStep(1);
                              // Reset form
                              setGoals([]);
                              setPersonas([]);
                              setSetupType(null);
                              setExpandedType(null);
                            }
                          }}
                        >
                          {currentStep === 4 ? 'Launch Simulation' : 'Continue'}
                        </Button>
                      )}
                    </div>
                  </div>
                    </div>

                    {/* Side Panel Summary */}
                    {currentStep === 2 && (goals.length > 0 || personas.length > 0) && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="w-80 border-l pl-6"
                      >
                        <div className="sticky top-0">
                          <h3 className="text-sm font-medium mb-4">Summary</h3>
                          <div className="space-y-4">
                            {/* Total Calls */}
                            <div className="p-3 bg-muted/30 rounded-lg">
                              <div className="text-xs text-muted-foreground mb-1">Total Calls</div>
                              <div className="text-2xl font-semibold text-white">
                                {goals.reduce((sum, g) => sum + g.calls, 0) + personas.reduce((sum, p) => sum + p.calls, 0)} calls
                              </div>
                            </div>

                            {/* Goal Adherence Breakdown */}
                            {goals.length > 0 && (
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="w-2 h-2 rounded-full bg-white"></div>
                                  <span className="text-sm font-medium">Goal Adherence</span>
                                  <span className="text-sm text-muted-foreground ml-auto">
                                    {goals.reduce((sum, g) => sum + g.calls, 0)} calls
                                  </span>
                                </div>
                                <div className="ml-4 space-y-1">
                                  {goals.map((goal, idx) => (
                                    <div key={idx} className="text-xs text-muted-foreground flex justify-between">
                                      <span className="truncate flex-1 mr-2">{goal.text}</span>
                                      <span>{goal.calls} calls</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Customer Personas Breakdown */}
                            {personas.length > 0 && (
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <div className="w-2 h-2 rounded-full bg-white"></div>
                                  <span className="text-sm font-medium">Customer Personas</span>
                                  <span className="text-sm text-muted-foreground ml-auto">
                                    {personas.reduce((sum, p) => sum + p.calls, 0)} calls
                                  </span>
                                </div>
                                <div className="ml-4 space-y-1">
                                  {personas.map((persona, idx) => (
                                    <div key={idx} className="text-xs text-muted-foreground flex justify-between">
                                      <span className="truncate flex-1 mr-2">{persona.name}</span>
                                      <span>{persona.calls} calls</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              {/* <section className="hidden lg:block mt-12 grid grid-cols-2 gap-6">
              <div>
                <h3 className="inline-flex items-center gap-2" style={{ color: fadedLabel, fontSize: "0.8rem", marginBottom: "0.5rem" }}>
                  <IconCalendar size={"0.8rem"} color={textColor} /> Details
                </h3>
                <ul style={{ color: fadedText, fontSize: "0.85rem" }}>
                  <li>Co-Founder & Founding Engineer</li>
                  <li>August 2024 – Present</li>
                </ul>
              </div>
              <div>
                <h3 className="inline-flex items-center gap-2" style={{ color: fadedLabel, fontSize: "0.8rem", marginBottom: "0.5rem" }}>
                  <IconStack2 size={"0.8rem"} color={textColor} /> Tech Stack
                </h3>
                <ul style={{ color: fadedText, fontSize: "0.85rem" }}>
                  <li>Next.js</li>
                  <li>TypeScript</li>
                  <li>Amazon S3</li>
                  <li>Supabase</li>
                  <li>Firestore</li>
                </ul>
              </div>
            </section> */}


            </div>
          </div>
        </div>
      </div>
    </>
  );
}