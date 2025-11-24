<?php
function luxury_lighting_enqueue_scripts() {
    wp_enqueue_style('luxury-main', get_stylesheet_uri());
    wp_enqueue_style('luxury-google-fonts', 'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;600;700&display=swap');
    wp_enqueue_script('luxury-main', get_template_directory_uri() . '/assets/js/main.js', array(), null, true);
}
add_action('wp_enqueue_scripts', 'luxury_lighting_enqueue_scripts');
?>