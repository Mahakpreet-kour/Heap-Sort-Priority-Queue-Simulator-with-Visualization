import { useState, useCallback, useRef, useEffect } from 'react';
import { MaxHeap } from '../utils/heapOperations';
import { Operation } from '../types/heap';
import { Process } from '../types/modes';

const PROCESS_TYPES: Array<{type: Process['type'], names: string[], descriptions: string[]}> = [
  {
    type: 'real-time',
    names: ['Audio Driver', 'Video Render', 'Input Handler', 'Display Sync'],
    descriptions: ['Real-time audio processing', 'Video frame rendering', 'Keyboard/mouse input', 'Screen refresh sync']
  },
  {
    type: 'system',
    names: ['Kernel Task', 'Memory Manager', 'File System', 'Network Stack'],
    descriptions: ['OS kernel operations', 'Memory allocation', 'Disk I/O operations', 'Network packet handling']
  },
  {
    type: 'user',
    names: ['Browser Tab', 'Text Editor', 'Media Player', 'Game Process'],
    descriptions: ['Web page rendering', 'Document editing', 'Video playback', 'Game engine']
  },
  {
    type: 'background',
    names: ['Backup Service', 'Indexer', 'Update Check', 'Log Cleaner'],
    descriptions: ['Data backup', 'File indexing', 'Software updates', 'Log maintenance']
  }
];

function getRandomProcess(): Omit<Process, 'priority'> {
  const category = PROCESS_TYPES[Math.floor(Math.random() * PROCESS_TYPES.length)];
  const nameIndex = Math.floor(Math.random() * category.names.length);
  return {
    id: `P${Date.now()}`,
    name: category.names[nameIndex],
    type: category.type,
    description: category.descriptions[nameIndex],
  };
}

export function useProcessScheduling() {
  const heapRef = useRef(new MaxHeap());
  const [heap, setHeap] = useState<number[]>([]);
  const [processes, setProcesses] = useState<Map<number, Process>>(new Map());
  const [operations, setOperations] = useState<Operation[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [executingProcess, setExecutingProcess] = useState<Process | null>(null);
  const animationRef = useRef<number | null>(null);
  const processCounterRef = useRef(1);

  const updateState = useCallback(() => {
    setHeap(heapRef.current.getHeap());
    setOperations(heapRef.current.getOperations());
  }, []);

  const insert = useCallback((priority: number) => {
    const processData = getRandomProcess();
    const process: Process = {
      ...processData,
      priority,
    };
    
    setProcesses(prev => {
      const newMap = new Map(prev);
      newMap.set(priority, process);
      return newMap;
    });

    heapRef.current.clearOperations();
    heapRef.current.insert(priority);
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
  }, [updateState]);

  const extractMax = useCallback(() => {
    heapRef.current.clearOperations();
    const max = heapRef.current.extractMax();
    if (max !== null) {
      const process = processes.get(max);
      if (process) {
        setExecutingProcess(process);
        setTimeout(() => {
          setExecutingProcess(null);
          setProcesses(prev => {
            const newMap = new Map(prev);
            newMap.delete(max);
            return newMap;
          });
        }, 2000);
      }
    }
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
    return max;
  }, [updateState, processes]);

  const increaseKey = useCallback((oldPriority: number, newPriority: number) => {
    const process = processes.get(oldPriority);
    if (!process) return false;

    const index = heapRef.current.findIndex(oldPriority);
    if (index === -1) return false;

    heapRef.current.clearOperations();
    const success = heapRef.current.increaseKey(index, newPriority);
    
    if (success) {
      setProcesses(prev => {
        const newMap = new Map(prev);
        newMap.delete(oldPriority);
        newMap.set(newPriority, { ...process, priority: newPriority });
        return newMap;
      });
    }
    
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
    return success;
  }, [updateState, processes]);

  const reset = useCallback(() => {
    heapRef.current.reset();
    setProcesses(new Map());
    processCounterRef.current = 1;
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
    processes,
    operations,
    currentStep,
    isAnimating,
    executingProcess,
    insert,
    extractMax,
    increaseKey,
    reset,
    stepForward,
    stepBackward,
    autoPlay,
    stopAutoPlay,
  };
}

