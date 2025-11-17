import { Operation } from '../types/heap';

export class MinHeap {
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
      `Insert event with timestamp ${value}`,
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

    if (this.heap[index] < this.heap[parentIdx]) {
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

  extractMin(): number | null {
    if (this.heap.length === 0) {
      return null;
    }

    if (this.heap.length === 1) {
      const min = this.heap.pop()!;
      this.recordOperation(
        'extractMax',
        `Extract min timestamp: ${min}`,
        [],
        undefined,
        undefined,
        min
      );
      return min;
    }

    const min = this.heap[0];

    this.recordOperation(
      'extractMax',
      `Extract min timestamp: ${min} from root`,
      [0],
      undefined,
      undefined,
      min
    );

    this.heap[0] = this.heap.pop()!;

    this.recordOperation(
      'swap',
      `Move last element ${this.heap[0]} to root`,
      [0]
    );

    this.heapifyDown(0);

    return min;
  }

  private heapifyDown(index: number): void {
    const leftIdx = this.leftChild(index);
    const rightIdx = this.rightChild(index);
    let smallest = index;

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

    if (leftIdx < this.heap.length && this.heap[leftIdx] < this.heap[smallest]) {
      smallest = leftIdx;
    }

    if (rightIdx < this.heap.length && this.heap[rightIdx] < this.heap[smallest]) {
      smallest = rightIdx;
    }

    if (smallest !== index) {
      this.recordOperation(
        'swap',
        `Swap ${this.heap[index]} with smaller child ${this.heap[smallest]}`,
        [index, smallest],
        undefined,
        [index, smallest]
      );

      this.swap(index, smallest);

      this.recordOperation(
        'heapifyDown',
        `Continue heapify down from index ${smallest}`,
        [smallest]
      );

      this.heapifyDown(smallest);
    } else {
      this.recordOperation(
        'heapifyDown',
        'Heap property satisfied - heapify down complete',
        [index]
      );
    }
  }
}

