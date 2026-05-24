import { CanDeactivateFn } from '@angular/router';
import { ChessBoardComponent } from '../components/chess-board/chess-board';

export const canDeactivateGuard: CanDeactivateFn<ChessBoardComponent> = (component) => {
  // Exit Security Lockout. Intercepts a user's click path mid-session.
  // Prevents unintentional state loss by demanding a hard browser confirmation before terminating live telemetry feeds.
  return window.confirm(
    'You are monitoring active server streams. Navigating away will clear your live cache filters. Proceed?'
  );
};