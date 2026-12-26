<?php
// Konfigurasi terpusat Taman Dayu Golf Club & Resort.
return [
  'domain'         => env('APP_DOMAIN') ?: '',
  'site_name'      => 'Taman Dayu Golf Club & Resort',
  'contact'        => [
    'whatsapp' => env('MAIN_WHATSAPP') ?: '08113503121',
    'email'    => env('MAIN_EMAIL') ?: 'sales@tamandayu.com',
    'address'  => 'Jl. Raya Surabaya - Malang KM 48, Pandaan, Pasuruan, Jawa Timur 67156',
  ],
  'links'          => [
    'linktree'      => 'https://linktr.ee/tamandayugolfclubresort',
    'instagram'     => 'https://www.instagram.com/tamandayugolfresort?knvt=bnJjM243bnVyemxn',
    'tiktok'        => 'https://www.tiktok.com/@tamandayugolfresort?_r=1&_t=ZS-9CYL4LsmWWI',
    'facebook'      => 'https://facebook.com/tamandayugolfresort',
    'youtube'       => 'https://youtube.com',
    'documentation' => '',
  ],
  'copyright_year' => date('Y'),
  'services'       => [
    [
      'title' => 'Golf Stay & Play',
      'desc'  => 'Nikmati 18 hole di lapangan rancangan Jack Nicklaus dan bermalam di kaki Gunung Arjuno. Tim kami membantu mengatur kamar dan tee time untuk Anda dan rekan bermain.',
      'cta'   => 'Book a Golf Stay',
      'wa'    => '08113503121',
      'msg'   => 'Halo Tim Sales Taman Dayu, saya ingin reservasi tee time dan Stay.',
    ],
    [
      'title' => 'Meetings & Corporate Retreats',
      'desc'  => 'Awali hari dengan rapat di Welirang Meeting Room, lalu ajak tim makan siang bersama atau mencoba TrackMan di Taman Dayu Driving Range.',
      'cta'   => 'Plan a Corporate Event',
      'wa'    => '08113503121',
      'msg'   => 'Halo Tim Sales Taman Dayu, saya ingin mendiskusikan corporate gathering / golf day.',
    ],
    [
      'title' => 'Golf Tournaments & Sponsorships',
      'desc'  => 'Selenggarakan turnamen untuk komunitas atau perusahaan Anda. Tim golf kami membantu mengatur grup pemain, penempatan logo sponsor, dan acara penyerahan hadiah.',
      'cta'   => 'Plan a Tournament',
      'wa'    => '08113503121',
      'msg'   => 'Halo Tim Sales Taman Dayu, saya ingin meminta info turnamen dan sponsorship.',
    ],
    [
      'title' => 'Weddings & Private Celebrations',
      'desc'  => 'Sambut tamu di Green Terrace untuk resepsi di taman, atau pilih jamuan privat di resor untuk merayakan ulang tahun dan hari jadi bersama keluarga.',
      'cta'   => 'Plan a Celebration',
      'wa'    => '08113503121',
      'msg'   => 'Halo Tim Sales Taman Dayu, saya ingin meminta info perayaan.',
    ],
  ],
];
