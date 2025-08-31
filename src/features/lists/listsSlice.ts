
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface List {
  id: number;
  name: string;
  category: string;
  createdAt: string;
}

interface ListsState {
  data: List[];
}

const saved = localStorage.getItem('lists');
const initialState: ListsState = {
  data: saved ? JSON.parse(saved) as List[] : []
};

const persist = (lists: List[]) => localStorage.setItem('lists', JSON.stringify(lists));

const listsSlice = createSlice({
  name: 'lists',
  initialState,
  reducers: {
    addList: (state, action: PayloadAction<{name: string; category: string;}>) => {
      const newList: List = { id: Date.now(), name: action.payload.name, category: action.payload.category, createdAt: new Date().toISOString() };
      state.data.push(newList);
      persist(state.data);
    },
    deleteList: (state, action: PayloadAction<number>) => {
      state.data = state.data.filter(l => l.id !== action.payload);
      persist(state.data);
    }
  }
});

export const { addList, deleteList } = listsSlice.actions;
export default listsSlice.reducer;
