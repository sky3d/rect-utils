import { Point, Rectangle, ContentAlignment, Margins, Padding } from './types';
import { fromLTRB, getLeft, getTop, getRight, getBottom } from './internal/helpers';
import { RectCompare } from './compare';

/**
 * Rectangle transformation operations: inflate, deflate, offset
 */
export namespace RectTransform {
  /**
   * Expands rectangle by specified amounts on each side
   */
  export const inflate = (
    rect: Rectangle,
    left: number = 0,
    top: number = 0,
    right: number = 0,
    bottom: number = 0
  ): Rectangle => fromLTRB(
    getLeft(rect) - left,
    getTop(rect) - top,
    getRight(rect) + right,
    getBottom(rect) + bottom
  );

  /**
   * Expands rectangle using margins
   */
  export const inflateWithMargins = (rect: Rectangle, margins: Margins): Rectangle =>
    inflate(rect, margins.left, margins.top, margins.right, margins.bottom);

  /**
   * Shrinks rectangle by specified amounts on each side
   */
  export const deflate = (
    rect: Rectangle,
    left: number = 0,
    top: number = 0,
    right: number = 0,
    bottom: number = 0
  ): Rectangle => fromLTRB(
    getLeft(rect) + left,
    getTop(rect) + top,
    getRight(rect) - right,
    getBottom(rect) - bottom
  );

  /**
   * Shrinks rectangle using margins
   */
  export const deflateWithMargins = (rect: Rectangle, margins: Margins): Rectangle =>
    deflate(rect, margins.left, margins.top, margins.right, margins.bottom);

  /**
   * Moves rectangle by specified offset
   */
  export const offset = (rect: Rectangle, x: number, y: number): Rectangle => ({
    ...rect,
    x: rect.x + x,
    y: rect.y + y
  });

  /**
   * Moves rectangle by point offset
   */
  export const offsetByPoint = (rect: Rectangle, pt: Point): Rectangle =>
    offset(rect, pt.x, pt.y);

  /**
   * Aligns rectangle within base rectangle according to alignment
   */
  export const align = (rect: Rectangle, baseRect: Rectangle, alignment: ContentAlignment): Rectangle => {
    const result = { ...rect, x: baseRect.x, y: baseRect.y };
    
    switch (alignment) {
      case ContentAlignment.TopCenter:
        result.x += (baseRect.width - rect.width) / 2;
        break;
      case ContentAlignment.TopLeft:
        break;
      case ContentAlignment.TopRight:
        result.x += baseRect.width - rect.width;
        break;
      case ContentAlignment.MiddleLeft:
        result.y += (baseRect.height - rect.height) / 2;
        break;
      case ContentAlignment.MiddleCenter:
        result.x += (baseRect.width - rect.width) / 2;
        result.y += (baseRect.height - rect.height) / 2;
        break;
      case ContentAlignment.MiddleRight:
        result.x += baseRect.width - rect.width;
        result.y += (baseRect.height - rect.height) / 2;
        break;
      case ContentAlignment.BottomLeft:
        result.y += baseRect.height - rect.height;
        break;
      case ContentAlignment.BottomCenter:
        result.x += (baseRect.width - rect.width) / 2;
        result.y += baseRect.height - rect.height;
        break;
      case ContentAlignment.BottomRight:
        result.x += baseRect.width - rect.width;
        result.y += baseRect.height - rect.height;
        break;
    }
    
    return result;
  };

  /**
   * Calculates cropping/padding needed to fit bounds within rect
   */
  export const calcCropping = (bounds: Rectangle, rect: Rectangle): Padding => {
    if (RectCompare.equals(bounds, rect)) {
      return { left: 0, top: 0, right: 0, bottom: 0 };
    }
    
    return {
      left: Math.max(getLeft(bounds) - getLeft(rect), 0),
      right: Math.max(getRight(rect) - getRight(bounds), 0),
      top: Math.max(getTop(bounds) - getTop(rect), 0),
      bottom: Math.max(getBottom(rect) - getBottom(bounds), 0)
    };
  };
}
