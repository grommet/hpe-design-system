// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import {
  createContext,
  type Dispatch,
  type SetStateAction,
} from 'react';

export type User = {
  firstName: string;
  lastName: string;
  email: string;
};

type UserContextValue = {
  user: Partial<User> | undefined;
  setUser: Dispatch<SetStateAction<User | undefined>>;
};

export const UserContext = createContext<UserContextValue>({
  user: {},
  setUser: () => {},
});