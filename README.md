# Cover Flow

[![npm](https://img.shields.io/npm/v/@ashishgogula/coverflow?color=cb3837&logo=npm&logoColor=white)](https://www.npmjs.com/package/@ashishgogula/coverflow)
[![npm downloads](https://img.shields.io/npm/dm/@ashishgogula/coverflow?color=cb3837&logo=npm&logoColor=white)](https://www.npmjs.com/package/@ashishgogula/coverflow)
[![License](https://img.shields.io/badge/license-MIT-4c9aff?logo=opensourceinitiative&logoColor=white)](https://opensource.org/licenses/MIT)
[![Deployed on Vercel](https://img.shields.io/badge/deployed-vercel-000000?logo=vercel&logoColor=white)](https://coverflow.ashishgogula.in)

A high-fidelity recreation of the classic iTunes Cover Flow interaction — an iOS-style coverflow carousel component for React, built for the modern web with Next.js, Tailwind and Motion.

This project focuses on motion feel, spatial depth, and interaction fidelity rather than recreating visuals pixel-for-pixel.

![Cover Flow Preview](public/coverflow.png)
![Cover Flow Example](public/example.png)

- Supports click, drag, touch, keyboard, and horizontal wheel interactions with velocity-aware dragging and arrow-key navigation.
- Continuous horizontal trackpad scrubbing with snap-on-settle; `scrollMode="step"` retains the classic stepped behavior.
- A reusable `useCoverFlow` hook for custom renderers, RTL keyboard navigation, and a bounded card rendering window.
- Driven by motion springs for weighty, responsive, and fully interruptible animations.
- Uses hardware-accelerated CSS 3D transforms for smooth, refresh-rate-independent performance.
- Drops cleanly into shadcn-based projects via the CLI or manual install, following the same conventions and structure.
- Works seamlessly in modern React and Next.js environments, including App Router setups.
- Adapts gracefully to different container sizes and layouts by default.
- Styled with Tailwind CSS and compatible with next-themes for dark mode support.
- Isolated transform-based animations ensure the surrounding layout never shifts.

If this component helped you or inspired an interaction idea, a GitHub star is appreciated.

## Documentation & Installation

All installation methods, usage examples, and configuration details are documented here:

👉 **https://coverflow.ashishgogula.in/docs**

This includes:

- shadcn CLI installation
- npm / pnpm / yarn / bun usage
- Manual setup
- Live examples
- Interactive playground with presets and real-time prop controls
- Props reference

The standalone registry source and local demo are kept in sync with the free Planes component. The npm package is released separately; prefer the registry or manually copied source for the new hook and scrub mode until a new npm release is published.

## Live Demo

[coverflow.ashishgogula.in](https://coverflow.ashishgogula.in)

## Part of Planes

Cover Flow is the free component in [Planes](https://useplanes.com), a registry of animated React components. The maintained build installs with one command:

```bash
npx shadcn add https://useplanes.com/r/cover-flow.json
```

Docs and props: https://useplanes.com/components/cover-flow

## Contributing

Run the regression suite against a production build:

```bash
npm ci
npx playwright install chromium
npm test
```

The tests exercise the interactive docs and verify that the served registry payload matches the standalone source.

Please read the [contributing guide](https://github.com/ashishgogula/coverflow/blob/main/CONTRIBUTING.md)

## License

Licensed under the MIT [license](https://github.com/ashishgogula/coverflow/blob/main/LICENSE).
