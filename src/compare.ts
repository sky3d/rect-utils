import { Point, Rectangle } from './types';
import { DEFAULT_EPSILON, compareDoubles, fromLTRB, getLeft, getTop, getRight, getBottom } from './internal/helpers';

/**
 * Rectangle comparison and containment operations
 */
export namespace RectCompare {
  /**
   * Checks if two rectangles are equal within epsilon tolerance
   */
  export const equals = (rect1: Rectangle, rect2: Rectangle, epsilon: number = DEFAULT_EPSILON): boolean => {
    return compareDoubles(getLeft(rect1), getLeft(rect2), epsilon) === 0 &&
           compareDoubles(getTop(rect1), getTop(rect2), epsilon) === 0 &&
           compareDoubles(getRight(rect1), getRight(rect2), epsilon) === 0 &&
           compareDoubles(getBottom(rect1), getBottom(rect2), epsilon) === 0;
  };

  /**
   * Checks if rectangle has zero size
   */
  export const isEmptySize = (rect: Rectangle, epsilon: number = DEFAULT_EPSILON): boolean =>
    compareDoubles(rect.width, 0, epsilon) === 0 && compareDoubles(rect.height, 0, epsilon) === 0;

  /**
   * Checks if rectangle is completely empty (zero position and size)
   */
  export const isEmpty = (rect: Rectangle, epsilon: number = DEFAULT_EPSILON): boolean =>
    compareDoubles(rect.x, 0, epsilon) === 0 &&
    compareDoubles(rect.y, 0, epsilon) === 0 &&
    compareDoubles(rect.width, 0, epsilon) === 0 &&
    compareDoubles(rect.height, 0, epsilon) === 0;

  /**
   * Checks if two rectangles intersect
   */
  export const intersects = (rect1: Rectangle, rect2: Rectangle, epsilon: number = DEFAULT_EPSILON): boolean => {
    return compareDoubles(getLeft(rect2), getRight(rect1), epsilon) < 0 &&
           compareDoubles(getLeft(rect1), getRight(rect2), epsilon) < 0 &&
           compareDoubles(getTop(rect2), getBottom(rect1), epsilon) < 0 &&
           compareDoubles(getTop(rect1), getBottom(rect2), epsilon) < 0;
  };

  /**
   * Checks if rect1 completely contains rect2
   */
  export const contains = (rect1: Rectangle, rect2: Rectangle, epsilon: number = DEFAULT_EPSILON): boolean => {
    return compareDoubles(getLeft(rect1), getLeft(rect2), epsilon) <= 0 &&
           compareDoubles(getRight(rect2), getRight(rect1), epsilon) <= 0 &&
           compareDoubles(getTop(rect1), getTop(rect2), epsilon) <= 0 &&
           compareDoubles(getBottom(rect2), getBottom(rect1), epsilon) <= 0;
  };

  /**
   * Checks if rectangle contains a point
   */
  export const containsPoint = (rect: Rectangle, pt: Point, digits: number = 10): boolean => {
    const left = parseFloat(getLeft(rect).toFixed(digits));
    const top = parseFloat(getTop(rect).toFixed(digits));
    const right = parseFloat(getRight(rect).toFixed(digits));
    const bottom = parseFloat(getBottom(rect).toFixed(digits));
    
    const x = parseFloat(pt.x.toFixed(digits));
    const y = parseFloat(pt.y.toFixed(digits));
    
    return left <= x && x <= right && top <= y && y <= bottom;
  };

  /**
   * Checks if rectangle contains X coordinate
   */
  export const containsX = (rect: Rectangle, x: number): boolean =>
    getLeft(rect) <= x && x <= getRight(rect);

  /**
   * Checks if rectangle contains Y coordinate
   */
  export const containsY = (rect: Rectangle, y: number): boolean =>
    getTop(rect) <= y && y <= getBottom(rect);

  /**
   * Computes intersection of two rectangles
   */
  export const intersect = (first: Rectangle, second: Rectangle): Rectangle | null => {
    const left = Math.max(getLeft(first), getLeft(second));
    const top = Math.max(getTop(first), getTop(second));
    const right = Math.min(getRight(first), getRight(second));
    const bottom = Math.min(getBottom(first), getBottom(second));
    
    if (left >= right || top >= bottom) return null;
    
    return fromLTRB(left, top, right, bottom);
  };

  /**
   * Checks if rectangles intersect with non-zero area
   */
  export const intersectsExcludeBounds = (first: Rectangle, second: Rectangle): boolean => {
    const intersection = intersect(first, second);
    return intersection !== null && intersection.width * intersection.height !== 0;
  };

  /**
   * Unions two rectangles, ignoring empty ones
   */
  export const unionNonEmpty = (first: Rectangle, second: Rectangle): Rectangle => {
    if (isEmpty(first)) return second;
    if (isEmpty(second)) return first;
    
    const left = Math.min(getLeft(first), getLeft(second));
    const top = Math.min(getTop(first), getTop(second));
    const right = Math.max(getRight(first), getRight(second));
    const bottom = Math.max(getBottom(first), getBottom(second));
    
    return fromLTRB(left, top, right, bottom);
  };

  /**
   * Checks if two rectangle arrays are equal
   */
  export const isEqualArray = (arr1: Rectangle[], arr2: Rectangle[]): boolean => {
    if (arr1.length !== arr2.length) return false;
    return arr1.every((rect, i) => equals(rect, arr2[i]));
  };
}
