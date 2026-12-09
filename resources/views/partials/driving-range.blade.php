<?php
$dr = ($resort ?? config('resort.'.($lang ?? 'en'), config('resort.en')))['driving_range'];
$waNum = $c['contact']['whatsapp'] ?? '';
$emAddr = $c['contact']['email'] ?? '';
$drLink = wa_link($waNum, $dr['wa_msg']) ?: mail_link($emAddr, 'Driving Range Inquiry');
?>
<section class="sec range-sec" id="driving-range">
  <div class="wrap range-grid">
    <div class="range-copy reveal">
      <p class="eyebrow"><?= e($dr['eyebrow']) ?></p>
      <h2><?= e($dr['title']) ?></h2>
      <p class="range-lead"><?= e($dr['lead']) ?></p>
      <p class="range-desc"><?= e($dr['desc']) ?></p>

      <div class="range-stats">
        <?php foreach ($dr['stats'] as $s): ?>
        <div class="range-stat">
          <span class="rs-val"><?= e($s['val']) ?></span>
          <span class="rs-lbl"><?= e($s['lbl']) ?></span>
        </div>
        <?php endforeach; ?>
      </div>

      <div class="range-actions">
        <?= btn($dr['cta'], $drLink, 'btn range-cta', 'cta_driving_range') ?>
      </div>
    </div>

    <div class="range-mosaic reveal">
      <?php foreach ($dr['photos'] as $idx => $p): ?>
      <button type="button" class="range-photo<?= $idx === 0 ? ' main' : '' ?> lb-trigger" data-lb-group="range" data-caption="<?= e($p['alt']) ?>" data-track="range_photo_<?= $idx + 1 ?>">
        <img src="<?= e(url($p['src'])) ?>" alt="<?= e($p['alt']) ?>" loading="lazy" width="600" height="360">
      </button>
      <?php endforeach; ?>
    </div>
  </div>
</section>
