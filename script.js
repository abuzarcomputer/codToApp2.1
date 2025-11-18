// Get DOM elements
const htmlInput = document.getElementById('html-input');
const cssInput = document.getElementById('css-input');
const jsInput = document.getElementById('js-input');
const appPreview = document.getElementById('app-preview');
const themeToggle = document.getElementById('theme-toggle');
const clearBtn = document.getElementById('clear-btn');
const validateBtn = document.getElementById('validate-btn');
const buildBtn = document.getElementById('build-btn');
const fullscreenBtn = document.getElementById('fullscreen-btn');
const startConvertingBtn = document.getElementById('start-converting-btn');
const navLinks = document.querySelectorAll('.nav-link');
const tabBtns = document.querySelectorAll('.tab-btn');
const fileInput = document.getElementById('file-input');
const downloadHtmlTemplateBtn = document.getElementById('download-html-template');
const downloadCssTemplateBtn = document.getElementById('download-css-template');
const downloadJsTemplateBtn = document.getElementById('download-js-template');
const hamburgerMenu = document.getElementById('hamburger-menu');

// Build and download related elements
const downloadArtifactBtn = document.getElementById('download-artifact-btn');
const copyLinkBtn = document.getElementById('copy-link-btn');
const rebuildBtn = document.getElementById('rebuild-btn');
const deleteBuildBtn = document.getElementById('delete-build-btn');

// Page management
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update navigation
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === pageId) {
            link.classList.add('active');
        }
    });

    // Update URL hash without triggering hashchange
    window.history.replaceState(null, null, '#' + pageId);
}

// Handle navigation clicks
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        showPage(pageId);
        // Close mobile menu after navigation
        const navLinksElement = document.querySelector('.nav-links');
        if (navLinksElement) {
            navLinksElement.classList.remove('open');
        }
    });
});

// Handle hamburger menu toggle
if (hamburgerMenu) {
    hamburgerMenu.addEventListener('click', () => {
        const navLinksElement = document.querySelector('.nav-links');
        if (navLinksElement) {
            navLinksElement.classList.toggle('open');
        }
    });
}

// Handle hash changes (browser back/forward)
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.substring(1) || 'home';
    showPage(hash);
});

// Handle start converting button
if (startConvertingBtn) {
    startConvertingBtn.addEventListener('click', () => {
        showPage('editor');
    });
}

// Initialize page based on current hash or default to home
const initialHash = window.location.hash.substring(1) || 'home';
showPage(initialHash);

// Theme management
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const theme = document.documentElement.getAttribute('data-theme');
    const icon = themeToggle.querySelector('i');
    if (theme === 'light') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon();

// Function to convert code to app
function convertToApp() {
    const htmlCode = htmlInput ? htmlInput.value.trim() : '';
    const cssCode = cssInput ? cssInput.value.trim() : '';
    const jsCode = jsInput ? jsInput.value.trim() : '';

    if (!htmlCode && !cssCode && !jsCode) {
        showNotification('Please enter some code to convert.', 'warning');
        return;
    }

    // Create a data URL for the iframe
    const dataUrl = createDataUrl(htmlCode, cssCode, jsCode);

    // Set the iframe src to the data URL
    if (appPreview) {
        appPreview.src = dataUrl;
    }

    showNotification('Code converted successfully!', 'success');
}

// Function to create a data URL from the code
function createDataUrl(htmlCode, cssCode, jsCode) {
    // Create a complete HTML document
    const fullHtml = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>App Preview</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .preview-notice {
                    position: fixed;
                    top: 10px;
                    right: 10px;
                    background: rgba(0, 0, 0, 0.8);
                    color: white;
                    padding: 5px 10px;
                    border-radius: 5px;
                    font-size: 12px;
                    z-index: 1000;
                }
            </style>
            ${cssCode ? `<style>${cssCode}</style>` : ''}
        </head>
        <body>
            <div class="preview-notice">Live Preview</div>
            ${htmlCode}
            ${jsCode ? `<script>${jsCode}</script>` : ''}
        </body>
        </html>
    `;

    // Encode the HTML content
    const encodedHtml = encodeURIComponent(fullHtml);

    // Create the data URL
    return `data:text/html;charset=utf-8,${encodedHtml}`;
}



// Function to clear the editor
function clearEditor() {
    if (htmlInput) htmlInput.value = '';
    if (cssInput) cssInput.value = '';
    if (jsInput) jsInput.value = '';
    if (appPreview) appPreview.src = '';
    showNotification('Editor cleared.', 'info');
}

// Function to download the code
function downloadCode() {
    const htmlCode = htmlInput ? htmlInput.value.trim() : '';
    const cssCode = cssInput ? cssInput.value.trim() : '';
    const jsCode = jsInput ? jsInput.value.trim() : '';

    if (!htmlCode && !cssCode && !jsCode) {
        showNotification('No code to download.', 'warning');
        return;
    }

    // Download HTML
    if (htmlCode) {
        const htmlBlob = new Blob([htmlCode], { type: 'text/html' });
        const htmlUrl = URL.createObjectURL(htmlBlob);
        const htmlA = document.createElement('a');
        htmlA.href = htmlUrl;
        htmlA.download = 'index.html';
        document.body.appendChild(htmlA);
        htmlA.click();
        document.body.removeChild(htmlA);
        URL.revokeObjectURL(htmlUrl);
    }

    // Download CSS
    if (cssCode) {
        const cssBlob = new Blob([cssCode], { type: 'text/css' });
        const cssUrl = URL.createObjectURL(cssBlob);
        const cssA = document.createElement('a');
        cssA.href = cssUrl;
        cssA.download = 'styles.css';
        document.body.appendChild(cssA);
        cssA.click();
        document.body.removeChild(cssA);
        URL.revokeObjectURL(cssUrl);
    }

    // Download JS
    if (jsCode) {
        const jsBlob = new Blob([jsCode], { type: 'text/javascript' });
        const jsUrl = URL.createObjectURL(jsBlob);
        const jsA = document.createElement('a');
        jsA.href = jsUrl;
        jsA.download = 'script.js';
        document.body.appendChild(jsA);
        jsA.click();
        document.body.removeChild(jsA);
        URL.revokeObjectURL(jsUrl);
    }

    showNotification('Code downloaded successfully!', 'success');
}

// Function to toggle fullscreen for preview
function toggleFullscreen() {
    if (!appPreview) return;

    if (!document.fullscreenElement) {
        appPreview.requestFullscreen().catch(err => {
            showNotification('Fullscreen not supported.', 'error');
        });
    } else {
        document.exitFullscreen();
    }
}

// Function to show notifications
function showNotification(message, type) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Style the notification
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '1rem 1.5rem',
        borderRadius: '8px',
        color: '#fff',
        fontWeight: '500',
        zIndex: '10000',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
        animation: 'slideIn 0.3s ease-out'
    });

    // Set color based on type
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#2196F3'
    };
    notification.style.backgroundColor = colors[type] || colors.info;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add notification styles
const notificationStyles = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Tab switching functionality
function switchTab(tabName) {
    // Hide all editors
    document.querySelectorAll('.code-editor').forEach(editor => {
        editor.classList.remove('active');
    });

    // Remove active class from all tabs
    tabBtns.forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected editor
    const targetEditor = document.getElementById(tabName + '-editor');
    if (targetEditor) {
        targetEditor.classList.add('active');
    }

    // Add active class to clicked tab
    const activeTab = document.querySelector(`[data-tab="${tabName}"]`);
    if (activeTab) {
        activeTab.classList.add('active');
    }
}

// Handle tab clicks
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tabName = btn.getAttribute('data-tab');
        switchTab(tabName);
    });
});

// Auto-convert on input change (debounced)
function debounceConvert() {
    clearTimeout(window.convertTimeout);
    window.convertTimeout = setTimeout(() => {
        const htmlCode = htmlInput ? htmlInput.value.trim() : '';
        const cssCode = cssInput ? cssInput.value.trim() : '';
        const jsCode = jsInput ? jsInput.value.trim() : '';

        if (htmlCode || cssCode || jsCode) {
            convertToApp();
        }
    }, 1500);
}

// Build simulation
let buildProgress = 0;
let currentStep = 0;
const buildSteps = ['queued', 'building', 'optimizing', 'packaging', 'ready'];
const buildLogs = [
    'Build queued successfully',
    'Initializing build environment...',
    'Compiling HTML assets...',
    'Processing CSS stylesheets...',
    'Bundling JavaScript modules...',
    'Optimizing images and assets...',
    'Minifying code...',
    'Creating package manifest...',
    'Generating final build...',
    'Build completed successfully!'
];



function resetBuildUI() {
    // Reset steps
    document.querySelectorAll('.step').forEach(step => {
        step.classList.remove('active', 'completed');
    });

    // Reset progress bar
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) progressFill.style.width = '0%';

    const progressText = document.querySelector('.progress-text');
    if (progressText) progressText.textContent = '0%';

    // Clear logs
    const logsOutput = document.getElementById('build-logs');
    if (logsOutput) logsOutput.innerHTML = '';
}



function updateStepContent(stepElement, isActive, isCompleted) {
    const stepContent = stepElement.querySelector('.step-content');
    if (stepContent) {
        if (isCompleted) {
            stepContent.style.opacity = '0.7';
        } else if (isActive) {
            stepContent.style.opacity = '1';
        } else {
            stepContent.style.opacity = '0.5';
        }
    }
}

function addLog(message) {
    const logsOutput = document.getElementById('build-logs');
    if (!logsOutput) return;

    const logLine = document.createElement('div');
    logLine.className = 'log-line';

    const timestamp = new Date().toLocaleTimeString();
    logLine.innerHTML = `
        <span class="log-timestamp">[${timestamp}]</span>
        <span class="log-level-info">${message}</span>
    `;

    logsOutput.appendChild(logLine);
    logsOutput.scrollTop = logsOutput.scrollHeight;
}

function updateDownloadPage() {
    const targetPlatform = document.querySelector('input[name="target"]:checked').value;
    const artifactName = document.getElementById('artifact-name');
    const artifactIcon = document.getElementById('artifact-icon');
    const artifactSize = document.getElementById('artifact-size');
    const artifactDate = document.getElementById('artifact-date');
    const buildPlatform = document.getElementById('build-platform');
    const buildTime = document.getElementById('build-time');
    const buildVersion = document.getElementById('build-version');

    if (targetPlatform === 'web') {
        if (artifactName) artifactName.textContent = 'app.zip';
        if (artifactIcon) artifactIcon.className = 'fas fa-file-archive';
        if (buildPlatform) buildPlatform.textContent = 'Web App (PWA)';
    } else {
        if (artifactName) artifactName.textContent = 'app.apk';
        if (artifactIcon) artifactIcon.className = 'fab fa-android';
        if (buildPlatform) buildPlatform.textContent = 'Android App (APK)';
    }

    // Generate fake build info
    const sizes = ['2.3 MB', '1.8 MB', '3.1 MB', '2.7 MB'];
    const times = ['45 seconds', '32 seconds', '67 seconds', '51 seconds'];
    const versions = ['1.0.0', '1.0.1', '1.1.0', '1.0.2'];

    if (artifactSize) artifactSize.textContent = sizes[Math.floor(Math.random() * sizes.length)];
    if (buildTime) buildTime.textContent = times[Math.floor(Math.random() * times.length)];
    if (buildVersion) buildVersion.textContent = versions[Math.floor(Math.random() * versions.length)];

    const now = new Date();
    if (artifactDate) artifactDate.textContent = 'Built on ' + now.toLocaleDateString();
}

// Download functionality
function downloadArtifact() {
    const targetPlatform = document.querySelector('input[name="target"]:checked').value;
    const htmlCode = htmlInput ? htmlInput.value.trim() : '';
    const cssCode = cssInput ? cssInput.value.trim() : '';
    const jsCode = jsInput ? jsInput.value.trim() : '';

    if (targetPlatform === 'web') {
        // Create ZIP-like blob for PWA
        const zipContent = createZipContent(htmlCode, cssCode, jsCode);
        const blob = new Blob([zipContent], { type: 'application/zip' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'app.zip';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } else {
        // Create fake APK blob
        const apkContent = createApkContent(htmlCode, cssCode, jsCode);
        const blob = new Blob([apkContent], { type: 'application/vnd.android.package-archive' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = 'app.apk';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showNotification('Download started!', 'success');
}

function createZipContent(htmlCode, cssCode, jsCode) {
    // Create a simple ZIP-like structure (not a real ZIP, just for demo)
    const content = {
        'index.html': htmlCode || '<!DOCTYPE html><html><head><title>App</title></head><body><h1>Hello World</h1></body></html>',
        'styles.css': cssCode || 'body { font-family: Arial; }',
        'script.js': jsCode || 'console.log("App loaded");',
        'manifest.json': '{"name": "My App", "short_name": "App", "start_url": ".", "display": "standalone"}'
    };

    return JSON.stringify(content, null, 2);
}

function createApkContent(htmlCode, cssCode, jsCode) {
    // Create fake APK content (just a blob with some data)
    const content = {
        type: 'android-apk',
        html: htmlCode,
        css: cssCode,
        js: jsCode,
        manifest: {
            version: '1.0.0',
            package: 'com.example.app'
        }
    };

    return JSON.stringify(content, null, 2);
}

function copyLink() {
    const targetPlatform = document.querySelector('input[name="target"]:checked').value;
    const link = targetPlatform === 'web' ? 'https://example.com/download/app.zip' : 'https://example.com/download/app.apk';

    navigator.clipboard.writeText(link).then(() => {
        showNotification('Link copied to clipboard!', 'success');
    }).catch(() => {
        showNotification('Failed to copy link.', 'error');
    });
}

function rebuild() {
    showPage('editor');
    showNotification('Ready to rebuild!', 'info');
}

function deleteBuild() {
    if (confirm('Are you sure you want to delete this build?')) {
        showPage('editor');
        showNotification('Build deleted.', 'info');
    }
}

// Event listeners (only add if elements exist)
if (htmlInput) htmlInput.addEventListener('input', debounceConvert);
if (cssInput) cssInput.addEventListener('input', debounceConvert);
if (jsInput) jsInput.addEventListener('input', debounceConvert);

if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
if (clearBtn) clearBtn.addEventListener('click', clearEditor);
if (downloadBtn) downloadBtn.addEventListener('click', downloadCode);
if (fullscreenBtn) fullscreenBtn.addEventListener('click', toggleFullscreen);

// Build and download event listeners
if (buildBtn) buildBtn.addEventListener('click', startBuild);
if (downloadArtifactBtn) downloadArtifactBtn.addEventListener('click', downloadArtifact);
if (copyLinkBtn) copyLinkBtn.addEventListener('click', copyLink);
if (rebuildBtn) rebuildBtn.addEventListener('click', rebuild);
if (deleteBuildBtn) deleteBuildBtn.addEventListener('click', deleteBuild);

// Dashboard functionality
const clearAllBuildsBtn = document.getElementById('clear-all-builds-btn');
const buildsList = document.getElementById('builds-list');
const logsModal = document.getElementById('logs-modal');
const closeModalBtn = document.getElementById('close-modal-btn');
const modalLogs = document.getElementById('modal-logs');

// Build storage key
const BUILDS_STORAGE_KEY = 'code-to-app-builds';

// Build class
class Build {
    constructor(id, name, platform, status, timestamp, logs, code) {
        this.id = id;
        this.name = name;
        this.platform = platform;
        this.status = status; // 'success', 'failed', 'pending'
        this.timestamp = timestamp;
        this.logs = logs || [];
        this.code = code; // { html, css, js }
    }
}

// Save build to localStorage
function saveBuild(build) {
    const builds = getBuilds();
    builds.push(build);
    localStorage.setItem(BUILDS_STORAGE_KEY, JSON.stringify(builds));
}

// Get builds from localStorage
function getBuilds() {
    const builds = localStorage.getItem(BUILDS_STORAGE_KEY);
    return builds ? JSON.parse(builds) : [];
}

// Update build status
function updateBuildStatus(buildId, status) {
    const builds = getBuilds();
    const build = builds.find(b => b.id === buildId);
    if (build) {
        build.status = status;
        localStorage.setItem(BUILDS_STORAGE_KEY, JSON.stringify(builds));
    }
}

// Delete build
function deleteBuild(buildId) {
    const builds = getBuilds();
    const filteredBuilds = builds.filter(b => b.id !== buildId);
    localStorage.setItem(BUILDS_STORAGE_KEY, JSON.stringify(filteredBuilds));
    loadBuilds();
}

// Clear all builds
function clearAllBuilds() {
    if (confirm('Are you sure you want to clear all builds? This action cannot be undone.')) {
        localStorage.removeItem(BUILDS_STORAGE_KEY);
        loadBuilds();
        showNotification('All builds cleared.', 'info');
    }
}

// Load and display builds
function loadBuilds() {
    const builds = getBuilds();

    if (!buildsList) return;

    buildsList.innerHTML = '';

    if (builds.length === 0) {
        buildsList.innerHTML = `
            <div class="no-builds">
                <i class="fas fa-box-open"></i>
                <h3>No builds yet</h3>
                <p>Create your first app build to see it here.</p>
            </div>
        `;
        return;
    }

    builds.reverse().forEach(build => {
        const buildCard = createBuildCard(build);
        buildsList.appendChild(buildCard);
    });
}

// Create build card element
function createBuildCard(build) {
    const card = document.createElement('div');
    card.className = 'build-card';

    const date = new Date(build.timestamp).toLocaleDateString();
    const time = new Date(build.timestamp).toLocaleTimeString();

    card.innerHTML = `
        <div class="build-header-row">
            <div class="build-name">${build.name}</div>
            <div class="build-status ${build.status}">${build.status}</div>
        </div>
        <div class="build-details">
            <div class="build-detail">
                <div class="build-detail-label">Platform</div>
                <div class="build-detail-value">${build.platform === 'web' ? 'Web App (PWA)' : 'Android App (APK)'}</div>
            </div>
            <div class="build-detail">
                <div class="build-detail-label">Date</div>
                <div class="build-detail-value">${date}</div>
            </div>
            <div class="build-detail">
                <div class="build-detail-label">Time</div>
                <div class="build-detail-value">${time}</div>
            </div>
        </div>
        <div class="build-actions">
            <button class="build-action-btn view-logs-btn" data-build-id="${build.id}">
                <i class="fas fa-terminal"></i> Logs
            </button>
            <button class="build-action-btn download-btn" data-build-id="${build.id}">
                <i class="fas fa-download"></i> Download
            </button>
            <button class="build-action-btn rebuild-btn" data-build-id="${build.id}">
                <i class="fas fa-redo"></i> Rebuild
            </button>
            <button class="build-action-btn delete delete-btn" data-build-id="${build.id}">
                <i class="fas fa-trash"></i> Delete
            </button>
        </div>
    `;

    // Add event listeners
    const viewLogsBtn = card.querySelector('.view-logs-btn');
    const downloadBtn = card.querySelector('.download-btn');
    const rebuildBtn = card.querySelector('.rebuild-btn');
    const deleteBtn = card.querySelector('.delete-btn');

    viewLogsBtn.addEventListener('click', () => showBuildLogs(build));
    downloadBtn.addEventListener('click', () => downloadBuild(build));
    rebuildBtn.addEventListener('click', () => rebuildBuild(build));
    deleteBtn.addEventListener('click', () => deleteBuild(build.id));

    return card;
}

// Show build logs in modal
function showBuildLogs(build) {
    if (!logsModal || !modalLogs) return;

    modalLogs.innerHTML = '';

    if (build.logs.length === 0) {
        modalLogs.innerHTML = '<div class="log-line"><span class="log-level-info">No logs available</span></div>';
    } else {
        build.logs.forEach(log => {
            const logLine = document.createElement('div');
            logLine.className = 'log-line';
            logLine.innerHTML = `
                <span class="log-timestamp">[${log.timestamp}]</span>
                <span class="log-level-info">${log.message}</span>
            `;
            modalLogs.appendChild(logLine);
        });
    }

    logsModal.classList.add('show');
}

// Download build
function downloadBuild(build) {
    const htmlCode = build.code.html || '';
    const cssCode = build.code.css || '';
    const jsCode = build.code.js || '';

    if (build.platform === 'web') {
        const zipContent = createZipContent(htmlCode, cssCode, jsCode);
        const blob = new Blob([zipContent], { type: 'application/zip' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `${build.name.toLowerCase().replace(/\s+/g, '-')}.zip`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } else {
        const apkContent = createApkContent(htmlCode, cssCode, jsCode);
        const blob = new Blob([apkContent], { type: 'application/vnd.android.package-archive' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `${build.name.toLowerCase().replace(/\s+/g, '-')}.apk`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    showNotification('Download started!', 'success');
}

// Rebuild build
function rebuildBuild(build) {
    // Load code back into editor
    if (htmlInput) htmlInput.value = build.code.html || '';
    if (cssInput) cssInput.value = build.code.css || '';
    if (jsInput) jsInput.value = build.code.js || '';

    // Set target platform
    const targetInputs = document.querySelectorAll('input[name="target"]');
    targetInputs.forEach(input => {
        input.checked = input.value === build.platform;
    });

    // Switch to editor page
    showPage('editor');

    // Convert to show preview
    convertToApp();

    showNotification('Code loaded for rebuilding.', 'info');
}

// Close modal
function closeModal() {
    if (logsModal) {
        logsModal.classList.remove('show');
    }
}



// Modified simulate build to update build object
function simulateBuild(build) {
    const steps = document.querySelectorAll('.step');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    const logsOutput = document.getElementById('build-logs');

    let logIndex = 0;

    function nextStep() {
        if (currentStep < buildSteps.length) {
            // Update step status
            if (currentStep > 0) {
                steps[currentStep - 1].classList.remove('active');
                steps[currentStep - 1].classList.add('completed');
                updateStepContent(steps[currentStep - 1], false, true);
            }

            if (currentStep < buildSteps.length) {
                steps[currentStep].classList.add('active');
                updateStepContent(steps[currentStep], true, false);
            }

            // Update progress
            const stepProgress = (currentStep + 1) / buildSteps.length * 100;
            if (progressFill) progressFill.style.width = stepProgress + '%';
            if (progressText) progressText.textContent = Math.round(stepProgress) + '%';

            // Add logs for this step
            const logsToAdd = Math.floor(buildLogs.length / buildSteps.length);
            for (let i = 0; i < logsToAdd && logIndex < buildLogs.length; i++) {
                setTimeout(() => {
                    const logMessage = buildLogs[logIndex];
                    addLog(logMessage);

                    // Add log to build object
                    build.logs.push({
                        timestamp: new Date().toLocaleTimeString(),
                        message: logMessage
                    });

                    logIndex++;
                }, i * 500);
            }

            currentStep++;

            // Schedule next step
            if (currentStep < buildSteps.length) {
                setTimeout(nextStep, 2000);
            } else {
                // Build completed
                setTimeout(() => {
                    build.status = 'success';
                    saveBuild(build);
                    showPage('download');
                    updateDownloadPage();
                    loadBuilds(); // Refresh dashboard
                }, 1000);
            }
        }
    }

    nextStep();
}

// Event listeners for dashboard
if (clearAllBuildsBtn) clearAllBuildsBtn.addEventListener('click', clearAllBuilds);
if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);

// Close modal when clicking outside
if (logsModal) {
    logsModal.addEventListener('click', (e) => {
        if (e.target === logsModal) {
            closeModal();
        }
    });
}

// Load builds when dashboard page is shown
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageId = link.getAttribute('data-page');
        showPage(pageId);

        if (pageId === 'dashboard') {
            loadBuilds();
        }
    });
});

// Load builds on initial page load if dashboard is active
if (window.location.hash.substring(1) === 'dashboard') {
    loadBuilds();
}

// Initialize
switchTab('html'); // Default to HTML tab
