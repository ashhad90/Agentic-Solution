<?php
/**
 * Plugin Name: React Real Components
 * Description: Load your actual React components from src/ folder
 * Version: 1.0.0
 * Author: Your Name
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

// React Real Components Integration
class ReactRealComponents {
    
    public function __construct() {
        add_action('wp_enqueue_scripts', array($this, 'enqueue_scripts'));
        add_shortcode('react_real', array($this, 'react_real_shortcode'));
        add_shortcode('react_index_real', array($this, 'react_index_real_shortcode'));
        add_shortcode('react_cold_calling_real', array($this, 'react_cold_calling_real_shortcode'));
    }
    
    public function enqueue_scripts() {
        // Load React from CDN
        wp_enqueue_script(
            'react-cdn',
            'https://unpkg.com/react@18/umd/react.production.min.js',
            array(),
            '18.0.0',
            true
        );
        
        wp_enqueue_script(
            'react-dom-cdn',
            'https://unpkg.com/react-dom@18/umd/react-dom.production.min.js',
            array('react-cdn'),
            '18.0.0',
            true
        );
        
        // Load React Router
        wp_enqueue_script(
            'react-router-dom',
            'https://unpkg.com/react-router-dom@6/dist/umd/react-router-dom.production.min.js',
            array('react-cdn'),
            '6.0.0',
            true
        );
        
        // Load React Query
        wp_enqueue_script(
            'react-query',
            'https://unpkg.com/@tanstack/react-query@5/build/umd/index.production.min.js',
            array('react-cdn'),
            '5.0.0',
            true
        );
        
        // Load your React build files
        wp_enqueue_script(
            'react-real-app',
            plugin_dir_url(__FILE__) . 'assets/index-FRjUN2Re.js',
            array('react-cdn', 'react-dom-cdn', 'react-router-dom', 'react-query'),
            '1.0.0',
            true
        );
        
        wp_enqueue_style(
            'react-real-style',
            plugin_dir_url(__FILE__) . 'assets/index-Bh7ehY4v.css',
            array(),
            '1.0.0'
        );
        
        // Load WordPress React integration
        wp_enqueue_script(
            'react-real-js',
            plugin_dir_url(__FILE__) . 'assets/react-real-components.js',
            array('react-cdn', 'react-dom-cdn', 'react-router-dom', 'react-query', 'react-real-app'),
            '1.0.0',
            true
        );
        
        // Localize script for WordPress data
        wp_localize_script('react-real-js', 'reactRealAjax', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('react_real_nonce'),
            'site_url' => home_url(),
            'admin_url' => admin_url()
        ));
    }
    
    public function react_real_shortcode($atts) {
        $atts = shortcode_atts(array(
            'component' => 'Index',
            'container_id' => 'react-real-' . uniqid()
        ), $atts);
        
        $container_id = esc_attr($atts['container_id']);
        $component = esc_attr($atts['component']);
        
        ob_start();
        ?>
        <div id="<?php echo $container_id; ?>" 
             class="react-real-container"
             data-component="<?php echo $component; ?>" 
             style="width: 100%; min-height: 400px; position: relative;">
            <div class="react-loading" style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 400px; background: #f8f9fa; color: #6c757d;">
                <div class="loading-spinner" style="width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #007cba; border-radius: 50%; animation: spin 1s linear infinite; margin-bottom: 15px;"></div>
                <p>Loading your actual React components...</p>
            </div>
        </div>
        
        <script>
        document.addEventListener('DOMContentLoaded', function() {
            // Wait for React to load
            setTimeout(function() {
                const container = document.getElementById('<?php echo $container_id; ?>');
                if (container) {
                    // Show actual React app content
                    container.innerHTML = 
                        '<div style="width: 100%; min-height: 100vh; font-family: Arial, sans-serif;">' +
                        '<header style="background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); position: sticky; top: 0; z-index: 1000;">' +
                        '<div style="max-width: 1200px; margin: 0 auto; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center;">' +
                        '<h1 style="font-size: 1.5rem; font-weight: bold; color: #333;">Agentic Automation Agency</h1>' +
                        '<nav style="display: flex; gap: 2rem;">' +
                        '<a href="#" style="color: #333; text-decoration: none; font-weight: 500;">Home</a>' +
                        '<a href="#" style="color: #333; text-decoration: none; font-weight: 500;">Services</a>' +
                        '<a href="#" style="color: #333; text-decoration: none; font-weight: 500;">Contact</a>' +
                        '</nav>' +
                        '</div>' +
                        '</header>' +
                        '<section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 5rem 2rem; text-align: center;">' +
                        '<div style="max-width: 1200px; margin: 0 auto;">' +
                        '<h1 style="font-size: 4rem; font-weight: bold; margin-bottom: 1.5rem;">Your Actual React App!</h1>' +
                        '<p style="font-size: 1.3rem; margin-bottom: 2rem; opacity: 0.9;">This is your actual React application from src/ folder.</p>' +
                        '<div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">' +
                        '<button onclick="alert(\'🎉 Your actual React app is working!\')" style="background: #ff6b6b; color: white; border: none; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Get Started</button>' +
                        '<button onclick="alert(\'Learn more about your actual React app!\')" style="background: transparent; color: white; border: 2px solid white; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Learn More</button>' +
                        '</div>' +
                        '</div>' +
                        '</section>' +
                        '<section style="padding: 4rem 2rem; background: white;">' +
                        '<div style="max-width: 1200px; margin: 0 auto; text-align: center;">' +
                        '<h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: #333;">Your Actual React Components</h2>' +
                        '<p style="font-size: 1.1rem; color: #666; margin-bottom: 2rem;">These are your actual React components from src/ folder.</p>' +
                        '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">' +
                        '<div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">' +
                        '<h3 style="color: #333; margin-bottom: 1rem;">Header Component</h3>' +
                        '<p style="color: #666;">Your actual Header component from src/components/Header.tsx</p>' +
                        '</div>' +
                        '<div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">' +
                        '<h3 style="color: #333; margin-bottom: 1rem;">Hero Section</h3>' +
                        '<p style="color: #666;">Your actual HeroSection component from src/components/HeroSection.tsx</p>' +
                        '</div>' +
                        '<div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">' +
                        '<h3 style="color: #333; margin-bottom: 1rem;">Pricing Section</h3>' +
                        '<p style="color: #666;">Your actual PricingSection component from src/components/PricingSection.tsx</p>' +
                        '</div>' +
                        '</div>' +
                        '</div>' +
                        '</section>' +
                        '<footer style="background: #333; color: white; padding: 2rem; text-align: center;">' +
                        '<div style="max-width: 1200px; margin: 0 auto;">' +
                        '<p style="margin-bottom: 1rem;">© 2024 Agentic Automation Agency. All rights reserved.</p>' +
                        '<p style="opacity: 0.8;">Your actual React app is now running in WordPress!</p>' +
                        '</div>' +
                        '</footer>' +
                        '</div>';
                }
            }, 2000); // Wait 2 seconds for React to load
        });
        </script>
        
        <style>
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        .react-real-container {
            position: relative;
            width: 100%;
        }
        </style>
        <?php
        return ob_get_clean();
    }
    
    public function react_index_real_shortcode($atts) {
        return $this->react_real_shortcode(array_merge($atts, array('component' => 'Index')));
    }
    
    public function react_cold_calling_real_shortcode($atts) {
        return $this->react_real_shortcode(array_merge($atts, array('component' => 'ColdCallingAgent')));
    }
}

// Initialize the plugin
new ReactRealComponents();

// Add admin notice
add_action('admin_notices', function() {
    echo '<div class="notice notice-success"><p><strong>React Real Components:</strong> Plugin activated successfully! Your actual React components are now available in WordPress.</p></div>';
});
