// Face Detection Lucky Draw System

class CyborgLuckyDraw {
    constructor() {
        this.video = document.getElementById('videoFeed');
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.modelsLoaded = false;
        this.detecting = false;
        this.scanning = false;
        this.detectedFaces = [];
        this.selectedFaceIndex = null;
        
        // UI Elements
        this.startBtn = document.getElementById('startBtn');
        this.stopBtn = document.getElementById('stopBtn');
        this.targetCount = document.getElementById('targetCount');
        this.cameraStatus = document.getElementById('cameraStatus');
        this.detectionStatus = document.getElementById('detectionStatus');
        this.selectionStatus = document.getElementById('selectionStatus');
        this.winnerModal = document.getElementById('winnerModal');
        this.winnerText = document.getElementById('winnerText');
        this.sfxAudio = document.getElementById('sfxAudio');
        
        this.init();
    }

    async init() {
        try {
            // Load models
            await this.loadModels();
            // Initialize camera
            await this.initCamera();
            // Setup event listeners
            this.setupEventListeners();
        } catch (error) {
            console.error('Initialization error:', error);
            this.updateStatus('cameraStatus', 'ERROR', 'error');
        }
    }

    async loadModels() {
        try {
            console.log('Loading face-api models...');
            const MODEL_URL = 'https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model/';
            
            await Promise.all([
                faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
                faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
            ]);
            
            this.modelsLoaded = true;
            console.log('Models loaded successfully');
        } catch (error) {
            console.error('Error loading models:', error);
            throw error;
        }
    }

    async initCamera() {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    width: { ideal: 1280 },
                    height: { ideal: 960 }
                },
                audio: false
            });
            
            this.video.srcObject = stream;
            
            return new Promise((resolve) => {
                this.video.onloadedmetadata = () => {
                    this.canvas.width = this.video.videoWidth;
                    this.canvas.height = this.video.videoHeight;
                    this.updateStatus('cameraStatus', 'READY', 'active');
                    console.log(`Camera initialized: ${this.canvas.width}x${this.canvas.height}`);
                    resolve();
                };
            });
        } catch (error) {
            console.error('Camera initialization error:', error);
            this.updateStatus('cameraStatus', 'BLOCKED', 'error');
            throw error;
        }
    }

    setupEventListeners() {
        this.startBtn.addEventListener('click', () => this.startScan());
        this.stopBtn.addEventListener('click', () => this.stopScan());
    }

    async startScan() {
        if (!this.modelsLoaded) {
            console.error('Models not loaded yet');
            return;
        }
        
        this.scanning = true;
        this.detecting = true;
        this.selectedFaceIndex = null;
        this.startBtn.disabled = true;
        this.stopBtn.disabled = false;
        this.updateStatus('detectionStatus', 'SCANNING', 'active');
        this.updateStatus('selectionStatus', 'WAITING', 'warning');
        
        this.detectFaces();
    }

    stopScan() {
        this.scanning = false;
        this.detecting = false;
        this.startBtn.disabled = false;
        this.stopBtn.disabled = true;
        this.updateStatus('detectionStatus', 'READY', 'active');
        this.updateStatus('selectionStatus', 'STANDBY', 'warning');
        this.detectedFaces = [];
        this.targetCount.textContent = '0';
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    async detectFaces() {
        if (!this.detecting) return;
        
        try {
            // Detect faces with TinyFaceDetector
            const detections = await faceapi.detectAllFaces(
                this.video,
                new faceapi.TinyFaceDetector()
            ).withFaceLandmarks().withFaceExpressions();
            
            this.detectedFaces = detections;
            this.targetCount.textContent = detections.length;
            
            // Draw detection boxes
            this.drawDetectionBoxes(detections);
            
            // Continue detection loop
            requestAnimationFrame(() => this.detectFaces());
        } catch (error) {
            console.error('Face detection error:', error);
            requestAnimationFrame(() => this.detectFaces());
        }
    }

    drawDetectionBoxes(detections) {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        detections.forEach((detection, index) => {
            const box = detection.detection.box;
            const isSelected = index === this.selectedFaceIndex;
            
            // Draw bounding box with sci-fi style
            this.drawSciiFiBox(box, isSelected);
        });
    }

    drawSciiFiBox(box, isSelected) {
        const padding = 10;
        const cornerSize = 20;
        const lineWidth = isSelected ? 4 : 2;
        const color = isSelected ? '#00ffff' : '#00ff00';
        const shadowColor = isSelected ? 'rgba(0, 255, 255, 0.6)' : 'rgba(0, 255, 0, 0.4)';
        
        // Draw glow effect
        this.ctx.shadowColor = shadowColor;
        this.ctx.shadowBlur = 20;
        this.ctx.shadowOffsetX = 0;
        this.ctx.shadowOffsetY = 0;
        
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = lineWidth;
        
        const x = box.x - padding;
        const y = box.y - padding;
        const w = box.width + padding * 2;
        const h = box.height + padding * 2;
        
        // Draw corner brackets
        // Top-left
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + cornerSize);
        this.ctx.lineTo(x, y);
        this.ctx.lineTo(x + cornerSize, y);
        this.ctx.stroke();
        
        // Top-right
        this.ctx.beginPath();
        this.ctx.moveTo(x + w - cornerSize, y);
        this.ctx.lineTo(x + w, y);
        this.ctx.lineTo(x + w, y + cornerSize);
        this.ctx.stroke();
        
        // Bottom-left
        this.ctx.beginPath();
        this.ctx.moveTo(x, y + h - cornerSize);
        this.ctx.lineTo(x, y + h);
        this.ctx.lineTo(x + cornerSize, y + h);
        this.ctx.stroke();
        
        // Bottom-right
        this.ctx.beginPath();
        this.ctx.moveTo(x + w - cornerSize, y + h);
        this.ctx.lineTo(x + w, y + h);
        this.ctx.lineTo(x + w, y + h - cornerSize);
        this.ctx.stroke();
        
        // Reset shadow
        this.ctx.shadowColor = 'transparent';
    }

    async selectWinner() {
        if (this.detectedFaces.length === 0) {
            this.updateStatus('selectionStatus', 'NO TARGET', 'error');
            return;
        }
        
        // Random selection
        this.selectedFaceIndex = Math.floor(Math.random() * this.detectedFaces.length);
        
        // Play sound effect
        this.playSoundEffect();
        
        // Trigger animation
        this.triggerWinnerAnimation();
        
        this.updateStatus('selectionStatus', 'WINNER', 'active');
    }

    triggerWinnerAnimation() {
        // Trigger zoom animation and show winner modal
        this.winnerModal.classList.add('active');
        
        // Auto-hide after 3 seconds
        setTimeout(() => {
            this.winnerModal.classList.remove('active');
            this.selectedFaceIndex = null;
            this.updateStatus('selectionStatus', 'READY', 'warning');
        }, 3000);
    }

    playSoundEffect() {
        // Attempt to play sound if available
        if (this.sfxAudio) {
            this.sfxAudio.currentTime = 0;
            this.sfxAudio.play().catch(error => {
                console.log('Audio playback not available:', error);
            });
        }
    }

    updateStatus(elementId, text, className) {
        const element = document.getElementById(elementId);
        if (element) {
            element.textContent = text;
            element.className = 'status-value ' + className;
        }
    }
}

// Initialize the system when page loads
window.addEventListener('DOMContentLoaded', () => {
    console.log('Page loaded, initializing Cyborg Lucky Draw...');
    const system = new CyborgLuckyDraw();
    
    // Make it globally accessible for debugging
    window.luckyDrawSystem = system;
    
    // Expose the selection method to buttons if needed
    document.getElementById('startBtn').addEventListener('click', function() {
        // Start scan first
        setTimeout(() => {
            // After 5 seconds, trigger selection
            setTimeout(() => {
                system.selectWinner();
            }, 5000);
        }, 100);
    });
});