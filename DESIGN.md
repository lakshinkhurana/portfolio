# Lakshin Khurana

The page and Lakshin OS share the four sections in `src/Sections.jsx`. The page reads top to bottom. Clicking the computer opens a desktop with a scrollable file window. Both routes should tell the same story.

## Layout and type

- Center the navigation, hero, and chapters in a 1160px frame. Use a fine horizontal rule between chapters. Stack the introduction above the computer below 861px. The reading window uses container queries so its contents fit independently of the page.
- Use Garamond or Times for the name and prose, monospace for file names, project links and the PC invitation, VT323 for the CRT, and Caveat for the disk label.
- Set the surname in italic. Keep the main heading tightly set at 0.87 line height. Give chapter headings a small pixel icon that also identifies the corresponding desktop file.
- Use warm paper `#f4f1e6` and near-black ink `#0f0f0f`. Keep saturated colors on small details. Use sage and periwinkle dot patterns behind the project examples. Window title bars have parallel rules and a hard shadow.

## Interaction

- The page navigation and primary button are ordinary anchors. Every section remains accessible without desktop mode.
- The light blue label and computer share one button. Show “Click the PC” with a mouse and “Tap the PC” with a coarse pointer. The invitation moves twice and stays still when reduced motion is enabled.
- The camera zooms toward the CRT. The exit buttons reverse the zoom. Escape immediately returns focus to the computer. Reduced motion keeps the computer still and switches views instantly.
- The menu clock uses the visitor’s local time. In About, click the disks or activate **Swap disk** to cycle through the toolkit, Kodeks, and Music Transformer. Keep each label to three lines.
- The Kodeks review is a hand-written example. Its button toggles the calling code. The piano roll plays notes 9–56 of [bach_style.mid](https://github.com/lakshinkhurana/music-transformer/blob/main/bach_style.mid) at their original tempo, transposed down two octaves. Sound starts only on request and pauses when the player leaves view.

## Browser check

Run `npm ci` and `npm run dev`. Check the page at 320px and 1440px. Run this in the console from the top of the page.

```js
{
  const trigger = document.querySelector('.launch')
  const dialog = document.querySelector('dialog')
  console.assert(document.documentElement.scrollWidth <= innerWidth)
  console.assert(document.querySelectorAll('main > .chapter').length === 4)
  const swap = document.querySelector('#about .swap')
  const disk = document.querySelector('#about .label h3')
  const initial = disk.textContent
  swap.click()
  console.assert(disk.textContent !== initial)
  swap.click()
  swap.click()
  console.assert(disk.textContent === initial)
  trigger.click()
  await new Promise(resolve => setTimeout(resolve, 850))
  console.assert(dialog.open && dialog.querySelectorAll('nav button').length === 4)
  console.assert(dialog.querySelector('.reader-page').scrollWidth <= dialog.clientWidth)
  dialog.querySelector('[aria-label="Close desktop"]').click()
  await new Promise(resolve => setTimeout(resolve, 650))
  console.assert(!dialog.open && document.activeElement === trigger)
}
```
