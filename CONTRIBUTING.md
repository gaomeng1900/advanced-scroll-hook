# Contributing to use-scroll

Thanks for your interest in contributing! This guide will help you get started.

## Development Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/gaomeng1900/use-scroll.git
   cd use-scroll
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start development server**

   ```bash
   npm run dev
   ```

   This will start the demo app where you can test your changes.

## Project Structure

```
use-scroll/
├── src/
│   ├── lib/          # Library source code
│   │   ├── index.ts  # Main export
│   │   └── useScroll.ts # Hook implementation
│   └── demo/         # Demo application
│       ├── App.tsx   # Demo app
│       └── main.tsx
├── dist/             # Built library files
└── demo-dist/        # Built demo files
```

## Scripts

- `npm run dev` - Start demo development server
- `npm run build` - Build both library and demo
- `npm run build:lib` - Build library only
- `npm run build:demo` - Build demo only
- `npm run lint` - Run ESLint
- `npm run preview` - Preview built demo

## Making Changes

1. **Library changes**: Edit files in `src/lib/`
2. **Demo changes**: Edit files in `src/demo/`
3. **Test your changes**: Use `npm run dev` to see changes in real-time

## Code Style

- We use Prettier for formatting
- ESLint for linting
- TypeScript for type safety
- Conventional commits for commit messages

## Commit Guidelines

We use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Test changes
- `chore:` - Build process or auxiliary tool changes

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Make your changes
4. Run tests: `npm run lint`
5. Commit your changes: `git commit -m 'feat: add amazing feature'`
6. Push to your fork: `git push origin feat/amazing-feature`
7. Open a Pull Request

## Questions?

Feel free to open an issue for any questions or suggestions!
