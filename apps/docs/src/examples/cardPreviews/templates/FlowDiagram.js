// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import PropTypes from 'prop-types';
import { Box, Grid } from 'grommet';
import { LinkNext } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

const rotation = { right: 0, down: 90, up: -90 };

// The thumbnail keeps its height at every breakpoint, so the drawing inside it
// opts out of responsive spacing and keeps its proportions too.
export const FlowNode = ({ highlight }) => (
  <Box
    background={highlight ? 'decorative-brand' : 'decorative-neutral'}
    height="5xsmall"
    round="xsmall"
    responsive={false}
  />
);

FlowNode.propTypes = {
  highlight: PropTypes.bool,
};

export const FlowArrow = ({ direction = 'right' }) => (
  <Box
    align="center"
    justify="center"
    pad={{ horizontal: 'xxsmall', vertical: '3xsmall' }}
    responsive={false}
  >
    <LinkNext
      color="icon-weak"
      size="small"
      style={{ transform: `rotate(${rotation[direction]}deg)` }}
    />
  </Box>
);

FlowArrow.propTypes = {
  direction: PropTypes.oneOf(['right', 'down', 'up']),
};

// Draws the top half of a cell with its bottom edge as the line, so that
// lines in adjacent cells meet at the vertical center of a node.
export const FlowLine = ({ corner }) => (
  <Box fill>
    <Box
      height="50%"
      width={corner ? '50%' : '100%'}
      border={[
        { side: 'bottom', color: 'border-strong' },
        ...(corner ? [{ side: 'right', color: 'border-strong' }] : []),
      ]}
      pad={corner ? undefined : { horizontal: 'small' }}
      responsive={false}
    />
  </Box>
);

FlowLine.propTypes = {
  corner: PropTypes.bool,
};

// Lays out a navigation diagram from rows of cells. Node columns share the
// remaining width; connector columns size to their content, and empty
// connector cells keep the gap between nodes. The diagram is narrower with
// fewer node columns, so nodes keep a similar shape in every diagram.
export const FlowDiagram = ({ columns, rows }) => {
  const ref = useInert();
  const nodeColumns = columns.filter(column => column === 'node').length;

  return (
    <Box
      ref={ref}
      fill="horizontal"
      width={{ max: nodeColumns > 2 ? 'medium' : 'small' }}
      pad={{ horizontal: 'medium' }}
      responsive={false}
    >
      <Grid
        columns={columns.map(column => (column === 'node' ? 'flex' : 'auto'))}
      >
        {rows.flatMap((row, rowIndex) =>
          row.map((cell, columnIndex) => (
            <Box key={`${rowIndex}-${columnIndex}`} justify="center">
              {cell ??
                (columns[columnIndex] === 'connector' && (
                  <Box pad={{ horizontal: 'small' }} responsive={false} />
                ))}
            </Box>
          )),
        )}
      </Grid>
    </Box>
  );
};

FlowDiagram.propTypes = {
  columns: PropTypes.arrayOf(PropTypes.oneOf(['node', 'connector'])).isRequired,
  rows: PropTypes.arrayOf(PropTypes.arrayOf(PropTypes.node)).isRequired,
};
