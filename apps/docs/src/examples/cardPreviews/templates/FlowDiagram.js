// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React from 'react';
import PropTypes from 'prop-types';
import { Box, Grid } from 'grommet';
import { LinkNext } from '@hpe-design/icons-grommet';
import { useInert } from '@shared/hooks';

const rotation = { right: 0, down: 90, up: -90 };

export const FlowNode = ({ highlight }) => (
  <Box
    background={highlight ? 'decorative-brand' : 'decorative-neutral'}
    pad="small"
    round="xsmall"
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
    />
  </Box>
);

FlowLine.propTypes = {
  corner: PropTypes.bool,
};

// Lays out a navigation diagram from rows of cells. Node columns share the
// remaining width; connector columns size to their content, and empty
// connector cells keep the gap between nodes.
export const FlowDiagram = ({ columns, rows }) => {
  const ref = useInert();

  return (
    <Box
      ref={ref}
      fill="horizontal"
      width={{ max: 'medium' }}
      pad={{ horizontal: 'medium' }}
    >
      <Grid
        columns={columns.map(column => (column === 'node' ? 'flex' : 'auto'))}
      >
        {rows.flatMap((row, rowIndex) =>
          row.map((cell, columnIndex) => (
            <Box key={`${rowIndex}-${columnIndex}`}>
              {cell ??
                (columns[columnIndex] === 'connector' && (
                  <Box pad={{ horizontal: 'small' }} />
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
