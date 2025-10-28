import { Hands, Results, NormalizedLandmark } from '@mediapipe/hands';

export type GestureName = 'thumbs_up' | 'peace' | 'stop' | 'okay' | 'fist' | 'unknown';

export interface GestureResult {
  gesture: GestureName;
  confidence: number;
  landmarks: NormalizedLandmark[];
}

export class GestureRecognizer {
  private hands: Hands;
  private onResultsCallback: ((result: GestureResult | null) => void) | null = null;

  constructor() {
    this.hands = new Hands({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
      },
    });

    this.hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.7,
    });

    this.hands.onResults((results: Results) => {
      this.processResults(results);
    });
  }

  public async initialize(): Promise<void> {
    return Promise.resolve();
  }

  public onResults(callback: (result: GestureResult | null) => void): void {
    this.onResultsCallback = callback;
  }

  public async processFrame(videoElement: HTMLVideoElement): Promise<void> {
    await this.hands.send({ image: videoElement });
  }

  private processResults(results: Results): void {
    if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
      if (this.onResultsCallback) {
        this.onResultsCallback(null);
      }
      return;
    }

    const landmarks = results.multiHandLandmarks[0];
    const gesture = this.recognizeGesture(landmarks);
    const confidence = this.calculateConfidence(landmarks, gesture);

    if (this.onResultsCallback) {
      this.onResultsCallback({
        gesture,
        confidence,
        landmarks,
      });
    }
  }

  private recognizeGesture(landmarks: NormalizedLandmark[]): GestureName {
    const fingersExtended = this.getFingersExtended(landmarks);
    const thumbUp = this.isThumbUp(landmarks);
    const fistClosed = this.isFistClosed(landmarks);

    if (thumbUp) {
      return 'thumbs_up';
    }

    if (fistClosed) {
      return 'fist';
    }

    const extendedCount = fingersExtended.filter(Boolean).length;

    if (extendedCount === 5) {
      return 'stop';
    }

    if (extendedCount === 2 && fingersExtended[1] && fingersExtended[2]) {
      return 'peace';
    }

    if (this.isOkayGesture(landmarks, fingersExtended)) {
      return 'okay';
    }

    return 'unknown';
  }

  private getFingersExtended(landmarks: NormalizedLandmark[]): boolean[] {
    const fingers = [false, false, false, false, false];

    const thumbTip = landmarks[4];
    const thumbMCP = landmarks[2];

    const thumbExtended = thumbTip.x < thumbMCP.x - 0.05 || thumbTip.x > thumbMCP.x + 0.05;
    fingers[0] = thumbExtended;

    const fingerTips = [8, 12, 16, 20];
    const fingerPIPs = [6, 10, 14, 18];

    for (let i = 0; i < 4; i++) {
      const tip = landmarks[fingerTips[i]];
      const pip = landmarks[fingerPIPs[i]];
      fingers[i + 1] = tip.y < pip.y;
    }

    return fingers;
  }

  private isThumbUp(landmarks: NormalizedLandmark[]): boolean {
    const thumbTip = landmarks[4];
    const thumbIP = landmarks[3];
    const indexMCP = landmarks[5];
    const indexPIP = landmarks[6];
    const indexTip = landmarks[8];

    const thumbExtended = thumbTip.y < thumbIP.y - 0.1;
    const indexFolded = indexTip.y > indexPIP.y;
    const handUpright = indexMCP.y > thumbIP.y;

    return thumbExtended && indexFolded && handUpright;
  }

  private isFistClosed(landmarks: NormalizedLandmark[]): boolean {
    const fingerTips = [8, 12, 16, 20];
    const wrist = landmarks[0];

    let allFolded = true;
    for (const tipIndex of fingerTips) {
      const tip = landmarks[tipIndex];
      const distanceToWrist = Math.sqrt(
        Math.pow(tip.x - wrist.x, 2) + Math.pow(tip.y - wrist.y, 2)
      );

      if (distanceToWrist > 0.2) {
        allFolded = false;
        break;
      }
    }

    return allFolded;
  }

  private isOkayGesture(landmarks: NormalizedLandmark[], fingersExtended: boolean[]): boolean {
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];

    const distance = Math.sqrt(
      Math.pow(thumbTip.x - indexTip.x, 2) + Math.pow(thumbTip.y - indexTip.y, 2)
    );

    const touching = distance < 0.05;
    const otherFingersExtended = fingersExtended[2] && fingersExtended[3] && fingersExtended[4];

    return touching && otherFingersExtended;
  }

  private calculateConfidence(landmarks: NormalizedLandmark[], gesture: GestureName): number {
    if (gesture === 'unknown') {
      return 0.5;
    }

    let confidence = 0.85;

    const avgZ = landmarks.reduce((sum, lm) => sum + Math.abs(lm.z || 0), 0) / landmarks.length;
    if (avgZ < 0.05) {
      confidence += 0.1;
    }

    return Math.min(confidence, 0.99);
  }

  public close(): void {
    this.hands.close();
  }
}
