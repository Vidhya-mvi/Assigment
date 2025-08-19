import { InputField } from "./InputField";

export default {
  title: "Components/InputField",
  component: InputField,
};

export const Default = {
  args: {
    label: "Name",
    placeholder: "Enter your name",
    helperText: "This is a helper text",
  },
};

export const Error = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    invalid: true,
    errorMessage: "Invalid email address",
  },
};

export const Disabled = {
  args: {
    label: "Disabled Field",
    placeholder: "Can't type here",
    disabled: true,
  },
};

export const Variants = {
  render: () => (
    <div className="flex flex-col gap-4 w-80">
      <InputField label="Filled" variant="filled" placeholder="Type here" />
      <InputField label="Outlined" variant="outlined" placeholder="Type here" />
      <InputField label="Ghost" variant="ghost" placeholder="Type here" />
    </div>
  ),
};

export const Loading = {
  args: {
    label: "Loading Field",
    placeholder: "Fetching...",
    loading: true,
  },
};

export const Clearable = {
  args: {
    label: "Search",
    placeholder: "Type something...",
    clearable: true,
    value: "Hello",
  },
};

export const PasswordToggle = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
  },
};


