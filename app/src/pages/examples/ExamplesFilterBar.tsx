import { useParams } from "react-router";
import invariant from "tiny-invariant";

import { DebouncedSearch, Flex, View } from "@butterpaper/components";
import { useDatasetContext } from "@butterpaper/contexts/DatasetContext";
import { useNotifySuccess } from "@butterpaper/contexts/NotificationContext";
import { AddDatasetExampleButton } from "@butterpaper/pages/dataset/AddDatasetExampleButton";
import { useExamplesFilterContext } from "@butterpaper/pages/examples/ExamplesFilterContext";
import { ExamplesSplitsMenu } from "@butterpaper/pages/examples/ExamplesSplitsMenu";

export const ExamplesFilterBar = () => {
  const { setFilter, filter, selectedSplitIds, setSelectedSplitIds } =
    useExamplesFilterContext();
  const { datasetId } = useParams();
  invariant(datasetId, "datasetId is required");
  const refreshLatestVersion = useDatasetContext(
    (state) => state.refreshLatestVersion
  );
  const notifySuccess = useNotifySuccess();
  return (
    <View
      padding="size-100"
      // prevent the example table from eating the bottom of the filter bar
      // TODO: refactor the dataset page layout css to not have to do this
      minHeight={54}
      borderBottomWidth="thin"
      borderBottomColor="default"
    >
      <Flex
        width="100%"
        justifyContent="space-between"
        gap="size-100"
        alignItems="center"
        wrap="nowrap"
      >
        <DebouncedSearch
          defaultValue={filter}
          onChange={setFilter}
          placeholder="Search examples by input, output, or metadata"
          aria-label="Search examples"
        />
        <ExamplesSplitsMenu
          onSelectionChange={setSelectedSplitIds}
          selectedSplitIds={selectedSplitIds}
        />
        <AddDatasetExampleButton
          datasetId={datasetId}
          onAddExampleCompleted={() => {
            notifySuccess({
              title: "Example added",
              message:
                "The example has been added successfully and the version has been updated.",
            });
            refreshLatestVersion();
          }}
        />
      </Flex>
    </View>
  );
};
