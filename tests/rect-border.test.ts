import { describe, it } from 'node:test';
import assert from 'node:assert';
import { RectBorder } from '../src/border';
import { Rectangle } from '../src/types';

describe('RectBorder', () => {
  const rect: Rectangle = { x: 0, y: 0, width: 100, height: 100 };

  describe('getTopSide', () => {
    it('should extract top side', () => {
      const result = RectBorder.getTopSide(rect, 20);
      
      assert.strictEqual(result.x, 0);
      assert.strictEqual(result.y, 0);
      assert.strictEqual(result.width, 100);
      assert.strictEqual(result.height, 20);
    });
  });

  describe('getBottomSide', () => {
    it('should extract bottom side', () => {
      const result = RectBorder.getBottomSide(rect, 20);
      
      assert.strictEqual(result.x, 0);
      assert.strictEqual(result.y, 80);
      assert.strictEqual(result.width, 100);
      assert.strictEqual(result.height, 20);
    });
  });

  describe('cutFromTop', () => {
    it('should remove from top', () => {
      const result = RectBorder.cutFromTop(rect, 20);
      
      assert.strictEqual(result.y, 20);
      assert.strictEqual(result.height, 80);
    });
  });

  describe('expandToBottom', () => {
    it('should expand downward', () => {
      const result = RectBorder.expandToBottom(rect, 20);
      
      assert.strictEqual(result.height, 120);
    });
  });
});
