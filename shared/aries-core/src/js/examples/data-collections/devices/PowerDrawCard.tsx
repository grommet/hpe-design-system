// SPDX-FileCopyrightText: © Hewlett Packard Enterprise Development LP
// SPDX-License-Identifier: Apache-2.0
import { Box, DataChart, Text } from 'grommet';
import { TextEmphasis } from '../../../patterns/TextEmphasis';
import { MetricValue, SummaryCard } from '../../../patterns/data-collections';
import { power } from './data';

const series = 'dataVis-categorical-10';

// A single operating extreme (minimum or peak load) with the hour it
// occurred, shown as a nested container beneath the chart. The card is
// background-surface-tone-1, so the block takes background-surface-tone-2.
type LoadBlockProps = {
  hour: string;
  kw: number;
  label: string;
};

const LoadBlock = ({ hour, kw, label }: LoadBlockProps) => (
  <Box
    flex
    pad="small"
    round="small"
    background="background-surface-tone-2"
    gap="xsmall"
  >
    <Text size="small">{label}</Text>
    <Box gap="5xsmall">
      <TextEmphasis size="large">
        {kw} {power.unit}
      </TextEmphasis>
      <Text size="xsmall" color="text-weak">
        at {hour}
      </Text>
    </Box>
  </Box>
);

type PowerDrawCardProps = {
  detailed?: boolean;
};

export const PowerDrawCard = ({ detailed }: PowerDrawCardProps) => (
  <SummaryCard
    title="Power draw"
    subtitle="Last 24 hours · fleet average"
    detailed={detailed}
    detail={
      <Box gap="medium">
        {/* Y-axis labels are centred on the guides and overhang the chart by
            half a line, so this keeps them clear of the spacing above. */}
        <Box pad={{ top: 'xsmall' }}>
          <DataChart
            a11yTitle="Fleet power draw over the last 24 hours"
            data={power.hours}
            series={[
              { property: 'hour' },
              { property: 'kw', label: 'Power', suffix: ` ${power.unit}` },
            ]}
            chart={[
              {
                property: 'kw',
                type: 'area',
                color: series,
                opacity: 'weak',
                thickness: '5xsmall',
              },
              {
                property: 'kw',
                type: 'line',
                color: series,
                thickness: '5xsmall',
                round: true,
              },
            ]}
            axis={{
              x: { property: 'hour', granularity: 'coarse' },
              y: { property: 'kw', granularity: 'medium' },
            }}
            guide={{ y: { granularity: 'medium' } }}
            size={{ width: 'fill', height: 'xsmall' }}
          />
        </Box>
        <Box direction="row" gap="small">
          <LoadBlock label="Min. load" {...power.minimum} />
          <LoadBlock label="Peak load" {...power.peak} />
        </Box>
      </Box>
    }
  >
    <MetricValue value={power.average} unit={power.unit} trend={power.trend} />
  </SummaryCard>
);
