    </main>

    <!-- Footer -->
    <footer class="bg-gradient-to-br from-background via-muted/20 to-background border-t border-border/50">
        <!-- Main Footer Content -->
        <div class="container mx-auto px-4 pt-16 pb-8">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <!-- Company Info -->
                <div class="lg:col-span-4">
                    <div class="flex items-center space-x-2 mb-6">
                        <?php
                        $custom_logo_id = get_theme_mod('custom_logo');
                        if ($custom_logo_id) {
                            echo wp_get_attachment_image($custom_logo_id, 'full', false, array(
                                'class' => 'w-10 h-10 rounded-lg',
                                'alt' => get_bloginfo('name')
                            ));
                        } else {
                            ?>
                            <div class="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                                <svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                                </svg>
                            </div>
                            <?php
                        }
                        ?>
                        <span class="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                            <?php bloginfo('name'); ?>
                        </span>
                    </div>
                    
                    <p class="text-muted-foreground mb-6 leading-relaxed">
                        <?php echo get_theme_mod('hero_subtitle', 'Transform your business with AI-powered automation. Deploy custom AI agents in 24 hours and save $3,200+ monthly with our proven solutions.'); ?>
                    </p>

                    <!-- Contact Info -->
                    <div class="space-y-3 mb-6">
                        <div class="flex items-center text-sm text-muted-foreground">
                            <svg class="w-4 h-4 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                            </svg>
                            <?php echo get_theme_mod('contact_email', 'hello@agenticautomationagency.ai'); ?>
                        </div>
                        <div class="flex items-center text-sm text-muted-foreground">
                            <svg class="w-4 h-4 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                            </svg>
                            <?php echo get_theme_mod('contact_phone', '+1 (555) 123-4567'); ?>
                        </div>
                        <div class="flex items-center text-sm text-muted-foreground">
                            <svg class="w-4 h-4 mr-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                            San Francisco, CA
                        </div>
                    </div>

                    <!-- Social Links -->
                    <div class="flex space-x-4">
                        <a
                            href="#"
                            class="w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors group"
                            aria-label="Twitter"
                        >
                            <svg class="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                        </a>
                        <a
                            href="#"
                            class="w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors group"
                            aria-label="LinkedIn"
                        >
                            <svg class="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                            </svg>
                        </a>
                        <a
                            href="#"
                            class="w-10 h-10 bg-muted hover:bg-primary/10 rounded-lg flex items-center justify-center transition-colors group"
                            aria-label="GitHub"
                        >
                            <svg class="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                            </svg>
                        </a>
                    </div>
                </div>

                <!-- Footer Widgets -->
                <div class="lg:col-span-8">
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <?php if (is_active_sidebar('footer-widgets')) : ?>
                            <?php dynamic_sidebar('footer-widgets'); ?>
                        <?php else : ?>
                            <!-- Default Footer Links -->
                            <div>
                                <h3 class="font-semibold text-foreground mb-4">Services</h3>
                                <ul class="space-y-3">
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">AI Agent Deployment</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Custom Automation</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Workflow Optimization</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Process Analysis</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 class="font-semibold text-foreground mb-4">Company</h3>
                                <ul class="space-y-3">
                                    <li><a href="<?php echo esc_url(get_permalink(get_page_by_path('about'))); ?>" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">About Us</a></li>
                                    <li><a href="<?php echo esc_url(get_post_type_archive_link('case_studies')); ?>" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Case Studies</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Careers</a></li>
                                    <li><a href="<?php echo esc_url(get_permalink(get_option('page_for_posts'))); ?>" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Blog</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 class="font-semibold text-foreground mb-4">Resources</h3>
                                <ul class="space-y-3">
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Documentation</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">API Reference</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Help Center</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Community</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 class="font-semibold text-foreground mb-4">Legal</h3>
                                <ul class="space-y-3">
                                    <li><a href="<?php echo esc_url(get_privacy_policy_url()); ?>" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Privacy Policy</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Terms of Service</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">Cookie Policy</a></li>
                                    <li><a href="#" class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200">GDPR</a></li>
                                </ul>
                            </div>
                        <?php endif; ?>
                    </div>
                </div>
            </div>

            <!-- Newsletter Signup -->
            <div class="mt-12 pt-8 border-t border-border/50">
                <div class="max-w-2xl mx-auto text-center">
                    <h3 class="text-xl font-semibold text-foreground mb-2">
                        Stay Updated with AI Automation Trends
                    </h3>
                    <p class="text-muted-foreground mb-6">
                        Get weekly insights on automation strategies and AI agent deployments.
                    </p>
                    <form id="newsletter-form" class="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                            class="flex-1 px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                        <button 
                            type="submit"
                            class="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-black px-6 py-3 rounded-lg font-semibold transition-all duration-300 group whitespace-nowrap"
                        >
                            Subscribe
                            <svg class="w-4 h-4 ml-2 inline group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
        </div>

        <!-- Bottom Bar -->
        <div class="container mx-auto px-4 py-6 border-t border-border/50">
            <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <div class="text-sm text-muted-foreground">
                    &copy; <?php echo date('Y'); ?> <?php bloginfo('name'); ?>. All rights reserved.
                </div>
                <div class="flex items-center space-x-6 text-sm text-muted-foreground">
                    <a href="<?php echo esc_url(get_privacy_policy_url()); ?>" class="hover:text-foreground transition-colors">
                        Privacy Policy
                    </a>
                    <a href="#" class="hover:text-foreground transition-colors">
                        Terms of Service
                    </a>
                    <a href="#" class="hover:text-foreground transition-colors">
                        Cookies
                    </a>
                </div>
            </div>
        </div>
    </footer>

    <?php wp_footer(); ?>
</body>
</html>
