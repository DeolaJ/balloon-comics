# Balloon Comics character sheets

[The homepage](https://ballooncomics.com/) introduces Sad Girl, Happy Girlfriend, Quiet Guy, Unloving Husband and Shocked Guy, in that order. The directory starts with those five. The [Alpha issue](https://opensea.io/collection/balloon-comics-1) has 21 drawings of 20 characters, including both poses of Fierce Girl. The [Beta issue](https://opensea.io/collection/balloon-comics-2) adds Troubled Girl and Uninterested Girl.

The portraits in `public/characters` are Adeola Adeyemo’s published drawings, stored locally at 1000 × 1000. Preserve the grey paper, broken black lines, white fills, small facial marks and occasional single colour. The new prop drawings in `props.webp` were generated using the artwork as a style reference. The habits, dialogue and short scripts are new story proposals.

## How a short works

[Daniel Adeeri’s four loops](https://x.com/danieladeeri/status/2138011777988243726) keep the text still while small details move. The portrait establishes the character. The same situation across all four sheets makes different reactions easy to compare. The secret gives the last line a second meaning.

Here the shared situation is the group chat. Quiet Guy reads everything, Happy Girlfriend spoils the surprise, and Shocked Guy reacts before the message loads. Put all three in one chat and the conflict writes itself.

For a first episode of **While You Were Talking**, frame the argument in the foreground. Let Quiet Guy cross the back of the frame twice, first carrying a spanner, then dripping wet. Cut to the broken tap landing on the table. Hold on the silence before “He’s gone.” Keep the same framing in the next episode and change what he fixes.

## Editing and printing

- Edit [cast.json](../src/components/Characters/cast.json). Each slug identifies its page and portrait. The three values in `frame` are the horizontal centre and top of the subject in the source image, then the width of the image relative to the portrait window, all in percentages.
- Pick prop names from [Sheet.tsx](../src/components/Characters/Sheet.tsx). Keep the first three answers short enough to leave space for the drawings. Read the quote aloud after the secret.
- Each `series` has a repeatable premise. The three lines in `scene` are the setup, turn and payoff for one possible episode. Keep each action visible with the sound off.
- Open `/characters`, choose a portrait and use **Print / Save PDF** for the sheet alone. The original drawing below each script opens at full size.
