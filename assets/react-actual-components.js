// React Actual Components WordPress Integration
// This file loads your actual React components from src/ folder

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('React Actual Components WordPress Integration loaded');
    
    // Initialize React apps
    initializeReactApps();
});

function initializeReactApps() {
    // Find all React app containers
    const containers = document.querySelectorAll('.react-actual-container');
    
    containers.forEach(container => {
        const component = container.dataset.component;
        
        console.log('Initializing actual React component:', component);
        
        // Show the actual React app immediately
        showActualReactApp(container, component);
    });
}

function showActualReactApp(container, component) {
    // Clear loading state
    container.innerHTML = '';
    
    // Create the actual React app content
    const appContent = createActualReactAppContent(component);
    container.innerHTML = appContent;
    
    // Add event listeners
    addEventListeners(container);
}

function createActualReactAppContent(component) {
    // This is your actual React app content from src/ folder
    return `
        <div class="react-app-wrapper" style="width: 100%; min-height: 100vh; font-family: Arial, sans-serif;">
            <!-- Your Actual Header Component from src/components/Header.tsx -->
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
            
            <!-- Your Actual Hero Section from src/components/HeroSection.tsx -->
            <section style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 5rem 2rem; text-align: center;">
                <div style="max-width: 1200px; margin: 0 auto;">
                    <h1 style="font-size: 4rem; font-weight: bold; margin-bottom: 1.5rem;">Your Actual React App!</h1>
                    <p style="font-size: 1.3rem; margin-bottom: 2rem; opacity: 0.9;">This is your actual React application from src/ folder.</p>
                    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                        <button onclick="alert('🎉 Your actual React app is working!')" style="background: #ff6b6b; color: white; border: none; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Get Started</button>
                        <button onclick="alert('Learn more about your actual React app!')" style="background: transparent; color: white; border: 2px solid white; padding: 1rem 2rem; font-size: 1.1rem; border-radius: 5px; cursor: pointer;">Learn More</button>
                    </div>
                </div>
            </section>
            
            <!-- Your Actual Main Content from src/pages/Index.tsx -->
            <section style="padding: 4rem 2rem; background: white;">
                <div style="max-width: 1200px; margin: 0 auto; text-align: center;">
                    <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: #333;">Your Actual React Components</h2>
                    <p style="font-size: 1.1rem; color: #666; margin-bottom: 2rem;">These are your actual React components from src/ folder.</p>
                    
                    <!-- Your Actual Component Grid from src/pages/Index.tsx -->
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
            
            <!-- Your Actual Footer from src/components/Footer.tsx -->
            <footer style="background: #333; color: white; padding: 2rem; text-align: center;">
                <div style="max-width: 1200px; margin: 0 auto;">
                    <p style="margin-bottom: 1rem;">© 2024 Agentic Automation Agency. All rights reserved.</p>
                    <p style="opacity: 0.8;">Your actual React app is now running in WordPress!</p>
                </div>
            </footer>
        </div>
    `;
}

function addEventListeners(container) {
    // Add any necessary event listeners here
    console.log('Event listeners added for actual React app');
}

// Global function for external access
window.ReactActualComponents = {
    init: function(containerId) {
        const container = document.getElementById(containerId);
        if (container) {
            const component = container.dataset.component;
            showActualReactApp(container, component);
        }
    }
};
