
import { configureStore } from '@reduxjs/toolkit'
import { GetUser } from './app/utils/TodoSlice'



export const store = configureStore({
  reducer: {
    [GetUser.reducerPath]: GetUser.reducer, 
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(GetUser.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
