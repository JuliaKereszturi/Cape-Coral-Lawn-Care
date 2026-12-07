<?php
/**
 * Plugin Name: Headless WordPress Configuration (Cape Coral Lawn Care)
 * Description: SOP v3.0 + v5.2 hardening: GraphQL limits, CORS, CMS redirect + noindex, cleanup, Vercel rebuilds.
 * Version: 1.0.0
 *
 * INSTALL ON wp.capecorallawncare.com ONLY, in wp-content/mu-plugins/.
 * Everything below only acts on the wp. host, so the live WordPress site
 * at capecorallawncare.com is never redirected or hidden by mistake.
 *
 * Add these to wp-config.php (above "That's all, stop editing!"):
 *   define( 'HEADLESS_FRONTEND_URL', 'https://capecorallawncare.com' );
 *   define( 'HEADLESS_CMS_HOST', 'wp.capecorallawncare.com' );
 *   define( 'CCLC_VERCEL_DEPLOY_HOOK', '' ); // paste the Vercel Deploy Hook URL here
 */

if ( ! defined( 'ABSPATH' ) ) exit;

/** True only when this request is for the CMS subdomain (wp.capecorallawncare.com) */
function cclc_is_cms_host() {
    $cms  = defined( 'HEADLESS_CMS_HOST' ) ? HEADLESS_CMS_HOST : 'wp.capecorallawncare.com';
    $host = strtolower( preg_replace( '/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '' ) );
    return $host === strtolower( $cms );
}

// 1. Let Astro fetch up to 500 posts in one query at build time
add_filter( 'graphql_connection_max_query_amount', function () {
    return 500;
}, 10, 0 );

// 2. CORS allow-list on /graphql (the lead form posts here from the browser)
function cclc_allowed_origin( $origin ) {
    $allowed = [
        'https://capecorallawncare.com',
        'https://www.capecorallawncare.com',
        'https://cape-coral-lawn-care.vercel.app', // main Vercel address (change if yours differs)
        'http://localhost:4321',
        'http://localhost:3000',
    ];
    if ( in_array( $origin, $allowed, true ) ) return true;
    // Vercel preview / staging deployments of this project
    return (bool) preg_match( '#^https://cape-?coral-?lawn-?care[a-z0-9-]*\.vercel\.app$#i', $origin );
}

add_filter( 'graphql_response_headers_to_send', function ( $headers ) {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ( $origin && cclc_allowed_origin( $origin ) ) {
        $headers['Access-Control-Allow-Origin']      = $origin;
        $headers['Access-Control-Allow-Methods']     = 'POST, GET, OPTIONS';
        $headers['Access-Control-Allow-Headers']     = 'Content-Type, Authorization';
        $headers['Access-Control-Allow-Credentials'] = 'true';
        $headers['Vary']                             = 'Origin';
    }
    return $headers;
} );

// Answer the browser's CORS "preflight" (OPTIONS) for /graphql right away
add_action( 'init', function () {
    if ( ( $_SERVER['REQUEST_METHOD'] ?? '' ) !== 'OPTIONS' ) return;
    if ( strpos( $_SERVER['REQUEST_URI'] ?? '', '/graphql' ) === false ) return;
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    if ( $origin && cclc_allowed_origin( $origin ) ) {
        header( "Access-Control-Allow-Origin: {$origin}" );
        header( 'Access-Control-Allow-Methods: POST, GET, OPTIONS' );
        header( 'Access-Control-Allow-Headers: Content-Type, Authorization' );
        header( 'Access-Control-Allow-Credentials: true' );
        header( 'Vary: Origin' );
    }
    status_header( 204 );
    exit;
}, 0 );

// 3. Logged-out visitors on wp. go to the real site (admin, GraphQL, REST, cron still work)
add_action( 'template_redirect', function () {
    if ( ! cclc_is_cms_host() ) return;
    if ( is_admin() || wp_doing_ajax() || wp_doing_cron() || is_user_logged_in()
        || ( defined( 'GRAPHQL_REQUEST' ) && GRAPHQL_REQUEST )
        || ( defined( 'REST_REQUEST' ) && REST_REQUEST ) ) {
        return;
    }
    $front = defined( 'HEADLESS_FRONTEND_URL' ) ? HEADLESS_FRONTEND_URL : 'https://capecorallawncare.com';
    wp_redirect( trailingslashit( $front ) . ltrim( $_SERVER['REQUEST_URI'] ?? '', '/' ), 301 );
    exit;
} );

// 4. Keep the CMS subdomain out of Google (v5.2): noindex header on every wp. response
add_action( 'send_headers', function () {
    if ( cclc_is_cms_host() ) header( 'X-Robots-Tag: noindex, nofollow', true );
} );

// 5. Cleanup: no XML-RPC, no emoji scripts, no generator tag
add_filter( 'xmlrpc_enabled', '__return_false' );
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
remove_action( 'wp_head', 'wp_generator' );

// 6. Rebuild the Vercel site when a post is published, updated or unpublished
add_action( 'transition_post_status', function ( $new, $old, $post ) {
    if ( $post->post_type !== 'post' ) return;
    if ( wp_is_post_revision( $post ) || wp_is_post_autosave( $post ) ) return;
    if ( $new !== 'publish' && $old !== 'publish' ) return; // drafts don't trigger builds

    $hook = defined( 'CCLC_VERCEL_DEPLOY_HOOK' ) ? constant( 'CCLC_VERCEL_DEPLOY_HOOK' ) : '';
    if ( empty( $hook ) ) return;

    wp_remote_post( $hook, [
        'timeout'  => 5,
        'blocking' => false,
        'headers'  => [ 'Content-Type' => 'application/json' ],
        'body'     => wp_json_encode( [ 'event' => 'post_updated', 'post_id' => $post->ID, 'slug' => $post->post_name ] ),
    ] );
}, 10, 3 );
