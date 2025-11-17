import { Operation } from '../types/heap';

export class MaxHeap {
  private heap: number[] = [];
  private operations: Operation[] = [];

  getHeap(): number[] {
    return [...this.heap];
  }

  getOperations(): Operation[] {
    return this.operations;
  }

  clearOperations(): void {
    this.operations = [];
  }

  reset(): void {
    this.heap = [];
    this.operations = [];
  }

  private recordOperation(
    type: Operation['type'],
    description: string,
    highlightIndices?: number[],
    comparedIndices?: number[],
    swappedIndices?: number[],
    extractedValue?: number
  ): void {
    this.operations.push({
      type,
      heap: [...this.heap],
      highlightIndices,
      comparedIndices,
      swappedIndices,
      description,
      extractedValue,
    });
  }

  private parent(i: number): number {
    return Math.floor((i - 1) / 2);
  }

  private leftChild(i: number): number {
    return 2 * i + 1;
  }

  private rightChild(i: number): number {
    return 2 * i + 2;
  }

  private swap(i: number, j: number): void {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  insert(value: number): void {
    this.heap.push(value);
    const insertIndex = this.heap.length - 1;

    this.recordOperation(
      'insert',
      `Insert ${value} at index ${insertIndex}`,
      [insertIndex]
    );

    this.heapifyUp(insertIndex);
  }

  private heapifyUp(index: number): void {
    if (index === 0) {
      this.recordOperation(
        'heapifyUp',
        'Reached root - heapify up complete',
        [index]
      );
      return;
    }

    const parentIdx = this.parent(index);

    this.recordOperation(
      'compare',
      `Compare ${this.heap[index]} (child) with ${this.heap[parentIdx]} (parent)`,
      [index, parentIdx],
      [index, parentIdx]
    );

    if (this.heap[index] > this.heap[parentIdx]) {
      this.recordOperation(
        'swap',
        `Swap ${this.heap[index]} and ${this.heap[parentIdx]}`,
        [index, parentIdx],
        undefined,
        [index, parentIdx]
      );

      this.swap(index, parentIdx);

      this.recordOperation(
        'heapifyUp',
        `Continue heapify up from index ${parentIdx}`,
        [parentIdx]
      );

      this.heapifyUp(parentIdx);
    } else {
      this.recordOperation(
        'heapifyUp',
        'Heap property satisfied - heapify up complete',
        [index]
      );
    }
  }

  extractMax(): number | null {
    if (this.heap.length === 0) {
      return null;
    }

    if (this.heap.length === 1) {
      const max = this.heap.pop()!;
      this.recordOperation(
        'extractMax',
        `Extract max value: ${max}`,
        [],
        undefined,
        undefined,
        max
      );
      return max;
    }

    const max = this.heap[0];

    this.recordOperation(
      'extractMax',
      `Extract max value: ${max} from root`,
      [0],
      undefined,
      undefined,
      max
    );

    this.heap[0] = this.heap.pop()!;

    this.recordOperation(
      'swap',
      `Move last element ${this.heap[0]} to root`,
      [0]
    );

    this.heapifyDown(0);

    return max;
  }

  private heapifyDown(index: number): void {
    const leftIdx = this.leftChild(index);
    const rightIdx = this.rightChild(index);
    let largest = index;

    if (leftIdx >= this.heap.length) {
      this.recordOperation(
        'heapifyDown',
        'Reached leaf - heapify down complete',
        [index]
      );
      return;
    }

    const comparedIndices: number[] = [index];
    if (leftIdx < this.heap.length) comparedIndices.push(leftIdx);
    if (rightIdx < this.heap.length) comparedIndices.push(rightIdx);

    this.recordOperation(
      'compare',
      `Compare node ${this.heap[index]} with children`,
      comparedIndices,
      comparedIndices
    );

    if (leftIdx < this.heap.length && this.heap[leftIdx] > this.heap[largest]) {
      largest = leftIdx;
    }

    if (rightIdx < this.heap.length && this.heap[rightIdx] > this.heap[largest]) {
      largest = rightIdx;
    }

    if (largest !== index) {
      this.recordOperation(
        'swap',
        `Swap ${this.heap[index]} with larger child ${this.heap[largest]}`,
        [index, largest],
        undefined,
        [index, largest]
      );

      this.swap(index, largest);

      this.recordOperation(
        'heapifyDown',
        `Continue heapify down from index ${largest}`,
        [largest]
      );

      this.heapifyDown(largest);
    } else {
      this.recordOperation(
        'heapifyDown',
        'Heap property satisfied - heapify down complete',
        [index]
      );
    }
  }

  heapSort(): number[] {
    const sorted: number[] = [];
    const originalHeap = [...this.heap];

    this.recordOperation(
      'heapifyDown',
      `Starting heap sort with ${this.heap.length} elements`,
      []
    );

    while (this.heap.length > 0) {
      const max = this.extractMax();
      if (max !== null) {
        sorted.push(max);
      }
    }

    this.recordOperation(
      'heapifyDown',
      `Heap sort complete! Sorted array: [${sorted.join(', ')}]`,
      []
    );

    return sorted;
  }

  buildHeap(arr: number[]): void {
    this.heap = [...arr];

    this.recordOperation(
      'insert',
      `Building heap from array: [${arr.join(', ')}]`,
      []
    );

    for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
      this.recordOperation(
        'heapifyDown',
        `Heapify down from index ${i} (value: ${this.heap[i]})`,
        [i]
      );
      this.heapifyDown(i);
    }

    this.recordOperation(
      'heapifyDown',
      'Heap construction complete',
      []
    );
  }

  increaseKey(index: number, newPriority: number): boolean {
    if (index < 0 || index >= this.heap.length) {
      return false;
    }

    if (newPriority <= this.heap[index]) {
      this.recordOperation(
        'compare',
        `New priority ${newPriority} must be greater than current ${this.heap[index]}`,
        [index]
      );
      return false;
    }

    const oldPriority = this.heap[index];
    this.heap[index] = newPriority;

    this.recordOperation(
      'swap',
      `Increase priority from ${oldPriority} to ${newPriority} at index ${index}`,
      [index],
      undefined,
      [index]
    );

    this.heapifyUp(index);
    return true;
  }

  findIndex(value: number): number {
    return this.heap.indexOf(value);
  }
}
