<section class="sec alt" id="gallery">
  <div class="wrap">
    <div class="center reveal">
      <p class="eyebrow"><?= e($t['gallery']['eyebrow']) ?></p>
      <h2><?= e($t['gallery']['title']) ?></h2>
      <p class="lead dark"><?= e($t['gallery']['lead']) ?></p>
    </div>
    <div class="gallery reveal">
      <?php 
      $items = $gallery ?? $t['gallery']['items'];
      $readMore = $t['gallery']['read_more'] ?? 'Read story';
      $readArt  = $t['gallery']['read_article'] ?? 'Read Full Article';
      foreach ($items as $g): 
        $meta = trim(($g['media'] ?? '').(!empty($g['date']) ? ' · '.$g['date'] : ''));
      ?>
      <button class="g-item g-news" type="button"
        data-caption="<?= e($g['caption'] ?? $g['title'] ?? '') ?>"
        data-news-title="<?= e($g['title'] ?? $g['caption'] ?? '') ?>"
        data-news-meta="<?= e($meta) ?>"
        data-news-summary="<?= e($g['summary'] ?? '') ?>"
        data-news-credit="<?= e($g['credit'] ?? '') ?>"
        data-news-url="<?= e($g['url'] ?? '') ?>"
        data-news-cta="<?= e($readArt) ?>"
        data-track="news_open">
        <?= photo($g, 'photo', $g['title'] ?? $g['caption'] ?? 'Liputan Media', 'FOTO_BERITA') ?>
        <div class="g-news-cap">
          <?php if ($meta): ?><span class="g-news-meta"><?= e($meta) ?></span><?php endif; ?>
          <span class="g-news-title"><?= e($g['title'] ?? $g['caption'] ?? '') ?></span>
          <span class="g-news-cta"><?= e($readMore) ?> &rarr;</span>
        </div>
      </button>
      <?php endforeach; ?>
    </div>
    <div class="center links reveal">
      <?= btn($t['gallery']['btn_link'], $lt, 'btn btn-dark', 'linktree') ?>
    </div>
  </div>
</section>
