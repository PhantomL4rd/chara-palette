<script lang="ts">
  const steps = [
    [
      '肌の色を決める',
      '「新規作成」から、肌の色みと明るさを選びます。すでにキャラクターがいる場合は、今の肌に近い色から始めてください。',
    ],
    [
      '瞳の印象を選ぶ',
      'ナチュラル、くすみ、ビビッド、パステル、ディープから印象を選び、12色の候補を見比べます。オッドアイにする場合は、右の瞳の色も選びます。',
    ],
    [
      '髪とメッシュを合わせる',
      '髪には瞳と同じ印象が引き継がれます。たとえば、淡い瞳に深い髪色を合わせたいときは、髪の印象だけを「ディープ」に変えます。メッシュを使う場合は、「なじませる」で髪と同系の色や彩度を抑えたさまざまな色を、「ビビッド」で瞳の色みを取り入れた色や鮮やかな差し色を選べます。',
    ],
    [
      '全体を見ながら微調整する',
      '画面下の色見本では、肌や髪が大きく、瞳やメッシュが小さく表示されます。組み合わせを見ながら、各色のスライダーで明るさ・彩度・色相を調整できます。',
    ],
    [
      '完成した配色を保存する',
      '結果画面で各部位の色見本とHSBを確認します。「保存」を押すと、次に同じブラウザーで開いたときに「保存済みパレット」から呼び出せます。',
    ],
  ]

  const questions = [
    [
      '「この肌になじむ色」はどう選んでいますか？',
      '茶系を起点に色相環を一周する12色を作り、OKLab色空間で選んだ肌の色みを少し加えています。髪の候補には瞳の色みも反映します。「パステル」は明るく淡く、「ディープ」は暗く深くなるように調整しています。似合い方の判定は行っていないので、好きな色を選んでください。',
    ],
    [
      '肌を変えたら、選んだ髪や瞳の色も変わりますか？',
      '選んだ髪と瞳の色はそのままで、新しい肌に合わせて候補だけが更新されます。肌の明るさを切り替えて、同じ瞳や髪がどう見えるかを比べられます。',
    ],
    [
      'スライダーで目的の色まで動かせないときは？',
      '微調整の範囲は、選んだ色見本を基準に決まります。大きく色相や明るさを変えたいときは、先に近い色見本を選んでください。髪と瞳では「ほかの色を見る」から別の候補も開けます。',
    ],
    [
      '結果画面のHSBとHEXは何を表していますか？',
      'HSBは色相を度、彩度と明るさを％で表します。HEXは、同じ色見本のRGB値を16進数で表したものです。',
    ],
    [
      'ゲーム内で同じ色を設定できますか？',
      '色は目安です。ゲーム内では、一部の色を設定できない場合があります。最終的な色はキャラクタークリエイト画面で見比べて選んでください。',
    ],
    [
      '保存先はどこですか？ 別の端末でも開けますか？',
      'パレットは、保存操作をした端末のブラウザーに記録されます。別の端末やブラウザーには自動で引き継がれません。ブラウザーの設定でこのサイトのデータを削除すると、保存済みパレットも消去されます。',
    ],
  ]
</script>

<svelte:head>
  <title>このサイトについて | キャラクターパレット</title>
</svelte:head>

<main class="mx-auto w-full max-w-3xl flex-1 space-y-10 px-6 py-8 text-sm leading-relaxed">
  <header class="space-y-3">
    <h2 id="about" class="text-2xl font-semibold">このサイトについて</h2>
    <p>
      キャラクターパレットは、キャラクターの肌・瞳・髪の配色を試せるツールです。今の肌と瞳を残して髪色だけを考えたいときや、オッドアイとメッシュを一緒に使ったときの色のバランスを見たいときに使えます。
    </p>
  </header>
  <section>
    <h3 class="mb-4 text-xl font-semibold">使い方</h3>
    <ol class="list-decimal space-y-4 pl-5 marker:text-muted-foreground">
      {#each steps as [title, body] (title)}
        <li class="pl-1">
          <strong class="font-semibold">{title}</strong>
          <p class="mt-1 text-muted-foreground">{body}</p>
        </li>
      {/each}
    </ol>
  </section>
  <section>
    <h3 class="mb-4 text-xl font-semibold">よくある質問</h3>
    <div class="space-y-2">
      {#each questions as [question, answer] (question)}
        <details class="rounded-lg border border-border bg-card p-4">
          <summary class="cursor-pointer font-semibold">{question}</summary>
          <p class="mt-2 text-muted-foreground">{answer}</p>
        </details>
      {/each}
    </div>
  </section>
</main>
