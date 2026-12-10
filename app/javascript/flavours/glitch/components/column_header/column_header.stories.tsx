import PersonAddIcon from '@/material-icons/400-24px/person_add-fill.svg?react';
import MoreHorizIcon from '@/material-icons/400-24px/more_horiz.svg?react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import type { ColumnHeaderProps } from './index';
import { ColumnHeader, ColumnHeaderButton } from './index';

const meta = {
  title: 'Redesign/ColumnHeader',
  component: ColumnHeader,
  args: {
    title: 'Page title',
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    redesign: true,
  },
} satisfies Meta<ColumnHeaderProps>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithBackButton: Story = {
  args: {
    withBackButton: true,
  },
};

export const WithUnreadMarker: Story = {
  args: {
    withUnreadMarker: true,
  },
};

export const WithButtons: Story = {
  args: {
    withBackButton: true,
    withUnreadMarker: false,
    extraButtons: (
      <>
        <ColumnHeaderButton icon={MoreHorizIcon}>Options</ColumnHeaderButton>
        <ColumnHeaderButton
          showTextOnDesktop
          icon={PersonAddIcon}
          variant='solid'
          color='accent'
        >
          Follow
        </ColumnHeaderButton>
      </>
    ),
  },
};
