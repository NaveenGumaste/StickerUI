# Contributing to StickerUI

Thanks for helping improve StickerUI. Contributions of new stickers, animation improvements, accessibility fixes, bug fixes, and documentation are welcome.

Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before participating.

## Getting started

You need Git, Node.js 22.12.0 or later, and npm 10+.

1. Fork [StickerUI](https://github.com/NaveenGumaste/StickerUI) on GitHub.
2. Clone your fork and create a focused branch from the development branch:

   ```bash
   git clone https://github.com/YOUR-USERNAME/StickerUI.git
   cd StickerUI
   git remote add upstream https://github.com/NaveenGumaste/StickerUI.git
   git fetch upstream
   git switch -c feat/your-change upstream/Dev
   npm ci
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000).

Local preview does not require an AWS account, a database, or API credentials. Use test credentials only. For cloud-connected development, follow the [README](README.md#backend-and-deployment) and configure your own backend using [`.env.example`](.env.example).

## What to contribute

- New original vector stickers and animation refinements.
- Accessibility, responsiveness, performance, and usability improvements.
- Bug fixes, export improvements, and documentation.
- Larger features or architectural changes: discuss the proposal in a GitHub issue before starting.

## Sticker contributions

- Follow the existing definitions in [`lib/stickers/`](lib/stickers/) and the [StickerUI design language](docs/LANDING_PAGE_DESIGN_LANGUAGE.md).
- Give each sticker a unique, stable ID, meaningful name, appropriate category, and useful search tags.
- Follow the existing SVG layer and die-cut shape conventions. Register new definitions in the catalog and check related loaders and valid-ID lists.
- Check customization, all applicable finishes, light and dark surfaces, and animation controls.
- Verify React TSX, SVG, and HTML + CSS exports, including animation where applicable.
- Submit original artwork or assets you have permission to redistribute. Include required license notices and disclose relevant third-party sources.

## Code guidelines

- Follow existing TypeScript, React, Tailwind CSS, and component conventions.
- Keep changes focused. Avoid unrelated refactors, formatting churn, and unnecessary dependencies.
- Preserve existing application behavior unless a change is explicitly part of the contribution.
- Consider accessibility, reduced motion, responsive layouts, and keyboard interactions.
- Do not commit credentials, populated environment files, or generated build caches.
- Discuss changes to authentication, database access policies, migrations, or deployment configuration before implementation. Do not use production services for testing.

## Validation

Before opening a pull request, run:

```bash
npm run lint
npm run build
```

Manually verify the affected flows in local preview. For cloud-specific changes, use an isolated backend you control. For visual changes, test relevant desktop and mobile layouts, light and dark themes, and include screenshots or a short recording. If a check cannot be run or has a pre-existing failure, explain it in the pull request.

## Pull requests

- Open pull requests against the `Dev` branch, not `main`.
- Use descriptive branch names such as `feat/new-sticker`, `fix/svg-export`, or `docs/setup-guide`.
- Use clear commit messages, for example `feat: add a new sticker` or `fix: preserve SVG export colors`.
- Explain the problem, the proposed change, validation performed, and any known limitations. Link relevant issues.
- Respond to review feedback. The maintainer may request changes or decline contributions that do not fit the project's scope.

## Reporting issues

Use [GitHub Issues](https://github.com/NaveenGumaste/StickerUI/issues) for bugs and feature requests. Include reproduction steps, expected and actual behavior, browser or environment details, and screenshots when useful.

Do not post secrets, personal information, or security vulnerabilities publicly. For sensitive reports, contact the maintainer privately using the contact options on the [maintainer's profile](https://github.com/NaveenGumaste).

## Licensing

By submitting a contribution, you agree to license it under the project's [MIT License](LICENSE) and confirm that you have the rights necessary to contribute it. Third-party material must comply with its own license and attribution requirements.
