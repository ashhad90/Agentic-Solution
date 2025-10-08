<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    
    <!-- Preconnect to external domains for performance -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link rel="preconnect" href="https://cdn.jsdelivr.net">
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<!-- Scroll Progress Bar -->
<div id="scroll-progress" class="fixed top-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-accent z-50 transition-all duration-300"></div>

<!-- Cursor Follower -->
<div id="cursor-follower" class="fixed w-6 h-6 bg-primary/20 rounded-full pointer-events-none z-50 transition-all duration-300 ease-out"></div>

<!-- Header -->
<div class="crystal-header-wrapper fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-6xl px-4">
    <header class="crystal-header flex items-center justify-between gap-5 p-[18px_25px] rounded-2xl bg-white/[0.08] backdrop-blur-[12px] border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
        
        <!-- Logo -->
        <a class="logo flex items-center space-x-3" href="<?php echo esc_url(home_url('/')); ?>">
            <?php
            $custom_logo_id = get_theme_mod('custom_logo');
            if ($custom_logo_id) {
                echo wp_get_attachment_image($custom_logo_id, 'full', false, array(
                    'class' => 'w-[70px] h-[70px] rounded-lg',
                    'alt' => get_bloginfo('name')
                ));
            } else {
                ?>
                <div class="w-[70px] h-[70px] bg-gradient-to-br from-green-400 to-emerald-500 rounded-lg flex items-center justify-center">
                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                </div>
                <?php
            }
            ?>
            <span class="text-2xl font-bold text-white hidden sm:block">
                <?php bloginfo('name'); ?>
            </span>
        </a>

        <!-- Mobile Menu Button -->
        <button 
            id="mobile-menu-toggle"
            class="hamburger lg:hidden flex flex-col justify-between w-6 h-[18px] bg-none border-none cursor-pointer p-0"
            aria-label="Toggle Menu"
        >
            <span class="block h-[3px] bg-white rounded-sm transition-all duration-300 ease-out"></span>
            <span class="block h-[3px] bg-white rounded-sm transition-all duration-300 ease-out"></span>
            <span class="block h-[3px] bg-white rounded-sm transition-all duration-300 ease-out"></span>
        </button>

        <!-- Navigation -->
        <nav class="hidden lg:block">
            <div class="nav-links flex gap-[18px] items-center">
                <?php
                wp_nav_menu(array(
                    'theme_location' => 'primary',
                    'container' => false,
                    'menu_class' => 'flex gap-[18px] items-center',
                    'fallback_cb' => 'future_automation_palette_fallback_menu',
                ));
                ?>
            </div>
        </nav>

        <!-- Auth Buttons -->
        <div class="auth-buttons hidden lg:flex gap-3">
            <a 
                href="<?php echo esc_url(wp_login_url()); ?>" 
                class="login-btn bg-transparent text-white/90 border border-white/[0.08] rounded-[10px] py-2.5 px-3.5 font-semibold no-underline transition-all duration-300 hover:bg-white/[0.05] hover:border-[#39ff14] hover:shadow-[0_0_8px_rgba(57,255,20,0.6)]"
            >
                Login
            </a>
            <a 
                href="<?php echo esc_url(wp_registration_url()); ?>" 
                class="signup-btn bg-[#39ff14] text-black rounded-[10px] py-2.5 px-3.5 font-semibold no-underline shadow-[0_6px_18px_rgba(126,231,135,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(126,231,135,0.4)]"
            >
                Sign Up
            </a>
        </div>

        <!-- Mobile Menu -->
        <div id="mobile-menu" class="lg:hidden absolute top-full left-0 right-0 mt-3 bg-white/[0.03] backdrop-blur-lg rounded-xl border border-white/10 p-4 hidden">
            <div class="nav-links flex flex-col gap-2 w-full">
                <?php
                wp_nav_menu(array(
                    'theme_location' => 'primary',
                    'container' => false,
                    'menu_class' => 'flex flex-col gap-2 w-full',
                    'fallback_cb' => 'future_automation_palette_fallback_menu',
                ));
                ?>
                
                <!-- Mobile Auth Buttons -->
                <div class="flex flex-col gap-2 pt-4 border-t border-white/20 mt-4">
                    <a 
                        href="<?php echo esc_url(wp_login_url()); ?>" 
                        class="login-btn bg-transparent text-white/90 border border-white/[0.08] rounded-[10px] py-2.5 px-3.5 font-semibold no-underline text-center"
                    >
                        Login
                    </a>
                    <a 
                        href="<?php echo esc_url(wp_registration_url()); ?>" 
                        class="signup-btn bg-[#39ff14] text-black rounded-[10px] py-2.5 px-3.5 font-semibold no-underline text-center"
                    >
                        Sign Up
                    </a>
                </div>
            </div>
        </div>
    </header>
</div>

<!-- Main Content Wrapper -->
<main id="main" class="min-h-screen">
