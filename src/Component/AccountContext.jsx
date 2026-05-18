import React, { createContext, useState, useContext } from 'react';

const AccountContext = createContext();

export const AccountProvider = ({ children }) => {
  const [accounts, setAccounts] = useState([]);

  const addAccount = (account) => setAccounts([account, ...accounts]);
  const updateAccount = (updatedAcc) => {
    setAccounts(accounts.map(acc => acc.id === updatedAcc.id ? updatedAcc : acc ));
  };
  const deleteAccount = (id) => setAccounts(accounts.filter(acc => acc.id !== id));

  return (
    <AccountContext.Provider value={{ accounts, addAccount, updateAccount, deleteAccount }}>
      {children}
    </AccountContext.Provider>
  );
};

export const useAccounts = () => useContext(AccountContext);