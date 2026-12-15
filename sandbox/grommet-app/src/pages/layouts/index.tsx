// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Link, Outlet, Route } from 'react-router-dom';
import { List, Page, PageContent, PageHeader } from 'grommet';
import { RoutedAnchor } from '../../components';
import {
  Collection,
  Dashboard,
  EmptyState,
  Form,
  NavigationalSidebar,
  OpsRampDetail,
  RecordDetail,
  DSCCSystemDetail,
  Results,
} from './kinds';

const layouts = [
  'Collection',
  'Dashboard',
  'Detail - COM',
  'Detail - DSCC System',
  'Detail - OpsRamp',
  'Empty state',
  'Form',
  'Results',
  'Home',
  'List',
  'Login',
  'Main',
  'Navigational sidebar',
  'NotFound',
  'Settings',
  'Splash',
  'Wizard',
];

const Layouts = () => {
  return <Outlet />;
};

const LayoutsIndex = () => {
  return (
    <Page pad={{ bottom: '3xlarge' }}>
      <PageContent>
        <PageHeader title="Layouts" />
        <List
          data={layouts}
          defaultItemProps={{ pad: { vertical: '5xsmall' } }}
        >
          {item => (
            <RoutedAnchor
              key={item}
              as={Link}
              to={`/layouts/${item
                .toLowerCase()
                .replaceAll(' - ', '-')
                .replaceAll(' ', '-')}`}
              label={item}
              alignSelf="start"
            />
          )}
        </List>
      </PageContent>
    </Page>
  );
};

const routes = [
  <Route key="layouts" index element={<LayoutsIndex />} />,
  <Route key="collection" path="collection" element={<Collection />} />,
  <Route key="detail-com" path="detail-com" element={<RecordDetail />} />,
  <Route
    key="detail-dscc-system"
    path="detail-dscc-system"
    element={<DSCCSystemDetail />}
  />,
  <Route key="dashboard" path="dashboard" element={<Dashboard />} />,
  <Route key="results" path="results" element={<Results />} />,
  <Route key="empty-state" path="empty-state" element={<EmptyState />} />,
  <Route key="form" path="/layouts/form" element={<Form />} />,
  <Route
    key="navigational-sidebar"
    path="navigational-sidebar"
    element={<NavigationalSidebar />}
  />,
  <Route
    key="detail-opsramp"
    path="detail-opsramp"
    element={<OpsRampDetail />}
  />,
];

export { Layouts, routes };
