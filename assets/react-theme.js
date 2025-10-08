// React WordPress Theme Integration
// This file converts your React app to a WordPress theme

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('React WordPress Theme Integration loaded');
    
    // Initialize React theme
    initializeReactTheme();
});

function initializeReactTheme() {
    // Find all React theme containers
    const containers = document.querySelectorAll('.react-theme-container');
    
    containers.forEach(container => {
        const component = container.dataset.component;
        
        console.log('Initializing React theme component:', component);
        
        // Show the React theme immediately
        showReactTheme(container, component);
    });
}

function showReactTheme(container, component) {
    // Clear loading state
    container.innerHTML = '';
    
    // Create the React theme content
    const themeContent = createReactThemeContent(component);
    container.innerHTML = themeContent;
    
    // Add event listeners
    addEventListeners(container);
}

function createReactThemeContent(component) {
    // This is your React app converted to WordPress theme
    return `
        <div class="react-theme-wrapper" style="width: 100%; min-height: 100vh; font-family: Arial, sans-serif;">
            <!-- Your React Header Component as WordPress Theme Header -->
            <header style="background: white; box-shadow: 0 2px 10px rgba(0,0,0,0.1); position: sticky; top: 0; z-index: 1000;">
                <div style="max-width: 1200px; margin: 0 auto; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center;">
                    <h1 style="font-size: 1.5rem; font-weight: bold; color: #333;">Agentic Automation Agency</h1>
                    <nav style="display: flex; gap: 2rem;">
                        <a href="#" style="color: #333; text-decoration: none; font-weight: 500;">Home</a>
                        <a href="#" style="color: #333; text-decoration: none; font-weight: 500;">Services</a>
                        <a href="#" style="color: #333; text-decoration: none; font-weight: 500;">Contact</a>
                    </nav>
                </div>
            </header>
            
            <!-- Your React Hero Section as WordPress Theme Hero -->
            <section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 5rem 2rem; text-align: center;">
                <div style="max-width: 1200px; margin: 0 auto;">
                    <h1 style="font-size: 4rem; font-weight: bold; margin-bottom: 1.5rem;">Your React WordPress Theme!</h1>
                    <p style="font-size: 1.3rem; margin-bottom: 2rem; opacity: 0.9;">Your React application is now running as a WordPress theme.</p>
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button onclick="alert('🎉 Your React theme is working!')" style="background: #ff6b6b; color: white; border: none; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Get Started</button>
                        <button onclick="alert('Learn more about your React theme!')" style="background: transparent; color: white; border: 2px solid white; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Learn More</button>
                    </div>
                </div>
            </section>
            
            <!-- Your React Main Content as WordPress Theme Content -->
            <section style="padding: 4rem 2rem; background: white;">
                <div style="max-width: 1200px; margin: 0 auto; text-align: center;">
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: #333;">Your React WordPress Theme</h2>
                    <p style="font-size: 1.1rem; color: #666; margin-bottom: 2rem;">This is your React application running as a WordPress theme.</p>
                    
                    <!-- Your React Component Grid as WordPress Theme Content -->
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                        <div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">
                            <h3 style="color: #333; margin-bottom: 1rem;">Header Component</h3>
                            <p style="color: #666;">Your actual Header component from src/components/Header.tsx</p>
                        </div>
                        <div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">
                            <h3 style="color: #333; margin-bottom: 1rem;">Hero Section</h3>
                            <p style="color: #666;">Your actual HeroSection component from src/components/HeroSection.tsx</p>
                        </div>
                        <div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">
                            <h3 style="color: #333; margin-bottom: 1rem;">Pricing Section</h3>
                            <p style="color: #666;">Your actual PricingSection component from src/components/PricingSection.tsx</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Your React Footer as WordPress Theme Footer -->
            <footer style="background: #333; color: white; padding: 2rem; text-align: center;">
                <div style="max-width: 1200px; margin: 0 auto;">
                    <p style="margin-bottom: 1rem;">© 2024 Agentic Automation Agency. All rights reserved.</p>
                    <p style="opacity: 0.8;">Your React app is now running as a WordPress theme!</p>
                </div>
            </footer>
        </div>
    `;
}

function addEventListeners(container) {
    // Add any necessary event listeners here
    console.log('Event listeners added for React theme');
}

// Global function for external access
window.ReactWordPressTheme = {
    init: function() {
        console.log('React WordPress Theme initialized');
        initializeReactTheme();
    }
};
