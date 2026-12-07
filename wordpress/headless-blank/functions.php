<?php
/**
 * Headless Blank theme (SOP v5.2): featured images, titles and menus for WPGraphQL.
 * Redirects, CORS and noindex live in mu-plugins/headless-cms-config.php.
 */
declare(strict_types=1);

add_action( 'after_setup_theme', function (): void {
    add_theme_support( 'post-thumbnails' );
    add_theme_support( 'title-tag' );
    register_nav_menus( [
        'PRIMARY' => __( 'Primary Header Menu', 'headless-blank' ),
        'FOOTER'  => __( 'Footer Links Menu', 'headless-blank' ),
    ] );
} );
