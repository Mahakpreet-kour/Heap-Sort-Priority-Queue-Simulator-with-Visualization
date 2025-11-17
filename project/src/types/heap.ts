export interface HeapNode {
  value: number;
  index: number;
}

export type OperationType = 'insert' | 'heapifyUp' | 'extractMax' | 'heapifyDown' | 'swap' | 'compare';

export interface Operation {
  type: OperationType;
  heap: number[];
  highlightIndices?: number[];
  comparedIndices?: number[];
  swappedIndices?: number[];
  description: string;
  extractedValue?: number;
}
