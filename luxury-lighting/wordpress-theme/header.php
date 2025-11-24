<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo( 'charset' ); ?>">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<header class="header">
  <div class="wrap">
    <div class="brand">
      <div class="logo">LL</div>
      <div>
        <h1><a href="<?php echo home_url(); ?>">Luxury Lighting</a></h1>
        <div class="muted">Premium lights & interior accents</div>
      </div>
    </div>
    <nav><?php wp_nav_menu( array('theme_location'=>'primary') ); ?></nav>
  </div>
</header>
