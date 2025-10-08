<?php
/**
 * The template for displaying all single posts
 *
 * @package FutureAutomationPalette
 */

get_header(); ?>

<div class="container mx-auto px-4 py-20">
    <div class="max-w-4xl mx-auto">
        <?php while (have_posts()) : the_post(); ?>
            <article id="post-<?php the_ID(); ?>" <?php post_class('glass-effect p-8 rounded-2xl'); ?>>
                <!-- Post Header -->
                <header class="mb-8">
                    <h1 class="text-4xl md:text-5xl font-bold mb-6 text-gradient">
                        <?php the_title(); ?>
                    </h1>
                    
                    <div class="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                        <div class="flex items-center">
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                            </svg>
                            <?php echo get_the_date(); ?>
                        </div>
                        <div class="flex items-center">
                            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                            </svg>
                            By <?php the_author(); ?>
                        </div>
                        <?php if (has_category()) : ?>
                            <div class="flex items-center">
                                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"></path>
                                </svg>
                                <?php the_category(', '); ?>
                            </div>
                        <?php endif; ?>
                    </div>
                </header>

                <!-- Featured Image -->
                <?php if (has_post_thumbnail()) : ?>
                    <div class="mb-8">
                        <?php the_post_thumbnail('large', array('class' => 'w-full h-auto rounded-lg')); ?>
                    </div>
                <?php endif; ?>

                <!-- Post Content -->
                <div class="entry-content prose prose-lg max-w-none">
                    <?php
                    the_content();
                    
                    wp_link_pages(array(
                        'before' => '<div class="page-links">',
                        'after'  => '</div>',
                    ));
                    ?>
                </div>

                <!-- Post Tags -->
                <?php if (has_tag()) : ?>
                    <div class="mt-8 pt-6 border-t border-border/50">
                        <h3 class="text-lg font-semibold mb-4">Tags</h3>
                        <div class="flex flex-wrap gap-2">
                            <?php
                            $tags = get_the_tags();
                            foreach ($tags as $tag) :
                            ?>
                                <a 
                                    href="<?php echo get_tag_link($tag->term_id); ?>" 
                                    class="bg-muted hover:bg-primary/10 text-muted-foreground hover:text-primary px-3 py-1 rounded-full text-sm transition-colors"
                                >
                                    #<?php echo $tag->name; ?>
                                </a>
                            <?php endforeach; ?>
                        </div>
                    </div>
                <?php endif; ?>

                <!-- Author Bio -->
                <div class="mt-8 pt-6 border-t border-border/50">
                    <div class="flex items-start space-x-4">
                        <div class="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                            <?php echo get_avatar(get_the_author_meta('ID'), 64, '', '', array('class' => 'w-16 h-16 rounded-full')); ?>
                        </div>
                        <div class="flex-1">
                            <h3 class="text-xl font-semibold mb-2"><?php the_author(); ?></h3>
                            <p class="text-muted-foreground mb-4">
                                <?php echo get_the_author_meta('description'); ?>
                            </p>
                            <a 
                                href="<?php echo get_author_posts_url(get_the_author_meta('ID')); ?>" 
                                class="text-primary hover:text-accent transition-colors"
                            >
                                View all posts by <?php the_author(); ?>
                            </a>
                        </div>
                    </div>
                </div>
            </article>

            <!-- Navigation -->
            <nav class="mt-12 flex justify-between items-center">
                <div>
                    <?php
                    $prev_post = get_previous_post();
                    if ($prev_post) :
                    ?>
                        <a 
                            href="<?php echo get_permalink($prev_post->ID); ?>" 
                            class="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path>
                            </svg>
                            <span><?php echo $prev_post->post_title; ?></span>
                        </a>
                    <?php endif; ?>
                </div>
                
                <div>
                    <?php
                    $next_post = get_next_post();
                    if ($next_post) :
                    ?>
                        <a 
                            href="<?php echo get_permalink($next_post->ID); ?>" 
                            class="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors"
                        >
                            <span><?php echo $next_post->post_title; ?></span>
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                            </svg>
                        </a>
                    <?php endif; ?>
                </div>
            </nav>

            <!-- Comments -->
            <?php
            if (comments_open() || get_comments_number()) :
                comments_template();
            endif;
            ?>

        <?php endwhile; ?>
    </div>
</div>

<?php get_footer(); ?>
