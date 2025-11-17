import { useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, RotateCcw, Plus, Minus, Shuffle } from 'lucide-react';
import { VisualizationMode } from '../types/modes';

interface ControlsProps {
  onInsert: (value: number) => void;
  onExtractMax: () => void;
  onHeapSort?: () => void;
  onReset: () => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onAutoPlay: () => void;
  onStopAutoPlay: () => void;
  isAnimating: boolean;
  currentStep: number;
  totalSteps: number;
  hasSteps: boolean;
  mode: VisualizationMode;
  inputLabel?: string;
  insertLabel?: string;
  extractLabel?: string;
}

export default function Controls({
  onInsert,
  onExtractMax,
  onHeapSort,
  onReset,
  onStepForward,
  onStepBackward,
  onAutoPlay,
  onStopAutoPlay,
  isAnimating,
  currentStep,
  totalSteps,
  hasSteps,
  mode,
  inputLabel = 'Enter value',
  insertLabel = 'Insert',
  extractLabel = 'Extract Max',
}: ControlsProps) {
  const [inputValue, setInputValue] = useState('');

  const handleInsert = () => {
    const value = parseInt(inputValue);
    if (!isNaN(value)) {
      onInsert(value);
      setInputValue('');
    }
  };

  const handleRandomInsert = () => {
    let random: number;
    if (mode === 'event-simulation') {
      random = Math.floor(Math.random() * 100) + totalSteps + 1;
    } else {
      random = Math.floor(Math.random() * 100) + 1;
    }
    onInsert(random);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleInsert();
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-rose/50">
        <h2 className="text-2xl font-bold text-red-brick mb-5 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-pink-terracotta to-red-brick rounded-full"></span>
          Operations
        </h2>

        <div className="space-y-3">
          <div className="flex gap-2">
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={inputLabel}
              className="flex-1 px-4 py-3 border-2 border-pink-rose rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-terracotta focus:border-pink-terracotta bg-white shadow-sm transition-all"
            />
            <button
              onClick={handleInsert}
              disabled={!inputValue || isAnimating}
              className="px-5 py-3 bg-gradient-to-r from-red-brick to-red-brick/90 text-white rounded-xl hover:from-red-brick/90 hover:to-red-brick/80 disabled:from-pink-rose disabled:to-pink-rose disabled:text-pink-cream disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center gap-2 font-semibold"
            >
              <Plus size={18} />
              {insertLabel}
            </button>
          </div>

          <button
            onClick={handleRandomInsert}
            disabled={isAnimating}
            className="w-full px-4 py-3 bg-gradient-to-r from-pink-terracotta to-pink-terracotta/90 text-white rounded-xl hover:from-pink-terracotta/90 hover:to-pink-terracotta/80 disabled:from-pink-rose disabled:to-pink-rose disabled:text-pink-cream disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-semibold"
          >
            <Shuffle size={18} />
            Insert Random
          </button>

          <button
            onClick={onExtractMax}
            disabled={isAnimating}
            className="w-full px-4 py-3 bg-gradient-to-r from-red-brick to-red-brick/90 text-white rounded-xl hover:from-red-brick/90 hover:to-red-brick/80 disabled:from-pink-rose disabled:to-pink-rose disabled:text-pink-cream disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-semibold"
          >
            <Minus size={18} />
            {extractLabel}
          </button>

          {onHeapSort && mode === 'normal' && (
            <button
              onClick={onHeapSort}
              disabled={isAnimating}
              className="w-full px-4 py-3 bg-gradient-to-r from-pink-terracotta to-red-brick text-white rounded-xl hover:from-pink-terracotta/90 hover:to-red-brick/90 disabled:from-pink-rose disabled:to-pink-rose disabled:text-pink-cream disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg font-semibold"
            >
              Heap Sort
            </button>
          )}

          <button
            onClick={onReset}
            disabled={isAnimating}
            className="w-full px-4 py-3 bg-gradient-to-r from-pink-rose to-pink-terracotta text-white rounded-xl hover:from-pink-terracotta hover:to-red-brick/80 disabled:from-pink-rose disabled:to-pink-rose disabled:text-pink-cream disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-semibold"
          >
            <RotateCcw size={18} />
            Reset
          </button>
        </div>
      </div>

      {hasSteps && (
        <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-rose/50">
          <h2 className="text-2xl font-bold text-red-brick mb-5 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-pink-terracotta to-red-brick rounded-full"></span>
            Playback
          </h2>

          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm font-semibold text-red-brick bg-pink-cream px-4 py-2 rounded-lg">
              <span>Step {currentStep + 1} of {totalSteps}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onStepBackward}
                disabled={currentStep <= 0 || isAnimating}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-pink-cream to-pink-rose text-red-brick rounded-xl hover:from-pink-rose hover:to-pink-terracotta/50 disabled:from-pink-cream disabled:to-pink-cream disabled:text-pink-rose disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 font-semibold"
              >
                <SkipBack size={18} />
                Back
              </button>

              {!isAnimating ? (
                <button
                  onClick={onAutoPlay}
                  disabled={currentStep >= totalSteps - 1}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-red-brick to-red-brick/90 text-white rounded-xl hover:from-red-brick/90 hover:to-red-brick/80 disabled:from-pink-rose disabled:to-pink-rose disabled:text-pink-cream disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-semibold"
                >
                  <Play size={18} />
                  Play
                </button>
              ) : (
                <button
                  onClick={onStopAutoPlay}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-red-brick to-red-brick/90 text-white rounded-xl hover:from-red-brick/90 hover:to-red-brick/80 transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 font-semibold"
                >
                  <Pause size={18} />
                  Pause
                </button>
              )}

              <button
                onClick={onStepForward}
                disabled={currentStep >= totalSteps - 1 || isAnimating}
                className="flex-1 px-4 py-3 bg-gradient-to-r from-pink-cream to-pink-rose text-red-brick rounded-xl hover:from-pink-rose hover:to-pink-terracotta/50 disabled:from-pink-cream disabled:to-pink-cream disabled:text-pink-rose disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 font-semibold"
              >
                Next
                <SkipForward size={18} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
