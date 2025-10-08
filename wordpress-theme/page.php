<?php
/**
 * The template for displaying all pages
 *
 * @package FutureAutomationPalette
 */

get_header(); ?>

<div class="container mx-auto px-4 py-20">
    <div class="max-w-4xl mx-auto">
        <?php while (have_posts()) : the_post(); ?>
            <article id="page-<?php the_ID(); ?>" <?php post_class('glass-effect p-8 rounded-2xl'); ?>>
                <header class="mb-8">
                    <h1 class="text-4xl md:text-5xl font-bold mb-6 text-gradient">
                        <?php the_title(); ?>
                    </h1>
                </header>

                <div class="entry-content prose prose-lg max-w-none">
                    <?php
                    the_content();
                    
                    wp_link_pages(array(
                        'before' => '<div class="page-links">',
                        'after'  => '</div>',
                    ));
                    ?>
                </div>
            </article>
        <?php endwhile; ?>
    </div>
</div>

<?php get_footer(); ?>
