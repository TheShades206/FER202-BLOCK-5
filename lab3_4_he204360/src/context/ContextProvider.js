import React, { createContext, useContext } from 'react';
import useFavorites from '../hooks/useFavorites';

const StudentContext = createContext();

export function ContextProvider({ children }) {
  const favoriteState = useFavorites();

  return (
    <StudentContext.Provider value={favoriteState}>
      {children}
    </StudentContext.Provider>
  );
}

export function useStudentContext() {
  return useContext(StudentContext);
}
