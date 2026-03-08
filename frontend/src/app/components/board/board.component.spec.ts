import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BoardComponent } from './board.component';
import { BoardStateService } from '../../services/board-state.service';

describe('BoardComponent', () => {
  let component: BoardComponent;
  let fixture: ComponentFixture<BoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardComponent],
      providers: [BoardStateService],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display board name', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('Kanban Board');
  });

  it('should render 5 columns', () => {
    const columns = fixture.nativeElement.querySelectorAll('app-column');
    expect(columns.length).toBe(5);
  });
});
