import { Component, input, inject } from '@angular/core';
import { CdkDrag } from '@angular/cdk/drag-drop';
import { Card as CardModel } from '../../models/board.model';
import { BoardStateService } from '../../services/board-state.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CdkDrag],
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
})
export class CardComponent {
  private readonly boardState = inject(BoardStateService);
  readonly card = input.required<CardModel>();

  deleteCard(): void {
    const c = this.card();
    if (c) this.boardState.deleteCard(c.id);
  }
}
