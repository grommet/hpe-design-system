// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';
// Main homepage for HPE Design System
import { Meta } from '../components';
import {
  Community,
  CreativeToolkit,
  Featured,
  Quote,
  WhatIs,
} from '../components/home';
import { AppHeader } from '../layouts/main';
import { getPageDetails } from '../utils';

const title = 'Home';
const pageDetails = getPageDetails(title);

// These make a box width limited to xxlarge but centered
// Used to center sections with max width
const widthProps = { margin: 'auto' };

const Index = () => (
  <>
    <Meta title={title} description={pageDetails.seoDescription} />
    <AppHeader />
    <Featured />
    <Box>
      <WhatIs {...widthProps} />
      <CreativeToolkit {...widthProps} />
      <Quote />
      <Community {...widthProps} />
    </Box>
  </>
);

export default Index;
