import { Point, Rectangle, Size } from './types';
import { fromLTRB, getLeft, getTop, getRight, getBottom } from './internal/helpers';

/**
 * Basic rectangle operations: creation, validation, and conversion
 */
export namespace RectOps {
  /**
   * Rounds up size dimensions to integers
   */
  export const ceiling = (size: Size): Size => ({
    width: Math.ceil(size.width),
    height: Math.ceil(size.height)
  });

  /**
   * Validates and normalizes a rectangle ensuring positive dimensions
   */
  export const validate = (rect: Rectangle): Rectangle => {
    const left = getLeft(rect);
    const top = getTop(rect);
    const right = getRight(rect);
    const bottom = getBottom(rect);
    
    return fromLTRB(
      Math.min(left, right),
      Math.min(top, bottom),
      Math.max(left, right),
      Math.max(top, bottom)
    );
  };

  /**
   * Creates a rectangle from two coordinate pairs
   */
  export const create = (x1: number, y1: number, x2: number, y2: number): Rectangle =>
    fromLTRB(Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2));

  /**
   * Creates a rectangle from two points
   */
  export const fromPoints = (pt1: Point, pt2: Point): Rectangle =>
    create(pt1.x, pt1.y, pt2.x, pt2.y);

  /**
   * Inflates a float rectangle to integer bounds (floor left/top, ceil right/bottom)
   */
  export const inflateToInteger = (rect: Rectangle): Rectangle =>
    fromLTRB(
      Math.floor(getLeft(rect)),
      Math.floor(getTop(rect)),
      Math.ceil(getRight(rect)),
      Math.ceil(getBottom(rect))
    );

  /**
   * Snaps rectangle to pixel grid based on DPI conversion
   */
  export const snap = (rect: Rectangle, dpi: number, snapDpi: number): Rectangle => {
    const scale = snapDpi / dpi;
    const scaled = {
      x: rect.x * scale,
      y: rect.y * scale,
      width: rect.width * scale,
      height: rect.height * scale
    };
    
    const snapped = fromLTRB(
      Math.floor(getLeft(scaled)),
      Math.floor(getTop(scaled)),
      Math.ceil(getRight(scaled)),
      Math.ceil(getBottom(scaled))
    );
    
    const reverseScale = dpi / snapDpi;
    return {
      x: snapped.x * reverseScale,
      y: snapped.y * reverseScale,
      width: snapped.width * reverseScale,
      height: snapped.height * reverseScale
    };
  };
}
