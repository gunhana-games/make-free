# 理想メイクシミュレーター

すっぴんの顔に、30種類のコスメを、好きな色・好きな入れ方・好きな濃さでのせて、理想のメイクを自由に作る。ほくろ・シール・ストーン・ニキビパッチを好きな所に付け、指で落書きもできる。点数・時間・正解はない。
「顔」タブで、肌の色・肌の悩み・目の形（二重・奥二重・一重、つり目・たれ目）を選べる。「髪・服」タブ（いちばん右）で、前髪（13）・後ろ髪（20）・髪の色・服（20）・服の色（16）を、別々に選べる。メイク中はヘアバンドのままで、「髪・服」を開いている間と「できあがり」で着がえる。
コンシーラー・チーク・ブロンザー・シェーディング・ハイライト・アイシャドウは、「指でぬる」にすると、顔をなぞってぬる・ぼかす・ぬぐうができる（「おまかせ」で、ひと押しの入れ方にもどる）。
「くわしく」をおすと、そのコスメの「なし／あり」と、効果・のせる所・コツ・順番が出る。コスメどうしは効き合う（例: 色つき下地は反対の色の悩みを消すが、ファンデを重ねるまで色が浮く）。
できあがりは、すっぴんと並べた1枚の画像になり、保存・ポストできる。「そのメイクで行くの？」（make-tpo）の顔の絵とメイクの描き方を流用した。

- 公開する時のURL: https://gunhana.com/make-free/
- 遊び方: `index.html` をダブルクリックで開く。ビルドなし・外部ライブラリなし。画像の保存も、ダブルクリックで開いたまま使える。

## ファイル

| ファイル | 中身 |
|---|---|
| `index.html` | 本体（絵の重ね描き・画面・できあがりの画像） |
| `scenes.js` | コスメの分類・色・入れ方・はじめの濃さ・説明文、最初の画面で見せる顔、道具の動き |
| `face.js` | 顔の絵2枚（目を開けた顔・閉じた顔）を埋めこんだもの。`tools/build_face.py` で作る |
| `髪型と服のプロンプト.md` | 髪型と服の絵を作る時のプロンプト（**公開しない**。全部作った。`tools/codex_image.py` で、同じ文から絵を作れる） |
| `style.js` / `style/` | 髪型と服の一覧と小さな見本／重ね絵（1つずつ分けてあり、えらんだ時に読みこむ。**公開する時は `style/` もいっしょに出す**）。`tools/build_style.py` で `素材/` の `style_*`・`front_*`・`body_*`・`hair_*` から作る。手で直さない |
| `pouch.js` | メイクポーチの絵（`tools/codex_pouch.py` で作った `素材/pouch_*.png` を、`tools/build_pouch.py` で切り出して作る。手で直さない）。どのコスメをどの絵で見せるかは `scenes.js` の `PACK` |
| `素材/` | 顔の絵のもと（**公開しない**。`face.js` に入っている） |
| `audio.js` / `bgm.mp3` | 効果音（埋めこみ）／BGM |
| `fonts/` | 書体（使う文字だけを取り出した woff2 と、ライセンスの全文 `OFL.txt`） |
| `ogp.png` / `icon.png` | 共有用の画像・アイコン。`tools/build_ogp.py` で作る |
| `tools/` | 上の物を作り直す道具（**公開しない**） |

- `index.html` か `scenes.js` の文字を変えたら、`tools/build_font.py` で書体を作り直し、`index.html` の `fonts/…woff2?v=数字` を1つ増やす。
- `scenes.js`・`face.js`・`audio.js` を変えたら、読みこむ所の `?v=数字` を1つ増やす。`style/` の絵を作り直したら、`index.html` の `fetchParts` の `?v=数字` も増やす。
- 最初の画面で見せる髪型と服は、`scenes.js` の `DEMO`（`LOOKS` の顔と同じならび）。
- 落書きは、顔とは別の canvas（`#ca`）に描く。けしゴムでメイクが消えないようにするため。
- そばかす・影など、小さなぼかしを何十個も重ねる物は、`bake()` で一度描いた物を使い回す（遅いスマホで重くなるため）。
- 肌と髪の色は、元の絵の、はだ・髪の場所だけを塗りかえて作る（`parts`・`toned`）。目の形は、描き終わった顔の目のまわりを、たてに動かして作る（`warp`）。だから、メイクもいっしょに動く。
- 髪型と服は、顔の中だけすけた絵（`style/`）を、描き終わった顔の上に重ねる（`putOn`）。その時だけ、もとの生えぎわを消した顔を使う（`bald`・`headClip`）。髪型と服は別々なので、肩から下は、うしろの髪 → 首と服 → 前の髪、の順に、ゲームの中で1回だけ重ねて1枚にする（`loadStyle`）。前髪の絵（`front_○○.js`）は、後ろ髪の前の部分を消してから、いちばん上に重ねる。もとの絵と同じ組み合わせ（ロングとニットなど）は、その絵をそのまま使う。増やす時は、絵を `素材/` に入れて、`build_style.py` の `STYLES`（後ろ髪。前にかかる髪の範囲も書く）・`FRONTS`（前髪）・`BODIES`（服）のどれかと、`scenes.js` の「後ろ髪」「前髪」「服」に1行ずつ足す。
- 服の色は、服の絵の、布の所だけを塗りかえて作る（`dyed`）。どこを染めるか・明暗の強さは、`build_style.py` の `dyeOf` で服ごとに決め、`wear_○○.js` の `dye`・`how` に入る。えり・リボン・柄は染めない。
- 指でぬった所は、濃さだけの絵（`MASK`）に持つ。色は描く時に付けるので、あとから色や濃さを変えられる。アイシャドウは「とじた目」の位置で持ち、目をあけると、たたんで見せる（`openMask`）。
- 顔の canvas は `willReadFrequently:true`（GPU を使わない）のまま。`shadowBlur` は使わず `fuzz()` でぼかす（スマホによって、メイクが描かれないことがあったため）。
- ブラウザに残すもの: `make-free-save`（作りかけの顔。`{v:2, face, st:付けた物, ink:落書き, rub:指でぬった線, me:選んだ顔}`。前の形も読める）／`make-free-seen`（はじめての案内を見たか）／`make-free-mute`（音）。

## 素材

| 素材 | 作者 | ライセンス | 出どころ |
|---|---|---|---|
| 顔の絵（素材/face.webp, face_close.webp → face.js）と、髪型と服の絵（素材/style_*.png、front_*.png、body_*.png、hair_*.png → style.js と style/） | このゲームの作者が ChatGPT の画像生成（gpt-image）で作成 | OpenAI の利用規約で、出力は利用者のもの（2026-12-07 に make-tpo で確認） | https://openai.com/policies/row-terms-of-use/ |
| メイクポーチの布・ファスナー・コスメの絵（素材/pouch_*.png 4枚 → pouch.js） | このゲームの作者が ChatGPT の画像生成（gpt-image）で作成 | OpenAI の利用規約で、出力は利用者のもの（2026-12-07 に make-tpo で確認） | https://openai.com/policies/row-terms-of-use/ |
| 共有用の画像・アイコン（ogp.png, icon.png） | ゲームの絵から作成 | 上と同じ | ― |
| BGM「Apple Cider」（bgm.mp3。96kbps・約 -29 LUFS に変換ずみの、make-tpo と同じ物） | Zane Little Music | CC0（表示は不要） | https://opengameart.org/content/apple-cider |
| 効果音「Interface Sounds」（audio.js。select_002／drop_002 を使用） | Kenney（www.kenney.nl） | CC0（表示は不要） | https://kenney.nl/assets/interface-sounds |
| できあがりの音「Music Jingles」のピチカート（audio.js。PIZZI02 を使用） | Kenney（www.kenney.nl） | CC0（表示は不要） | https://kenney.nl/assets/music-jingles |
| 書体「Zen Maru Gothic」Medium・Bold・Black（fonts/maru-*.woff2。使う文字だけを取り出し、名前を FreeMaru に変えた物） | The Zen Maru Gothic Project Authors | SIL Open Font License 1.1（全文は `fonts/OFL.txt`） | https://github.com/googlefonts/zen-marugothic |

- コスメをのせる音（ぽふ）は、ブラウザの音源でコードから鳴らしている。
- 作者名の表示が必要な素材（CC-BY など）は使っていない。
