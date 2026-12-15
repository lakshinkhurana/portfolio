# Lakshin Khurana

The portfolio takes its layout and computer illustration from the Fig Mint design. Keep the first screen focused on Lakshin’s name, work, and contact link. Put project details in the window opened by **View projects**.

## Page

- Center the two columns in a 1400px frame with a 64px inset. Give the computer 1.2 times the width of the introduction. At 1000px and below, center the text above the computer and allow vertical scrolling.
- Set the name in a local Garamond or Times serif at 80px with 0.85 line height and −2px tracking. Italicize the surname. Keep the introduction within 480px at 24px with 1.2 line height.
- Use paper `#f4f1e6`, ink `#0f0f0f`, and body text `#444`. Reserve the rainbow stripes for the badge and browser icon. Use the sticker blue `#2b6cb0` for keyboard focus and project link hover.
- Leave 32px between the name, introduction, and actions. Below the actions, leave 64px before a two-column definition list. Pair small uppercase labels with monospace values.

## Controls and illustration

The black primary button has a 2px border and 8px corners. Invert its fill on hover or keyboard focus. The project window echoes the CRT editor with a dotted title rule, a bracketed close button, 2px corners, and a hard shadow. Keep links underlined inside the window.

The computer is decorative. Keep the six faces, stickers, scanlines, and keyboard in one scene. Scale the scene as a unit on phones. Use VT323 only on the CRT. Hover turns the computer toward the reader over 500ms. With reduced motion enabled, show the full message and keep the computer still.

## Browser check

Run `npm ci` and `npm run dev`. At both 320px and 1440px, run this in the browser console. Escape should also close the window and return focus to the trigger.

```js
{
  const trigger = document.querySelector('[aria-haspopup="dialog"]')
  const dialog = document.querySelector('dialog')
  console.assert(document.documentElement.scrollWidth <= innerWidth)
  console.assert(document.querySelectorAll('.key').length === 28)
  trigger.click()
  console.assert(dialog.open && dialog.querySelectorAll('article').length === 2)
  dialog.querySelector('button').click()
  console.assert(!dialog.open)
}
```
