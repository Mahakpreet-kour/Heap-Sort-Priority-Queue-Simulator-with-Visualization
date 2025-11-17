import { useState, useCallback, useRef, useEffect } from 'react';
import { MaxHeap } from '../utils/heapOperations';
import { Operation } from '../types/heap';

export function useHeap() {
  const heapRef = useRef(new MaxHeap());
  const [heap, setHeap] = useState<number[]>([]);
  const [operations, setOperations] = useState<Operation[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isAnimating, setIsAnimating] = useState(false);
  const animationRef = useRef<number | null>(null);

  const updateState = useCallback(() => {
    setHeap(heapRef.current.getHeap());
    setOperations(heapRef.current.getOperations());
  }, []);

  const insert = useCallback((value: number) => {
    heapRef.current.clearOperations();
    heapRef.current.insert(value);
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
  }, [updateState]);

  const extractMax = useCallback(() => {
    heapRef.current.clearOperations();
    const max = heapRef.current.extractMax();
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
    return max;
  }, [updateState]);

  const heapSort = useCallback(() => {
    heapRef.current.clearOperations();
    heapRef.current.heapSort();
    updateState();
    setCurrentStep(heapRef.current.getOperations().length - 1);
  }, [updateState]);

  const reset = useCallback(() => {
    heapRef.current.reset();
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
    operations,
    currentStep,
    isAnimating,
    insert,
    extractMax,
    heapSort,
    reset,
    stepForward,
    stepBackward,
    autoPlay,
    stopAutoPlay,
  };
}
