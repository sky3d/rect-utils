import { describe, it } from 'node:test';
import assert from 'node:assert';
import { RectTransform } from '../src/transform';
import { Rectangle, ContentAlignment } from '../src/types';

describe('RectTransform', () => {
  describe('inflate', () => {
    it('should expand rectangle on all sides', () => {
      const rect: Rectangle = { x: 10, y: 10, width: 80, height: 80 };
      const result = RectTransform.inflate(rect, 5, 5, 5, 5);
      
      assert.strictEqual(result.x, 5);
      assert.strictEqual(result.y, 5);
      assert.strictEqual(result.width, 90);
      assert.strictEqual(result.height, 90);
    });
  });

  describe('deflate', () => {
    it('should shrink rectangle on all sides', () => {
      const rect: Rectangle = { x: 10, y: 10, width: 100, height: 100 };
      const result = RectTransform.deflate(rect, 5, 5, 5, 5);
      
      assert.strictEqual(result.x, 15);
      assert.strictEqual(result.y, 15);
      assert.strictEqual(result.width, 90);
      assert.strictEqual(result.height, 90);
    });
  });

  describe('offset', () => {
    it('should move rectangle by offset', () => {
      const rect: Rectangle = { x: 10, y: 10, width: 100, height: 100 };
      const result = RectTransform.offset(rect, 20, 30);
      
      assert.strictEqual(result.x, 30);
      assert.strictEqual(result.y, 40);
      assert.strictEqual(result.width, 100);
      assert.strictEqual(result.height, 100);
    });
  });

  describe('align', () => {
    const baseRect: Rectangle = { x: 0, y: 0, width: 200, height: 200 };
    const rect: Rectangle = { x: 0, y: 0, width: 50, height: 50 };

    it('should align to middle-center', () => {
      const result = RectTransform.align(rect, baseRect, ContentAlignment.MiddleCenter);
      
      assert.strictEqual(result.x, 75);
      assert.strictEqual(result.y, 75);
    });

    it('should align to top-right', () => {
      const result = RectTransform.align(rect, baseRect, ContentAlignment.TopRight);
      
      assert.strictEqual(result.x, 150);
      assert.strictEqual(result.y, 0);
    });

    it('should align to bottom-left', () => {
      const result = RectTransform.align(rect, baseRect, ContentAlignment.BottomLeft);
      
      assert.strictEqual(result.x, 0);
      assert.strictEqual(result.y, 150);
    });
  });
});
