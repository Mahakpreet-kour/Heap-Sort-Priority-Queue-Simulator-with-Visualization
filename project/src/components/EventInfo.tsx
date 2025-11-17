import { Event } from '../types/modes';
import { Operation } from '../types/heap';
import { Clock, Wifi, MousePointer, Settings, Calendar } from 'lucide-react';

interface EventInfoProps {
  heap: number[];
  events: Map<number, Event>;
  currentTime: number;
  currentStep: number;
  operations: Operation[];
  processingEvent: Event | null;
}

const getEventIcon = (type: Event['type']) => {
  switch (type) {
    case 'network':
      return <Wifi className="w-5 h-5 text-blue-600" />;
    case 'user-action':
      return <MousePointer className="w-5 h-5 text-green-600" />;
    case 'system':
      return <Settings className="w-5 h-5 text-purple-600" />;
    case 'scheduled':
      return <Calendar className="w-5 h-5 text-orange-600" />;
  }
};

const getEventTypeColor = (type: Event['type']) => {
  switch (type) {
    case 'network':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'user-action':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'system':
      return 'bg-purple-100 text-purple-800 border-purple-300';
    case 'scheduled':
      return 'bg-orange-100 text-orange-800 border-orange-300';
  }
};

export default function EventInfo({ heap, events, currentTime, currentStep, operations, processingEvent }: EventInfoProps) {
  const currentOperation = currentStep >= 0 ? operations[currentStep] : null;
  const displayHeap = currentOperation ? currentOperation.heap : heap;
  const sortedEvents = [...displayHeap].sort((a, b) => a - b);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-rose/50">
        <h2 className="text-2xl font-bold text-red-brick mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-pink-terracotta to-red-brick rounded-full"></span>
          Simulation Clock
        </h2>
        
        <div className="p-6 bg-gradient-to-r from-pink-cream to-pink-rose/50 rounded-xl border-2 border-pink-terracotta">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="w-6 h-6 text-red-brick" />
            <div className="text-sm text-red-brick/80">Current Simulation Time</div>
          </div>
          <div className="text-4xl font-bold text-red-brick">{currentTime}</div>
          <div className="text-xs text-red-brick/60 mt-2">
            Clock advances when events are processed
          </div>
        </div>
      </div>

      {processingEvent && (
        <div className="bg-gradient-to-r from-pink-terracotta/10 to-red-brick/10 rounded-2xl shadow-xl p-6 border-2 border-red-brick animate-pulse">
          <div className="flex items-center gap-3 mb-3">
            {getEventIcon(processingEvent.type)}
            <div>
              <div className="text-lg font-bold text-red-brick">Processing Event</div>
              <div className="text-sm text-red-brick/80">Event being handled at time {processingEvent.timestamp}</div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-4 border-2 border-red-brick/30">
            <div className="flex items-center justify-between mb-2">
              <div className="font-bold text-red-brick">{processingEvent.name}</div>
              <div className={`px-3 py-1 rounded-full text-xs font-semibold border ${getEventTypeColor(processingEvent.type)}`}>
                {processingEvent.type}
              </div>
            </div>
            <div className="text-sm text-red-brick/70 mb-2">{processingEvent.description}</div>
            <div className="text-sm font-semibold text-red-brick">
              Timestamp: {processingEvent.timestamp}
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-xl p-6 border-2 border-pink-rose/50">
        <h2 className="text-2xl font-bold text-red-brick mb-4 flex items-center gap-2">
          <span className="w-1 h-6 bg-gradient-to-b from-pink-terracotta to-red-brick rounded-full"></span>
          Event Queue (Min-Heap)
        </h2>
        <p className="text-sm text-red-brick/80 mb-4">
          Events are processed in chronological order. Earliest timestamp (minimum) is processed first.
        </p>

        <div className="mb-4 p-3 bg-pink-cream rounded-lg border border-pink-rose">
          <div className="text-xs font-semibold text-red-brick mb-2">Timeline View:</div>
          <div className="flex items-center gap-2 flex-wrap">
            {sortedEvents.map((timestamp, idx) => {
              const event = events.get(timestamp);
              const isNext = idx === 0;
              return (
                <div
                  key={timestamp}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                    isNext
                      ? 'bg-pink-terracotta text-white border-red-brick'
                      : 'bg-pink-cream text-red-brick border-pink-rose'
                  }`}
                >
                  {timestamp}
                  {isNext && <span className="ml-1">← Next</span>}
                </div>
              );
            })}
          </div>
        </div>

        <div className="space-y-3">
          {displayHeap.length === 0 ? (
            <div className="text-center py-8 text-pink-terracotta">
              No events scheduled. Schedule an event to begin simulation.
            </div>
          ) : (
            displayHeap.map((timestamp, index) => {
              const event = events.get(timestamp);
              const isHighlighted = currentOperation?.highlightIndices?.includes(index);
              const isExtracted = currentOperation?.extractedValue === timestamp;
              const isNext = timestamp === sortedEvents[0];
              
              if (!event) return null;
              
              return (
                <div
                  key={`${timestamp}-${index}`}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    isExtracted
                      ? 'bg-red-brick/10 border-red-brick animate-pulse'
                      : isHighlighted
                      ? 'bg-pink-rose/30 border-red-brick shadow-md'
                      : isNext
                      ? 'bg-pink-terracotta/20 border-pink-terracotta'
                      : 'bg-pink-cream border-pink-rose'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {getEventIcon(event.type)}
                        <div className="font-bold text-red-brick">{event.name}</div>
                        <span className={`px-2 py-1 rounded text-xs font-semibold border ${getEventTypeColor(event.type)}`}>
                          {event.type}
                        </span>
                      </div>
                      <div className="text-sm text-red-brick/70 mb-1">{event.description}</div>
                      <div className="text-sm">
                        Timestamp: <span className="font-semibold text-red-brick">{timestamp}</span>
                        {isNext && (
                          <span className="ml-2 text-xs font-semibold text-pink-terracotta">← Earliest Event</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-pink-terracotta mb-1">Index: [{index}]</div>
                      {isExtracted && (
                        <div className="mt-1 text-xs font-semibold text-white bg-red-brick px-2 py-1 rounded">PROCESSING</div>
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

