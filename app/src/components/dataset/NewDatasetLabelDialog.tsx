import {
  Alert,
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@butterpaper/components";
import type { UseDatasetLabelMutationsParams } from "@butterpaper/components/dataset/useDatasetLabelMutations";
import { useDatasetLabelMutations } from "@butterpaper/components/dataset/useDatasetLabelMutations";
import { NewLabelForm } from "@butterpaper/components/label";

type NewDatasetLabelDialogProps = UseDatasetLabelMutationsParams & {
  onCompleted: () => void;
};

export function NewDatasetLabelDialog(props: NewDatasetLabelDialogProps) {
  const { updateConnectionIds, datasetId, onCompleted } = props;
  const { addLabelMutation, isSubmitting, error } = useDatasetLabelMutations({
    updateConnectionIds,
    datasetId,
  });

  return (
    <Dialog>
      {({ close }) => (
        <DialogContent>
          <DialogHeader>
            <DialogTitle>New Dataset Label</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          {error ? (
            <Alert banner variant="danger">
              {error}
            </Alert>
          ) : null}
          <NewLabelForm
            onSubmit={(label) => {
              addLabelMutation(label, () => {
                onCompleted();
                close();
              });
            }}
            isSubmitting={isSubmitting}
          />
        </DialogContent>
      )}
    </Dialog>
  );
}
