import { Injectable, signal, computed } from '@angular/core';
import { Board, Card, Column } from '../models/board.model';

function createDummyBoard(): Board {
  const col1 = 'col-1';
  const col2 = 'col-2';
  const col3 = 'col-3';
  const col4 = 'col-4';
  const col5 = 'col-5';
  const cards: Card[] = [
    { id: 'c1', columnId: col1, title: 'Setup project', details: 'Initialize repo and tooling' },
    { id: 'c2', columnId: col1, title: 'Design board UI', details: 'Wireframes for columns and cards' },
    { id: 'c3', columnId: col2, title: 'Implement drag and drop', details: 'CDK drag-drop integration' },
    { id: 'c4', columnId: col2, title: 'Add card form', details: 'Title and details inputs' },
    { id: 'c5', columnId: col3, title: 'Review API contract', details: 'Confirm endpoints with backend' },
    { id: 'c6', columnId: col4, title: 'E2E tests', details: 'Playwright scenarios' },
    { id: 'c7', columnId: col5, title: 'Launch MVP', details: 'Deploy and monitor' },
  ];
  const columns: Column[] = [
    { id: col1, title: 'To Do', cardIds: ['c1', 'c2'] },
    { id: col2, title: 'In Progress', cardIds: ['c3', 'c4'] },
    { id: col3, title: 'Review', cardIds: ['c5'] },
    { id: col4, title: 'Testing', cardIds: ['c6'] },
    { id: col5, title: 'Done', cardIds: ['c7'] },
  ];
  return {
    id: 'board-1',
    name: 'Kanban Board',
    columns,
    cards,
  };
}

@Injectable({ providedIn: 'root' })
export class BoardStateService {
  private readonly boardSignal = signal<Board>(createDummyBoard());

  readonly board = this.boardSignal.asReadonly();
  readonly columns = computed(() => this.boardSignal().columns);
  readonly cards = computed(() => this.boardSignal().cards);

  getBoard(): Board {
    return this.boardSignal();
  }

  getCardsForColumn(columnId: string): Card[] {
    const board = this.boardSignal();
    const column = board.columns.find((c) => c.id === columnId);
    if (!column) return [];
    return column.cardIds
      .map((id) => board.cards.find((c) => c.id === id))
      .filter((c): c is Card => c != null);
  }

  renameColumn(columnId: string, title: string): void {
    this.boardSignal.update((board) => ({
      ...board,
      columns: board.columns.map((c) =>
        c.id === columnId ? { ...c, title } : c
      ),
    }));
  }

  addCard(columnId: string, title: string, details: string): void {
    const id = `c-${Date.now()}`;
    const newCard: Card = { id, columnId, title, details };
    this.boardSignal.update((board) => {
      const column = board.columns.find((c) => c.id === columnId);
      if (!column) return board;
      return {
        ...board,
        cards: [...board.cards, newCard],
        columns: board.columns.map((c) =>
          c.id === columnId
            ? { ...c, cardIds: [...c.cardIds, id] }
            : c
        ),
      };
    });
  }

  deleteCard(cardId: string): void {
    this.boardSignal.update((board) => {
      const card = board.cards.find((c) => c.id === cardId);
      if (!card) return board;
      return {
        ...board,
        cards: board.cards.filter((c) => c.id !== cardId),
        columns: board.columns.map((c) =>
          c.id === card.columnId
            ? { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) }
            : c
        ),
      };
    });
  }

  moveCard(cardId: string, fromColumnId: string, toColumnId: string): void {
    if (fromColumnId === toColumnId) return;
    this.boardSignal.update((board) => {
      const card = board.cards.find((c) => c.id === cardId);
      if (!card) return board;
      return {
        ...board,
        cards: board.cards.map((c) =>
          c.id === cardId ? { ...c, columnId: toColumnId } : c
        ),
        columns: board.columns.map((c) => {
          if (c.id === fromColumnId)
            return { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) };
          if (c.id === toColumnId)
            return { ...c, cardIds: [...c.cardIds, cardId] };
          return c;
        }),
      };
    });
  }

  reorderCardInColumn(columnId: string, fromIndex: number, toIndex: number): void {
    if (fromIndex === toIndex) return;
    this.boardSignal.update((board) => {
      const column = board.columns.find((c) => c.id === columnId);
      if (!column || fromIndex < 0 || toIndex < 0 || fromIndex >= column.cardIds.length || toIndex >= column.cardIds.length)
        return board;
      const cardIds = [...column.cardIds];
      const [removed] = cardIds.splice(fromIndex, 1);
      cardIds.splice(toIndex, 0, removed);
      return {
        ...board,
        columns: board.columns.map((c) =>
          c.id === columnId ? { ...c, cardIds } : c
        ),
      };
    });
  }
}
