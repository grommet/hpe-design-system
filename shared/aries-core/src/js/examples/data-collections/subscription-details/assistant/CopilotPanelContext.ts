// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { createContext, useContext } from 'react';

type CopilotPanelContextValue = {
  raisedBackground?: string;
};

// Lets transcript content (bubbles, cards) pick up the panel's raised
// surface without each message needing to be told.
export const CopilotPanelContext = createContext<CopilotPanelContextValue>({
  raisedBackground: undefined,
});

export const useCopilotPanel = () => useContext(CopilotPanelContext);
