<?php
$rs = ($resort ?? config('resort.'.($lang ?? 'en'), config('resort.en')))['course'];
?>
<section class="sec" id="course">
  <div class="wrap">
    <div class="center reveal">
      <p class="eyebrow"><?= e($rs['eyebrow']) ?></p>
      <h2><?= e($rs['title']) ?></h2>
      <p class="lead dark"><?= e($rs['lead']) ?></p>
    </div>

    <div class="course-stats reveal" aria-label="Ringkasan lapangan">
      <?php foreach ($rs['summary'] as $st): ?>
      <div class="course-stat">
        <span class="cs-val"><?= e($st['val']) ?></span>
        <span class="cs-lbl"><?= e($st['lbl']) ?></span>
      </div>
      <?php endforeach; ?>
    </div>

    <div class="ed-tabs reveal" role="tablist" aria-label="Filter hole lapangan" data-tab-group="course">
      <button type="button" class="ed-tab active" role="tab" aria-selected="true" data-filter="front"><?= e($rs['tab_front']) ?></button>
      <button type="button" class="ed-tab" role="tab" aria-selected="false" data-filter="back"><?= e($rs['tab_back']) ?></button>
      <button type="button" class="ed-tab" role="tab" aria-selected="false" data-filter="all"><?= e($rs['tab_all']) ?></button>
    </div>

    <div class="holes-grid reveal" data-filter-grid="course">
      <?php foreach ($rs['holes'] as $h):
        $nine = $h['number'] <= 9 ? 'front' : 'back';
        $numPad = str_pad((string)$h['number'], 2, '0', STR_PAD_LEFT);
        $caption = $h['name'].' • '.$rs['par_label'].' '.$h['par'].' • '.$h['yards'].' '.$rs['yds_label'].' • '.$rs['hcp_label'].' '.$h['index'].' — '.$h['desc'];
      ?>
      <article class="hole-card<?= $nine === 'back' ? ' is-hidden' : '' ?>" data-cat="<?= $nine ?>">
        <button type="button" class="hole-media lb-trigger" data-lb-group="holes" data-caption="<?= e($caption) ?>" data-track="hole_view_<?= $h['number'] ?>">
          <img src="<?= e(url($h['photo'])) ?>" alt="<?= e($h['name'].' — Taman Dayu Golf Club') ?>" loading="lazy" width="512" height="320">
          <span class="hole-num" aria-hidden="true"><?= $numPad ?></span>
        </button>
        <div class="hole-body">
          <div class="hole-head">
            <h3><?= e($h['name']) ?></h3>
            <span class="hole-spec"><?= e($rs['par_label'].' '.$h['par']) ?> &middot; <?= e($h['yards'].' '.$rs['yds_label']) ?> &middot; <?= e($rs['hcp_label'].' '.$h['index']) ?></span>
          </div>
          <p><?= e($h['desc']) ?></p>
        </div>
      </article>
      <?php endforeach; ?>
    </div>

    <p class="course-hint center"><?= e($rs['zoom_hint']) ?></p>
  </div>
</section>
