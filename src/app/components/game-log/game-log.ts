import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-log',
  standalone: true, // 🚀 STANDALONE INDEPENDENT CLASSIFICATION: Operates free of external module bindings.
  imports: [CommonModule], // Manages its own template mapping needs locally
  template: `
    <div class="telemetry-log-card">
      <h4>🪵 Live Telemetry Pipeline Events</h4>
      <div class="log-stream">
        <div *ngFor="let log of logHistory" class="log-entry">
          <span class="log-timestamp">[{{ log.timestamp | date:'HH:mm:ss' }}]</span>
          <span class="log-msg">{{ log.message }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .telemetry-log-card { background: #1e293b; color: #38bdf8; padding: 20px; border-radius: 8px; font-family: monospace; }
    h4 { margin-top: 0; color: #94a3b8; border-bottom: 1px solid #334155; padding-bottom: 8px; }
    .log-stream { max-height: 150px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; font-size: 11px; }
    .log-timestamp { color: #64748b; margin-right: 6px; }
    .log-msg { color: #e2e8f0; }
  `]
})
export class GameLogComponent implements OnChanges {
  // @Input RECEPTACLE PIPELINES: Acts like a copper wiring gateway. 
  // Listens continuously for dynamic parent variable updates streaming down from the primary dashboard container.
  @Input() activeTimerValue: number = 0;
  @Input() currentSelection: string | null = null;

  logHistory: Array<{ timestamp: Date; message: string }> = [];

  ngOnChanges(changes: SimpleChanges): void {
    // INTERCEPT CHANGELOG MONITORING: Lifecycle hook that automatically captures context changes on our input gates
    // and dynamically prints chronological logging histories to our terminal view layout box.
    if (changes['activeTimerValue'] && !changes['activeTimerValue'].isFirstChange()) {
      const val = changes['activeTimerValue'].currentValue;
      if (val === 29 || val === 15) {
        this.pushLogEvent(`Pipeline data synchronization pulse completed at frame value: ${val}s.`);
      }
    }
    if (changes['currentSelection'] && changes['currentSelection'].currentValue) {
      this.pushLogEvent(`Focus lock toggled on: ${changes['currentSelection'].currentValue}`);
    }
  }

  private pushLogEvent(msg: string): void {
    this.logHistory.unshift({ timestamp: new Date(), message: msg });
    if (this.logHistory.length > 20) this.logHistory.pop(); // Throttles logs array size to maintain lean performance footprints
  }
}