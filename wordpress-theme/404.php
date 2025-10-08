<?php
/**
 * The template for displaying 404 pages (not found)
 *
 * @package FutureAutomationPalette
 */

get_header(); ?>

<div class="container mx-auto px-4 py-20">
    <div class="max-w-4xl mx-auto text-center">
        <div class="glass-effect p-12 rounded-2xl">
            <!-- 404 Icon -->
            <div class="w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-8">
                <svg class="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-1.009-5.824-2.709M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
            </div>
            
            <h1 class="text-6xl md:text-8xl font-bold mb-6 text-gradient">
                404
            </h1>
            
            <h2 class="text-3xl md:text-4xl font-bold mb-6">
                Page Not Found
            </h2>
            
            <p class="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                The page you're looking for doesn't exist or has been moved. 
                Let's get you back on track with our AI automation solutions.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <a 
                    href="<?php echo esc_url(home_url('/')); ?>" 
                    class="bg-gradient-to-r from-primary to-accent text-black px-8 py-4 rounded-lg font-semibold text-lg shadow-[0_8px_30px_rgba(57,255,20,0.3)] hover:shadow-[0_12px_40px_rgba(57,255,20,0.4)] transition-all duration-300 hover:-translate-y-1"
                >
                    Go Home
                </a>
                <a 
                    href="<?php echo esc_url(get_permalink(get_page_by_path('contact'))); ?>" 
                    class="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary hover:text-black transition-all duration-300"
                >
                    Contact Us
                </a>
            </div>
            
            <!-- Popular Pages -->
            <div class="text-left">
                <h3 class="text-2xl font-bold mb-6">Popular Pages</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <a 
                        href="<?php echo esc_url(home_url('/')); ?>" 
                        class="flex items-center p-4 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors"
                    >
                        <svg class="w-6 h-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path>
                        </svg>
                        <div>
                            <div class="font-semibold">Home</div>
                            <div class="text-sm text-muted-foreground">Back to our main page</div>
                        </div>
                    </a>
                    
                    <a 
                        href="<?php echo esc_url(get_post_type_archive_link('ai_agents')); ?>" 
                        class="flex items-center p-4 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors"
                    >
                        <svg class="w-6 h-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                        <div>
                            <div class="font-semibold">AI Agents</div>
                            <div class="text-sm text-muted-foreground">Explore our AI solutions</div>
                        </div>
                    </a>
                    
                    <a 
                        href="<?php echo esc_url(get_post_type_archive_link('case_studies')); ?>" 
                        class="flex items-center p-4 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors"
                    >
                        <svg class="w-6 h-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                        </svg>
                        <div>
                            <div class="font-semibold">Case Studies</div>
                            <div class="text-sm text-muted-foreground">See our success stories</div>
                        </div>
                    </a>
                    
                    <a 
                        href="<?php echo esc_url(get_permalink(get_option('page_for_posts'))); ?>" 
                        class="flex items-center p-4 bg-muted/20 rounded-lg hover:bg-muted/40 transition-colors"
                    >
                        <svg class="w-6 h-6 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path>
                        </svg>
                        <div>
                            <div class="font-semibold">Blog</div>
                            <div class="text-sm text-muted-foreground">Read our latest insights</div>
                        </div>
                    </a>
                </div>
            </div>
        </div>
    </div>
</div>

<?php get_footer(); ?>
