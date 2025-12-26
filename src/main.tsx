import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
//מייבאים את ה-Provider מתוך ספריית react-redux.
import { Provider } from 'react-redux';
//מייבאים את ה-Store שהגדרנו מראש.
import store from './store/store.ts';

//עוטפים את האפליקציה שלנו ברכיב ה-Provider ומעבירים לו את ה-Store כ-prop.    

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
