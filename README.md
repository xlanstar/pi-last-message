<div align="center">

<h1>pi-last-message</h1>

**Keeps your last message in the [pi](https://pi.dev) footer, even after it scrolls away.**

[![npm](https://img.shields.io/npm/v/pi-last-message?style=flat-square&label=npm&labelColor=1E1E2E&color=FAB387)](https://www.npmjs.com/package/pi-last-message)
[![License](https://img.shields.io/npm/l/pi-last-message?style=flat-square&label=license&labelColor=1E1E2E&color=6C7086)](https://github.com/xLanStar/pi-last-message/blob/main/LICENSE)

[Install](#install) · [Custom footers](#custom-footers) · [Development](#development) · [pi.dev](https://pi.dev/packages/pi-last-message)

</div>

<img src="https://raw.githubusercontent.com/xLanStar/pi-last-message/main/assets/readme-hero.png" alt="A long reply in pi has pushed the user's message off screen; the footer still shows it, outlined in orange">

## Features

- **One line**: whitespace is collapsed and long messages are cut at 80 columns, with wide characters such as 中文 measured correctly.
- **Follows the session**: restored when you resume, and updated when you move through `/tree`.
- **Skills as you typed them**: `/skill:name fix the bug`, not the expanded skill file.
- **Any footer**: works with the built-in one, and custom footers can [read it by key](#custom-footers).
- **Nothing to set up**: no configuration, no commands and no dependencies.

## Install

```sh
pi install npm:pi-last-message
```

Then restart pi or run `/reload`. To try it for one session without installing:

```sh
pi -e npm:pi-last-message
```

## Custom footers

The message is published as a regular pi status under the key `last-message`.

### pi-starship

Place it anywhere in the root `format` of [pi-starship](https://www.npmjs.com/package/@narumitw/pi-starship). This gives it a line of its own, above the other statuses:

```toml
format = "...(\n${extension_status.last-message})(\n$extension_status)"
```

pi-starship tidies status text, so a message can look slightly different there: commas are dropped, for example.

### Your own

Read the status from `footerData`:

```ts
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { truncateToWidth } from "@earendil-works/pi-tui";

export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => {
    ctx.ui.setFooter((_tui, _theme, footerData) => ({
      render(width) {
        const message = footerData.getExtensionStatuses().get("last-message") ?? "";
        return [truncateToWidth(message, width)];
      },
      invalidate() {},
    }));
  });
}
```

## Development

The whole extension is one file, [`extensions/last-message.ts`](https://github.com/xLanStar/pi-last-message/blob/main/extensions/last-message.ts), and pi runs it without a build step.

```sh
git clone https://github.com/xLanStar/pi-last-message.git
cd pi-last-message
pi -e .  # run pi with your working copy
```

If the published version is installed too, add `-ne` to load only your copy.

## License

[MIT](https://github.com/xLanStar/pi-last-message/blob/main/LICENSE)
