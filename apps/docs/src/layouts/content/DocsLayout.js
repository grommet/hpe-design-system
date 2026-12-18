// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import PropTypes from 'prop-types';
import {
  Box,
  PageContent,
  SkipLinkTarget,
} from 'grommet';
import {
  ContentSection,
  DocsPageHeader,
  InPageNavigation,
  RelatedContent,
  FeedbackSection,
  UpdateNotification,
} from '..';

export const DocsLayout = ({
  title,
  topic,
  render,
  headings,
  relatedContent,
  children,
  pageUpdateReady,
  showInPageNav,
  contentHistory,
}) => {
  return (
    /* row-reverse direction, tab through ToC first */
    <PageContent direction="row-reverse" gap="none">
      {showInPageNav && (
        <Box pad={{ left: 'xlarge' }}>
          <SkipLinkTarget id="toc" label="Table of Contents" />
          <InPageNavigation title={title} headings={headings} />
        </Box>
      )}
      <Box
        fill="horizontal"
        style={{ overflowWrap: 'break-word' }}
      >
        <SkipLinkTarget id="main" label="Main content" />
        <ContentSection pad={{ top: 'none' }}>
          <DocsPageHeader title={title} topic={topic} render={render} />
          {pageUpdateReady && contentHistory[title]?.update && (
            <UpdateNotification name={title} />
          )}
          {children}
        </ContentSection>
        {relatedContent?.length > 0 && (
          <RelatedContent relatedContent={relatedContent} title={title} />
        )}
        <FeedbackSection />
      </Box>
    </PageContent>
  );
};

DocsLayout.propTypes = {
  children: PropTypes.node,
  contentHistory: PropTypes.objectOf(PropTypes.object),
  headings: PropTypes.arrayOf(PropTypes.array),
  pageUpdateReady: PropTypes.bool,
  relatedContent: PropTypes.arrayOf(PropTypes.object),
  render: PropTypes.bool,
  showInPageNav: PropTypes.bool,
  title: PropTypes.string.isRequired,
  topic: PropTypes.string,
};
