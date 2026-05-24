import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // MODERN STANDALONE DECREE: Tells Angular this shell governs its own lifecycle views
  imports: [RouterModule], // Imports the routing engine modules locally
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  // This is the global root wrapper frame of our Single Page Application (SPA).
  // It remains loaded permanently while our router swaps sub-pages instantly inside its layout.
  title = 'playable-chess-core';
}