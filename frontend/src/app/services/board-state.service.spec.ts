import { TestBed } from '@angular/core/testing';
import { BoardStateService } from './board-state.service';

describe('BoardStateService', () => {
  let service: BoardStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BoardStateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should have initial board with 5 columns', () => {
    const board = service.getBoard();
    expect(board.columns.length).toBe(5);
  });

  it('should have initial cards', () => {
    const board = service.getBoard();
    expect(board.cards.length).toBeGreaterThan(0);
  });

  it('should rename column', () => {
    const col = service.getBoard().columns[0];
    service.renameColumn(col.id, 'New Title');
    expect(service.getBoard().columns[0].title).toBe('New Title');
  });

  it('should add card to column', () => {
    const col = service.getBoard().columns[0];
    const initialCount = service.getCardsForColumn(col.id).length;
    service.addCard(col.id, 'New Card', 'Details');
    expect(service.getCardsForColumn(col.id).length).toBe(initialCount + 1);
    const added = service.getCardsForColumn(col.id).find((c) => c.title === 'New Card');
    expect(added).toBeDefined();
    expect(added?.details).toBe('Details');
  });

  it('should delete card', () => {
    const col = service.getBoard().columns[0];
    const cards = service.getCardsForColumn(col.id);
    const cardId = cards[0]?.id;
    expect(cardId).toBeDefined();
    const initialCount = cards.length;
    service.deleteCard(cardId as string);
    expect(service.getCardsForColumn(col.id).length).toBe(initialCount - 1);
  });

  it('should move card between columns', () => {
    const [fromCol, toCol] = service.getBoard().columns;
    const cardsInFrom = service.getCardsForColumn(fromCol.id);
    const cardId = cardsInFrom[0]?.id;
    expect(cardId).toBeDefined();
    const countToBefore = service.getCardsForColumn(toCol.id).length;
    service.moveCard(cardId as string, fromCol.id, toCol.id);
    expect(service.getCardsForColumn(fromCol.id).find((c) => c.id === cardId)).toBeUndefined();
    expect(service.getCardsForColumn(toCol.id).find((c) => c.id === cardId)).toBeDefined();
    expect(service.getCardsForColumn(toCol.id).length).toBe(countToBefore + 1);
  });

  it('should no-op when moving card to same column', () => {
    const col = service.getBoard().columns[0];
    const cards = service.getCardsForColumn(col.id);
    const cardId = cards[0]?.id;
    const countBefore = cards.length;
    service.moveCard(cardId as string, col.id, col.id);
    expect(service.getCardsForColumn(col.id).length).toBe(countBefore);
  });

  it('should reorder card within same column', () => {
    const col = service.getBoard().columns[0];
    const cardsBefore = service.getCardsForColumn(col.id);
    const firstId = cardsBefore[0]?.id;
    const secondId = cardsBefore[1]?.id;
    expect(firstId).toBe('c1');
    expect(secondId).toBe('c2');
    service.reorderCardInColumn(col.id, 0, 1);
    const cardsAfter = service.getCardsForColumn(col.id);
    expect(cardsAfter[0]?.id).toBe('c2');
    expect(cardsAfter[1]?.id).toBe('c1');
  });
});
