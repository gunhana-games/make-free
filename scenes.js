"use strict";
/* ================= コスメのデータ =================
   GROUPS = 下のはしのタブ。ITEMS の g が、どのタブに入るか。ならびは、じっさいにつける順番
   colors = 見本の丸。name=名前／sw=丸の色／look=絵に渡す色（中身は index.html の draw を見る）／fx=その色の効果のひとこと
   shapes = 入れ方（形）。[記号, 名前, 効果のひとこと]。ない物は、濃さだけを変える
   view   = のせる時に近づく場所（all=顔全体／eye=目もと／mid=目から口／lip=口もと）
   v      = はじめの濃さ（0〜100）
   eff    = 効果のひとこと（色・入れ方に説明がない時に出る）。 info = 「くわしく」の中身 [効果, のせる所, コツ, 順番]
   self   = 化粧品ではなく、顔そのものを選ぶ物（濃さがない）
   free   = 自分の手で置く物。stamp=顔をタップして置く／ink=指でかく。place=ひと押しで置ける場所 */
window.GROUPS = ["はだ","まゆ","目","ほお","立体","口","かざり","落書き","顔","髪・服"];
window.TABS = [8,0,1,2,3,4,5,6,7,9];        // タブのならび（GROUPS の番号）
window.RUB = { conceal:17, cheek:46, bronze:50, shade:40, hi:20, shadow:17 };   // 指でぬる時の太さ（画面の上での大きさ。近づくほど、細かくぬれる）
/* PACK = ポーチの中での見た目（pouch.js の絵の名前）。tape・heart・dot は、絵を使わずに描く。ここにない物は、丸い見本のまま */
window.PACK = { primer:"tube", base:"cushion", conceal:"bottle", powder:"powder", mist:"spray", brow:"pencil", browmas:"mascara",
  lens:"lens", tape:"tape", eyebase:"tube", shadow:"square", glitter:"pot", liner:"marker", inline:"pencil", curl:"curler", mascara:"mascara", falsies:"lash", namida:"pencil",
  cheek:"flower", bronze:"flower", freckle:"marker", hi:"shell", nose:"square", shade:"square",
  balm:"lip", lipline:"pencil", tint:"bottle", lip:"lip", plump:"bottle", gloss:"bottle", mole:"pencil", seal:"heart", stone:"pot", patch:"dot", ink:"marker" };
window.ITEMS = [
  /* ---------- 顔（メイクをする前の、顔そのもの）---------- */
  { key:"skin", g:8, self:1, name:"肌の色", view:"all", v:0, eff:"自分に近い肌の色をえらぶ",
    info:["肌の色が変わると、同じ化粧品でも見え方が変わります。淡い色は、濃い肌では見えにくくなります。","顔・耳・首。","ファンデは「ナチュラル」が、えらんだ肌に合う色です。ほかの色をのせて、首とくらべてみてください。","メイクの前。"], colors:[
    { name:"色白", sw:"#fdeae2", fx:"明るい肌。淡い色も、きれいに見える", look:[null,0] },
    { name:"ふつう", sw:"#f2cfb3", fx:"日本で多い明るさ。どの色も合わせやすい", look:["#f4dcc4",1] },
    { name:"小麦", sw:"#dba682", fx:"日に焼けた肌。オレンジや金が、よく合う", look:["#deb091",2] },
    { name:"褐色", sw:"#b07a58", fx:"深みのある肌。はっきりした色がはえる", look:["#b58360",3] },
    { name:"深い褐色", sw:"#805439", fx:"とても深い肌。赤やこい紫が、美しく出る", look:["#875d42",4] } ]},
  { key:"trouble", g:8, self:1, name:"肌の悩み", view:"mid", v:0, eff:"どの悩みをかくす練習をするか、えらぶ",
    info:["悩みによって、使う化粧品が変わります。自分に近いものをえらぶと、何が効くかが分かります。","ほお・目の下・小鼻・おでこ。","赤みはグリーン、青いクマはオレンジ、くすみはラベンダー。「くわしく」で、効き方をくらべられます。","メイクの前。"], colors:[
    { name:"少しずつ", sw:"linear-gradient(135deg,#f6b3a6,#f0dcc0 50%,#c9bce2)", fx:"赤み・クマ・くすみ・毛穴が、少しずつある肌", look:{} },
    { name:"赤みニキビ", sw:"radial-gradient(circle at 35% 40%,#e0584e 0 9%,#0000 11%),radial-gradient(circle at 62% 62%,#e0584e 0 7%,#0000 9%),#f7b9ac", fx:"赤み。反対の色のグリーンで消す", look:{red:1.7,spot:1,under:0.25,dull:0.3,pore:0.6} },
    { name:"クマくすみ", sw:"linear-gradient(#f3dcb8 45%,#b9a8dc 60%,#f3dcb8 80%)", fx:"クマはオレンジ、くすみはラベンダーで消す", look:{under:1.65,dull:1.6,red:0.2,spot:0,pore:0.4,oil:0.4} },
    { name:"毛穴テカリ", sw:"radial-gradient(circle at 40% 30%,#ffffff 0 14%,#0000 34%),#f3cdb4", fx:"毛穴用の下地と、パウダーでおさえる", look:{pore:1.8,oil:1,red:0.6,under:0.2,spot:0.3,dull:0.6} },
    { name:"そばかす", sw:"radial-gradient(circle at 30% 45%,#b07a5c 0 6%,#0000 8%),radial-gradient(circle at 55% 35%,#b07a5c 0 5%,#0000 7%),radial-gradient(circle at 68% 60%,#b07a5c 0 6%,#0000 8%),#fde6da", fx:"もともとそばかすがある肌。かくすのも、生かすのも自由", look:{freck:1,red:0.5,under:0.3,spot:0,dull:0.3,pore:0.4,oil:0.6} },
    { name:"少ない", sw:"#fdeae2", fx:"悩みの少ない肌。ポイントメイクだけでも決まる", look:{red:0.15,under:0.15,spot:0,dull:0.15,pore:0.15,oil:0.3} } ]},
  { key:"eye", g:8, self:1, name:"目の形", view:"eye", v:0, shapes:[["flat","ふつう"],["cat","つり目","目じりが上がる。クールで、意志の強い印象"],["droop","たれ目","目じりが下がる。やさしく、あまい印象"]], eff:"自分に近い目の形をえらぶ",
    info:["まぶたの形で、アイメイクの見え方が変わります。一重と奥二重は、目をあけるとシャドウがかくれやすくなります。","まぶたの折り目と、目じりの角度。","一重に「二重テープ」を使うと、折り目ができて、目が大きくあきます。つり目に「たれ目」のアイラインを引くと、印象がやわらぎます。","メイクの前。"], colors:[
    { name:"二重", sw:"#fdeae2 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23fdeae2'/%3E%3Cellipse cx='20' cy='24' rx='6' ry='7' fill='%238a6257'/%3E%3Cpath d='M8 24Q20 11 32 24' fill='none' stroke='%234a3430' stroke-width='3'/%3E%3Cpath d='M8 17Q20 5 32 17' fill='none' stroke='%23c98474' stroke-width='1.8'/%3E%3C/svg%3E\") center/cover", fx:"折り目がはっきり見える、ぱっちりした目", look:{fold:1,open:1} },
    { name:"奥二重", sw:"#fdeae2 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23fdeae2'/%3E%3Cellipse cx='20' cy='24' rx='6' ry='7' fill='%238a6257'/%3E%3Cpath d='M8 24Q20 11 32 24' fill='none' stroke='%234a3430' stroke-width='3'/%3E%3Cpath d='M6 21Q12 13 20 13' fill='none' stroke='%23c98474' stroke-width='1.8'/%3E%3C/svg%3E\") center/cover", fx:"折り目が、目じりの方だけ見える", look:{fold:0.5,open:0.93} },
    { name:"一重", sw:"#fdeae2 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23fdeae2'/%3E%3Cellipse cx='20' cy='24' rx='6' ry='7' fill='%238a6257'/%3E%3Cpath d='M8 24Q20 11 32 24' fill='none' stroke='%234a3430' stroke-width='3'/%3E%3C/svg%3E\") center/cover", fx:"折り目のない、すっきりした目もと", look:{fold:0,open:0.84} } ]},
  /* ---------- 髪と服（この3つを選んでいる間は、着がえた姿で見せる）---------- */
  { key:"style", g:9, self:1, name:"髪型", view:"dress", v:0, eff:"できあがりの時の髪型",
    info:["メイクの間は、髪をまとめたヘアバンドの姿です。「できあがり」をおすと、えらんだ髪型と服に着がえます。","髪。","髪をおろすと、ほおの外がわと、おでこがかくれます。かくれる所は、うすくても大丈夫です。おでこを出す髪型は、まゆと肌のつやが目立ちます。","さいご。"], colors:[
    { name:"ヘアバンド", sw:STYLE_IMG.band.sw, fx:"髪をまとめた、メイク中のままの姿", look:"" },
    { name:"ロング", sw:STYLE_IMG.long.sw, fx:"うすい前髪のロング。ほおの横がかくれて、やさしい印象", look:"long" },
    { name:"ボブ", sw:STYLE_IMG.bob.sw, fx:"ななめ前髪のボブ。首もとがすっきり見える", look:"bob" },
    { name:"巻き髪", sw:STYLE_IMG.dress.sw, fx:"おでこを出した巻き髪。はなやかで、大人っぽい", look:"dress" },
    { name:"ツイン", sw:STYLE_IMG.twin.sw, fx:"ゆるいツインテール。元気で、かわいい印象", look:"twin" },
    { name:"ショート", sw:STYLE_IMG.short.sw, fx:"まるみのあるショート。目もとが、いちばん目立つ", look:"short" },
    { name:"姫カット", sw:STYLE_IMG.hime.sw, fx:"まっすぐ切りそろえた髪。黒髪にすると、お人形のよう", look:"hime" },
    { name:"おだんご", sw:STYLE_IMG.odango.sw, fx:"ふたつのおだんご。顔まわりがすっきりして、かわいい", look:"odango" },
    { name:"三つ編み", sw:STYLE_IMG.braid.sw, fx:"ゆるいおさげ。そばかすや、うすいメイクとよく合う", look:"braid" },
    { name:"ポニーテール", sw:STYLE_IMG.pony.sw, fx:"高く結んだ髪。あごの線が出て、明るい印象", look:"pony" } ]},
  { key:"hair", g:9, self:1, name:"髪の色", view:"dress", v:0, eff:"髪の色をえらぶ",
    info:["髪とまゆの色がはなれすぎると、まゆだけが目立ちます。","髪と、もとのまゆ毛。","まゆは、髪より少し明るい色にすると自然です。眉マスカラで、毛の色も合わせられます。","メイクの前か、さいご。"], colors:[
    { name:"ブラウン", sw:"#9c7b72", fx:"やわらかい印象。どのメイクにも合わせやすい", look:null },
    { name:"黒", sw:"#453b40", fx:"目もとがはっきり見える。まゆは濃い茶色で", look:"#4a3f45" },
    { name:"こげ茶", sw:"#6d4c41", fx:"落ち着いた印象。まゆはブラウンで", look:"#6f5046" },
    { name:"明るい茶", sw:"#b98a62", fx:"はなやかな印象。まゆも明るい色で", look:"#b98c66" },
    { name:"金", sw:"#dcb978", fx:"とても明るい。まゆは眉マスカラで明るく", look:"#d9b87e" },
    { name:"グレー", sw:"#9d9aa5", fx:"すずしい印象。まゆはグレーで", look:"#98959f" },
    { name:"ピンク", sw:"#d98ba4", fx:"かわいらしい印象。まゆもピンクっぽい色で", look:"#d890a6" },
    { name:"青", sw:"#6f86b5", fx:"個性的な印象。メイクは色をしぼると、まとまる", look:"#7388b3" } ]},
  { key:"wear", g:9, self:1, name:"服", view:"wear", v:0, eff:"できあがりの時の服",
    info:["顔のすぐ下にある色なので、服の色で、肌やメイクの見え方が変わります。","首から下。","服と口紅の色を近づけると、まとまって見えます。白い服は顔が明るく見え、はっきりした色の服は、こいメイクとよく合います。","さいご。"], colors:[
    { name:"バスローブ", sw:BODY_IMG.robe.sw, fx:"着がえずに、メイク中のままの服", look:"robe" },
    { name:"ニット", sw:BODY_IMG.knit.sw, fx:"アイボリーのニット。やわらかい色のメイクに合う", look:"knit" },
    { name:"シャツ", sw:BODY_IMG.shirt.sw, fx:"白いシャツ。きちんとした印象。どの色にも合う", look:"shirt" },
    { name:"ドレス", sw:BODY_IMG.dress.sw, fx:"くすみピンクのドレス。ピンクや赤の口紅に合う", look:"dress" },
    { name:"パーカー", sw:BODY_IMG.hoodie.sw, fx:"ラベンダーのパーカー。紫や青みのピンクに合う", look:"hoodie" },
    { name:"ブラウス", sw:BODY_IMG.blouse.sw, fx:"水色のリボンブラウス。すずしい色のメイクに合う", look:"blouse" },
    { name:"デニム", sw:BODY_IMG.denim.sw, fx:"デニムジャケット。オレンジや茶色のメイクに合う", look:"denim" },
    { name:"黒ドレス", sw:BODY_IMG.black.sw, fx:"黒いドレス。赤い口紅や、はっきりした目もとに合う", look:"black" },
    { name:"浴衣", sw:BODY_IMG.yukata.sw, fx:"あさがおの浴衣。赤いアイラインや、ティントに合う", look:"yukata" },
    { name:"ウェディング", sw:BODY_IMG.wedding.sw, fx:"白いドレス。つやのある肌と、ピンクに合う", look:"wedding" } ]},

  /* ---------- はだ ---------- */
  { key:"primer", g:0, name:"下地", view:"mid", v:75, eff:"色の力で、はだの悩みを打ち消す",
    info:["赤みにはグリーン、黄ぐすみにはラベンダー。反対の色を重ねると、悩みの色が目立たなくなります。","赤みは、ほおと小鼻のまわり。くすみは、顔の中心から外へ。","色つきの下地だけだと、顔色が少し浮きます。上からファンデを重ねると、なじみます。","いちばん最初。ファンデの前。"], colors:[
    { name:"グリーン",   sw:"#cfe6c8", fx:"赤の反対の色。ほおの赤みを消す",   look:{tint:"#d3ecce",red:1,spot:0.5} },
    { name:"イエロー",   sw:"#f8e7a8", fx:"色むらと、軽い赤みをととのえる",   look:{tint:"#fbeebb",red:0.55,under:0.3,dull:0.4} },
    { name:"ラベンダー", sw:"#dccdf0", fx:"黄ぐすみを消して、透明感を出す",   look:{tint:"#e6daf8",dull:1,lift:0.5} },
    { name:"ブルー",     sw:"#c9def2", fx:"黄みをおさえて、すっきり白く",     look:{tint:"#d3e6f8",dull:1,red:0.3,lift:0.6} },
    { name:"ピンク",     sw:"#f8cdd3", fx:"血色を足して、顔色を明るく",       look:{tint:"#fbd3da",dull:0.6,lift:0.3} },
    { name:"オレンジ",   sw:"#f8cba6", fx:"青いクマと、顔色の悪さに",         look:{tint:"#fbd6b8",under:0.8,dull:0.3} },
    { name:"毛穴用",     sw:"linear-gradient(135deg,#ffffff,#f3e6e0 55%,#ffffff)", fx:"毛穴とテカリを、なめらかにおさえる", look:{tint:null,pore:1,oil:0.95,red:0.4,lift:0.35} } ]},
  { key:"base", g:0, name:"ファンデ", view:"all", v:70, shapes:[["satin","ふつう","はだの色むらを、ひとつの色にそろえる"],["dewy","ツヤ","色をそろえて、みずみずしく光らせる"],["matte","マット","色をそろえて、さらっとした陶器はだに"]], eff:"はだの色むらを、ひとつの色にそろえる",
    info:["赤み・くすみ・毛穴をうすくかくして、はだの色をそろえます。ツヤはみずみずしく、マットは毛穴が目立ちにくい仕上がりです。","顔の中心から外へ。あごの線は、うすくぼかす。","濃くするほどかくれますが、首との色の差が出て、お面のように見えます。首と見くらべて決めます。","下地のあと。"], colors:[
    { name:"ナチュラル", sw:"#fbe3d6", fx:"自分の肌に合う色で、色むらをそろえる", look:["#fff3ea","screen",0.2] },
    { name:"ピンク",     sw:"#fbd8d6", look:["#fddcdc","multiply",0.42,0,0,"#fdebe8"] },
    { name:"すきとおる", sw:"#f3ecf6", look:["#f1ebfb","multiply",0.42,0,0,"#fbf6ff"] },
    { name:"ヘルシー",   sw:"#f0cdb0", look:["#f9e0ca","multiply",0.62,0,0,"#fbe6d2"] },
    { name:"オークル",   sw:"#e9c096", look:["#f3d3ac","multiply",0.72,0.5,1,"#f1d3b4"] },
    { name:"こむぎ",     sw:"#cf9c72", look:["#dfb088","multiply",0.85,0.66,2,"#dcae8c"] },
    { name:"ココア",     sw:"#a8714e", look:["#b98560","multiply",0.95,0.85,3,"#b07e5a"] },
    { name:"エスプレッソ", sw:"#75492f", look:["#8f6246","multiply",1,0.95,4,"#80573c"] } ]},
  { key:"conceal", g:0, name:"コンシーラー", view:"mid", v:80, shapes:[["auto","おまかせ"],["hand","指でぬる"]], eff:"クマやニキビあとを、ピンポイントでかくす",
    info:["ファンデでかくれない所だけを、ぴたっとかくします。青いクマはオレンジ、赤いニキビあとはグリーン。反対の色ほど、よく消えます。","目の下のくぼみと、ニキビあとの上。","まん中はさわらず、まわりだけをぼかすのがコツ。色つきは、ファンデを重ねないと浮きます。","色つきはファンデの前。ベージュは、リキッドのファンデならあと、粉のファンデなら前。"], colors:[
    { name:"ベージュ", sw:"#f6dcc9", fx:"はだの色で、クマやニキビあとをかくす", look:{under:0.78,spot:1,tint:null} },
    { name:"オレンジ", sw:"#f3b58a", fx:"青の反対の色。青いクマを消す",         look:{under:1,spot:0.45,tint:"#f9c39d",at:"under"} },
    { name:"イエロー", sw:"#f3dc9a", fx:"茶色っぽいクマと、くすみをかくす",     look:{under:0.9,spot:0.6,tint:"#f9e8b4",at:"under"} },
    { name:"グリーン", sw:"#bcd9b0", fx:"赤の反対の色。赤いニキビあとを消す",   look:{under:0.2,spot:1,tint:"#bfe0b6",at:"spot"} } ]},
  { key:"powder", g:0, name:"パウダー", view:"all", v:70, eff:"テカリをおさえて、くずれにくくする",
    info:["よぶんな油を吸って、テカリをおさえます。ファンデがよれにくくなり、あとにのせる粉のチークも、むらになりにくくなります。","おでこ・鼻・あごは、しっかり。目や口のまわりは、うすく。","つけすぎると粉っぽくなります。大きなブラシでふわっと。","ファンデ・コンシーラーのあと。粉のチークの前。"], colors:[
    { name:"さらさら", sw:"#f7ebe4", fx:"テカリを消して、さらっと仕上げる", look:"matte" },
    { name:"つやつや", sw:"linear-gradient(135deg,#ffffff,#f6d9cc 60%,#ffffff)", fx:"おでことほおに、自然なツヤ", look:"glow" },
    { name:"きらきら", sw:"linear-gradient(135deg,#fdf3ff,#e6d5f2 55%,#fff6e0)", fx:"細かいパールで、はなやかに", look:"pearl" },
    { name:"ラベンダー", sw:"#e6dcf3", fx:"テカリを消しながら、透明感を足す", look:"lav" },
    { name:"ピンク",     sw:"#f9dde0", fx:"テカリを消しながら、血色を足す", look:"rose" } ]},
  { key:"mist", g:0, name:"仕上げミスト", view:"all", v:65, eff:"粉っぽさを消して、メイクをなじませる",
    info:["メイクの上からかける、霧のような化粧水です。粉っぽさが消えて、みずみずしいツヤが出ます。メイクのもちをよくする物もあります。","顔から少しはなして、全体に。","かけすぎると、かえってくずれます。かけたら、さわらずに乾かします。","いちばん最後。"], colors:[
    { name:"うるおい", sw:"linear-gradient(135deg,#ffffff,#d6ecf6 55%,#ffffff)", look:"water" },
    { name:"ラメ入り", sw:"linear-gradient(135deg,#fffaf0,#f2d9a6 55%,#ffffff)", fx:"霧のように、細かいラメをまとわせる", look:"gold" } ]},

  /* ---------- まゆ ---------- */
  { key:"brow", g:1, name:"まゆ", view:"eye", v:60, eff:"顔の印象を決める、顔の「がくぶち」",
    shapes:[["flat","ふんわり","やさしく見える、自然な形"],["arch","アーチ","山をつけると、大人っぽく見える"],["wide","ふとめ","太いほど、若く元気に見える"],["straight","へいこう","まっすぐだと、かわいらしく見える"]],
    info:["形と濃さで、顔の印象が大きく変わります。まっすぐならやさしく、山をつけると大人っぽく見えます。","まゆ尻からかき始めて、まゆ頭は最後にうすく。","まゆ頭を濃くすると、こわい顔に見えます。色は、髪の色に合わせると自然です。","ベースメイクのあと。"], colors:[
    { name:"ライト",     sw:"#b8937e", look:"#b48e79" },
    { name:"ブラウン",   sw:"#8f6753", look:"#8a6250" },
    { name:"ダーク",     sw:"#65483b", look:"#5f4438" },
    { name:"アッシュ",   sw:"#94877c", look:"#8c8076" },
    { name:"ピンク",     sw:"#b37d7d", look:"#ad7474" },
    { name:"オレンジ",   sw:"#bd8156", look:"#b67849" },
    { name:"グレー",     sw:"#77757c", look:"#706e76" },
    { name:"ブラック",   sw:"#3d3637", look:"#3a3334" } ]},
  { key:"browmas", g:1, name:"眉マスカラ", view:"eye", v:70, eff:"まゆの毛の色を変えて、髪となじませる",
    info:["まゆの毛そのものに色をつけます。髪を明るくした時、まゆだけ黒く残るのをふせげます。","まゆの毛の、表と裏。","はじめは毛の流れと逆に、次に流れにそって。ブラシの液は、ティッシュで少し落としてから。","まゆを、かいたあと。"], colors:[
    { name:"ベージュ",   sw:"#d3b08a", look:"#d0aa82" },
    { name:"ブラウン",   sw:"#a67c5d", look:"#a37857" },
    { name:"ピンク",     sw:"#d99aa0", look:"#d8929a" },
    { name:"オレンジ",   sw:"#d8925c", look:"#d78c53" },
    { name:"アッシュ",   sw:"#aaa094", look:"#a69b8e" },
    { name:"ラベンダー", sw:"#b7a3cc", look:"#b29ccb" },
    { name:"ブリーチ",   sw:"#f0dfc2", fx:"まゆが消えたように見える、モード系", look:"#f3dfc4" } ]},

  /* ---------- 目 ---------- */
  { key:"lens", g:2, name:"カラコン", view:"eye", v:70, shapes:[["thin","ふちなし","ひとみの色だけを、自然に変える"],["soft","ふんわり","ふちをぼかして、ひとまわり大きく"],["bold","くっきり","ふちが濃く、ひとみが大きく見える"]], eff:"ひとみの色と大きさを変える",
    info:["ひとみの色と、ふちの濃さを変えます。ふちが濃いほど、ひとみが大きく見えます。","ひとみ。","本物のカラコンは医療機器です。買う前に、眼科で目に合うかを調べてもらいます。","メイクの前につけて、メイクを落とす前に外す。"], colors:[
    { name:"ブラウン",   sw:"#a07a55", look:["#a07a55",0.40] },
    { name:"ヘーゼル",   sw:"#bb9a4e", look:["#b39a5e",0.55] },
    { name:"グレー",     sw:"#8d97a6", look:["#8d97a6",0.62] },
    { name:"ピンク",     sw:"#dd8da2", look:["#d98ba0",0.5] },
    { name:"バイオレット", sw:"#9d88cd", look:["#947dc8",0.46] },
    { name:"ブルー",     sw:"#5c97dc", look:["#5b90d2",0.46] },
    { name:"グリーン",   sw:"#68a988", look:["#649c82",0.48] },
    { name:"レッド",     sw:"#c24a5c", look:["#b8485a",0.32] },
    { name:"はちみつ",   sw:"#e0a640", look:["#d99f3c",0.55] },
    { name:"水色",       sw:"#9fd0e6", look:["#8fc6e0",0.75] },
    { name:"シルバー",   sw:"#d3d7de", look:["#c3c9d3",0.9] } ]},
  { key:"tape", g:2, name:"二重テープ", view:"eye", v:60, shapes:[["in","末広","目頭がせまい、自然な二重"],["wide","平行","幅がそろう、はなやかな二重"]], eff:"ふたえの線を、上に動かす",
    info:["まぶたに折り目をつけて、二重の幅を変えます。幅が広いほど目は大きく見えますが、広すぎると眠そうに見えます。","今の二重の線の、少し上。","目をとじると、折り目はのびて見えなくなります。本物も同じです。","目もとの、いちばん最初。"], colors:[
    { name:"つける", sw:"linear-gradient(135deg,#ffffff,#f1dcd2 55%,#ffffff)", look:1 } ]},
  { key:"eyebase", g:2, name:"アイベース", view:"eye", v:70, lid:1, eff:"まぶたのくすみを消し、色をきれいに出す",
    info:["まぶたの茶色いくすみを消します。上に重ねるアイシャドウが、見たままの色で出て、二重のみぞにもたまりにくくなります。","まぶた全体に、うすく。","これをつけた時と外した時で、アイシャドウの色の出かたをくらべてみてください。","アイシャドウの前。"], colors:[
    { name:"ベージュ", sw:"#f7dccb", fx:"くすみを消して、シャドウの色を出す", look:["#fdeadf",0] },
    { name:"ピンク",   sw:"#f6c9cd", fx:"くすみを消して、まぶたに血色を足す", look:["#f9cdd2",0] },
    { name:"パール",   sw:"linear-gradient(135deg,#ffffff,#f3dfe6 55%,#ffffff)", fx:"くすみを、光で飛ばす", look:["#f6e2ea",1] } ]},
  { key:"shadow", g:2, name:"アイシャドウ", view:"eye", v:65, lid:1, shapes:[["up","上だけ"],["both","下にも","下にも入れると、目がたてに大きく見える"],["hand","指でぬる"]], eff:"まぶたに色と影をつけて、目もとを深く",
    info:["きわに濃い色、上に向かってうすい色。このグラデーションで、まぶたに丸みと奥行きが出ます。","濃い色は、まつ毛のきわだけ。うすい色は、まぶた全体。","茶色は目を引きしめ、赤やピンクは血色を足し、青は涼しく見せます。アイベースがあると、色がもっと出ます。","アイベースのあと。アイラインの前。"], colors:[
    { name:"ベージュ",   sw:"#d9c2b0", look:["#ead9cc","#b89c8c"] },
    { name:"ブラウン",   sw:"#a98976", look:["#e2cbb9","#a07f6c"] },
    { name:"ピンク",     sw:"#eaa5b0", look:["#f6cdd2","#d9959f"] },
    { name:"コーラル",   sw:"#ee9c8a", look:["#f9cfc4","#e2836f"] },
    { name:"オレンジ",   sw:"#e9a57c", look:["#f6d3bb","#dd9a72"] },
    { name:"レンガ",     sw:"#b9664f", look:["#efbfa9","#b35f48"] },
    { name:"モーヴ",     sw:"#b98aa6", look:["#e8cddd","#a8718f"] },
    { name:"ラベンダー", sw:"#b3a2dc", look:["#dcd2f3","#9c89cf"] },
    { name:"ブルー",     sw:"#8fb4d6", look:["#cfe2f2","#7ba4cb"] },
    { name:"ミント",     sw:"#8fcbb5", look:["#cdebe0","#74b89f"] },
    { name:"カーキ",     sw:"#8d8a62", look:["#dcd9bd","#807d55"] },
    { name:"イエロー",   sw:"#f0cf6a", look:["#fbecb6","#e6bb48"] },
    { name:"ボルドー",   sw:"#8f3f52", look:["#e3b4bd","#883a4c"] },
    { name:"グレー",     sw:"#8a8790", look:["#d8d5dc","#77747e"] } ]},
  { key:"glitter", g:2, name:"ラメ", view:"eye", v:55, lid:1, shapes:[["fine","こまかく","光を集めて、うるんだ目に見せる"],["big","大つぶ","遠くからでも光る、はなやかさ"]], eff:"光を集めて、うるんだ目に見せる",
    info:["まぶたのいちばん高い所が光って、目が丸く、うるんで見えます。","黒目の真上と、涙袋。","広げすぎると、はれぼったく見えます。まん中だけに、指でそっとのせます。","アイシャドウのあと。"], colors:[
    { name:"シャンパン", sw:"#f3dfb6", look:["#fffbe8","#e8b06a"] },
    { name:"ゴールド",   sw:"#eac25f", look:["#fff0b8","#dc9c2c"] },
    { name:"ピンク",     sw:"#f6b4c6", look:["#fff0f5","#ef8fae"] },
    { name:"シルバー",   sw:"#d5dae4", look:["#ffffff","#a5afc2"] },
    { name:"ラベンダー", sw:"#cdbcf0", look:["#f9f4ff","#a993dd"] },
    { name:"アクア",     sw:"#a9dce6", look:["#f0fdff","#6fbfd0"] },
    { name:"グリーン",   sw:"#b4dcb0", look:["#f4fff0","#7fb97c"] },
    { name:"レッド",     sw:"#e58a8a", look:["#fff0ec","#d45c5c"] } ]},
  { key:"liner", g:2, name:"アイライン", view:"eye", v:50, lid:1, shapes:[["plain","しぜん","まつ毛のすきまをうめて、目をくっきり"],["wing","はね上げ","目じりを上げて、ねこのような目に"],["tare","たれ目","目じりを下げて、やさしい目に"],["in","目頭も","目頭をのばして、目の横幅を広く"]], eff:"目のりんかくを、はっきりさせる",
    info:["まつ毛のすきまをうめて、目の形をはっきりさせます。目じりの向きで、きりっとも、やさしくもなります。","まつ毛のきわ。目じりは、少しだけはみ出す。","一本で引かず、短い線をつなぐとまっすぐ引けます。ブラウンは自然に、ブラックは強く見えます。","アイシャドウのあと。"], colors:[
    { name:"ブラック",   sw:"#2d2629", look:["#2b2427","source-over",0.95] },
    { name:"ブラウン",   sw:"#6b4c3f", look:["#5c4034","multiply",0.9] },
    { name:"ダーク",     sw:"#43302a", look:["#3b2822","multiply",0.95] },
    { name:"ワイン",     sw:"#8c3f50", look:["#85324a","source-over",0.9] },
    { name:"ネイビー",   sw:"#46567f", look:["#3c4d7c","source-over",0.9] },
    { name:"モーヴ",     sw:"#a56f8c", look:["#9c6083","source-over",0.9] },
    { name:"ピンク",     sw:"#dd7896", look:["#dd6487","source-over",0.92] },
    { name:"カーキ",     sw:"#77775a", look:["#6c6c4c","source-over",0.9] },
    { name:"ブルー",     sw:"#3f78c8", look:["#376fc0","source-over",0.92] },
    { name:"ホワイト",   sw:"#ffffff", look:["#ffffff","source-over",0.95] } ]},
  { key:"inline", g:2, name:"インライン", view:"eye", v:70, eff:"下まぶたの内がわに引く線",
    info:["下まぶたの内がわの、せまい所に引きます。白やベージュは白目が広がって見え、黒は目を強く見せます。","下まつ毛の内がわ。","目に近いので、本物は「粘膜に使える」と書かれた物だけを。しみたら、すぐにやめます。","アイラインの前か、あと。"], colors:[
    { name:"ホワイト", sw:"#ffffff", fx:"白目が広がり、目が大きく見える",     look:["#ffffff","#cf9c92"] },
    { name:"ベージュ", sw:"#f3d8c3", fx:"赤みを消して、自然に目を大きく",     look:["#fbe6d6","#c99a88"] },
    { name:"ピンク",   sw:"#f5b9c4", fx:"うるんだような、やわらかい目に",     look:["#f8bcc8","#cc8592"] },
    { name:"ブラウン", sw:"#7c5848", fx:"目の下を、自然に引きしめる",         look:["#75513f",null] },
    { name:"ブラック", sw:"#2d2629", fx:"目の力が強くなる。大きさは小さめに", look:["#2d2528",null] } ]},
  { key:"curl", g:2, name:"ビューラー", view:"eye", v:80, eff:"まつ毛を上げて、ひとみに光を入れる",
    info:["まつ毛を根もとから上げます。ひとみにかかる影がなくなり、目がぱっちり見えます。","根もと、まん中、毛先の3回にわけて、はさむ。","マスカラのあとに使うと、まつ毛が折れやすくなります。かならず先に。","マスカラの前。"], colors:[
    { name:"上げる", sw:"linear-gradient(135deg,#eef0f6,#a9abb8)", look:1 } ]},
  { key:"mascara", g:2, name:"マスカラ", view:"eye", v:60, shapes:[["fine","ほそく","1本ずつ長く。すっきり見える"],["vol","たばに","毛束を作って、くっきり濃く"]], eff:"まつ毛を、長く濃く見せる",
    info:["まつ毛を長く、濃くします。目のたての幅が、広がって見えます。","根もとで左右にゆらして、毛先へぬく。下まつ毛は、ブラシをたてに。","ビューラーで上げてからぬると、上を向いたまま固まります。上げないと、下を向いたままです。","ビューラーのあと。"], colors:[
    { name:"ブラック",   sw:"#2d2629", look:["#2b2427"] },
    { name:"ブラウン",   sw:"#6b4c3f", look:["#5c4034"] },
    { name:"ダーク",     sw:"#43302a", look:["#3b2822"] },
    { name:"ワイン",     sw:"#8c3f50", look:["#8c3650"] },
    { name:"ネイビー",   sw:"#46567f", look:["#42568a"] },
    { name:"ピンク",     sw:"#dd7896", look:["#dd6487"] },
    { name:"オレンジ",   sw:"#c9793f", look:["#c46f33"] },
    { name:"ブルー",     sw:"#3f78c8", look:["#376fc0"] },
    { name:"パープル",   sw:"#8a6cc0", look:["#8162ba"] },
    { name:"ホワイト",   sw:"#ffffff", look:["#ffffff"] } ]},
  { key:"falsies", g:2, name:"つけまつげ", view:"eye", v:50, shapes:[["nat","ナチュラル","自分のまつ毛のように、自然に"],["gorg","ゴージャス","長く、すきまなく。舞台のような目に"],["bunch","束","毛束をならべて、人形のような目に"],["tail","目じりだけ","目じりだけ長く。切れ長に見える"]], eff:"まつ毛を足して、目をひと回り大きく",
    info:["毛のついた帯を、まつ毛の根もとに貼ります。マスカラより、長さも量もはっきり増えます。","まつ毛のきわの、ぎりぎり上。","目の幅に合わせて切り、のりが半分かわいてから貼ると、ずれにくくなります。","自分のまつ毛を、ビューラーとマスカラでととのえてから。"], colors:[
    { name:"ブラック", sw:"#2d2629", look:"#2b2427" },
    { name:"ブラウン", sw:"#6b4c3f", look:"#5c4034" },
    { name:"ピンク",   sw:"#dd7896", look:"#dd6487" },
    { name:"ブルー",   sw:"#5b8fd0", look:"#4a80c6" },
    { name:"ホワイト", sw:"#ffffff", look:"#ffffff" } ]},
  { key:"namida", g:2, name:"涙袋", view:"eye", v:60, eff:"目の下をふくらませて、目を大きく見せる",
    info:["上に明るい色、下に細い影を入れて、ふくらんでいるように見せます。目のたての幅が広く見え、笑ったような目になります。","下まつ毛のすぐ下。影は、その下に細く。","影を濃くしすぎると、クマに見えます。先にコンシーラーで、クマを消しておきます。","アイシャドウのあと。"], colors:[
    { name:"ベージュ",   sw:"#eecbb5", look:["#fff6ee","#f0b9a4","#b9826c"] },
    { name:"ピンク",     sw:"#f6bfc9", look:["#fff1f3","#f5a5b4","#c07c88"] },
    { name:"オレンジ",   sw:"#f5c3a0", look:["#fff4e8","#f3ab80","#bf8260"] },
    { name:"パープル",   sw:"#d6c6ee", look:["#f9f4ff","#c8b2e6","#917bb0"] },
    { name:"ゴールド",   sw:"#eed39a", look:["#fffbe6","#e9bd6c","#b08a4c"] },
    { name:"水色",       sw:"#bcdcec", look:["#f4fcff","#98c8e0","#7899ae"] } ]},

  /* ---------- ほお ---------- */
  { key:"cheek", g:3, name:"チーク", view:"all", v:50, shapes:[["round","まるく","笑うと高くなる所に。かわいらしく"],["slant","ななめ","ほお骨にそって。すっきり大人っぽく"],["nose","鼻まで","鼻までつなげて、日に焼けたように"],["under","目の下","目のすぐ下に。うるんだような顔に"],["hand","指でぬる"]], eff:"血色を足して、元気に見せる",
    info:["はだの下から、にじむような血色を足します。形で印象が変わり、丸ならかわいく、ななめなら大人っぽく見えます。","笑った時に、いちばん高くなる所から外へ。","一度にのせず、うすく重ねます。リップと近い色にすると、まとまります。","パウダーのあと。クリームのチークなら、パウダーの前。"], colors:[
    { name:"コーラル",   sw:"#f9a595", look:"#fb8f7c" },
    { name:"ピンク",     sw:"#f99bb2", look:"#fb7f9e" },
    { name:"ピーチ",     sw:"#fbbd98", look:"#fcaa7c" },
    { name:"ローズ",     sw:"#dd8290", look:"#dc6a7c" },
    { name:"チェリー",   sw:"#ff6b8f", look:"#ff4f7d" },
    { name:"ベージュ",   sw:"#dfaa92", look:"#dc9c80" },
    { name:"ラベンダー", sw:"#d9b4e6", look:"#dcb0ec" },
    { name:"オレンジ",   sw:"#fb9a63", look:"#fc8748" },
    { name:"レッド",     sw:"#ec5f5f", look:"#ee4c4c" },
    { name:"プラム",     sw:"#bb6f95", look:"#b95f8b" } ]},
  { key:"bronze", g:3, name:"ブロンザー", view:"all", v:55, shapes:[["sun","日焼け風","日の当たる所に。夏らしい顔に"],["side","ほおだけ","ほおに、日焼けの温かみを足す"],["hand","指でぬる"]], eff:"日に焼けたような、健康的な色を足す",
    info:["日に焼けたような、温かい色を足します。シェーディングは「影」、ブロンザーは「日焼け」。役目がちがいます。","おでこの横・ほおの高い所・鼻すじ。日がよく当たる所。","はだより少しだけ濃い色を、大きなブラシでうすく。首にも少しのせると、自然です。","パウダーのあと。チークの前。"], colors:[
    { name:"ゴールド",   sw:"#e0ac74", look:"#e3ac72" },
    { name:"ブラウン",   sw:"#c98e66", look:"#cd9067" },
    { name:"レッド",     sw:"#d08a72", look:"#d68a70" } ]},
  { key:"freckle", g:3, name:"そばかす", view:"mid", v:55, shapes:[["nose","鼻まで","鼻の上までつなげて、元気な印象に"],["cheek","ほおだけ","目の下にだけ、ひかえめに"],["fine","こまかく","小さな点をたくさん。より自然に"]], eff:"点をちらして、素はだのように見せる",
    info:["わざとそばかすをかくメイクです。すっぴんのような、飾らない顔に見えます。","日がよく当たる、鼻の上とほおの高い所。","大きさ・濃さ・間をばらばらにして、左右もそろえない。かいたら、指で軽くおさえてぼかします。","ファンデのあと。仕上げの前。"], colors:[
    { name:"ブラウン",   sw:"#a9745a", look:"#a06a50" },
    { name:"うす茶",     sw:"#cf9b7c", look:"#c98f6e" },
    { name:"赤茶",       sw:"#bd6b56", look:"#b5604b" },
    { name:"こげ茶",     sw:"#70493a", look:"#6b4435" } ]},

  /* ---------- 立体 ---------- */
  { key:"hi", g:4, name:"ハイライト", view:"mid", v:60, shapes:[["all","全部","光を集めて、高く見せる"],["nose","鼻すじ","鼻が高く、すっと見える"],["c","目じり","目のまわりのCの形に。顔が立体的に"],["wet","ほおだけ","ほおの高い所に、ぬれたようなツヤ"],["hand","指でぬる"]], eff:"光を集めて、高く見せる",
    info:["明るい所は、前に出て見えます。高く見せたい所にだけ、光をのせます。","鼻すじ・ほおの高い所・目頭・くちびるの山・あご先。","毛穴が気になる所は、さけます。光ると、かえって目立つからです。","チークのあと。"], colors:[
    { name:"ホワイト",   sw:"#ffffff", look:["#ffffff","#f3cfc2"] },
    { name:"シャンパン", sw:"#f8e6c2", look:["#fffaea","#f0c995"] },
    { name:"ピンク",     sw:"#fbd3de", look:["#fff6f9","#f4b2c4"] },
    { name:"ラベンダー", sw:"#e2d8f6", look:["#fbf8ff","#cdbcec"] },
    { name:"ゴールド",   sw:"#f0cf83", look:["#fff6d8","#eabf6a"] },
    { name:"ブルー",     sw:"#cfe4f6", look:["#f6fbff","#b3d0ea"] } ]},
  { key:"nose", g:4, name:"ノーズシャドウ", view:"mid", v:55, shapes:[["line","鼻すじ","両わきに影。鼻が細く、高く見える"],["tip","鼻先","鼻先に影。鼻が短く、小さく見える"]], eff:"影をつけて、鼻を高く細く見せる",
    info:["鼻の両わきを暗くすると、まん中が高く見えます。鼻先だけに入れると、鼻が短く小さく見えます。","まゆ頭の下のくぼみから、鼻のわきへ。","まゆ頭の下を濃くしすぎると、こわい顔に見えます。はだより少し暗いだけの色で。","パウダーのあと。"], colors:[
    { name:"ベージュ",   sw:"#dcb8a2", look:"#d0a28a" },
    { name:"グレージュ", sw:"#c4ada4", look:"#b89c93" },
    { name:"ブラウン",   sw:"#bd917a", look:"#b48369" } ]},
  { key:"shade", g:4, name:"シェーディング", view:"all", v:55, shapes:[["line","りんかく","顔の外がわに影。小顔に見える"],["bone","ほお骨","ほお骨の下に影。大人っぽく見える"],["fore","おでこも","生えぎわまで影を入れて、もっと小顔に"],["hand","指でぬる"]], eff:"影をつけて、小さく見せる",
    info:["暗い所は、後ろに下がって見えます。顔の外がわを暗くすると、顔が小さく見えます。","耳の前から、あごの先へ。丸顔ならたて長に、面長ならおでことあごに。","首との境目に線が残らないように、外へ向かってぼかします。ハイライトと合わせると、もっと立体的に。","粉の物は、パウダーのあと。"], colors:[
    { name:"ベージュ",   sw:"#dcb8a2", look:"#d6ab94" },
    { name:"グレージュ", sw:"#c4ada4", look:"#c2a69c" },
    { name:"ブラウン",   sw:"#bd917a", look:"#bd8f76" } ]},

  /* ---------- 口 ---------- */
  { key:"balm", g:5, name:"リップクリーム", view:"lip", v:70, eff:"たてじわと、かさつきをなめらかに",
    info:["くちびるのかさつきと、たてじわをなめらかにします。上にぬる口紅が、むらになりません。","くちびる全体。たてじわにそって、たてに。","つけずに「マット」の口紅をぬると、しわが目立ちます。くらべてみてください。","口もとの、いちばん最初。"], colors:[
    { name:"クリア",   sw:"linear-gradient(135deg,#ffffff,#fdeef0 55%,#ffffff)", look:null },
    { name:"ピンク",   sw:"#f9b7c2", fx:"かさつきを消して、ほんのり血色", look:"#f9a3b2" },
    { name:"レッド",   sw:"#e8798a", fx:"かさつきを消して、しっかり血色", look:"#ea6c80" } ]},
  { key:"lipline", g:5, name:"リップライナー", view:"lip", v:60, shapes:[["line","りんかく","くちびるの形を、くっきりさせる"],["over","大きめ","ふちの外がわに引いて、ふっくら"]], eff:"くちびるのりんかくを、ととのえる",
    info:["くちびるのふちを、はっきりさせます。口紅のにじみをふせぎ、左右の形のずれも直せます。","山のまん中から口角へ。下は、まん中から。","口紅と同じか、少しだけ濃い色で。大きめにかくのは、1〜2ミリまで。","口紅の前。"], colors:[
    { name:"ベージュ",   sw:"#cf8f80", look:"#c9806f" },
    { name:"ローズ",     sw:"#bf5b6b", look:"#b94f61" },
    { name:"レッド",     sw:"#b3203a", look:"#ac1833" },
    { name:"ブラウン",   sw:"#8c5040", look:"#854838" },
    { name:"プラム",     sw:"#7f3a5e", look:"#783257" } ]},
  { key:"tint", g:5, name:"ティント", view:"lip", v:65, shapes:[["full","全体","くちびるそのものを、色づかせる"],["in","内がわ","内がわから、にじむような血色"]], eff:"くちびるを染めて、色を長くもたせる",
    info:["口紅は上に「のせる」物、ティントは「染める」物。すけるような色で、飲んだり食べたりしても残りやすいのが特ちょうです。","内がわから外へ。","染まるので、むらも残ります。ぬったら、すぐにぼかします。","口紅やグロスの前。"], colors:[
    { name:"さくら",     sw:"#f59ab0", look:"#f4809c" },
    { name:"あんず",     sw:"#f7976f", look:"#f6814f" },
    { name:"いちご",     sw:"#e64860", look:"#e53350" },
    { name:"ざくろ",     sw:"#b02848", look:"#ab1d40" },
    { name:"ぶどう",     sw:"#8e4480", look:"#883a79" } ]},
  { key:"lip", g:5, name:"リップ", view:"lip", v:65, shapes:[["full","ふつう","顔色を、いちばん大きく変える"],["grad","グラデ","内がわを濃く。自然な血色に見える"],["over","ぽってり","ふちより大きく。くちびるが厚く見える"],["matte","マット","ツヤのない、しっかりした色"]], eff:"顔色を、いちばん大きく変える",
    info:["顔の中で、いちばん色がはっきり出る所です。赤は顔を明るく、ベージュは目もとを主役に見せます。","まん中から口角へ。","目もとを濃くしたら、口もとはうすく。どちらかを主役にすると、まとまります。","リップライナーのあと。"], colors:[
    { name:"ベージュ",   sw:"#dfa193", look:"#e0978a" },
    { name:"コーラル",   sw:"#f58a78", look:"#f5705c" },
    { name:"ピンク",     sw:"#f28aa4", look:"#f26f90" },
    { name:"ローズ",     sw:"#cf6676", look:"#cc5065" },
    { name:"オレンジ",   sw:"#ee7444", look:"#f0602c" },
    { name:"レッド",     sw:"#cf1f3c", look:"#c8102f" },
    { name:"ボルドー",   sw:"#8c2640", look:"#861c38" },
    { name:"プラム",     sw:"#9d4d7a", look:"#983f72" },
    { name:"モカ",       sw:"#a86a58", look:"#a5604d" },
    { name:"レンガ",     sw:"#b5452f", look:"#b23a24" },
    { name:"チェリー",   sw:"#e0265f", look:"#de1555" },
    { name:"ラベンダー", sw:"#c39bd8", look:"#bd90d6" },
    { name:"ブラック",   sw:"#3a2730", look:"#3a2630" } ]},
  { key:"plump", g:5, name:"プランパー", view:"lip", v:70, eff:"くちびるを、ふっくら見せる",
    info:["ツヤの膜と、カプサイシンやミントなどの刺激で、くちびるをふっくら見せます。血色も少しよくなります。","くちびる全体。口紅の前でも、上からでも。","ぴりぴりするのが特ちょうです。あれている時や、痛みが強い時は使いません。","口紅の前か、あと。"], colors:[
    { name:"クリア", sw:"linear-gradient(135deg,#ffffff,#fbd9dc 55%,#ffffff)", look:"#f7a3ac" },
    { name:"ピンク", sw:"#f58ea6", look:"#f3708d" },
    { name:"レッド", sw:"#ec6a5c", look:"#ea5646" } ]},
  { key:"gloss", g:5, name:"グロス", view:"lip", v:60, eff:"光で、くちびるを立体的に見せる",
    info:["くちびるの上で光を集めて、ぷっくり見せます。たてじわも目立たなくなります。","下くちびるの、まん中。","全体にぬると、にじみやすくなります。まん中だけにのせて、口をむすんで広げます。","口もとの、いちばん最後。"], colors:[
    { name:"クリア",     sw:"linear-gradient(135deg,#ffffff,#fbe3e6 55%,#ffffff)", look:null },
    { name:"ピンク",     sw:"#f9a9ba", look:"#f7849d" },
    { name:"ピーチ",     sw:"#fbb895", look:"#f99c70" },
    { name:"ベリー",     sw:"#dd6a86", look:"#d84c70" },
    { name:"レッド",     sw:"#e2485a", look:"#e03348" },
    { name:"ラメ",       sw:"linear-gradient(135deg,#fff7e0,#f6c9d4 55%,#ffffff)", fx:"細かいラメで、きらきら光らせる", look:"lame" } ]},

  /* ---------- かざり（顔をタップして置く）---------- */
  { key:"mole", g:6, name:"ほくろ", view:"all", v:40, free:"stamp", eff:"顔をさわると、そこにほくろが付く",
    place:[["目の下",404,752],["目じり",296,722],["口もと",566,880],["あご",470,912],["鼻",526,740]],
    info:["小さな点ひとつで、見る人の目がそこに集まります。泣きぼくろは色っぽく、口もとのほくろははなやかに見えると言われます。","目立たせたい所の近く。目なら、目じりの下。","まっ黒より、こげ茶が自然です。リキッドのアイライナーの先で、ちょんと置きます。","いちばん最後。"], colors:[
    { name:"こげ茶", sw:"#5d3c32", look:"#57372d" },
    { name:"茶色",   sw:"#8d5f4b", look:"#875843" },
    { name:"黒",     sw:"#322728", look:"#2e2324" } ]},
  { key:"seal", g:6, name:"シール", view:"all", v:40, free:"stamp", eff:"顔をさわると、そこに貼れる",
    shapes:[["heart","ハート"],["star","星"],["flower","花"],["butterfly","ちょう"],["ribbon","リボン"],["moon","月"],["drop","しずく"],["bolt","いなずま"]],
    info:["はだに貼る、フェイスシール。ライブやイベントで、よく使われます。","ほおの高い所・目じりの横。","油が残っていると、はがれます。貼る所だけ、先にパウダーをのせます。","いちばん最後。"], colors:[
    { name:"ピンク",     sw:"#f58aa8", look:"#f27c9d" },
    { name:"レッド",     sw:"#dd3a4c", look:"#d92f42" },
    { name:"ホワイト",   sw:"#ffffff", look:"#ffffff" },
    { name:"ゴールド",   sw:"#e9bb4e", look:"#e6b440" },
    { name:"ラベンダー", sw:"#b7a0e2", look:"#b097df" },
    { name:"水色",       sw:"#8cc8e8", look:"#80c1e5" },
    { name:"ミント",     sw:"#8dd3b8", look:"#80ccaf" },
    { name:"ブラック",   sw:"#3b3034", look:"#372c30" } ]},
  { key:"stone", g:6, name:"ストーン", view:"all", v:40, free:"stamp", eff:"顔をさわると、そこに石が付く",
    shapes:[["round","まる"],["tear","しずく"],["dia","ひし形"],["pearl","パール"]],
    info:["光る石やパールを、はだに貼ります。涙のように光って、目もとがはなやかになります。","目頭・目の下・目じりの横。","つけまつげ用ののりで付けます。目の中に入らないように、きわから少しはなします。","いちばん最後。"], colors:[
    { name:"クリスタル", sw:"linear-gradient(135deg,#ffffff,#cfdcec 55%,#ffffff)", look:"#cfdeee" },
    { name:"ピンク",     sw:"#f7a9c0", look:"#f79ab6" },
    { name:"ゴールド",   sw:"#f0cb72", look:"#efc45f" },
    { name:"ラベンダー", sw:"#c4b0ee", look:"#bba4ec" },
    { name:"ブルー",     sw:"#86bdf0", look:"#76b3ee" },
    { name:"グリーン",   sw:"#86d0ac", look:"#76c9a1" },
    { name:"レッド",     sw:"#e45a6e", look:"#e24a60" } ]},
  { key:"patch", g:6, name:"ニキビパッチ", view:"all", v:45, free:"stamp", eff:"ニキビの上に貼って、かくして守る",
    shapes:[["star","星"],["round","まる"],["heart","ハート"],["band","ばんそうこう"]],
    info:["ニキビの上に貼る、小さなシール。さわってしまうのをふせぎます。かわいい形を、わざと見せる人もいます。","ニキビの上。この顔なら、おでことあごに赤い所があります。","洗った顔に、じかに貼るのが基本です。ファンデの上からだと、はがれやすくなります。","メイクの前。"], colors:[
    { name:"イエロー",   sw:"#f9dc6c", look:"#f9d95f" },
    { name:"ピンク",     sw:"#f7a6bd", look:"#f79cb6" },
    { name:"ブルー",     sw:"#93c6ec", look:"#88c0ea" },
    { name:"グリーン",   sw:"#a2d6a0", look:"#98d196" },
    { name:"はだ色",     sw:"#f0cfb8", look:"#efcab1" } ]},

  /* ---------- 落書き ---------- */
  { key:"ink", g:7, name:"落書きペン", view:"all", v:30, free:"ink", eff:"顔に、指でかける。棒で太さが変わる",
    shapes:[["pen","ペン","顔に、指でかける。棒で太さが変わる"],["soft","ふんわり","チークのように、ぼかしてぬる"],["glit","ラメ","なぞった所に、ラメをちらす"],["erase","けしゴム","落書きだけを消す。メイクは消えない"]],
    info:["フェイスペイントのように、好きな絵をかけます。「ふんわり」は、自分だけのチークやシャドウにも使えます。","どこでも。「近づく」で、細かい所もかけます。","「左右対称」にすると、片方をかくだけで、反対がわにも同じ形が出ます。","いつでも。"], colors:[
    { name:"ブラック",   sw:"#2d2629", look:"#2d2629" },
    { name:"ホワイト",   sw:"#ffffff", look:"#ffffff" },
    { name:"ブラウン",   sw:"#8a5a44", look:"#8a5a44" },
    { name:"レッド",     sw:"#d8263e", look:"#d8263e" },
    { name:"ピンク",     sw:"#f2779a", look:"#f2779a" },
    { name:"オレンジ",   sw:"#f58a4c", look:"#f58a4c" },
    { name:"イエロー",   sw:"#f6cf4a", look:"#f6cf4a" },
    { name:"グリーン",   sw:"#62b37c", look:"#62b37c" },
    { name:"水色",       sw:"#7cc4e8", look:"#7cc4e8" },
    { name:"ブルー",     sw:"#3f6fc4", look:"#3f6fc4" },
    { name:"パープル",   sw:"#8e6cc8", look:"#8e6cc8" },
    { name:"ゴールド",   sw:"#d8a63c", look:"#d8a63c" } ]}
];

/* 最初の画面で、つぎつぎに変わって見せる顔。 コスメ: [色の番号, 入れ方の番号, 濃さ] */
/* 最初の画面で見せる髪型と服（LOOKS と同じならび。番号は「髪型」「服」「髪の色」の何番目か） */
window.DEMO = [ { style:8, wear:6, hair:0 }, { style:7, wear:1, hair:0 }, { style:3, wear:5, hair:0 }, { style:6, wear:8, hair:1 } ];
window.LOOKS = [
  { base:[0,0,80], conceal:[0,0,95], powder:[1,0,45], brow:[0,0,50], lens:[0,1,70], shadow:[4,1,65], glitter:[0,0,40], liner:[1,0,35], curl:[0,0,90], mascara:[1,0,55], namida:[0,0,50], cheek:[2,0,55], balm:[0,0,80], lip:[1,1,65], gloss:[2,0,60], nose:[0,0,25] },
  { base:[2,0,60], conceal:[0,0,95], powder:[2,0,55], brow:[3,0,45], lens:[4,1,70], shadow:[7,1,70], glitter:[4,0,60], liner:[5,1,45], curl:[0,0,90], mascara:[1,0,70], namida:[3,0,45], cheek:[1,2,38], balm:[0,0,80], lip:[2,0,50], gloss:[1,0,80] },
  { primer:[4,0,50], base:[3,1,70], conceal:[0,0,95], brow:[1,3,50], lens:[8,1,70], eyebase:[0,0,70], shadow:[3,1,55], liner:[1,0,40], curl:[0,0,90], mascara:[1,0,60], cheek:[7,2,42], freckle:[0,0,60], balm:[0,0,80], tint:[1,0,70], gloss:[2,0,60], hi:[1,3,45] },
  { base:[0,2,80], conceal:[0,0,95], powder:[0,0,90], brow:[1,1,60], lens:[2,1,70], eyebase:[0,0,70], shadow:[1,1,70], liner:[0,1,50], curl:[0,0,90], mascara:[0,0,70], cheek:[3,1,35], balm:[0,0,80], lipline:[2,0,50], lip:[5,0,80], nose:[0,0,45], shade:[0,0,55], hi:[0,0,45] }
];

/* 道具と、なでる道すじ（絵のピクセル x1,y1 → x2,y2） */
window.FX = {
  primer: { tool:"sponge",     segs:[[350,790,296,700],[674,790,728,700]] },
  base:   { tool:"sponge",     segs:[[330,760,290,640],[694,760,734,640]] },
  conceal:{ tool:"sponge",     segs:[[350,742,410,738],[674,742,614,738]] },
  powder: { tool:"bigbrush",   segs:[[420,460,604,460],[512,640,512,780]] },
  mist:   { tool:"none",       segs:[[330,480,694,480],[300,760,724,760]] },
  brow:   { tool:"pencil",     segs:[[452,548,292,572],[572,548,732,572]] },
  browmas:{ tool:"wand",       segs:[[452,548,292,572],[572,548,732,572]] },
  lens:   { tool:"none",       segs:[[385,668,385,668],[639,668,639,668]] },
  tape:   { tool:"tip",        segs:[[430,618,310,630],[594,618,714,630]] },
  eyebase:{ tool:"tip",        segs:[[430,612,305,640],[594,612,719,640]] },
  shadow: { tool:"tip",        segs:[[430,618,305,640],[594,618,719,640]] },
  glitter:{ tool:"tip",        segs:[[420,605,330,618],[604,605,694,618]] },
  liner:  { tool:"pencil",     segs:[[440,640,292,668],[584,640,732,668]] },
  inline: { tool:"pencil",     segs:[[418,718,322,706],[606,718,702,706]] },
  curl:   { tool:"curler",     segs:[[375,626,375,606],[649,626,649,606]] },
  mascara:{ tool:"wand",       segs:[[430,622,310,640],[594,622,714,640]] },
  falsies:{ tool:"none",       segs:[[430,622,310,640],[594,622,714,640]] },
  namida: { tool:"smallbrush", segs:[[420,730,345,728],[604,730,679,728]] },
  cheek:  { tool:"bigbrush",   segs:[[370,790,300,760],[654,790,724,760]] },
  bronze: { tool:"bigbrush",   segs:[[370,760,300,720],[654,760,724,720]] },
  freckle:{ tool:"pencil",     segs:[[330,750,430,745],[594,745,694,750]] },
  balm:   { tool:"lipstick",   segs:[[472,850,552,850]] },
  lipline:{ tool:"pencil",     segs:[[470,850,512,838],[512,838,556,850]] },
  tint:   { tool:"tip",        segs:[[480,856,544,856]] },
  lip:    { tool:"lipstick",   segs:[[472,850,552,850]] },
  plump:  { tool:"tip",        segs:[[480,860,544,860]] },
  gloss:  { tool:"tip",        segs:[[480,860,544,860]] },
  nose:   { tool:"smallbrush", segs:[[474,598,490,760],[550,598,534,760]] },
  shade:  { tool:"bigbrush",   segs:[[285,720,400,915],[739,720,624,915]] },
  hi:     { tool:"smallbrush", segs:[[512,600,512,740]] }
};
