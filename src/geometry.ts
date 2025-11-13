import { Point, Rectangle } from './types';
import { getLeft, getTop, getRight, getBottom } from './internal/helpers';

/**
 * Rectangle geometry operations: center, corners
 */
export namespace RectGeometry {
  /**
   * Calculates center point of rectangle
   */
  export const center = (rect: Rectangle): Point => ({
    x: (getLeft(rect) + getRight(rect)) / 2,
    y: (getTop(rect) + getBottom(rect)) / 2
  });

  /**
   * Gets top-left corner point
   */
  export const topLeft = (rect: Rectangle): Point => ({ x: getLeft(rect), y: getTop(rect) });

  /**
   * Gets top-right corner point
   */
  export const topRight = (rect: Rectangle): Point => ({ x: getRight(rect), y: getTop(rect) });

  /**
   * Gets bottom-left corner point
   */
  export const bottomLeft = (rect: Rectangle): Point => ({ x: getLeft(rect), y: getBottom(rect) });

  /**
   * Gets bottom-right corner point
   */
  export const bottomRight = (rect: Rectangle): Point => ({ x: getRight(rect), y: getBottom(rect) });
}
