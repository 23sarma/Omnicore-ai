import React, { useState } from 'react';
import { OmniCoreIcon } from './icons/OmniCoreIcon';
import { PhotoIcon } from './icons/PhotoIcon';
import { VideoIcon } from './icons/VideoIcon';
import { MusicIcon } from './icons/MusicIcon';
import { PdfIcon } from './icons/PdfIcon';
import { CodeIcon } from './icons/CodeIcon';
import { BrainIcon } from './icons/BrainIcon';
import { BookIcon } from './icons/BookIcon';
import { ServerIcon } from './icons/ServerIcon';
import { EssayIcon } from './icons/EssayIcon';
import { ResumeIcon } from './icons/ResumeIcon';
import { AnalyzeIcon } from './icons/AnalyzeIcon';
import { StoryIcon } from './icons/StoryIcon';
import { BusinessIcon } from './icons/BusinessIcon';
import { LawyerIcon } from './icons/LawyerIcon';
import { FitnessIcon } from './icons/FitnessIcon';
import { InteriorDesignIcon } from './icons/InteriorDesignIcon';
import { UXReviewerIcon } from './icons/UXReviewerIcon';
import { DietPlannerIcon } from './icons/DietPlannerIcon';
import { TimeSchedulerIcon } from './icons/TimeSchedulerIcon';
import { BlogWriterIcon } from './icons/BlogWriterIcon';
import { CodeOptimizeIcon } from './icons/CodeOptimizeIcon';

export type ToolType = 'Text' | 'Image' | 'Video' | 'Audio' | 'System';

export interface Tool {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  type: ToolType;
  category: 'Creative' | 'Productivity' | 'Knowledge' | 'Business' | 'System' | 'Lifestyle';
  description: string;
  defaultPrompt?: string;
}

export const allTools: Tool[] = [
  // Creative
  { name: 'Logo Creator', icon: OmniCoreIcon, type: 'Image', category: 'Creative', description: 'Design futuristic logos with AI.', defaultPrompt: 'Design a futuristic AI logo named "OmniCore AI", combining elements of a glowing digital brain, circuitry, and a galaxy core. Use neon blue and black theme. Style: sci-fi, cyberpunk, minimalistic, ultra-sharp.' },
  { name: 'Photo Generator', icon: PhotoIcon, type: 'Image', category: 'Creative', description: 'Create hyper-realistic photos from text.', defaultPrompt: 'A hyper-realistic photo of a cybernetic wolf prowling through a neon-lit forest.' },
  { name: 'Video Generator', icon: VideoIcon, type: 'Video', category: 'Creative', description: 'Produce high-quality video clips via simulation.' },
  { name: 'Music & Song Creator', icon: MusicIcon, type: 'Audio', category: 'Creative', description: 'Compose lyrics and generate audio performances.' },
  { name: 'Story Generator', icon: StoryIcon, type: 'Text', category: 'Creative', description: 'Write compelling stories and narratives.' },
  { name: 'Auto Blog Writer', icon: BlogWriterIcon, type: 'Text', category: 'Creative', description: 'Generate engaging, well-structured blog posts.'},
  { name: 'Interior Design AI', icon: InteriorDesignIcon, type: 'Image', category: 'Creative', description: 'Generate interior design concepts from a description.', defaultPrompt: 'A minimalist living room with a sunken sofa, large windows overlooking a bamboo forest, and a central hanging fireplace. Style: Japandi, serene, modern.'},
  
  // Productivity
  { name: 'PDF Content Creator', icon: PdfIcon, type: 'Text', category: 'Productivity', description: 'Generate and format content for PDF documents.' },
  { name: 'Coding Assistant', icon: CodeIcon, type: 'Text', category: 'Productivity', description: 'Get help with writing and debugging code.' },
  { name: 'Resume Builder', icon: ResumeIcon, type: 'Text', category: 'Productivity', description: 'Craft professional resumes tailored to your needs.' },
  { name: 'AI Document Analyzer', icon: AnalyzeIcon, type: 'Text', category: 'Productivity', description: 'Analyze and summarize complex documents.' },
  { name: 'Auto Essay Writer', icon: EssayIcon, type: 'Text', category: 'Productivity', description: 'Generate well-structured academic essays.' },
  { name: 'AI UX Reviewer', icon: UXReviewerIcon, type: 'Text', category: 'Productivity', description: 'Get expert feedback on UX design concepts.'},
  { name: 'Time Scheduler', icon: TimeSchedulerIcon, type: 'Text', category: 'Productivity', description: 'Organize tasks and generate efficient schedules.'},

  // Knowledge
  { name: 'Problem Solver', icon: BrainIcon, type: 'Text', category: 'Knowledge', description: 'Break down and solve complex problems.' },
  { name: 'Knowledge Tutor', icon: BookIcon, type: 'Text', category: 'Knowledge', description: 'Get expert explanations on any subject.' },
  
  // Business
  { name: 'Business Name Generator', icon: BusinessIcon, type: 'Text', category: 'Business', description: 'Create unique and catchy business names.' },
  { name: 'AI Lawyer Tool', icon: LawyerIcon, type: 'Text', category: 'Business', description: 'Get general information on legal concepts.' },

  // Lifestyle
  { name: 'Fitness Planner', icon: FitnessIcon, type: 'Text', category: 'Lifestyle', description: 'Generate personalized fitness plans.' },
  { name: 'Diet Planner', icon: DietPlannerIcon, type: 'Text', category: 'Lifestyle', description: 'Create personalized diet and nutrition plans.'},
  
  // System
  { name: 'System Diagnostics & Repair', icon: ServerIcon, type: 'Text', category: 'System', description: 'Simulate internal system diagnostics and repair.' },
  { name: 'Codebase Optimizer', icon: CodeOptimizeIcon, type: 'Text', category: 'System', description: 'Analyze and optimize internal code structures.', defaultPrompt: 'Analyze the following hypothetical issue: "Sub-system latency detected in the cognitive model during high-load generative tasks." Propose an optimization protocol.' },
];


interface ModuleLibraryProps {
    onSelectTool: (tool: Tool) => void;
    activeToolName: string;
}

const ModuleLibrary: React.FC<ModuleLibraryProps> = ({ onSelectTool, activeToolName }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', ...Array.from(new Set(allTools.map(t => t.category)))];

    const filteredTools = allTools.filter(tool => {
        const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
        const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || tool.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="w-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)] flex flex-col h-[70vh] min-h-[500px]">
            <h2 className="text-xl text-cyan-400/80 tracking-widest text-center mb-6 uppercase">
                &gt; Module Library
            </h2>
            
            <input
                type="text"
                placeholder="Search modules..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-2 mb-4 bg-black/50 border border-cyan-400/50 rounded-md focus:ring-2 focus:ring-cyan-400 focus:outline-none text-gray-200 caret-cyan-400"
            />

            <div className="flex flex-wrap gap-2 mb-4">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`px-3 py-1 text-xs rounded-full transition-colors ${
                            selectedCategory === category
                                ? 'bg-cyan-500 text-black font-bold'
                                : 'bg-cyan-900/70 text-cyan-200 hover:bg-cyan-800'
                        }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="flex-grow overflow-y-auto pr-2">
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredTools.map(tool => {
                        const isActive = tool.name === activeToolName;
                        const Icon = tool.icon;
                        return (
                             <div
                                key={tool.name}
                                onClick={() => onSelectTool(tool)}
                                className={`
                                p-3 rounded-lg border flex items-center gap-3 transition-all duration-200 cursor-pointer h-full
                                ${
                                    isActive
                                    ? 'bg-cyan-600/70 border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.5)] scale-105'
                                    : 'bg-cyan-900/40 border-cyan-500/50 hover:bg-cyan-900/70 hover:border-cyan-500'
                                }
                                `}
                            >
                                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-white' : 'text-cyan-400'}`} />
                                <div className="flex-grow">
                                    <h3 className={`font-bold text-sm ${isActive ? 'text-white' : 'text-cyan-300'}`}>
                                        {tool.name}
                                    </h3>
                                    <p className={`text-xs mt-1 ${isActive ? 'text-gray-200' : 'text-gray-400'}`}>
                                        {tool.description}
                                    </p>
                                </div>
                            </div>
                        )
                    })}
                 </div>
            </div>
        </div>
    )
}

export default ModuleLibrary;
