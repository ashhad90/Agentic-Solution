<?php
/**
 * The main template file
 *
 * @package FutureAutomationPalette
 */

get_header(); ?>

<!-- Hero Section -->
<section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 bg-gradient-to-br from-background via-muted/20 to-background">
        <div class="absolute inset-0 bg-[url('<?php echo get_template_directory_uri(); ?>/assets/hero-bg.jpg')] bg-cover bg-center opacity-20"></div>
        <div class="absolute inset-0 bg-gradient-to-br from-background/80 via-background/60 to-background/80"></div>
    </div>
    
    <!-- Content -->
    <div class="relative z-10 container mx-auto px-4 text-center">
        <div class="max-w-4xl mx-auto">
            <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span class="text-gradient">
                    <?php echo get_theme_mod('hero_title', 'Transform Your Business with AI Automation'); ?>
                </span>
            </h1>
            <p class="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                <?php echo get_theme_mod('hero_subtitle', 'Deploy custom AI agents in 24 hours and save $3,200+ monthly with our proven solutions.'); ?>
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a 
                    href="#pricing" 
                    class="bg-gradient-to-r from-primary to-accent text-black px-8 py-4 rounded-lg font-semibold text-lg shadow-[0_8px_30px_rgba(57,255,20,0.3)] hover:shadow-[0_12px_40px_rgba(57,255,20,0.4)] transition-all duration-300 hover:-translate-y-1"
                >
                    Get Started Now
                </a>
                <a 
                    href="#demo" 
                    class="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary hover:text-black transition-all duration-300"
                >
                    Watch Demo
                </a>
            </div>
        </div>
    </div>
    
    <!-- Floating Elements -->
    <div class="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
    <div class="absolute bottom-20 right-10 w-32 h-32 bg-accent/20 rounded-full blur-xl animate-pulse delay-1000"></div>
    <div class="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/20 rounded-full blur-xl animate-pulse delay-500"></div>
</section>

<!-- Trust Ticker -->
<section class="py-8 bg-muted/10 border-y border-border/50">
    <div class="container mx-auto px-4">
        <div class="flex items-center justify-center space-x-8 overflow-hidden">
            <span class="text-sm text-muted-foreground whitespace-nowrap">Trusted by 500+ companies</span>
            <div class="flex space-x-8 animate-scroll">
                <div class="text-2xl font-bold text-primary">Microsoft</div>
                <div class="text-2xl font-bold text-accent">Google</div>
                <div class="text-2xl font-bold text-secondary">Amazon</div>
                <div class="text-2xl font-bold text-primary">Tesla</div>
                <div class="text-2xl font-bold text-accent">Meta</div>
                <div class="text-2xl font-bold text-secondary">Apple</div>
            </div>
        </div>
    </div>
</section>

<!-- Company Overview -->
<section class="py-20 bg-gradient-to-br from-background to-muted/10">
    <div class="container mx-auto px-4">
        <div class="max-w-4xl mx-auto text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">
                Why Choose <span class="text-gradient">AgenticAI</span>?
            </h2>
            <p class="text-xl text-muted-foreground leading-relaxed">
                We're not just another automation company. We're your strategic partner in the AI revolution, 
                delivering measurable results that transform your business operations.
            </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="glass-effect p-8 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                <div class="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                    </svg>
                </div>
                <h3 class="text-2xl font-bold mb-4">24-Hour Deployment</h3>
                <p class="text-muted-foreground">Get your AI agents up and running in just 24 hours, not months.</p>
            </div>
            
            <div class="glass-effect p-8 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                <div class="w-16 h-16 bg-gradient-to-br from-secondary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                    </svg>
                </div>
                <h3 class="text-2xl font-bold mb-4">$3,200+ Monthly Savings</h3>
                <p class="text-muted-foreground">Proven ROI with average savings of $3,200+ per month per client.</p>
            </div>
            
            <div class="glass-effect p-8 rounded-2xl text-center hover:scale-105 transition-all duration-300">
                <div class="w-16 h-16 bg-gradient-to-br from-accent to-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                </div>
                <h3 class="text-2xl font-bold mb-4">99.9% Uptime</h3>
                <p class="text-muted-foreground">Enterprise-grade reliability with 99.9% uptime guarantee.</p>
            </div>
        </div>
    </div>
</section>

<!-- AI Agents Catalog -->
<section id="agents" class="py-20">
    <div class="container mx-auto px-4">
        <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">
                Our <span class="text-gradient">AI Agent</span> Solutions
            </h2>
            <p class="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose from our pre-built agents or get a custom solution tailored to your specific needs.
            </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php
            $ai_agents = get_posts(array(
                'post_type' => 'ai_agents',
                'posts_per_page' => 6,
                'post_status' => 'publish'
            ));
            
            if ($ai_agents) :
                foreach ($ai_agents as $agent) :
                    $price = get_post_meta($agent->ID, '_ai_agent_price', true);
                    $features = get_post_meta($agent->ID, '_ai_agent_features', true);
                    $demo_url = get_post_meta($agent->ID, '_ai_agent_demo_url', true);
            ?>
                <div class="glass-effect p-6 rounded-2xl hover:scale-105 transition-all duration-300">
                    <?php if (has_post_thumbnail($agent->ID)) : ?>
                        <div class="mb-6">
                            <?php echo get_the_post_thumbnail($agent->ID, 'card-image', array('class' => 'w-full h-48 object-cover rounded-lg')); ?>
                        </div>
                    <?php endif; ?>
                    
                    <h3 class="text-2xl font-bold mb-4"><?php echo get_the_title($agent->ID); ?></h3>
                    <p class="text-muted-foreground mb-6"><?php echo get_the_excerpt($agent->ID); ?></p>
                    
                    <?php if ($price) : ?>
                        <div class="text-3xl font-bold text-primary mb-4"><?php echo esc_html($price); ?></div>
                    <?php endif; ?>
                    
                    <?php if ($features) : ?>
                        <ul class="space-y-2 mb-6">
                            <?php 
                            $feature_list = explode("\n", $features);
                            foreach ($feature_list as $feature) :
                                if (trim($feature)) :
                            ?>
                                <li class="flex items-center text-sm">
                                    <svg class="w-4 h-4 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                    </svg>
                                    <?php echo esc_html(trim($feature)); ?>
                                </li>
                            <?php 
                                endif;
                            endforeach; 
                            ?>
                        </ul>
                    <?php endif; ?>
                    
                    <div class="flex gap-3">
                        <a 
                            href="<?php echo get_permalink($agent->ID); ?>" 
                            class="flex-1 bg-gradient-to-r from-primary to-accent text-black py-3 px-4 rounded-lg font-semibold text-center transition-all duration-300 hover:shadow-lg"
                        >
                            Learn More
                        </a>
                        <?php if ($demo_url) : ?>
                            <a 
                                href="<?php echo esc_url($demo_url); ?>" 
                                target="_blank"
                                class="bg-transparent border-2 border-primary text-primary py-3 px-4 rounded-lg font-semibold hover:bg-primary hover:text-black transition-all duration-300"
                            >
                                Demo
                            </a>
                        <?php endif; ?>
                    </div>
                </div>
            <?php 
                endforeach;
            else :
            ?>
                <!-- Default AI Agents if none exist -->
                <div class="glass-effect p-6 rounded-2xl hover:scale-105 transition-all duration-300">
                    <div class="w-full h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-6 flex items-center justify-center">
                        <svg class="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                    </div>
                    <h3 class="text-2xl font-bold mb-4">Email Automation Agent</h3>
                    <p class="text-muted-foreground mb-6">Automate your email marketing with AI-powered personalization and optimization.</p>
                    <div class="text-3xl font-bold text-primary mb-4">$299/month</div>
                    <ul class="space-y-2 mb-6">
                        <li class="flex items-center text-sm">
                            <svg class="w-4 h-4 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            Smart subject line generation
                        </li>
                        <li class="flex items-center text-sm">
                            <svg class="w-4 h-4 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            Personalized content
                        </li>
                        <li class="flex items-center text-sm">
                            <svg class="w-4 h-4 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                            </svg>
                            Send time optimization
                        </li>
                    </ul>
                    <div class="flex gap-3">
                        <a href="#" class="flex-1 bg-gradient-to-r from-primary to-accent text-black py-3 px-4 rounded-lg font-semibold text-center transition-all duration-300 hover:shadow-lg">
                            Learn More
                        </a>
                        <a href="#" class="bg-transparent border-2 border-primary text-primary py-3 px-4 rounded-lg font-semibold hover:bg-primary hover:text-black transition-all duration-300">
                            Demo
                        </a>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </div>
</section>

<!-- Pricing Section -->
<section id="pricing" class="py-20 bg-gradient-to-br from-muted/10 to-background">
    <div class="container mx-auto px-4">
        <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">
                Simple, <span class="text-gradient">Transparent</span> Pricing
            </h2>
            <p class="text-xl text-muted-foreground max-w-3xl mx-auto">
                Choose the plan that fits your business needs. All plans include 24/7 support and 99.9% uptime guarantee.
            </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <!-- Starter Plan -->
            <div class="glass-effect p-8 rounded-2xl text-center">
                <h3 class="text-2xl font-bold mb-4">Starter</h3>
                <div class="text-4xl font-bold text-primary mb-6">$299<span class="text-lg text-muted-foreground">/month</span></div>
                <ul class="space-y-3 mb-8 text-left">
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        1 AI Agent
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        1,000 interactions/month
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Email support
                    </li>
                </ul>
                <a href="#" class="w-full bg-transparent border-2 border-primary text-primary py-3 px-6 rounded-lg font-semibold hover:bg-primary hover:text-black transition-all duration-300 block">
                    Get Started
                </a>
            </div>
            
            <!-- Professional Plan -->
            <div class="glass-effect p-8 rounded-2xl text-center border-2 border-primary relative">
                <div class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-primary to-accent text-black px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                </div>
                <h3 class="text-2xl font-bold mb-4">Professional</h3>
                <div class="text-4xl font-bold text-primary mb-6">$799<span class="text-lg text-muted-foreground">/month</span></div>
                <ul class="space-y-3 mb-8 text-left">
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        5 AI Agents
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        10,000 interactions/month
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Priority support
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Custom integrations
                    </li>
                </ul>
                <a href="#" class="w-full bg-gradient-to-r from-primary to-accent text-black py-3 px-6 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 block">
                    Get Started
                </a>
            </div>
            
            <!-- Enterprise Plan -->
            <div class="glass-effect p-8 rounded-2xl text-center">
                <h3 class="text-2xl font-bold mb-4">Enterprise</h3>
                <div class="text-4xl font-bold text-primary mb-6">Custom</div>
                <ul class="space-y-3 mb-8 text-left">
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Unlimited AI Agents
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Unlimited interactions
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Dedicated support
                    </li>
                    <li class="flex items-center">
                        <svg class="w-5 h-5 text-primary mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        Custom development
                    </li>
                </ul>
                <a href="#" class="w-full bg-transparent border-2 border-primary text-primary py-3 px-6 rounded-lg font-semibold hover:bg-primary hover:text-black transition-all duration-300 block">
                    Contact Sales
                </a>
            </div>
        </div>
    </div>
</section>

<!-- FAQ Section -->
<section class="py-20">
    <div class="container mx-auto px-4">
        <div class="text-center mb-16">
            <h2 class="text-4xl md:text-5xl font-bold mb-6">
                Frequently Asked <span class="text-gradient">Questions</span>
            </h2>
            <p class="text-xl text-muted-foreground max-w-3xl mx-auto">
                Get answers to common questions about our AI automation services.
            </p>
        </div>
        
        <div class="max-w-4xl mx-auto space-y-6">
            <div class="glass-effect p-6 rounded-2xl">
                <h3 class="text-xl font-semibold mb-3">How quickly can you deploy an AI agent?</h3>
                <p class="text-muted-foreground">We can deploy most AI agents within 24 hours. Complex custom solutions may take 3-5 business days depending on requirements.</p>
            </div>
            
            <div class="glass-effect p-6 rounded-2xl">
                <h3 class="text-xl font-semibold mb-3">What kind of ROI can I expect?</h3>
                <p class="text-muted-foreground">Our clients typically see $3,200+ in monthly savings within the first 30 days. ROI varies based on the specific automation implemented.</p>
            </div>
            
            <div class="glass-effect p-6 rounded-2xl">
                <h3 class="text-xl font-semibold mb-3">Do you offer custom AI agent development?</h3>
                <p class="text-muted-foreground">Yes! We specialize in custom AI agent development tailored to your specific business needs and workflows.</p>
            </div>
            
            <div class="glass-effect p-6 rounded-2xl">
                <h3 class="text-xl font-semibold mb-3">What support do you provide?</h3>
                <p class="text-muted-foreground">We offer 24/7 support for all our clients, with dedicated account managers for enterprise customers.</p>
            </div>
        </div>
    </div>
</section>

<!-- Final CTA -->
<section class="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
    <div class="container mx-auto px-4 text-center">
        <h2 class="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Business?
        </h2>
        <p class="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Join 500+ companies already saving $3,200+ monthly with our AI automation solutions.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
                href="#contact" 
                class="bg-gradient-to-r from-primary to-accent text-black px-8 py-4 rounded-lg font-semibold text-lg shadow-[0_8px_30px_rgba(57,255,20,0.3)] hover:shadow-[0_12px_40px_rgba(57,255,20,0.4)] transition-all duration-300 hover:-translate-y-1"
            >
                Start Your Free Trial
            </a>
            <a 
                href="#demo" 
                class="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary hover:text-black transition-all duration-300"
            >
                Schedule a Demo
            </a>
        </div>
    </div>
</section>

<?php get_footer(); ?>
