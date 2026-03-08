import { Component, input, signal, inject } from '@angular/core';
import { CdkDropList, CdkDropListGroup } from '@angular/cdk/drag-drop';
import type { CdkDragDrop } from '@angular/cdk/drag-drop';
import { Column as ColumnModel } from '../../models/board.model';
import { BoardStateService } from '../../services/board-state.service';
import { CardComponent } from '../card/card.component';

@Component({
  selector: 'app-column',
  standalone: true,
  imports: [CdkDropList, CardComponent],
  templateUrl: './column.component.html',
  styleUrl: './column.component.scss',
})
export class ColumnComponent {
  private readonly boardState = inject(BoardStateService);
  readonly column = input.required<ColumnModel>();
  readonly columnIds = input.required<string[]>();

  editingTitle = signal(false);
  newTitle = signal('');
  showAddForm = signal(false);
  newCardTitle = signal('');
  newCardDetails = signal('');

  startRename(): void {
    const col = this.column();
    if (col) {
      this.newTitle.set(col.title);
      this.editingTitle.set(true);
    }
  }

  saveRename(): void {
    const col = this.column();
    const title = this.newTitle().trim();
    if (col && title) {
      this.boardState.renameColumn(col.id, title);
    }
    this.editingTitle.set(false);
  }

  cancelRename(): void {
    this.editingTitle.set(false);
  }

  showAddCardForm(): void {
    this.showAddForm.set(true);
    this.newCardTitle.set('');
    this.newCardDetails.set('');
  }

  addCard(): void {
    const col = this.column();
    const title = this.newCardTitle().trim();
    const details = this.newCardDetails().trim();
    if (col && title) {
      this.boardState.addCard(col.id, title, details);
      this.showAddForm.set(false);
    }
  }

  cancelAddCard(): void {
    this.showAddForm.set(false);
  }

  getCards() {
    const col = this.column();
    return col ? this.boardState.getCardsForColumn(col.id) : [];
  }

  onDrop(event: CdkDragDrop<unknown>): void {
    const fromId = event.previousContainer.id;
    const toId = event.container.id;
    const cardId = event.item.data as string;
    if (!fromId || !toId || !cardId) return;
    if (event.previousContainer === event.container) {
      this.boardState.reorderCardInColumn(toId, event.previousIndex, event.currentIndex);
    } else {
      this.boardState.moveCard(cardId, fromId, toId);
    }
  }
}
