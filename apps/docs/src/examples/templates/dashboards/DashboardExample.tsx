// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useContext, useMemo, useState } from 'react';
import { Box, Button, Text, Page, PageContent, Main } from 'grommet';
import { GlobalHeader, UserContext } from '../global-header';
import type { User } from '../global-header/components/UserContext';
import { DashboardGrid, DashboardFooter, Greeting } from '.';

const defaultUser = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@hpe.com',
};

// This is for demo purposes only. Replace in production with app
// specific content.
const DemoPageContent = () => {
  const { setUser } = useContext(UserContext);
  return (
    <Box align="center" gap="xsmall">
      <Text>This button is for demo purposes only.</Text>
      <Button label="Sign In" primary onClick={() => setUser(defaultUser)} />
    </Box>
  );
};

export const DashboardExample = () => {
  const [user, setUser] = useState<User | undefined>(defaultUser);

  const contextValue = useMemo(
    () => ({
      user,
      setUser,
    }),
    [user],
  );

  return (
    <UserContext.Provider value={contextValue}>
      <GlobalHeader />
      <Main>
        <Page background="background-back">
          <Box overflow="auto">
            <PageContent>
              <Box flex={false}>
                {user ? (
                  <Box gap="xlarge">
                    <Greeting />
                    <DashboardGrid />
                  </Box>
                ) : (
                  <DemoPageContent />
                )}
              </Box>
              {user && <DashboardFooter />}
            </PageContent>
          </Box>
        </Page>
      </Main>
    </UserContext.Provider>
  );
};
