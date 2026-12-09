<?php
$fc = ($resort ?? config('resort.'.($lang ?? 'en'), config('resort.en')))['facilities'];
$waNum = $c['contact']['whatsapp'] ?? '';
$emAddr = $c['contact']['email'] ?? '';
?>
<section class="sec" id="facilities">
  <div class="wrap">
    <div class="center reveal">
      <p class="eyebrow"><?= e($fc['eyebrow']) ?></p>
      <h2><?= e($fc['title']) ?></h2>
      <p class="lead dark"><?= e($fc['lead']) ?></p>
    </div>

    <div class="fac-grid reveal">
      <?php foreach ($fc['items'] as $f):
        $fLink = wa_link($waNum, $f['wa_msg']) ?: mail_link($emAddr, $f['name']);
      ?>
      <article class="fac-card">
        <button type="button" class="fac-media lb-trigger" data-lb-group="facilities" data-caption="<?= e($f['name'].' — '.$f['desc']) ?>" data-track="facility_photo">
          <img src="<?= e(url($f['photo'])) ?>" alt="<?= e($f['name']) ?>" loading="lazy" width="512" height="320">
        </button>
        <div class="fac-body">
          <p class="fac-tag"><?= e($f['tag']) ?></p>
          <h3><?= e($f['name']) ?></h3>
          <p class="fac-meta"><?= e($f['meta']) ?></p>
          <p class="fac-desc"><?= e($f['desc']) ?></p>
          <?php if ($fLink): ?>
            <a class="member-detail fac-link" href="<?= e($fLink) ?>" target="_blank" rel="noopener noreferrer" data-track="cta_facility"><?= e($fc['cta']) ?> <span aria-hidden="true">&rarr;</span></a>
          <?php endif; ?>
        </div>
      </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>
