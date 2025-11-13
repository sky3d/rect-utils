import { describe, it } from 'node:test';
import assert from 'node:assert';
import { RectGeometry } from '../src/geometry';
import { Rectangle } from '../src/types';

describe('RectGeometry', () => {
  const rect: Rectangle = { x: 10, y: 20, width: 100, height: 50 };

  describe('center', () => {
    it('should calculate center point', () => {
      const result = RectGeometry.center(rect);
      
      assert.strictEqual(result.x, 60);
      assert.strictEqual(result.y, 45);
    });
  });

  describe('topLeft', () => {
    it('should return top-left corner', () => {
      const result = RectGeometry.topLeft(rect);
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 20);
    });
  });

  describe('topRight', () => {
    it('should return top-right corner', () => {
      const result = RectGeometry.topRight(rect);
      
      assert.strictEqual(result.x, 110);
      assert.strictEqual(result.y, 20);
    });
  });

  describe('bottomLeft', () => {
    it('should return bottom-left corner', () => {
      const result = RectGeometry.bottomLeft(rect);
      
      assert.strictEqual(result.x, 10);
      assert.strictEqual(result.y, 70);
    });
  });

  describe('bottomRight', () => {
    it('should return bottom-right corner', () => {
      const result = RectGeometry.bottomRight(rect);
      
      assert.strictEqual(result.x, 110);
      assert.strictEqual(result.y, 70);
    });
  });
});
