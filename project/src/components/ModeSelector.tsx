import { VisualizationMode } from '../types/modes';
import { Cpu, Clock, Database } from 'lucide-react';

interface ModeSelectorProps {
  mode: VisualizationMode;
  onModeChange: (mode: VisualizationMode) => void;
}

export default function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 border-2 border-pink-rose/50 mb-6">
      <div className="flex flex-wrap gap-3 justify-center">
        <button
          onClick={() => onModeChange('normal')}
          className={`flex-1 min-w-[150px] px-4 py-3 rounded-xl font-semibold transition-all ${
            mode === 'normal'
              ? 'bg-gradient-to-r from-red-brick to-red-brick/90 text-white shadow-lg'
              : 'bg-pink-cream text-red-brick hover:bg-pink-rose'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Database size={18} />
            <span>Normal Heap</span>
          </div>
        </button>
        
        <button
          onClick={() => onModeChange('process-scheduling')}
          className={`flex-1 min-w-[150px] px-4 py-3 rounded-xl font-semibold transition-all ${
            mode === 'process-scheduling'
              ? 'bg-gradient-to-r from-red-brick to-red-brick/90 text-white shadow-lg'
              : 'bg-pink-cream text-red-brick hover:bg-pink-rose'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Cpu size={18} />
            <span>OS Process Scheduling</span>
          </div>
        </button>
        
        <button
          onClick={() => onModeChange('event-simulation')}
          className={`flex-1 min-w-[150px] px-4 py-3 rounded-xl font-semibold transition-all ${
            mode === 'event-simulation'
              ? 'bg-gradient-to-r from-red-brick to-red-brick/90 text-white shadow-lg'
              : 'bg-pink-cream text-red-brick hover:bg-pink-rose'
          }`}
        >
          <div className="flex items-center justify-center gap-2">
            <Clock size={18} />
            <span>Event Simulation</span>
          </div>
        </button>
      </div>
    </div>
  );
}

