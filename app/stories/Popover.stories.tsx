import type { Meta, StoryFn } from "@storybook/react";

import type { DialogTriggerProps } from "@butterpaper/components";
import {
  Button,
  Dialog,
  DialogTrigger,
  Popover,
  PopoverArrow,
  View,
} from "@butterpaper/components";

const meta: Meta = {
  title: "Core/Overlays/Popover",
  component: Popover,
  parameters: {
    layout: "centered",
  },
};

export default meta;

const Template: StoryFn<DialogTriggerProps> = (args) => (
  <DialogTrigger>
    <Button>Settings</Button>
    <Popover {...args}>
      <PopoverArrow />
      <Dialog>
        <View padding="size-100">Dialog Content goes here</View>
      </Dialog>
    </Popover>
  </DialogTrigger>
);

export const Default = {
  render: Template,
};
