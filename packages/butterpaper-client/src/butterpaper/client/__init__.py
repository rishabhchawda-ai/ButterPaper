from importlib.metadata import version

from .client import AsyncClient, Client

__version__ = version("ButterPaper-client")

__all__ = [
    "Client",
    "AsyncClient",
]
