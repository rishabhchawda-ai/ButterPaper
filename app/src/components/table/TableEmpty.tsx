import { Text } from "@butterpaper/components";

import { TableEmptyWrap } from "./TableEmptyWrap";

export function TableEmpty(props: { message?: string }) {
  const { message = "No Data" } = props;
  return (
    <TableEmptyWrap>
      <Text>{message}</Text>
    </TableEmptyWrap>
  );
}
