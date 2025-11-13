import { Rectangle } from '../types';

export const DEFAULT_EPSILON = 1e-10;

export const compareDoubles = (a: number, b: number, epsilon: number = DEFAULT_EPSILON): number => {
  const diff = a - b;
  if (Math.abs(diff) < epsilon) return 0;
  return diff < 0 ? -1 : 1;
};

export const fromLTRB = (left: number, top: number, right: number, bottom: number): Rectangle => ({
  x: left,
  y: top,
  width: right - left,
  height: bottom - top
});

export const getLeft = (rect: Rectangle): number => rect.x;
export const getTop = (rect: Rectangle): number => rect.y;
export const getRight = (rect: Rectangle): number => rect.x + rect.width;
export const getBottom = (rect: Rectangle): number => rect.y + rect.height;
