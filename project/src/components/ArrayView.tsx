import { Operation } from '../types/heap';

interface ArrayViewProps {
  heap: number[];
  operations: Operation[];
  currentStep: number;
}

export default function ArrayView({ heap, operations, currentStep }: ArrayViewProps) {
  const currentOperation = currentStep >= 0 ? operations[currentStep] : null;
  const displayHeap = currentOperation ? currentOperation.heap : heap;

  const getIndexStyle = (index: number): string => {
    if (!currentOperation) return 'bg-gradient-to-br from-pink-cream to-pink-cream/80 text-red-brick border-2 border-pink-rose shadow-sm';

    const isHighlighted = currentOperation.highlightIndices?.includes(index);
    const isCompared = currentOperation.comparedIndices?.includes(index);
    const isSwapped = currentOperation.swappedIndices?.includes(index);

    if (isSwapped) {
      return 'bg-gradient-to-br from-red-brick to-red-brick/90 text-white animate-pulse shadow-lg border-2 border-red-brick';
    }
    if (isHighlighted) {
      return 'bg-gradient-to-br from-red-brick to-red-brick/90 text-white shadow-lg border-2 border-red-brick';
    }
    if (isCompared) {
      return 'bg-gradient-to-br from-pink-terracotta to-pink-terracotta/90 text-white shadow-md border-2 border-pink-terracotta';
    }

    return 'bg-gradient-to-br from-pink-cream to-pink-cream/80 text-red-brick border-2 border-pink-rose shadow-sm';
  };

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto pb-4">
        <div className="flex gap-2 min-w-max">
          {displayHeap.map((value, index) => (
            <div key={index} className="flex flex-col items-center">
              <div className="text-xs text-pink-terracotta mb-1 font-mono font-semibold">
                [{index}]
              </div>
              <div
                className={`w-16 h-16 flex items-center justify-center text-lg font-bold rounded-xl transition-all duration-300 ${getIndexStyle(index)}`}
              >
                {value}
              </div>
            </div>
          ))}
        </div>

        {displayHeap.length === 0 && (
          <div className="text-center py-12 text-pink-terracotta font-medium text-lg">
            Heap is empty. Insert values to begin.
          </div>
        )}
      </div>

      {currentOperation && (
        <div className="bg-gradient-to-r from-pink-cream to-pink-rose/50 rounded-xl p-5 border-l-4 border-red-brick shadow-md">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <div className="w-3 h-3 bg-gradient-to-br from-pink-terracotta to-red-brick rounded-full shadow-sm"></div>
            </div>
            <div className="flex-1">
              <div className="text-base font-bold text-red-brick mb-2">
                {currentOperation.type.charAt(0).toUpperCase() + currentOperation.type.slice(1)}
              </div>
              <div className="text-sm text-red-brick/80 leading-relaxed">
                {currentOperation.description}
              </div>
              {currentOperation.extractedValue !== undefined && (
                <div className="mt-3 inline-block px-4 py-2 bg-gradient-to-r from-pink-rose to-pink-terracotta text-white rounded-full text-sm font-bold shadow-sm">
                  Extracted: {currentOperation.extractedValue}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 text-sm bg-pink-cream p-4 rounded-xl border border-pink-rose">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gradient-to-br from-red-brick to-red-brick/90 rounded shadow-sm"></div>
          <span className="text-red-brick font-semibold">Highlighted</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gradient-to-br from-pink-terracotta to-pink-terracotta/90 rounded shadow-sm"></div>
          <span className="text-red-brick font-semibold">Compared</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gradient-to-br from-red-brick to-red-brick/90 rounded shadow-sm"></div>
          <span className="text-red-brick font-semibold">Swapped</span>
        </div>
      </div>
    </div>
  );
}
