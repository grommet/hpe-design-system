// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import React, { useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Button, Grid, RadioButtonGroup } from 'grommet';
import { Add, Close, Undo } from '@hpe-design/icons-grommet';
import { NAMES, Stage, TokenName, background, toneOn } from './surfaceTones';

const MAX_DEPTH = 5;

// Containers are a flat list so that any one can be added to or removed
// without touching the others. `parent` is null for the root surface.
const INITIAL = [
  { id: 1, parent: null },
  { id: 2, parent: 1 },
  { id: 3, parent: 2 },
  { id: 4, parent: 3 },
  { id: 5, parent: 2 },
  { id: 6, parent: 1 },
];

const ROUNDS = ['xlarge', 'large', 'medium', 'small', 'small', 'small'];

const Surface = ({
  id,
  surface,
  depth,
  nodes,
  addButtons,
  onAdd,
  onRemove,
}) => {
  const children = nodes.filter(node => node.parent === id);
  const isRoot = depth === 0;
  const full = `background.surface.${NAMES[surface]}`;
  return (
    <Box
      background={background(surface)}
      elevation={isRoot && surface === 'floating' ? 'medium' : undefined}
      round={ROUNDS[depth]}
      pad="small"
      gap="small"
    >
      <Box direction="row" align="center" justify="between" gap="small">
        <TokenName
          surface={surface}
          prefix={isRoot}
          margin={{ left: 'xsmall' }}
        />
        <Box direction="row" gap="3xsmall" flex={false}>
          {depth < MAX_DEPTH && (
            <Button
              ref={node => {
                if (node) addButtons.current.set(id, node);
                else addButtons.current.delete(id);
              }}
              icon={<Add aria-hidden="true" />}
              a11yTitle={`Add a container inside ${full}`}
              size="small"
              onClick={() => onAdd(id)}
            />
          )}
          {!isRoot && (
            <Button
              icon={<Close aria-hidden="true" />}
              a11yTitle="Remove this container"
              size="small"
              onClick={() => onRemove(id)}
            />
          )}
        </Box>
      </Box>
      {children.length > 0 && (
        <Grid
          columns={{ count: 'fit', size: 'small' }}
          gap="small"
          align="start"
        >
          {children.map(child => (
            <Surface
              key={child.id}
              id={child.id}
              surface={toneOn(surface)}
              depth={depth + 1}
              nodes={nodes}
              addButtons={addButtons}
              onAdd={onAdd}
              onRemove={onRemove}
            />
          ))}
        </Grid>
      )}
    </Box>
  );
};

Surface.propTypes = {
  id: PropTypes.number.isRequired,
  surface: PropTypes.string.isRequired,
  depth: PropTypes.number.isRequired,
  nodes: PropTypes.arrayOf(PropTypes.shape({})).isRequired,
  addButtons: PropTypes.shape({ current: PropTypes.instanceOf(Map) })
    .isRequired,
  onAdd: PropTypes.func.isRequired,
  onRemove: PropTypes.func.isRequired,
};

export const NestingTonesBuilderExample = () => {
  const [root, setRoot] = useState('base');
  const [nodes, setNodes] = useState(INITIAL);
  const addButtons = useRef(new Map());

  const add = parent =>
    setNodes(current => [
      ...current,
      { id: Math.max(...current.map(node => node.id)) + 1, parent },
    ]);

  // A removed container takes everything inside it along with it. Focus
  // moves to the surface it was in, so that it is not lost with the button.
  const remove = id => {
    const { parent } = nodes.find(node => node.id === id);
    addButtons.current.get(parent)?.focus();
    setNodes(current => {
      const gone = new Set([id]);
      let size = 0;
      while (gone.size !== size) {
        size = gone.size;
        current.forEach(node => {
          if (gone.has(node.parent)) gone.add(node.id);
        });
      }
      return current.filter(node => !gone.has(node.id));
    });
  };

  return (
    <Stage gap="medium">
      <Box direction="row" justify="between" align="center" wrap gap="small">
        <RadioButtonGroup
          name="root-surface"
          direction="row"
          options={[
            { label: 'Page', value: 'base' },
            { label: 'Floating layer', value: 'floating' },
          ]}
          value={root}
          onChange={event => setRoot(event.target.value)}
        />
        <Button
          label="Reset"
          icon={<Undo aria-hidden="true" />}
          size="small"
          onClick={() => setNodes(INITIAL)}
        />
      </Box>
      <Surface
        id={1}
        surface={root}
        depth={0}
        nodes={nodes}
        addButtons={addButtons}
        onAdd={add}
        onRemove={remove}
      />
    </Stage>
  );
};
