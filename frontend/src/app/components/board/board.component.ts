import { Component, inject, computed } from '@angular/core';
import { CdkDropListGroup } from '@angular/cdk/drag-drop';
import { BoardStateService } from '../../services/board-state.service';
import { ColumnComponent } from '../column/column.component';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CdkDropListGroup, ColumnComponent],
  templateUrl: './board.component.html',
  styleUrl: './board.component.scss',
})
export class BoardComponent {
  private readonly boardState = inject(BoardStateService);
  readonly board = this.boardState.board;
  readonly columnIds = computed(() => this.board().columns.map((c) => c.id));
}
