import { Rectangle } from './types';
import { RectBorder } from './border';

/**
 * Rectangle splitting and division operations
 */
export namespace RectSplit {
  /**
   * Splits rectangle horizontally into equal cells
   */
  export const horizontal = (bounds: Rectangle, cellCount: number, isRightToLeft: boolean = false): Rectangle[] => {
    if (cellCount <= 0) return [bounds];
    
    const rectangles: Rectangle[] = [];
    const columnWidth = Math.floor(bounds.width / cellCount);
    let remainder = bounds.width - columnWidth * cellCount;
    let currentBounds = { ...bounds };
    
    for (let i = 0; i < cellCount; i++, remainder--) {
      const width = columnWidth + (remainder > 0 ? 1 : 0);
      
      if (isRightToLeft) {
        rectangles.push(RectBorder.getRightSide(currentBounds, width));
        currentBounds = RectBorder.cutFromRight(currentBounds, width);
      } else {
        rectangles.push(RectBorder.getLeftSide(currentBounds, width));
        currentBounds = RectBorder.cutFromLeft(currentBounds, width);
      }
    }
    
    return rectangles;
  };

  /**
   * Splits rectangle vertically into equal cells
   */
  export const vertical = (bounds: Rectangle, cellCount: number): Rectangle[] => {
    if (cellCount <= 0) return [bounds];
    
    const cells: Rectangle[] = [];
    let offset = bounds.y;
    const columnHeight = Math.floor(bounds.height / cellCount);
    let remainder = bounds.height - columnHeight * cellCount;
    
    for (let i = 0; i < cellCount; i++, remainder--) {
      const height = columnHeight + (remainder > 0 ? 1 : 0);
      cells.push({
        x: bounds.x,
        y: offset,
        width: bounds.width,
        height
      });
      offset += height;
    }
    
    return cells;
  };
}
