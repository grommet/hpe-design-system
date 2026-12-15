// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { useState } from 'react';
import PropTypes from 'prop-types';
import {
  Data,
  DataTable,
  Pagination,
  Box,
  Toolbar,
  DataSearch,
  DataSort,
  DataFilters,
  DataSummary,
  DataView,
  DataTableColumns,
  ResponsiveContext,
  DropButton,
  Menu,
  ToggleGroup,
} from 'grommet';
import { More } from '@hpe-design/icons-grommet';
import { useContext } from 'react';
import { useLoading } from '../../utils/skeleton';
import { Comfortable, Compact, Spacious } from '../../icons';
import devices from '../../mockData/devices.json';
import { dataProperties, dataViews, tableColumns, dataViz } from './config';

const options = tableColumns.map(column => ({
  property: column.property,
  label: column.header,
}));

const DensityControl = () => {
  const [density, setDensity] = useState('comfortable');
  return (
    <Menu
      icon={<Compact />}
      tip="Change density"
      kind="toolbar"
      items={[
        {
          label: 'Compact',
          icon: <Compact />,
          justify: 'start',
          active: density === 'compact',
          onClick: () => {
            document
              .querySelector('#devices-table')
              .classList.remove('comfortable');
            document
              .querySelector('#devices-table')
              .classList.remove('spacious');
            document.querySelector('#devices-table').classList.add('compact');
            setDensity('compact');
          },
        },
        {
          label: 'Comfortable',
          icon: <Comfortable />,
          justify: 'start',
          active: density === 'comfortable',
          onClick: () => {
            document
              .querySelector('#devices-table')
              .classList.remove('compact');
            document
              .querySelector('#devices-table')
              .classList.remove('spacious');
            document
              .querySelector('#devices-table')
              .classList.add('comfortable');
            setDensity('comfortable');
          },
        },
        {
          label: 'Spacious',
          icon: <Spacious />,
          justify: 'start',
          active: density === 'spacious',
          onClick: () => {
            document
              .querySelector('#devices-table')
              .classList.remove('compact');
            document
              .querySelector('#devices-table')
              .classList.remove('comfortable');
            document.querySelector('#devices-table').classList.add('spacious');
            setDensity('spacious');
          },
        },
      ]}
      dropProps={{ animate: 'select' }}
    />
  );
};

DensityControl.propTypes = {
  density: PropTypes.string,
  setDensity: PropTypes.func,
};
export const Devices = () => {
  const size = useContext(ResponsiveContext);
  const skeleton = useLoading(1000);
  return (
    <Data
      data={devices}
      views={
        !skeleton
          ? dataViews
          : undefined
      }
      properties={dataProperties}
      animation={!skeleton ? 'fadeIn' : undefined}
    >
      <Toolbar gap="medium" skeleton={skeleton}>
        <Toolbar>
          <DataSearch placeholder="Search" />
          <DataSort drop />
          <DataFilters layer />
        </Toolbar>
        {!['xsmall', 'small', 'medium'].includes(size) ? (
          <>
            <DataView />
            <Toolbar>
              <ToggleGroup
                options={dataViz}
                defaultValue="table"
              />
              <DataTableColumns drop options={options} />
              {/* add back when density tokens are added */}
              {/* <DensityControl /> */}
            </Toolbar>
          </>
        ) : undefined}
        {['xsmall', 'small', 'medium'].includes(size) ? (
          <DropButton
            kind="toolbar"
            icon={<More />}
            dropAlign={{ top: 'bottom', left: 'left' }}
            dropContent={
              <Box align="start" gap="xsmall" pad="xsmall">
                <DataView />
                <Toolbar>
                  <DataTableColumns drop options={options} />
                  {/* add back when density tokens are added */}
                  {/* <DensityControl /> */}
                </Toolbar>
              </Box>
            }
          />
        ) : undefined}
        <Box flex align="end">
          <Menu label="Actions" secondary />
        </Box>
      </Toolbar>
      <Box skeleton={skeleton}>
        <DataSummary margin={{ bottom: 'none', top: '3xsmall' }} />
      </Box>
      <Box overflow={{ horizontal: 'auto' }} skeleton={skeleton}>
        <DataTable
          aria-describedby="devices-table"
          columns={tableColumns}
          onSelect={() => {}}
          sortable
          verticalAlign={{ body: 'top' }}
          onClickRow="select"
          id="devices-table"
          primaryKey="serialNumber"
        />
      </Box>
      <Pagination
        summary
        stepOptions={!skeleton ? true : false}
        border="top"
        pad={{ vertical: '3xsmall' }}
        skeleton={skeleton}
      />
    </Data>
  );
};
