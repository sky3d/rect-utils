import { describe, it } from 'node:test';
import assert from 'node:assert';
import { RectOps } from '../src/ops';
import { Rectangle, Point, Size } from '../src/types';

describe('RectOps', () => {
  describe('ceiling', () => {
    it('should round up size dimensions', () => {
      const size: Size = { width: 10.3, height: 20.7 };
      const result = RectOps.ceiling(size);
      
      assert.strictEqual(result.width, 11);
      assert.strictEqual(result.height, 21);
    });

    it('should handle integer values', () => {
      const size: Size = { width: 10, height: 20 };
      const result = RectOps.ceiling(size);
      
      assert.strictEqual(result.width, 10);
      assert.strictEqual(result.height, 20);
    });
  });

  describe('validate', () => {
    it('should normalize rectangle with negative dimensions', () => {
      const rect: Rectangle = { x: 100, y: 100, width: -50, height: -30 };
      const result = RectOps.validate(rect);
      
      assert.strictEqual(result.x, 50);
      assert.strictEqual(result.y, 70);
      assert.strictEqual(result.width, 50);
      assert.strictEqual(result.height, 30);
    });

    it('should keep valid rectangle unchanged', () => {
      const rect: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
      const result = RectOps.validate(rect);
      
      assert.deepStrictEqual(result, rect);
    });
  });

  describe('create', () => {
    it('should create rectangle from coordinates', () => {
      const result = RectOps.create(10, 20, 110, 70);
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 20);
      assert.strictEqual(result.width, 100);
      assert.strictEqual(result.height, 50);
    });

    it('should handle reversed coordinates', () => {
      const result = RectOps.create(110, 70, 10, 20);
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 20);
      assert.strictEqual(result.width, 100);
      assert.strictEqual(result.height, 50);
    });
  });

  describe('fromPoints', () => {
    it('should create rectangle from two points', () => {
      const pt1: Point = { x: 10, y: 20 };
      const pt2: Point = { x: 110, y: 70 };
      const result = RectOps.fromPoints(pt1, pt2);
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 20);
      assert.strictEqual(result.width, 100);
      assert.strictEqual(result.height, 50);
    });

    it('should handle reversed points', () => {
      const pt1: Point = { x: 110, y: 70 };
      const pt2: Point = { x: 10, y: 20 };
      const result = RectOps.fromPoints(pt1, pt2);
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 20);
      assert.strictEqual(result.width, 100);
      assert.strictEqual(result.height, 50);
    });
  });

  describe('inflateToInteger', () => {
    it('should floor left/top and ceil right/bottom', () => {
      const rect: Rectangle = { x: 10.7, y: 20.3, width: 100.2, height: 50.8 };
      const result = RectOps.inflateToInteger(rect);
      
      // x: floor(10.7) = 10
      // y: floor(20.3) = 20
      // right: ceil(10.7 + 100.2) = ceil(110.9) = 111
      // bottom: ceil(20.3 + 50.8) = ceil(71.1) = 72
      // width: 111 - 10 = 101
      // height: 72 - 20 = 52
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 20);
      assert.strictEqual(result.width, 101);
      assert.strictEqual(result.height, 52);
    });
  });

  describe('snap', () => {
    it('should snap rectangle to pixel grid', () => {
      const rect: Rectangle = { x: 10.5, y: 20.5, width: 100, height: 50 };
      const result = RectOps.snap(rect, 96, 96);
      
      // When DPI is same, it just floors/ceils the bounds
      // x: floor(10.5) = 10
      // y: floor(20.5) = 20
      // right: ceil(10.5 + 100) = ceil(110.5) = 111
      // bottom: ceil(20.5 + 50) = ceil(70.5) = 71
      // width: 111 - 10 = 101
      // height: 71 - 20 = 51
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 20);
      assert.strictEqual(result.width, 101);
      assert.strictEqual(result.height, 51);
    });
  });
});
