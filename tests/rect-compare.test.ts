import { describe, it } from 'node:test';
import assert from 'node:assert';
import { RectCompare } from '../src/compare';
import { Rectangle, Point } from '../src/types';

describe('RectCompare', () => {
  describe('equals', () => {
    it('should return true for equal rectangles', () => {
      const rect1: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
      const rect2: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
      
      assert.strictEqual(RectCompare.equals(rect1, rect2), true);
    });

    it('should return false for different rectangles', () => {
      const rect1: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
      const rect2: Rectangle = { x: 10, y: 20, width: 100, height: 51 };
      
      assert.strictEqual(RectCompare.equals(rect1, rect2), false);
    });

    it('should handle epsilon tolerance', () => {
      const rect1: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
      const rect2: Rectangle = { x: 10.0001, y: 20, width: 100, height: 50 };
      
      assert.strictEqual(RectCompare.equals(rect1, rect2, 0.001), true);
    });
  });

  describe('isEmpty', () => {
    it('should return true for empty rectangle', () => {
      const rect: Rectangle = { x: 0, y: 0, width: 0, height: 0 };
      
      assert.strictEqual(RectCompare.isEmpty(rect), true);
    });

    it('should return false for non-empty rectangle', () => {
      const rect: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
      
      assert.strictEqual(RectCompare.isEmpty(rect), false);
    });
  });

  describe('isEmptySize', () => {
    it('should return true for zero size', () => {
      const rect: Rectangle = { x: 10, y: 20, width: 0, height: 0 };
      
      assert.strictEqual(RectCompare.isEmptySize(rect), true);
    });

    it('should return false for non-zero size', () => {
      const rect: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
      
      assert.strictEqual(RectCompare.isEmptySize(rect), false);
    });
  });

  describe('intersects', () => {
    it('should return true for intersecting rectangles', () => {
      const rect1: Rectangle = { x: 0, y: 0, width: 100, height: 100 };
      const rect2: Rectangle = { x: 50, y: 50, width: 100, height: 100 };
      
      assert.strictEqual(RectCompare.intersects(rect1, rect2), true);
    });

    it('should return false for non-intersecting rectangles', () => {
      const rect1: Rectangle = { x: 0, y: 0, width: 50, height: 50 };
      const rect2: Rectangle = { x: 100, y: 100, width: 50, height: 50 };
      
      assert.strictEqual(RectCompare.intersects(rect1, rect2), false);
    });
  });

  describe('contains', () => {
    it('should return true when rect1 contains rect2', () => {
      const outer: Rectangle = { x: 0, y: 0, width: 100, height: 100 };
      const inner: Rectangle = { x: 10, y: 10, width: 50, height: 50 };
      
      assert.strictEqual(RectCompare.contains(outer, inner), true);
    });

    it('should return false when rect1 does not contain rect2', () => {
      const rect1: Rectangle = { x: 0, y: 0, width: 50, height: 50 };
      const rect2: Rectangle = { x: 40, y: 40, width: 50, height: 50 };
      
      assert.strictEqual(RectCompare.contains(rect1, rect2), false);
    });
  });

  describe('containsPoint', () => {
    it('should return true for point inside rectangle', () => {
      const rect: Rectangle = { x: 0, y: 0, width: 100, height: 100 };
      const point: Point = { x: 50, y: 50 };
      
      assert.strictEqual(RectCompare.containsPoint(rect, point), true);
    });

    it('should return false for point outside rectangle', () => {
      const rect: Rectangle = { x: 0, y: 0, width: 100, height: 100 };
      const point: Point = { x: 150, y: 150 };
      
      assert.strictEqual(RectCompare.containsPoint(rect, point), false);
    });
  });

  describe('intersect', () => {
    it('should compute intersection of two rectangles', () => {
      const rect1: Rectangle = { x: 0, y: 0, width: 100, height: 100 };
      const rect2: Rectangle = { x: 50, y: 50, width: 100, height: 100 };
      const result = RectCompare.intersect(rect1, rect2);
      
      assert.notStrictEqual(result, null);
      assert.strictEqual(result?.x, 50);
      assert.strictEqual(result?.y, 50);
      assert.strictEqual(result?.width, 50);
      assert.strictEqual(result?.height, 50);
    });

    it('should return null for non-intersecting rectangles', () => {
      const rect1: Rectangle = { x: 0, y: 0, width: 50, height: 50 };
      const rect2: Rectangle = { x: 100, y: 100, width: 50, height: 50 };
      const result = RectCompare.intersect(rect1, rect2);
      
      assert.strictEqual(result, null);
    });
  });

  describe('unionNonEmpty', () => {
    it('should compute union of two rectangles', () => {
      const rect1: Rectangle = { x: 0, y: 0, width: 50, height: 50 };
      const rect2: Rectangle = { x: 100, y: 100, width: 50, height: 50 };
      const result = RectCompare.unionNonEmpty(rect1, rect2);
      
      assert.strictEqual(result.x, 0);
      assert.strictEqual(result.y, 0);
      assert.strictEqual(result.width, 150);
      assert.strictEqual(result.height, 150);
    });
  });
});
