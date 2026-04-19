import strawberry

from butterpaper.server.api.mutations.annotation_config_mutations import AnnotationConfigMutationMixin
from butterpaper.server.api.mutations.api_key_mutations import ApiKeyMutationMixin
from butterpaper.server.api.mutations.chat_mutations import (
    ChatCompletionMutationMixin,
)
from butterpaper.server.api.mutations.dataset_label_mutations import DatasetLabelMutationMixin
from butterpaper.server.api.mutations.dataset_mutations import DatasetMutationMixin
from butterpaper.server.api.mutations.dataset_split_mutations import DatasetSplitMutationMixin
from butterpaper.server.api.mutations.document_annotations_mutations import (
    DocumentAnnotationMutationMixin,
)
from butterpaper.server.api.mutations.evaluator_mutations import EvaluatorMutationMixin
from butterpaper.server.api.mutations.experiment_mutations import ExperimentMutationMixin
from butterpaper.server.api.mutations.generative_model_custom_provider_mutations import (
    GenerativeModelCustomProviderMutationMixin,
)
from butterpaper.server.api.mutations.model_mutations import ModelMutationMixin
from butterpaper.server.api.mutations.project_mutations import ProjectMutationMixin
from butterpaper.server.api.mutations.project_session_annotations_mutations import (
    ProjectSessionAnnotationMutationMixin,
)
from butterpaper.server.api.mutations.project_trace_retention_policy_mutations import (
    ProjectTraceRetentionPolicyMutationMixin,
)
from butterpaper.server.api.mutations.prompt_label_mutations import PromptLabelMutationMixin
from butterpaper.server.api.mutations.prompt_mutations import PromptMutationMixin
from butterpaper.server.api.mutations.prompt_version_tag_mutations import PromptVersionTagMutationMixin
from butterpaper.server.api.mutations.secret_mutations import SecretMutationMixin
from butterpaper.server.api.mutations.span_annotations_mutations import SpanAnnotationMutationMixin
from butterpaper.server.api.mutations.trace_annotations_mutations import TraceAnnotationMutationMixin
from butterpaper.server.api.mutations.trace_mutations import TraceMutationMixin
from butterpaper.server.api.mutations.user_mutations import UserMutationMixin


@strawberry.type
class Mutation(
    AnnotationConfigMutationMixin,
    ApiKeyMutationMixin,
    ChatCompletionMutationMixin,
    DatasetLabelMutationMixin,
    DatasetMutationMixin,
    DatasetSplitMutationMixin,
    DocumentAnnotationMutationMixin,
    EvaluatorMutationMixin,
    ExperimentMutationMixin,
    GenerativeModelCustomProviderMutationMixin,
    ModelMutationMixin,
    ProjectMutationMixin,
    ProjectTraceRetentionPolicyMutationMixin,
    PromptMutationMixin,
    PromptVersionTagMutationMixin,
    PromptLabelMutationMixin,
    SecretMutationMixin,
    SpanAnnotationMutationMixin,
    ProjectSessionAnnotationMutationMixin,
    TraceAnnotationMutationMixin,
    TraceMutationMixin,
    UserMutationMixin,
):
    pass
