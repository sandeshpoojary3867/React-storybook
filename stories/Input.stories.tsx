import type { Meta, StoryObj } from "@storybook/react";
import Input, { InputProps } from "./Input";
const meta: Meta<InputProps> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    width: {
      control: { type: "number" },
      description: "Width of the input (in px)",
      table: { category: "Dimensions" },
    },
    height: {
      control: { type: "number" },
      description: "Height of the input (in px)",
      table: { category: "Dimensions" },
    },
    padding: {
      control: { type: "number" },
      description: "Padding of the input (in px)",
      table: { category: "Dimensions" },
    },
    placeholder: {
      control: { type: "text" },
      description: "Enter the placeholder",
    },
  },
};
export default meta;
type Story = StoryObj<InputProps>;
export const SmallInput: Story = {
  args: {
    width: 500,
    height: 20,
  },
};
export const MediumInput: Story = {
  args: {
    width: 700,
    height: 30,
  },
};
export const LargeInput: Story = {
  args: {
    width: 900,
    height: 40,
  },
};
