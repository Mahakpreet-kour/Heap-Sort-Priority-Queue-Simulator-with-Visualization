import { Process } from '../types/modes';
import { Operation } from '../types/heap';
import { Cpu, Zap, HardDrive, Monitor } from 'lucide-react';

interface ProcessInfoProps {
  heap: number[];
  processes: Map<number, Process>;
  currentStep: number;
  operations: Operation[];
  executingProcess: Process | null;
}

const getProcessIcon = (type: Process['type']) => {
  switch (type) {
    case 'real-time':
      return <Zap className="w-5 h-5 text-yellow-600" />;
    case 'system':
      return <Cpu className="w-5 h-5 text-blue-600" />;
    case 'user':
      return <Monitor className="w-5 h-5 text-green-600" />;
    case 'background':
      return <HardDrive className="w-5 h-5 text-gray-600" />;
  }
};

const getProcessTypeColor = (type: Process['type']) => {
  switch (type) {
    case 'real-time':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'system':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'user':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'background':
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
};

export default function ProcessInfo({ heap, processes, currentStep, operations, executingProcess }: ProcessInfoProps) {
  const currentOperation = currentStep >= 0 ? operations[currentStep] : null;
  const displayHeap = currentOperation ? currentOperation.heap : heap;

  return (
    <div className="space-y-6">
      {executingProcess && (
        <div className="bg-gradient-to-r from-red-brick/10 to-pink-terracotta/10 rounded-2xl shadow-xl p-6 border-2 border-red-brick animate-pulse">
          <div className="flex items-center gap-3 mb-3">
            <Cpu className="w-8 h-8 text-red-brick" />
            <div>
              <div className="text-lg font-bold text-red-brick">CPU Executing Process</div>
              <div className="text-sm text-red-brick/80">Currently running on CPU</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-red-brick/30">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                {getProcessIcon(executingProcess.type)}
                <div className="font-bold text-red-brick">{executingProcess.name}</div>
              </div>
              <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getProcessTypeColor(executingProcess.type)}`}>
                {executingProcess.type}
              </div>
            </div>
            <div className="text-sm text-red-brick/70 mb-2">{executingProcess.description}</div>
            <div className="text-sm font-semibold text-red-brick">
              Priority: {executingProcess.priority} (Highest)
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-rose/50">
        <h2 className="text-2xl font-bold text-red-brick mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-pink-terracotta to-red-brick rounded-full"></span>
          Process Queue (Ready Queue)
        </h2>
        <p className="text-sm text-red-brick/80 mb-4">
          CPU scheduler maintains processes in priority order. Higher priority processes execute first.
        </p>
        
        <div className="space-y-3">
          {displayHeap.length === 0 ? (
            <div className="text-center py-8 text-pink-terracotta">
              No processes in queue. Add a process to begin scheduling.
            </div>
          ) : (
            displayHeap.map((priority, index) => {
              const process = processes.get(priority);
              const isHighlighted = currentOperation?.highlightIndices?.includes(index);
              const isExtracted = currentOperation?.extractedValue === priority;
              
              if (!process) return null;
              
              return (
                <div
                  key={`${priority}-${index}`}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isExtracted
                      ? 'bg-red-brick/10 border-red-brick animate-pulse'
                      : isHighlighted
                      ? 'bg-pink-rose/30 border-red-brick shadow-md'
                      : 'bg-pink-cream border-pink-rose'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getProcessIcon(process.type)}
                        <div className="font-bold text-red-brick">{process.name}</div>
                        <span className={`px-2 py-1 rounded text-xs font-semibold border ${getProcessTypeColor(process.type)}`}>
                          {process.type}
                        </span>
                      </div>
                      <div className="text-sm text-red-brick/70 mb-1">{process.description}</div>
                      <div className="text-sm">
                        Priority: <span className="font-semibold text-red-brick">{priority}</span>
                        {index === 0 && (
                          <span className="ml-2 text-xs font-semibold text-pink-terracotta">← Next to Execute</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-pink-terracotta mb-1">Index: [{index}]</div>
                      {isExtracted && (
                        <div className="mt-1 text-xs font-semibold text-white bg-red-brick px-2 py-1 rounded">EXECUTING</div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

