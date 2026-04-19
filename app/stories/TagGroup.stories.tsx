import type { Meta, StoryFn } from "@storybook/react";

import type { TagGroupProps } from "@butterpaper/components";
import { Label, Tag, TagGroup, TagList } from "@butterpaper/components";

const meta: Meta = {
  title: "Core/Forms/Tag Group",
  component: TagGroup,
  parameters: {
    controls: { expanded: true },
  },
  argTypes: {
    selectionMode: {
      options: ["none", "single", "multiple"],
      control: {
        type: "radio",
      },
    },
  },
};

export default meta;

const Template: StoryFn<TagGroupProps> = (args) => (
  <TagGroup {...args}>
    <Label>Categories</Label>
    <TagList>
      <Tag>News</Tag>
      <Tag>Travel</Tag>
      <Tag>Gaming</Tag>
      <Tag>Shopping</Tag>
    </TagList>
  </TagGroup>
);

export const Default = {
  render: Template,

  args: {
    selectionMode: "multiple",
  },
};
