// Wrapper: 把 ESM 导出的 MediaPipe API 挂到 window 上
import { HandLandmarker, FilesetResolver, DrawingUtils, GestureRecognizer } from './vision.js';
window.HandLandmarker = HandLandmarker;
window.FilesetResolver = FilesetResolver;
window.DrawingUtils = DrawingUtils;
window.GestureRecognizer = GestureRecognizer;
window.__mediaPipeReady = true;
console.log('✅ MediaPipe Vision ESM 已加载到 window');
