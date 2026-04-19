class ButterPaperException(Exception):
    pass


class ButterPaperContextLimitExceeded(ButterPaperException):
    pass


class ButterPaperTemplateMappingError(ButterPaperException):
    pass


class ButterPaperUnsupportedAudioFormat(ButterPaperException):
    pass


class ButterPaperUnsupportedImageFormat(ButterPaperException):
    pass
