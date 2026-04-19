import { Icon, Icons } from "@butterpaper/components/core/icon";

export const FieldDangerIcon = () => {
  return (
    <Icon
      color="danger"
      className="field__icon"
      svg={<Icons.CloseCircleOutline />}
    />
  );
};
