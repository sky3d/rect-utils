# rect-utils

[![CI](https://github.com/sky3d/rect-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/sky3d/rect-utils/actions/workflows/ci.yml)
[![Publish to NPM](https://github.com/sky3d/rect-utils/actions/workflows/publish.yml/badge.svg)](https://github.com/sky3d/rect-utils/actions/workflows/publish.yml)
[![npm version](https://badge.fury.io/js/rect-utils.svg)](https://www.npmjs.com/package/rect-utils)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

TypeScript utility library for rectangle and point manipulation.

## Installation

```bash
npm install rect-utils
```

## Features

- **RectOps**: Creation, validation, and conversion operations
- **RectCompare**: Comparison, intersection, and containment checks
- **RectTransform**: Inflate, deflate, offset, and alignment transformations
- **RectGeometry**: Center and corner point calculations
- **RectBorder**: Side extraction, cutting, and expansion operations
- **RectSplit**: Horizontal and vertical splitting into cells

## Usage

```typescript
import {
  Rectangle,
  Point,
  ContentAlignment,
  RectOps,
  RectCompare,
  RectTransform,
  RectGeometry,
  RectBorder,
  RectSplit
} from 'rect-utils';

// Create rectangles
const rect: Rectangle = { x: 10, y: 20, width: 100, height: 50 };
const rect2 = RectOps.create(0, 0, 100, 100);
const rect3 = RectOps.fromPoints({ x: 50, y: 50 }, { x: 150, y: 100 });

// Calculate center
const center = RectGeometry.center(rect);
console.log(center); // { x: 60, y: 45 }

// Check intersection
const rect4 = { x: 50, y: 30, width: 80, height: 60 };
if (RectCompare.intersects(rect, rect4)) {
  console.log('Rectangles intersect');
}

// Check containment
const smallRect = { x: 20, y: 25, width: 30, height: 20 };
if (RectCompare.contains(rect, smallRect)) {
  console.log('rect contains smallRect');
}

// Align rectangle
const baseRect = { x: 0, y: 0, width: 200, height: 200 };
const aligned = RectTransform.align(
  { x: 0, y: 0, width: 50, height: 50 },
  baseRect,
  ContentAlignment.MiddleCenter
);
console.log(aligned); // { x: 75, y: 75, width: 50, height: 50 }

// Split into cells
const cells = RectSplit.horizontal(rect, 3);
console.log(cells.length); // 3

// Transform operations
const inflated = RectTransform.inflate(rect, 5, 5, 5, 5);
const deflated = RectTransform.deflate(rect, 10, 10, 10, 10);
const moved = RectTransform.offset(rect, 20, 30);

// Border operations
const topPart = RectBorder.getTopSide(rect, 10);
const withoutTop = RectBorder.cutFromTop(rect, 10);
const expanded = RectBorder.expandToBottom(rect, 20);
```

## API Reference

### RectOps - Basic Operations

- `ceiling(size)` - Round up size dimensions
- `validate(rect)` - Normalize rectangle with positive dimensions
- `create(x1, y1, x2, y2)` - Create from coordinates
- `fromPoints(pt1, pt2)` - Create from two points
- `inflateToInteger(rect)` - Expand to integer bounds
- `snap(rect, dpi, snapDpi)` - Snap to pixel grid

### RectCompare - Comparison Operations

- `equals(rect1, rect2, epsilon?)` - Compare with tolerance
- `isEmpty(rect, epsilon?)` - Check if completely empty
- `isEmptySize(rect, epsilon?)` - Check if size is zero
- `intersects(rect1, rect2, epsilon?)` - Check intersection
- `contains(rect1, rect2, epsilon?)` - Check containment
- `containsPoint(rect, point, digits?)` - Check point containment
- `containsX(rect, x)` - Check X coordinate
- `containsY(rect, y)` - Check Y coordinate
- `intersect(rect1, rect2)` - Compute intersection
- `unionNonEmpty(rect1, rect2)` - Union ignoring empty
- `isEqualArray(arr1, arr2)` - Compare rectangle arrays

### RectTransform - Transformations

- `inflate(rect, left, top, right, bottom)` - Expand rectangle
- `inflateWithMargins(rect, margins)` - Expand with margins
- `deflate(rect, left, top, right, bottom)` - Shrink rectangle
- `deflateWithMargins(rect, margins)` - Shrink with margins
- `offset(rect, x, y)` - Move rectangle
- `offsetByPoint(rect, point)` - Move by point
- `align(rect, baseRect, alignment)` - Align within base
- `calcCropping(bounds, rect)` - Calculate cropping padding

### RectGeometry - Geometry Operations

- `center(rect)` - Get center point
- `topLeft(rect)` - Get top-left corner
- `topRight(rect)` - Get top-right corner
- `bottomLeft(rect)` - Get bottom-left corner
- `bottomRight(rect)` - Get bottom-right corner

### RectBorder - Border Operations

- `getTopSide(rect, size)` - Extract top border
- `getBottomSide(rect, size)` - Extract bottom border
- `getLeftSide(rect, size)` - Extract left border
- `getRightSide(rect, size)` - Extract right border
- `setLeft(rect, value)` - Set left boundary
- `setRight(rect, value)` - Set right boundary
- `cutFromTop/Bottom/Left/Right(rect, size)` - Remove from side
- `expandToTop/Bottom/Left/Right(rect, value)` - Expand to side

### RectSplit - Splitting Operations

- `horizontal(bounds, cellCount, isRightToLeft?)` - Split horizontally
- `vertical(bounds, cellCount)` - Split vertically

## Types

```typescript
interface Point {
  x: number;
  y: number;
}

interface Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Size {
  width: number;
  height: number;
}

interface Margins {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

enum ContentAlignment {
  TopLeft,
  TopCenter,
  TopRight,
  MiddleLeft,
  MiddleCenter,
  MiddleRight,
  BottomLeft,
  BottomCenter,
  BottomRight
}
```

## Examples

### Creating a 3x3 Grid

```typescript
const container = { x: 0, y: 0, width: 300, height: 300 };
const rows = RectSplit.vertical(container, 3);
const grid = rows.map(row => RectSplit.horizontal(row, 3));

grid.forEach((row, i) => {
  console.log(`Row ${i}:`, row);
});
```

### Panel with Header and Content

```typescript
const panel = { x: 10, y: 10, width: 400, height: 300 };
const headerHeight = 40;
const padding = 10;

const header = RectBorder.getTopSide(panel, headerHeight);
const contentArea = RectBorder.cutFromTop(panel, headerHeight);
const content = RectTransform.deflate(contentArea, padding, padding, padding, padding);

console.log('Header:', header);
console.log('Content:', content);
```

## Project Structure

The library is organized into focused modules:

```
src/
├── types.ts           # Type definitions
├── ops.ts             # RectOps - creation & validation
├── compare.ts         # RectCompare - comparison operations
├── transform.ts       # RectTransform - transformations
├── geometry.ts        # RectGeometry - geometric calculations
├── border.ts          # RectBorder - border operations
├── split.ts           # RectSplit - splitting operations
└── index.ts           # Main entry point
```

Each namespace is self-contained and can be tree-shaken by modern bundlers.

For detailed architecture information, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Documentation

- [API Reference](docs/API.md) - Complete API documentation
- [Examples](docs/EXAMPLES.md) - Practical usage examples
- [Architecture](docs/ARCHITECTURE.md) - Project structure and design

## Author

**sky3d**
- GitHub: [@sky3d](https://github.com/sky3d)

## License

MIT License - see [LICENSE](LICENSE) file for details

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.
