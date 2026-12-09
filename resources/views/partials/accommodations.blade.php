<?php
$st = ($resort ?? config('resort.'.($lang ?? 'en'), config('resort.en')))['stays'];
$waNum = $c['contact']['whatsapp'] ?? '';
$emAddr = $c['contact']['email'] ?? '';
?>
<section class="sec alt" id="stays">
  <div class="wrap">
    <div class="center reveal">
      <p class="eyebrow"><?= e($st['eyebrow']) ?></p>
      <h2><?= e($st['title']) ?></h2>
      <p class="lead dark"><?= e($st['lead']) ?></p>
    </div>

    <div class="pillars stays-intro reveal">
      <?php foreach ($st['overviews'] as $ov): ?>
      <div>
        <h3><?= e($ov['label']) ?></h3>
        <p><?= e($ov['desc']) ?></p>
      </div>
      <?php endforeach; ?>
    </div>

    <div class="ed-tabs reveal" role="tablist" aria-label="Kategori akomodasi" data-tab-group="stays">
      <?php foreach ($st['tabs'] as $k => $lbl): ?>
      <button type="button" class="ed-tab<?= $k === 'all' ? ' active' : '' ?>" role="tab" aria-selected="<?= $k === 'all' ? 'true' : 'false' ?>" data-filter="<?= e($k) ?>"><?= e($lbl) ?></button>
      <?php endforeach; ?>
    </div>

    <div class="stays-grid reveal" data-filter-grid="stays">
      <?php foreach ($st['items'] as $u):
        $uLink = wa_link($waNum, $u['wa_msg']) ?: mail_link($emAddr, $u['name']);
      ?>
      <article class="stay-card" data-cat="<?= e($u['category']) ?>">
        <button type="button" class="stay-media lb-trigger" data-lb-group="stays" data-caption="<?= e($u['name'].' ('.$u['meta'].') — '.$u['desc']) ?>" data-track="stay_photo">
          <img src="<?= e(url($u['photo'])) ?>" alt="<?= e($u['name']) ?>" loading="lazy" width="512" height="320">
        </button>
        <div class="stay-body">
          <p class="stay-tag"><?= e($u['tag']) ?> <span>&middot; <?= e($u['meta']) ?></span></p>
          <h3><?= e($u['name']) ?></h3>
          <p class="stay-desc"><?= e($u['desc']) ?></p>
          <div class="stay-cta">
            <?= btn($st['cta'], $uLink, 'btn member-pill', 'cta_stay_'.$u['category']) ?>
          </div>
        </div>
      </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>
