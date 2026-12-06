<section class="sec alt" id="team">
  <div class="wrap">
    <div class="center reveal">
      <p class="eyebrow"><?= e($t['team']['eyebrow']) ?></p>
      <h2><?= e($t['team']['title']) ?></h2>
      <p class="lead dark"><?= e($t['team']['lead']) ?></p>
    </div>
    <div class="team reveal">
      <?php 
      $members = $team ?? $t['team']['members'];
      foreach ($members as $m): 
        $waMsg = ($lang ?? 'en') === 'id' 
          ? 'Halo '.$m['name'].', saya ingin bertanya tentang layanan Taman Dayu.' 
          : 'Hello '.$m['name'].', I would like to inquire about Taman Dayu services.';
      ?>
      <article class="member">
        <div class="card-img portrait">
          <?= photo($m, 'photo', $m['name'], 'FOTO') ?>
        </div>
        <div class="member-body">
          <h3><?= e($m['name']) ?></h3>
          <p class="member-bio">
            <strong><?= e($m['position']) ?></strong><?php if (!empty($m['bio'])): ?>. <?= e($m['bio']) ?><?php endif; ?>
          </p>
          <?php if ($emUrl = mail_link($m['email'])): ?>
            <a class="member-detail" href="<?= e($emUrl) ?>" data-track="email_team"><?= e($t['team']['em_btn'] ?? 'Email') ?> <span aria-hidden="true">&rarr;</span></a>
          <?php endif; ?>
          <div class="member-cta">
            <?= btn($t['team']['wa_btn'] ?? 'WhatsApp', wa_link($m['whatsapp'], $waMsg), 'btn member-pill', 'wa_team') ?>
          </div>
        </div>
      </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>
