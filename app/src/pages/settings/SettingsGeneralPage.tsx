import { css } from "@emotion/react";
import { usePreloadedQuery } from "react-relay";
import { useLoaderData } from "react-router";
import invariant from "tiny-invariant";

import {
  Card,
  CopyField,
  CopyInput,
  Label,
  Text,
  View,
} from "@butterpaper/components";
import { CanManageRetentionPolicy, IsAdmin } from "@butterpaper/components/auth";
import { BASE_URL, VERSION } from "@butterpaper/config";
import type { settingsGeneralPageLoaderQuery } from "@butterpaper/pages/settings/__generated__/settingsGeneralPageLoaderQuery.graphql";
import { APIKeysCard } from "@butterpaper/pages/settings/APIKeysCard";
import { DBUsagePieChart } from "@butterpaper/pages/settings/DBUsagePieChart";
import { GlobalRetentionPolicyCard } from "@butterpaper/pages/settings/GlobalRetentionPolicyCard";
import type { settingsGeneralPageLoaderType } from "@butterpaper/pages/settings/settingsGeneralPageLoader";
import { settingsGeneralPageLoaderGQL } from "@butterpaper/pages/settings/settingsGeneralPageLoader";
import { UsersCard } from "@butterpaper/pages/settings/UsersCard";

const gridCSS = css`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--global-dimension-size-200);
  width: 100%;
`;

const fullWidthCSS = css`
  grid-column: 1 / -1;
`;

const formCSS = css`
  padding: var(--global-dimension-size-200);
`;

export function SettingsGeneralPage() {
  const loaderData = useLoaderData<settingsGeneralPageLoaderType>();
  invariant(loaderData, "loaderData is required");
  const data = usePreloadedQuery<settingsGeneralPageLoaderQuery>(
    settingsGeneralPageLoaderGQL,
    loaderData
  );
  return (
    <div css={gridCSS}>
      <Card title="Platform">
        <form css={formCSS}>
          <CopyField value={BASE_URL}>
            <Label>Hostname</Label>
            <CopyInput />
            <Text slot="description">Connect to ButterPaper over HTTP</Text>
          </CopyField>
          <CopyField value={VERSION}>
            <Label>Platform Version</Label>
            <CopyInput />
            <Text slot="description">The version of the ButterPaper Analytics Engine</Text>
          </CopyField>
        </form>
      </Card>
      <Card title="Database Usage">
        <View padding="size-200">
          <DBUsagePieChart query={data} />
        </View>
      </Card>
      <IsAdmin>
        <div css={fullWidthCSS}>
          <APIKeysCard />
        </div>
        <div css={fullWidthCSS}>
          <UsersCard />
        </div>
      </IsAdmin>
      <CanManageRetentionPolicy>
        <div css={fullWidthCSS}>
          <GlobalRetentionPolicyCard />
        </div>
      </CanManageRetentionPolicy>
    </div>
  );
}
