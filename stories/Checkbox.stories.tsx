import type { Meta, StoryObj } from "@storybook/react";
import CheckBox from "./Checkbox";
const meta: Meta<typeof CheckBox> = {
  title: "Components/Checkbox",
  component: CheckBox,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof CheckBox>;
export const Unchecked: Story = {
  args: { label: "Unchecked Checkbox", checked: false },
};

export const Checked: Story = {
  args: { label: "Checked Checkbox", checked: true },
};

export const DisabledUnchecked: Story = {
  args: { label: "Disabled Unchecked", checked: false, disabled: true },
};

export const DisabledChecked: Story = {
  args: { label: "Disabled Checked", checked: true, disabled: true },
};
