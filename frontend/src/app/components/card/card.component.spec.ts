import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CardComponent } from './card.component';
import { BoardStateService } from '../../services/board-state.service';
import { Card } from '../../models/board.model';

describe('CardComponent', () => {
  let component: CardComponent;
  let fixture: ComponentFixture<CardComponent>;
  let boardState: BoardStateService;

  const mockCard: Card = {
    id: 'test-1',
    columnId: 'col-1',
    title: 'Test Card',
    details: 'Test details',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardComponent],
      providers: [BoardStateService],
    }).compileComponents();

    boardState = TestBed.inject(BoardStateService);
    fixture = TestBed.createComponent(CardComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('card', mockCard);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display card title and details', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Test Card');
    expect(el.textContent).toContain('Test details');
  });

  it('should call deleteCard on Delete button click', () => {
    const spy = vi.spyOn(boardState, 'deleteCard');
    const btn = fixture.nativeElement.querySelector('.card-delete') as HTMLButtonElement;
    btn.click();
    expect(spy).toHaveBeenCalledWith('test-1');
  });
});
