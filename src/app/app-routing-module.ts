import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// View Target Pages
import { LoginComponent } from './components/login/login';
import { GameLobbyComponent } from './components/game-lobby/game-lobby';
import { ChessBoardComponent } from './components/chess-board/chess-board';

// Security Filter Guard Route Lock
import { authGuard } from './guards/auth.guard';

const routes: Routes = [
  // PRESENTATION SCRIPT POINT: Declarative Router Array. Maps clean URLs straight to standalone view panels.
  // The 'canActivate' check enforces security blocks across protected gameplay areas.
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'lobby', component: GameLobbyComponent, canActivate: [authGuard] },
  { path: 'dashboard', component: ChessBoardComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' } // Typo recovery path redirection
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }