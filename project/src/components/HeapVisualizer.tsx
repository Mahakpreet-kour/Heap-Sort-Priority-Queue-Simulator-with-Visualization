import { useEffect, useRef } from 'react';
import { Operation } from '../types/heap';

interface HeapVisualizerProps {
  heap: number[];
  operations: Operation[];
  currentStep: number;
}

interface TreeNode {
  value: number;
  index: number;
  x: number;
  y: number;
  children: TreeNode[];
}

export default function HeapVisualizer({ heap, operations, currentStep }: HeapVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentOperation = currentStep >= 0 ? operations[currentStep] : null;
    const displayHeap = currentOperation ? currentOperation.heap : heap;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;

    ctx.clearRect(0, 0, width, height);

    if (displayHeap.length === 0) {
      ctx.fillStyle = '#A71F13';
      ctx.font = 'bold 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Heap is empty', width / 2, height / 2);
      return;
    }

    const tree = buildTree(displayHeap);
    const maxDepth = getMaxDepth(tree);

    const nodeRadius = 28;
    const verticalSpacing = Math.min(80, (height - 100) / Math.max(maxDepth, 1));
    const horizontalSpacing = Math.max(60, width / Math.pow(2, maxDepth));

    positionNodes(tree, width / 2, 50, horizontalSpacing, verticalSpacing, 0);

    drawTree(ctx, tree, currentOperation, nodeRadius);

  }, [heap, operations, currentStep]);

  const buildTree = (arr: number[]): TreeNode | null => {
    if (arr.length === 0) return null;

    const buildNode = (index: number): TreeNode | null => {
      if (index >= arr.length) return null;

      const leftChildIndex = 2 * index + 1;
      const rightChildIndex = 2 * index + 2;

      const children: TreeNode[] = [];
      const leftChild = buildNode(leftChildIndex);
      const rightChild = buildNode(rightChildIndex);

      if (leftChild) children.push(leftChild);
      if (rightChild) children.push(rightChild);

      return {
        value: arr[index],
        index,
        x: 0,
        y: 0,
        children,
      };
    };

    return buildNode(0);
  };

  const getMaxDepth = (node: TreeNode | null): number => {
    if (!node || node.children.length === 0) return 1;
    return 1 + Math.max(...node.children.map(child => getMaxDepth(child)));
  };

  const positionNodes = (
    node: TreeNode | null,
    x: number,
    y: number,
    hSpacing: number,
    vSpacing: number,
    depth: number
  ): void => {
    if (!node) return;

    node.x = x;
    node.y = y;

    const childSpacing = hSpacing / Math.pow(1.8, depth);

    if (node.children.length > 0) {
      if (node.children.length === 2) {
        positionNodes(node.children[0], x - childSpacing, y + vSpacing, hSpacing, vSpacing, depth + 1);
        positionNodes(node.children[1], x + childSpacing, y + vSpacing, hSpacing, vSpacing, depth + 1);
      } else if (node.children.length === 1) {
        positionNodes(node.children[0], x - childSpacing, y + vSpacing, hSpacing, vSpacing, depth + 1);
      }
    }
  };

  const drawTree = (
    ctx: CanvasRenderingContext2D,
    node: TreeNode | null,
    operation: Operation | null,
    radius: number
  ): void => {
    if (!node) return;

    for (const child of node.children) {
      ctx.beginPath();
      ctx.moveTo(node.x, node.y);
      ctx.lineTo(child.x, child.y);
      ctx.strokeStyle = '#D88B79';
      ctx.lineWidth = 2.5;
      ctx.shadowBlur = 2;
      ctx.shadowColor = 'rgba(216, 139, 121, 0.3)';
      ctx.stroke();
    }

    for (const child of node.children) {
      drawTree(ctx, child, operation, radius);
    }

    const isHighlighted = operation?.highlightIndices?.includes(node.index);
    const isCompared = operation?.comparedIndices?.includes(node.index);
    const isSwapped = operation?.swappedIndices?.includes(node.index);

    let fillColor = '#F3ECE4';
    let strokeColor = '#D88B79';
    let textColor = '#A71F13';
    let shadowColor = 'rgba(216, 139, 121, 0.2)';

    if (isSwapped) {
      fillColor = '#A71F13';
      strokeColor = '#8B1A0F';
      textColor = '#ffffff';
      shadowColor = 'rgba(167, 31, 19, 0.4)';
    } else if (isHighlighted) {
      fillColor = '#A71F13';
      strokeColor = '#8B1A0F';
      textColor = '#ffffff';
      shadowColor = 'rgba(167, 31, 19, 0.4)';
    } else if (isCompared) {
      fillColor = '#D88B79';
      strokeColor = '#D88B79';
      textColor = '#ffffff';
      shadowColor = 'rgba(216, 139, 121, 0.3)';
    }

    ctx.shadowBlur = 8;
    ctx.shadowColor = shadowColor;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 2;
    
    ctx.beginPath();
    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    
    ctx.shadowBlur = 0;

    ctx.fillStyle = textColor;
    ctx.font = 'bold 18px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.value.toString(), node.x, node.y);

    ctx.fillStyle = '#A71F13';
    ctx.font = '11px system-ui, sans-serif';
    ctx.fillText(`[${node.index}]`, node.x, node.y + radius + 14);
  };

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        className="w-full"
        style={{ height: '500px' }}
      />
    </div>
  );
}
