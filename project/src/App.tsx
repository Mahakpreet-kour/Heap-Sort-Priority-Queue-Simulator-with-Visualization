import { useState } from 'react';
import HeapVisualizer from './components/HeapVisualizer';
import Controls from './components/Controls';
import ArrayView from './components/ArrayView';
import ModeSelector from './components/ModeSelector';
import ProcessInfo from './components/ProcessInfo';
import EventInfo from './components/EventInfo';
import { useHeap } from './hooks/useHeap';
import { useProcessScheduling } from './hooks/useProcessScheduling';
import { useEventSimulation } from './hooks/useEventSimulation';
import { VisualizationMode } from './types/modes';

function App() {
  const [mode, setMode] = useState<VisualizationMode>('normal');
  
  const normalHeap = useHeap();
  const processScheduling = useProcessScheduling();
  const eventSimulation = useEventSimulation();

  const getCurrentData = () => {
    switch (mode) {
      case 'process-scheduling':
        return {
          heap: processScheduling.heap,
          operations: processScheduling.operations,
          currentStep: processScheduling.currentStep,
          isAnimating: processScheduling.isAnimating,
          insert: processScheduling.insert,
          extractMax: processScheduling.extractMax,
          reset: processScheduling.reset,
          stepForward: processScheduling.stepForward,
          stepBackward: processScheduling.stepBackward,
          autoPlay: processScheduling.autoPlay,
          stopAutoPlay: processScheduling.stopAutoPlay,
          heapSort: undefined,
        };
      case 'event-simulation':
        return {
          heap: eventSimulation.heap,
          operations: eventSimulation.operations,
          currentStep: eventSimulation.currentStep,
          isAnimating: eventSimulation.isAnimating,
          insert: eventSimulation.insert,
          extractMax: eventSimulation.extractMin,
          reset: eventSimulation.reset,
          stepForward: eventSimulation.stepForward,
          stepBackward: eventSimulation.stepBackward,
          autoPlay: eventSimulation.autoPlay,
          stopAutoPlay: eventSimulation.stopAutoPlay,
          heapSort: undefined,
        };
      default:
        return {
          heap: normalHeap.heap,
          operations: normalHeap.operations,
          currentStep: normalHeap.currentStep,
          isAnimating: normalHeap.isAnimating,
          insert: normalHeap.insert,
          extractMax: normalHeap.extractMax,
          reset: normalHeap.reset,
          stepForward: normalHeap.stepForward,
          stepBackward: normalHeap.stepBackward,
          autoPlay: normalHeap.autoPlay,
          stopAutoPlay: normalHeap.stopAutoPlay,
          heapSort: normalHeap.heapSort,
        };
    }
  };

  const data = getCurrentData();

  const handleModeChange = (newMode: VisualizationMode) => {
    setMode(newMode);
    // Reset all modes when switching
    normalHeap.reset();
    processScheduling.reset();
    eventSimulation.reset();
  };

  const getModeConfig = () => {
    switch (mode) {
      case 'process-scheduling':
        return {
          inputLabel: 'Enter priority (1-100)',
          insertLabel: 'Add Process',
          extractLabel: 'Execute Process',
          title: 'OS Process Scheduling',
          description: 'CPU scheduler uses priority queue (max-heap) to schedule high-priority processes first',
        };
      case 'event-simulation':
        return {
          inputLabel: 'Enter timestamp',
          insertLabel: 'Schedule Event',
          extractLabel: 'Process Event',
          title: 'Event-Driven Simulation',
          description: 'Simulate discrete events using min-heap to process events in chronological order',
        };
      default:
        return {
          inputLabel: 'Enter value',
          insertLabel: 'Insert',
          extractLabel: 'Extract Max',
          title: 'Heap Sort & Priority Queue Simulator',
          description: 'Visualize heap operations with step-by-step animation',
        };
    }
  };

  const config = getModeConfig();

  return (
    <div className="min-h-screen bg-pink-cream">
      <div className="container mx-auto px-6 py-8">
        <header className="mb-8 text-center">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-red-brick via-pink-terracotta to-red-brick bg-clip-text text-transparent mb-3 drop-shadow-sm">
            {config.title}
          </h1>
          <p className="text-red-brick/80 text-lg font-medium">
            {config.description}
          </p>
        </header>

        <ModeSelector mode={mode} onModeChange={handleModeChange} />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-rose/50">
              <h2 className="text-2xl font-bold text-red-brick mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-pink-terracotta to-red-brick rounded-full"></span>
                Binary Heap Tree
              </h2>
              <HeapVisualizer
                heap={data.heap}
                operations={data.operations}
                currentStep={data.currentStep}
              />
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-rose/50">
              <h2 className="text-2xl font-bold text-red-brick mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-gradient-to-b from-pink-terracotta to-red-brick rounded-full"></span>
                Array Representation
              </h2>
              <ArrayView
                heap={data.heap}
                operations={data.operations}
                currentStep={data.currentStep}
              />
            </div>

            {mode === 'process-scheduling' && (
              <ProcessInfo
                heap={data.heap}
                processes={processScheduling.processes}
                currentStep={data.currentStep}
                operations={data.operations}
                executingProcess={processScheduling.executingProcess}
              />
            )}

            {mode === 'event-simulation' && (
              <EventInfo
                heap={data.heap}
                events={eventSimulation.events}
                currentTime={eventSimulation.currentTime}
                currentStep={data.currentStep}
                operations={data.operations}
                processingEvent={eventSimulation.processingEvent}
              />
            )}
          </div>

          <div className="space-y-6">
            <Controls
              onInsert={data.insert}
              onExtractMax={data.extractMax}
              onHeapSort={data.heapSort}
              onReset={data.reset}
              onStepForward={data.stepForward}
              onStepBackward={data.stepBackward}
              onAutoPlay={data.autoPlay}
              onStopAutoPlay={data.stopAutoPlay}
              isAnimating={data.isAnimating}
              currentStep={data.currentStep}
              totalSteps={data.operations.length}
              hasSteps={data.operations.length > 0}
              mode={mode}
              inputLabel={config.inputLabel}
              insertLabel={config.insertLabel}
              extractLabel={config.extractLabel}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
