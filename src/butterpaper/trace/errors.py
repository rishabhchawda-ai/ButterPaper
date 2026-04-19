from butterpaper.exceptions import ButterPaperException


class InvalidParquetMetadataError(ButterPaperException):
    pass


class IncompatibleLibraryVersionError(ButterPaperException):
    pass
