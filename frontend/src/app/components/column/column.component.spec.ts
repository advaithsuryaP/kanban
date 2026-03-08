import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColumnComponent } from './column.component';
import { BoardStateService } from '../../services/board-state.service';
import { Column } from '../../models/board.model';

describe('ColumnComponent', () => {
  let component: ColumnComponent;
  let fixture: ComponentFixture<ColumnComponent>;
  let boardState: BoardStateService;

  const mockColumn: Column = {
    id: 'col-1',
    title: 'To Do',
    cardIds: ['c1', 'c2'],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ColumnComponent],
      providers: [BoardStateService],
    }).compileComponents();

    boardState = TestBed.inject(BoardStateService);
    fixture = TestBed.createComponent(ColumnComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('column', mockColumn);
    fixture.componentRef.setInput('columnIds', ['col-1', 'col-2', 'col-3', 'col-4', 'col-5']);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display column title', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('To Do');
  });

  it('should show add card form when Add card clicked', () => {
    const btn = fixture.nativeElement.querySelector('.add-card-btn') as HTMLButtonElement;
    btn.click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.add-card-form')).toBeTruthy();
  });

  it('should rename column when editing title', () => {
    const spy = vi.spyOn(boardState, 'renameColumn');
    component.startRename();
    fixture.detectChanges();
    component.newTitle.set('New Name');
    component.saveRename();
    expect(spy).toHaveBeenCalledWith('col-1', 'New Name');
  });
});
