class ButterPaperException(Exception):
    pass


class ButterPaperEvaluationNameIsMissing(ButterPaperException):
    pass


class ButterPaperMigrationError(ButterPaperException):
    pass
