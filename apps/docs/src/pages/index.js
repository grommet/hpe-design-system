// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import { Box } from 'grommet';
import { Meta } from '../components';
import {
  Community,
  CreativeToolkit,
  Hero,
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

const Index = () => {
  return (
    <>
      <Meta title={title} description={pageDetails.seoDescription} />
      <AppHeader />
      <Hero />
      <Box>
        <WhatIs {...widthProps} />
        <CreativeToolkit {...widthProps} />
        <Quote />
        <Community {...widthProps} />
      </Box>
    </>
  );
};

export default Index;
