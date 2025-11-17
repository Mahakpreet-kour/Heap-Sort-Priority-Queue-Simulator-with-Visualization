import { useState, useCallback, useRef, useEffect } from 'react';
import { MinHeap } from '../utils/minHeap';
import { Operation } from '../types/heap';
import { Event } from '../types/modes';

const EVENT_TYPES: Array<{type: Event['type'], names: string[], descriptions: string[]}> = [
  {
    type: 'network',
    names: ['Packet Arrival', 'Connection Request', 'Data Transfer', 'Timeout Event'],
    descriptions: ['Network packet received', 'New connection attempt', 'Data transmission', 'Connection timeout']
  },
  {
    type: 'user-action',
    names: ['Mouse Click', 'Key Press', 'Touch Event', 'Scroll Action'],
    descriptions: ['User clicked mouse', 'Keyboard input', 'Touch screen interaction', 'Scroll gesture']
  },
  {
    type: 'system',
    names: ['Timer Tick', 'Interrupt Signal', 'I/O Complete', 'Memory Alloc'],
    descriptions: ['System timer event', 'Hardware interrupt', 'I/O operation done', 'Memory allocation']
  },
  {
    type: 'scheduled',
    names: ['Backup Task', 'Cache Refresh', 'Log Rotation', 'Health Check'],
    descriptions: ['Scheduled backup', 'Cache update', 'Log file rotation', 'System health check']
  }
];

function getRandomEvent(timestamp: number): Omit<Event, 'timestamp'> {
  const category = EVENT_TYPES[Math.floor(Math.random() * EVENT_TYPES.length)];
  const nameIndex = Math.floor(Math.random() * category.names.length);
  return {
    id: `E${timestamp}-${Date.now()}`,
    name: category.names[nameIndex],
    type: category.type,
    description: category.descriptions[nameIndex],
  };
}

export function useEventSimulation() {
  const heapRef = useRef(new MinHeap());
  const [heap, setHeap] = useState<number[]>([]);
  const [events, setEvents] = useState<Map<number, Event>>(new Map());
  const [operations, setOperations] = useState<Operation[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [processingEvent, setProcessingEvent] = useState<Event | null>(null);
  const animationRef = useRef<number | null>(null);
  const eventCounterRef = useRef(1);

  const updateState = useCallback(() => {
    setHeap(heapRef.current.getHeap());
    setOperations(heapRef.current.getOperations());
  }, []);

  const insert = useCallback((timestamp: number) => {
    const eventData = getRandomEvent(timestamp);
    const event: Event = {
      ...eventData,
      timestamp,
    };
    
    setEvents(prev => {
      const newMap = new Map(prev);
      newMap.set(timestamp, event);
      return newMap;
    });

    heapRef.current.clearOperations();
    heapRef.current.insert(timestamp);
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
  }, [updateState]);

  const extractMin = useCallback(() => {
    heapRef.current.clearOperations();
    const min = heapRef.current.extractMin();
    if (min !== null) {
      const event = events.get(min);
      if (event) {
        setCurrentTime(min);
        setProcessingEvent(event);
        setTimeout(() => {
          setProcessingEvent(null);
          setEvents(prev => {
            const newMap = new Map(prev);
            newMap.delete(min);
            return newMap;
          });
        }, 2000);
      }
    }
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
    return min;
  }, [updateState, events]);

  const reset = useCallback(() => {
    heapRef.current.reset();
    setEvents(new Map());
    setCurrentTime(0);
    eventCounterRef.current = 1;
    updateState();
    setCurrentStep(-1);
    setIsAnimating(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, [updateState]);

  const stepForward = useCallback(() => {
    if (currentStep < operations.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, operations.length]);

  const stepBackward = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  const stopAutoPlay = useCallback(() => {
    setIsAnimating(false);
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  }, []);

  const autoPlay = useCallback(() => {
    if (operations.length === 0) return;

    setIsAnimating(true);
    let step = currentStep === operations.length - 1 ? 0 : currentStep + 1;
    setCurrentStep(step);

    const animate = () => {
      step++;
      if (step >= operations.length) {
        setIsAnimating(false);
        return;
      }
      setCurrentStep(step);
      animationRef.current = requestAnimationFrame(() => {
        setTimeout(animate, 800);
      });
    };

    animationRef.current = requestAnimationFrame(() => {
      setTimeout(animate, 800);
    });
  }, [operations.length, currentStep]);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return {
    heap,
    events,
    currentTime,
    processingEvent,
    operations,
    currentStep,
    isAnimating,
    insert,
    extractMin,
    reset,
    stepForward,
    stepBackward,
    autoPlay,
    stopAutoPlay,
  };
}

