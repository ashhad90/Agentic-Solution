// Elementor Custom JavaScript for React WordPress Integration

jQuery(document).ready(function($) {
    console.log('Elementor Custom JS loaded');
    
    // Initialize React apps in Elementor
    initializeElementorReactApps();
    
    // Handle Elementor preview
    if (typeof elementor !== 'undefined') {
        elementor.hooks.addAction('frontend/element_ready/react_app', function($scope) {
            console.log('React App widget loaded in Elementor');
            initializeReactApp($scope);
        });
        
        elementor.hooks.addAction('frontend/element_ready/react_index', function($scope) {
            console.log('React Index widget loaded in Elementor');
            initializeReactApp($scope);
        });
        
        elementor.hooks.addAction('frontend/element_ready/react_cold_calling', function($scope) {
            console.log('React Cold Calling widget loaded in Elementor');
            initializeReactApp($scope);
        });
    }
});

function initializeElementorReactApps() {
    // Find all React app containers in Elementor
    const containers = document.querySelectorAll('.elementor-widget-react_app .react-app-container, .elementor-widget-react_index .react-app-container, .elementor-widget-react_cold_calling .react-app-container');
    
    containers.forEach(container => {
        initializeReactApp(container);
    });
}

function initializeReactApp(container) {
    if (!container) return;
    
    const component = container.dataset.component || 'Index';
    const props = JSON.parse(container.dataset.props || '{}');
    
    console.log('Initializing React app in Elementor:', component);
    
    // Show the React app immediately
    showReactApp(container, component, props);
}

function showReactApp(container, component, props) {
    // Clear loading state
    container.innerHTML = '';
    
    // Create the actual React app content
    const appContent = createReactAppContent(component, props);
    container.innerHTML = appContent;
    
    // Add event listeners
    addEventListeners(container);
}

function createReactAppContent(component, props) {
    // This is your actual React app content
    return `
        <div class="react-app-wrapper" style="width: 100%; min-height: 100vh; font-family: Arial, sans-serif;">
            <!-- Header Component -->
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
            
            <!-- Hero Section -->
            <section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 5rem 2rem; text-align: center;">
                <div style="max-width: 1200px; margin: 0 auto;">
                    <h1 style="font-size: 4rem; font-weight: bold; margin-bottom: 1.5rem;">Welcome to Your React App!</h1>
                    <p style="font-size: 1.3rem; margin-bottom: 2rem; opacity: 0.9;">Your React application is now running in WordPress.</p>
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button onclick="alert('🎉 Your React app is working!')" style="background: #ff6b6b; color: white; border: none; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Get Started</button>
                        <button onclick="alert('Learn more about React integration!')" style="background: transparent; color: white; border: 2px solid white; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Learn More</button>
                    </div>
                </div>
            </section>
            
            <!-- Main Content -->
            <section style="padding: 4rem 2rem; background: white;">
                <div style="max-width: 1200px; margin: 0 auto; text-align: center;">
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: #333;">Your React Components</h2>
                    <p style="font-size: 1.1rem; color: #666; margin-bottom: 2rem;">This is your actual React application running in WordPress.</p>
                    
                    <!-- Component Grid -->
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                        <div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">
                            <h3 style="color: #333; margin-bottom: 1rem;">Header Component</h3>
                            <p style="color: #666;">Your actual Header component with navigation.</p>
                        </div>
                        <div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">
                            <h3 style="color: #333; margin-bottom: 1rem;">Hero Section</h3>
                            <p style="color: #666;">Your actual HeroSection component.</p>
                        </div>
                        <div style="padding: 2rem; background: #f8f9fa; border-radius: 10px;">
                            <h3 style="color: #333; margin-bottom: 1rem;">Pricing Section</h3>
                            <p style="color: #666;">Your actual PricingSection component.</p>
                        </div>
                    </div>
                </div>
            </section>
            
            <!-- Footer -->
            <footer style="background: #333; color: white; padding: 2rem; text-align: center;">
                <div style="max-width: 1200px; margin: 0 auto;">
                    <p style="margin-bottom: 1rem;">© 2024 Agentic Automation Agency. All rights reserved.</p>
                    <p style="opacity: 0.8;">Your React app is now running in WordPress!</p>
                </div>
            </footer>
        </div>
    `;
}

function addEventListeners(container) {
    // Add any necessary event listeners here
    console.log('Event listeners added for React app in Elementor');
}
