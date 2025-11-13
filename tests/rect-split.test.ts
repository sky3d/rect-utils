import { describe, it } from 'node:test';
import assert from 'node:assert';
import { RectSplit } from '../src/split';
import { Rectangle } from '../src/types';

describe('RectSplit', () => {
  describe('horizontal', () => {
    it('should split rectangle into equal horizontal cells', () => {
      const rect: Rectangle = { x: 0, y: 0, width: 300, height: 100 };
      const cells = RectSplit.horizontal(rect, 3);
      
      assert.strictEqual(cells.length, 3);
      assert.strictEqual(cells[0].width, 100);
      assert.strictEqual(cells[1].width, 100);
      assert.strictEqual(cells[2].width, 100);
    });

    it('should split right-to-left', () => {
      const rect: Rectangle = { x: 0, y: 0, width: 300, height: 100 };
      const cells = RectSplit.horizontal(rect, 3, true);
      
      assert.strictEqual(cells.length, 3);
      assert.strictEqual(cells[0].x, 200);
      assert.strictEqual(cells[2].x, 0);
    });
  });

  describe('vertical', () => {
    it('should split rectangle into equal vertical cells', () => {
      const rect: Rectangle = { x: 0, y: 0, width: 100, height: 300 };
      const cells = RectSplit.vertical(rect, 3);
      
      assert.strictEqual(cells.length, 3);
      assert.strictEqual(cells[0].height, 100);
      assert.strictEqual(cells[1].height, 100);
      assert.strictEqual(cells[2].height, 100);
    });
  });
});
