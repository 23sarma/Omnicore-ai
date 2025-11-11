import React from 'react';

export interface Tool {
  name: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

interface ToolGridProps {
  tools: Tool[];
  activeTool: string;
  onSelectTool: (tool: string) => void;
}

const ToolGrid: React.FC<ToolGridProps> = ({ tools, activeTool, onSelectTool }) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-4">
      {tools.map((tool) => {
        const isActive = tool.name === activeTool;
        const Icon = tool.icon;
        return (
          <div
            key={tool.name}
            onClick={() => onSelectTool(tool.name)}
            className={`
              p-4 h-full rounded-lg border flex flex-col justify-between transition-all duration-300 cursor-pointer
              ${
                isActive
                  ? 'bg-cyan-700/60 border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.6)] scale-105'
                  : 'bg-cyan-900/50 border-cyan-500 shadow-[0_0_10px_rgba(0,255,255,0.3)] hover:bg-cyan-900/80 hover:shadow-[0_0_15px_rgba(0,255,255,0.5)]'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <Icon className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-cyan-400'}`} />
              <h3 className={`font-bold text-sm ${isActive ? 'text-white' : 'text-cyan-300'}`}>
                {tool.name}
              </h3>
            </div>
            <p className={`text-xs mt-2 self-end ${isActive ? 'text-green-300' : 'text-green-400/80'}`}>
              ONLINE
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default ToolGrid;
