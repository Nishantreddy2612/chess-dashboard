import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-lobby',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './game-lobby.html',
  styleUrls: ['./game-lobby.css']
})
export class GameLobbyComponent {
  selectedSubMode: string = 'pvp';

  constructor(private router: Router) {}

  /**
   * Route Parameterization Core. Saves variant identifiers 
   * directly to local memory fields before navigating, enabling the upcoming board 
   * component engine room to load matching rule frameworks on demand.
   */
  launchGameMode(primaryMode: 'puzzle' | 'match', subMode: string): void {
    localStorage.setItem('active_game_type', primaryMode); 
    localStorage.setItem('active_match_mode', subMode);    
    this.router.navigate(['/dashboard']); 
  }

  /**
   * 👋 GLOBAL HARD ACTION LOGOUT ROUTINE
   */
  onGlobalLogoutRequest(): void {
    // Drop the verification pass token string exclusively, leaving registered user data intact
    localStorage.removeItem('chess_session_token');
    this.router.navigate(['/login']);
  }
}