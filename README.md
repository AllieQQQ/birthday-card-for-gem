Build from scratch for my gem, with lots of love.

**[🎁 Open your birthday card](https://allieqqq.github.io/birthday-card-for-gem/)**

Tap the cover to unfold the card. When you’re ready, try the little yellow gift.

<details>
<summary>Keep a copy to play offline</summary>

Send this message to an agent that can use your computer.

> Please download https://github.com/AllieQQQ/birthday-card-for-gem to my computer, start the card locally, and give me a link I can click to play.

To come back later, open `docs/index.html` in your browser. The whole card fits in that one file, including the music.

</details>

<details>
<summary>How it works</summary>

The card runs in a browser with WebGL. It uses Three.js for the miniature world.

- Run `node play.mjs` to serve the card on your computer.
- Edit the files in `src/` and run `node build.mjs` to rebuild `docs/index.html`.
- Run `node build.mjs --check` to verify the published file matches the source.

Both scripts use only built-in Node.js modules.

</details>

<details>
<summary>Credits</summary>

- Piano recording of [Happy Birthday to You](https://howlingindicator.net/happybirthday/) © [Howling-Indicator](https://howlingindicator.net/).
- Whiskey and Leo’s paw movements are adapted from the Walk animation in [Orange Tabby by vinish.dev](https://vinish.dev/free-3d-models/cats), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The motion curves were adjusted to fit the wooden cats’ proportions, pace, and foot placement.
- [Three.js](https://threejs.org/) includes its [MIT license and copyright notice](src/vendor/three.min.js).

[View the credits inside the card](https://allieqqq.github.io/birthday-card-for-gem/#cat-credits)

</details>
