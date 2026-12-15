// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Text } from 'grommet';
import type { ColumnConfig, View } from 'grommet';
import { Map, List, Table } from '@hpe-design/icons-grommet';

interface SustainabilityDatum {
  serialNumber: string;
  name?: string;
  type: string;
  make: string;
  country: string;
  state: string;
  city: string;
  model: string;
  totalEnergy: number;
}

interface DataProperty {
  label?: string;
  filter?: boolean;
}

interface DataProperties {
  serialNumber: DataProperty;
  name: DataProperty;
  type: DataProperty;
  make: DataProperty;
  country: DataProperty;
  state: DataProperty;
  city: DataProperty;
  model: DataProperty;
  totalEnergy: DataProperty;
}

const dataProperties: DataProperties = {
  serialNumber: { filter: false },
  name: { filter: false },
  type: { label: 'Type' },
  make: { label: 'Make' },
  country: { label: 'Country' },
  state: { label: 'State' },
  city: { label: 'City' },
  model: { label: 'Model' },
  totalEnergy: { label: 'Total energy' },
};

const dataViews: View[] = [
  {
    name: 'My devices',
    properties: {
      type: ['Compute'],
      make: ['HPE'],
    },
  },
  {
    name: 'My other devices',
    properties: {
      type: ['Compute'],
      make: ['HPE'],
    },
  },
];

const dataViz = [
  {
    icon: <Table a11yTitle="Map view" />,
    value: 'table',
  },
  {
    icon: <List a11yTitle="List view" />,
    value: 'list',
  },
  {
    icon: <Map a11yTitle="Map view" />,
    value: 'map',
  },
];

const tableColumns: ColumnConfig<SustainabilityDatum>[] = [
  {
    property: 'serialNumber',
    header: 'Serial number',
    primary: true,
  },
  {
    property: 'name',
    header: 'Name',
    render: (datum: SustainabilityDatum) => (datum.name ? datum.name : '--'),
  },
  {
    property: 'type',
    header: 'Type',
  },
  {
    property: 'make',
    header: 'Make',
  },
  {
    property: 'country',
    header: 'Country',
  },
  {
    property: 'state',
    header: 'State',
  },
  {
    property: 'city',
    header: 'City',
    render: (datum: SustainabilityDatum) => (
      <Text truncate="tip">{datum.city}</Text>
    ),
  },
  {
    property: 'model',
    header: 'Model',
    render: (datum: SustainabilityDatum) => (
      <Text truncate="tip">{datum.model}</Text>
    ),
    size: 'medium',
  },
  {
    property: 'totalEnergy',
    header: 'Total energy',
    units: 'kWh',
    align: 'end',
    render: (datum: SustainabilityDatum) => (
      <Text>{Intl.NumberFormat().format(datum.totalEnergy)}</Text>
    ),
  },
];

export {dataProperties, dataViews, dataViz, tableColumns };
