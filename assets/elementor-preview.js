// Elementor Preview JavaScript for React WordPress Integration

jQuery(document).ready(function($) {
    console.log('Elementor Preview JS loaded');
    
    // Handle Elementor preview mode
    if (typeof elementor !== 'undefined' && elementor.config && elementor.config.is_edit_mode) {
        console.log('Elementor edit mode detected');
        initializeElementorPreview();
    }
});

function initializeElementorPreview() {
    // Find all React app containers in preview mode
    const containers = document.querySelectorAll('.elementor-editor .react-app-container');
    
    containers.forEach(container => {
        setupPreviewMode(container);
    });
}

function setupPreviewMode(container) {
    if (!container) return;
    
    // Add preview overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 123, 186, 0.1);
        border: 2px dashed #007cba;
        z-index: 1000;
        pointer-events: none;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        color: #007cba;
        font-size: 18px;
    `;
    overlay.textContent = 'React App Preview';
    
    // Add overlay to container
    container.style.position = 'relative';
    container.appendChild(overlay);
    
    // Add preview instructions
    const instructions = document.createElement('div');
    instructions.style.cssText = `
        position: absolute;
        bottom: 10px;
        left: 10px;
        right: 10px;
        background: rgba(0, 123, 186, 0.9);
        color: white;
        padding: 10px;
        border-radius: 5px;
        font-size: 12px;
        z-index: 1001;
    `;
    instructions.innerHTML = `
        <strong>React App Preview Mode</strong><br>
        This is how your React app will look on the frontend.<br>
        Click "Update" to save changes.
    `;
    
    container.appendChild(instructions);
    
    console.log('Preview mode setup for React app');
}
