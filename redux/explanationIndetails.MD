📦 Step 2: Create the Store

📂 store.ts

What is this?
The store is where we keep all our app data (state).
We use configureStore from Redux Toolkit to set it up.

// store.ts
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});

// ✅ Export types for later use
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

✨ Explanation:

configureStore() creates a store for us.

We tell it to use the counterReducer to handle the counter part of our state.

Every action related to counter will go through this reducer.

We also export RootState and AppDispatch types so TypeScript knows what our store looks like.



---

📦 Step 3: Create a Slice

📂 counterSlice.ts

What is this?
A slice is like a small part of the store for one thing — in this case, a counter.
It contains:

The data (state)

The actions (things that can happen)

The reducer (how state changes)


// counterSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CounterState {
  value: number;
}

const initialState: CounterState = {
  value: 0,
};

export const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: (state) => {
      state.value += 1;
    },
    decrement: (state) => {
      state.value -= 1;
    },
    incrementByAmount: (state, action: PayloadAction<number>) => {
      state.value += action.payload;
    },
  },
});

export const { increment, decrement, incrementByAmount } = counterSlice.actions;
export default counterSlice.reducer;

✨ Explanation:

createSlice() makes it easy to create actions and reducers together.

initialState is where we set the starting value (0).

reducers is an object with 3 functions:

increment ➝ adds 1

decrement ➝ subtracts 1

incrementByAmount ➝ adds a specific number (e.g. 5 or 10)


PayloadAction<number> tells TypeScript this action carries a number.

We export:

actions (so components can dispatch them)

reducer (to plug into the store)




---

📦 Step 4: Provide the Store to React

📂 main.tsx

What is this?
We need to make the store available to our whole React app.

// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App';
import { store } from './store';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

✨ Explanation:

Provider is a special wrapper from React Redux.

It gives access to the store to every component inside your app.

Now any component can read and write to the store.



---

📦 Step 5: Build the Counter Component

📂 Counter.tsx

What is this?
The React component where we:

Display the counter value

Have buttons to increase and decrease the value


// Counter.tsx
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, incrementByAmount } from './counterSlice';
import type { RootState, AppDispatch } from './store';

function Counter() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => dispatch(increment())}> + </button>
      <button onClick={() => dispatch(decrement())}> - </button>
      <button onClick={() => dispatch(incrementByAmount(5))}> +5 </button>
    </div>
  );
}

export default Counter;

✨ Explanation:

useSelector reads data from the store.

We tell it that our store type is RootState.

We use it to get state.counter.value.


useDispatch sends actions to the store.

We type it with AppDispatch so TypeScript knows which actions exist.


When a button is clicked, it dispatches an action like increment().

The UI updates automatically because Redux notifies React when the state changes.