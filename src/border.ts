import { Rectangle } from './types';
import { fromLTRB, getLeft, getTop, getRight, getBottom } from './internal/helpers';

/**
 * Rectangle border and side operations
 */
export namespace RectBorder {
  /**
   * Gets top side rectangle with specified height
   */
  export const getTopSide = (rect: Rectangle, size: number): Rectangle => ({
    x: rect.x,
    y: rect.y,
    width: rect.width,
    height: size
  });

  /**
   * Gets bottom side rectangle with specified height
   */
  export const getBottomSide = (rect: Rectangle, size: number): Rectangle => ({
    x: rect.x,
    y: getBottom(rect) - size,
    width: rect.width,
    height: size
  });

  /**
   * Gets left side rectangle with specified width
   */
  export const getLeftSide = (rect: Rectangle, size: number): Rectangle => ({
    x: rect.x,
    y: rect.y,
    width: size,
    height: rect.height
  });

  /**
   * Gets right side rectangle with specified width
   */
  export const getRightSide = (rect: Rectangle, size: number): Rectangle => ({
    x: getRight(rect) - size,
    y: rect.y,
    width: size,
    height: rect.height
  });

  /**
   * Sets left boundary of rectangle
   */
  export const setLeft = (rect: Rectangle, value: number): Rectangle | null => {
    if (value > getRight(rect)) return null;
    return fromLTRB(value, getTop(rect), getRight(rect), getBottom(rect));
  };

  /**
   * Sets right boundary of rectangle
   */
  export const setRight = (rect: Rectangle, value: number): Rectangle | null => {
    if (value < getLeft(rect)) return null;
    return fromLTRB(getLeft(rect), getTop(rect), value, getBottom(rect));
  };

  /**
   * Removes specified height from top
   */
  export const cutFromTop = (rect: Rectangle, height: number): Rectangle => ({
    ...rect,
    y: rect.y + height,
    height: rect.height - height
  });

  /**
   * Removes specified height from bottom
   */
  export const cutFromBottom = (rect: Rectangle, height: number): Rectangle => ({
    ...rect,
    height: rect.height - height
  });

  /**
   * Removes specified width from left
   */
  export const cutFromLeft = (rect: Rectangle, width: number): Rectangle => ({
    ...rect,
    x: rect.x + width,
    width: rect.width - width
  });

  /**
   * Removes specified width from right
   */
  export const cutFromRight = (rect: Rectangle, width: number): Rectangle => ({
    ...rect,
    width: rect.width - width
  });

  /**
   * Expands rectangle to the left
   */
  export const expandToLeft = (rect: Rectangle, value: number): Rectangle => ({
    ...rect,
    x: rect.x - value,
    width: rect.width + value
  });

  /**
   * Expands rectangle to the right
   */
  export const expandToRight = (rect: Rectangle, value: number): Rectangle => ({
    ...rect,
    width: rect.width + value
  });

  /**
   * Expands rectangle to the top
   */
  export const expandToTop = (rect: Rectangle, value: number): Rectangle => ({
    ...rect,
    y: rect.y - value,
    height: rect.height + value
  });

  /**
   * Expands rectangle to the bottom
   */
  export const expandToBottom = (rect: Rectangle, value: number): Rectangle => ({
    ...rect,
    height: rect.height + value
  });
}
