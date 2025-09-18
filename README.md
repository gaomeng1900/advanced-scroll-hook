# use-scroll

[![npm version](https://badge.fury.io/js/use-scroll.svg)](https://badge.fury.io/js/use-scroll)
[![CI/CD](https://github.com/gaomeng1900/use-scroll/actions/workflows/ci.yml/badge.svg)](https://github.com/gaomeng1900/use-scroll/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A React hook for scroll tracking.

## Development

```bash
# Install dependencies
npm install

# Start demo development server
npm run dev

# Build library
npm run build:lib

# Build demo
npm run build:demo

# Build both
npm run build
```

## Project Structure

```
src/
├── lib/          # Library source
│   ├── index.ts  # Main export
│   └── useScroll.ts # Hook implementation
└── demo/         # Demo application
    ├── App.tsx   # Demo app
    ├── main.tsx
    └── index.html
```

## Usage

```tsx
import { useScroll } from 'use-scroll'

function MyComponent() {
  const scrollData = useScroll()
  return <div>{JSON.stringify(scrollData)}</div>
}
