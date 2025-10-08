<?php
/**
 * Future Automation Palette Theme Functions
 * 
 * @package FutureAutomationPalette
 * @version 1.0.0
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// Theme setup
function future_automation_palette_setup() {
    // Add theme support for various features
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ));
    add_theme_support('custom-logo');
    add_theme_support('customize-selective-refresh-widgets');
    add_theme_support('responsive-embeds');
    add_theme_support('wp-block-styles');
    add_theme_support('align-wide');
    
    // Register navigation menus
    register_nav_menus(array(
        'primary' => __('Primary Menu', 'future-automation-palette'),
        'footer' => __('Footer Menu', 'future-automation-palette'),
    ));
    
    // Add custom image sizes
    add_image_size('hero-image', 1920, 1080, true);
    add_image_size('card-image', 400, 300, true);
    add_image_size('thumbnail-large', 300, 200, true);
}
add_action('after_setup_theme', 'future_automation_palette_setup');

// Enqueue scripts and styles
function future_automation_palette_scripts() {
    // Enqueue Tailwind CSS
    wp_enqueue_style('tailwind-css', 'https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css', array(), '2.2.19');
    
    // Enqueue theme styles
    wp_enqueue_style('future-automation-palette-style', get_stylesheet_uri(), array('tailwind-css'), '1.0.0');
    
    // Enqueue Lucide React icons
    wp_enqueue_script('lucide-react', 'https://unpkg.com/lucide@latest/dist/umd/lucide.js', array(), 'latest', true);
    
    // Enqueue custom JavaScript
    wp_enqueue_script('future-automation-palette-script', get_template_directory_uri() . '/js/theme.js', array('jquery', 'lucide-react'), '1.0.0', true);
    
    // Localize script for AJAX
    wp_localize_script('future-automation-palette-script', 'ajax_object', array(
        'ajax_url' => admin_url('admin-ajax.php'),
        'nonce' => wp_create_nonce('future_automation_nonce'),
    ));
}
add_action('wp_enqueue_scripts', 'future_automation_palette_scripts');

// Register widget areas
function future_automation_palette_widgets_init() {
    register_sidebar(array(
        'name' => __('Main Sidebar', 'future-automation-palette'),
        'id' => 'sidebar-1',
        'description' => __('Add widgets here to appear in your sidebar.', 'future-automation-palette'),
        'before_widget' => '<section id="%1$s" class="widget %2$s">',
        'after_widget' => '</section>',
        'before_title' => '<h3 class="widget-title">',
        'after_title' => '</h3>',
    ));
    
    register_sidebar(array(
        'name' => __('Footer Widgets', 'future-automation-palette'),
        'id' => 'footer-widgets',
        'description' => __('Add widgets here to appear in your footer.', 'future-automation-palette'),
        'before_widget' => '<div id="%1$s" class="footer-widget %2$s">',
        'after_widget' => '</div>',
        'before_title' => '<h4 class="footer-widget-title">',
        'after_title' => '</h4>',
    ));
}
add_action('widgets_init', 'future_automation_palette_widgets_init');

// Custom post types
function future_automation_palette_custom_post_types() {
    // AI Agents Post Type
    register_post_type('ai_agents', array(
        'labels' => array(
            'name' => 'AI Agents',
            'singular_name' => 'AI Agent',
            'add_new' => 'Add New Agent',
            'add_new_item' => 'Add New AI Agent',
            'edit_item' => 'Edit AI Agent',
            'new_item' => 'New AI Agent',
            'view_item' => 'View AI Agent',
            'search_items' => 'Search AI Agents',
            'not_found' => 'No AI agents found',
            'not_found_in_trash' => 'No AI agents found in trash',
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-robot',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'show_in_rest' => true,
    ));
    
    // Case Studies Post Type
    register_post_type('case_studies', array(
        'labels' => array(
            'name' => 'Case Studies',
            'singular_name' => 'Case Study',
            'add_new' => 'Add New Case Study',
            'add_new_item' => 'Add New Case Study',
            'edit_item' => 'Edit Case Study',
            'new_item' => 'New Case Study',
            'view_item' => 'View Case Study',
            'search_items' => 'Search Case Studies',
            'not_found' => 'No case studies found',
            'not_found_in_trash' => 'No case studies found in trash',
        ),
        'public' => true,
        'has_archive' => true,
        'menu_icon' => 'dashicons-portfolio',
        'supports' => array('title', 'editor', 'thumbnail', 'excerpt', 'custom-fields'),
        'show_in_rest' => true,
    ));
}
add_action('init', 'future_automation_palette_custom_post_types');

// Custom fields for AI Agents
function future_automation_palette_add_meta_boxes() {
    add_meta_box(
        'ai_agent_details',
        'AI Agent Details',
        'future_automation_palette_ai_agent_meta_box_callback',
        'ai_agents',
        'normal',
        'high'
    );
}
add_action('add_meta_boxes', 'future_automation_palette_add_meta_boxes');

function future_automation_palette_ai_agent_meta_box_callback($post) {
    wp_nonce_field('future_automation_palette_save_ai_agent_meta', 'future_automation_palette_ai_agent_meta_nonce');
    
    $price = get_post_meta($post->ID, '_ai_agent_price', true);
    $features = get_post_meta($post->ID, '_ai_agent_features', true);
    $demo_url = get_post_meta($post->ID, '_ai_agent_demo_url', true);
    
    echo '<table class="form-table">';
    echo '<tr><th><label for="ai_agent_price">Price</label></th>';
    echo '<td><input type="text" id="ai_agent_price" name="ai_agent_price" value="' . esc_attr($price) . '" size="25" /></td></tr>';
    echo '<tr><th><label for="ai_agent_features">Features (one per line)</label></th>';
    echo '<td><textarea id="ai_agent_features" name="ai_agent_features" rows="5" cols="50">' . esc_textarea($features) . '</textarea></td></tr>';
    echo '<tr><th><label for="ai_agent_demo_url">Demo URL</label></th>';
    echo '<td><input type="url" id="ai_agent_demo_url" name="ai_agent_demo_url" value="' . esc_attr($demo_url) . '" size="25" /></td></tr>';
    echo '</table>';
}

function future_automation_palette_save_ai_agent_meta($post_id) {
    if (!isset($_POST['future_automation_palette_ai_agent_meta_nonce']) || 
        !wp_verify_nonce($_POST['future_automation_palette_ai_agent_meta_nonce'], 'future_automation_palette_save_ai_agent_meta')) {
        return;
    }
    
    if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) {
        return;
    }
    
    if (!current_user_can('edit_post', $post_id)) {
        return;
    }
    
    if (isset($_POST['ai_agent_price'])) {
        update_post_meta($post_id, '_ai_agent_price', sanitize_text_field($_POST['ai_agent_price']));
    }
    
    if (isset($_POST['ai_agent_features'])) {
        update_post_meta($post_id, '_ai_agent_features', sanitize_textarea_field($_POST['ai_agent_features']));
    }
    
    if (isset($_POST['ai_agent_demo_url'])) {
        update_post_meta($post_id, '_ai_agent_demo_url', esc_url_raw($_POST['ai_agent_demo_url']));
    }
}
add_action('save_post', 'future_automation_palette_save_ai_agent_meta');

// Customizer settings
function future_automation_palette_customize_register($wp_customize) {
    // Add theme options panel
    $wp_customize->add_panel('future_automation_palette_options', array(
        'title' => __('Theme Options', 'future-automation-palette'),
        'description' => __('Customize your theme options', 'future-automation-palette'),
        'priority' => 30,
    ));
    
    // Hero section settings
    $wp_customize->add_section('hero_section', array(
        'title' => __('Hero Section', 'future-automation-palette'),
        'panel' => 'future_automation_palette_options',
    ));
    
    $wp_customize->add_setting('hero_title', array(
        'default' => 'Transform Your Business with AI Automation',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('hero_title', array(
        'label' => __('Hero Title', 'future-automation-palette'),
        'section' => 'hero_section',
        'type' => 'text',
    ));
    
    $wp_customize->add_setting('hero_subtitle', array(
        'default' => 'Deploy custom AI agents in 24 hours and save $3,200+ monthly',
        'sanitize_callback' => 'sanitize_textarea_field',
    ));
    
    $wp_customize->add_control('hero_subtitle', array(
        'label' => __('Hero Subtitle', 'future-automation-palette'),
        'section' => 'hero_section',
        'type' => 'textarea',
    ));
    
    // Contact information
    $wp_customize->add_section('contact_info', array(
        'title' => __('Contact Information', 'future-automation-palette'),
        'panel' => 'future_automation_palette_options',
    ));
    
    $wp_customize->add_setting('contact_email', array(
        'default' => 'hello@agenticautomationagency.ai',
        'sanitize_callback' => 'sanitize_email',
    ));
    
    $wp_customize->add_control('contact_email', array(
        'label' => __('Contact Email', 'future-automation-palette'),
        'section' => 'contact_info',
        'type' => 'email',
    ));
    
    $wp_customize->add_setting('contact_phone', array(
        'default' => '+1 (555) 123-4567',
        'sanitize_callback' => 'sanitize_text_field',
    ));
    
    $wp_customize->add_control('contact_phone', array(
        'label' => __('Contact Phone', 'future-automation-palette'),
        'section' => 'contact_info',
        'type' => 'text',
    ));
}
add_action('customize_register', 'future_automation_palette_customize_register');

// AJAX handlers for interactive features
function future_automation_palette_ajax_newsletter_signup() {
    check_ajax_referer('future_automation_nonce', 'nonce');
    
    $email = sanitize_email($_POST['email']);
    
    if (!is_email($email)) {
        wp_send_json_error('Invalid email address');
    }
    
    // Here you would integrate with your email service
    // For now, we'll just return success
    wp_send_json_success('Thank you for subscribing!');
}
add_action('wp_ajax_newsletter_signup', 'future_automation_palette_ajax_newsletter_signup');
add_action('wp_ajax_nopriv_newsletter_signup', 'future_automation_palette_ajax_newsletter_signup');

// Add custom body classes
function future_automation_palette_body_classes($classes) {
    if (is_front_page()) {
        $classes[] = 'home-page';
    }
    
    if (is_page_template('page-cold-calling.php')) {
        $classes[] = 'cold-calling-page';
    }
    
    return $classes;
}
add_filter('body_class', 'future_automation_palette_body_classes');

// Custom excerpt length
function future_automation_palette_excerpt_length($length) {
    return 20;
}
add_filter('excerpt_length', 'future_automation_palette_excerpt_length');

// Custom excerpt more
function future_automation_palette_excerpt_more($more) {
    return '...';
}
add_filter('excerpt_more', 'future_automation_palette_excerpt_more');

// Security enhancements
function future_automation_palette_security_headers() {
    if (!is_admin()) {
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: SAMEORIGIN');
        header('X-XSS-Protection: 1; mode=block');
    }
}
add_action('send_headers', 'future_automation_palette_security_headers');

// Performance optimizations
function future_automation_palette_optimize_queries() {
    if (!is_admin()) {
        // Remove unnecessary queries
        remove_action('wp_head', 'wp_generator');
        remove_action('wp_head', 'wlwmanifest_link');
        remove_action('wp_head', 'rsd_link');
        remove_action('wp_head', 'wp_shortlink_wp_head');
    }
}
add_action('init', 'future_automation_palette_optimize_queries');
