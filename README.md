# pi-last-message

Shows your last message in the [pi](https://pi.dev) footer, on one line of at most 80 columns.

It is restored when you resume a session and follows `/tree` navigation. Skill commands show as you typed them (`/skill:name …`).

![pi footer showing the last user message](https://raw.githubusercontent.com/xLanStar/pi-last-message/main/assets/preview.png)

## Install

```sh
pi install npm:pi-last-message
```

## Custom footers

The message is published with `ctx.ui.setStatus("last-message", …)`. The built-in footer shows it automatically, and a custom footer can read it by key:

```ts
ctx.ui.setFooter((_tui, _theme, footerData) => ({
  render: (width) => [truncateToWidth(footerData.getExtensionStatuses().get("last-message") ?? "", width)],
  invalidate() {},
}));
```

With [pi-starship](https://www.npmjs.com/package/@narumitw/pi-starship), place it anywhere in the root `format`:

```toml
format = "...(\n${extension_status.last-message})(\n$extension_status)"
```
