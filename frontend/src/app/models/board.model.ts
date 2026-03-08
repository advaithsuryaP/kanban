export interface Card {
  id: string;
  columnId: string;
  title: string;
  details: string;
}

export interface Column {
  id: string;
  title: string;
  cardIds: string[];
}

export interface Board {
  id: string;
  name: string;
  columns: Column[];
  cards: Card[];
}
