import strawberry

from butterpaper.server.api.types.Dataset import Dataset


@strawberry.type
class CreateDatasetPayload:
    dataset: Dataset
