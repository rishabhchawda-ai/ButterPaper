import { useState } from "react";

import { Alert, Dialog, Modal } from "@butterpaper/components";
import {
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTitleExtra,
} from "@butterpaper/components/core/dialog";
import { NewDatasetSplitForm } from "@butterpaper/components/datasetSplit/NewDatasetSplitForm";
import { useDatasetSplitMutations } from "@butterpaper/components/datasetSplit/useDatasetSplitMutations";

type NewDatasetSplitDialogProps = {
  onCompleted?: () => void;
  exampleIds?: string[];
};

export function NewDatasetSplitDialog(props: NewDatasetSplitDialogProps) {
  const { onCompleted, exampleIds } = props;
  const [error, setError] = useState<string | null>(null);
  const { onSubmit, isCreatingDatasetSplit } = useDatasetSplitMutations({
    onCompleted,
    exampleIds,
    onError: setError,
  });

  return (
    <Modal size="S">
      <Dialog aria-label="Create dataset split">
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Dataset Split</DialogTitle>
            <DialogTitleExtra>
              <DialogCloseButton />
            </DialogTitleExtra>
          </DialogHeader>
          {error && <Alert variant="danger">{error}</Alert>}
          <NewDatasetSplitForm
            onSubmit={onSubmit}
            isSubmitting={isCreatingDatasetSplit}
          />
        </DialogContent>
      </Dialog>
    </Modal>
  );
}
