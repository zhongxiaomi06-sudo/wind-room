# Wind Room

Enter a breezy manga window, touch living wind chimes, and arrange a pentatonic piece that always sounds beautiful.

- Package: `@eazo/wind-room`
- Port: `5113`
- Product language: `en-US`
- Primary target: latest formal iPhone/iOS
- State: `BUILDING`

## Run

```bash
pnpm --filter @eazo/wind-room dev
pnpm --filter @eazo/wind-room typecheck
pnpm exec vitest run apps/wind-room/src/composition.test.ts
pnpm exec playwright test --project=wind-room-webkit-mobile
```

## License

本项目因正式集成 Strudel，按 Owner 决策采用 `AGPL-3.0-or-later`。归属与对应源码说明见 [`public/NOTICE.txt`](./public/NOTICE.txt)。

## Project truth

- [Product](./PRODUCT.md)
- [Design](./DESIGN.md)
- [Content](./CONTENT.md)
- [Architecture](./ARCHITECTURE.md)
- [Testing](./TESTING.md)
- [Release](./RELEASE.md)
