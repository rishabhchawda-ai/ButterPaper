import warnings
from typing import Any

import httpx

from butterpaper.config import get_env_client_headers

ButterPaper_SERVER_VERSION_HEADER = "x-ButterPaper-server-version"


class VersionedClient(httpx.Client):
    """
    A httpx.Client wrapper that warns if there is a server/client version mismatch.
    """

    def __init__(self, *args: Any, **kwargs: Any):
        from butterpaper.version import __version__ as ButterPaper_version

        super().__init__(*args, **kwargs)

        # Preserve headers set via instantiation, since
        # they were explicitly entered by the user.
        for k, v in get_env_client_headers().items():
            if k not in self.headers:
                self.headers[k] = v

        self._client_ButterPaper_version = ButterPaper_version
        self._warned_on_minor_version_mismatch = False

    def __del__(self) -> None:
        try:
            self.close()
        except BaseException:
            pass

    def _check_version(self, response: httpx.Response) -> None:
        server_version = response.headers.get(ButterPaper_SERVER_VERSION_HEADER)

        if server_version is None:
            warnings.warn(
                "The ButterPaper Analytics Engine has an unknown version and may have compatibility issues."
            )
            return

        try:
            client_major, client_minor, client_patch = map(
                int, self._client_ButterPaper_version.split(".")
            )
            server_major, server_minor, server_patch = map(int, server_version.split("."))
            if abs(server_major - client_major) >= 1:
                warnings.warn(
                    f"⚠️⚠️ The ButterPaper Analytics Engine ({server_version}) and client "
                    f"({self._client_ButterPaper_version}) versions are severely mismatched. Upgrade "
                    " either the client or server to ensure API compatibility ⚠️⚠️"
                )
            elif (
                abs(server_minor - client_minor) >= 1 and not self._warned_on_minor_version_mismatch
            ):
                self._warned_on_minor_version_mismatch = True
                warnings.warn(
                    f"The ButterPaper Analytics Engine ({server_version}) and client "
                    f"({self._client_ButterPaper_version}) versions are mismatched and may have "
                    "compatibility issues."
                )
        except ValueError:
            # if either the client or server version includes a suffix e.g. "rc1", check for an
            # exact version match of the version string
            if self._client_ButterPaper_version != server_version:
                warnings.warn(
                    f"The ButterPaper Analytics Engine ({server_version}) and client "
                    f"({self._client_ButterPaper_version}) versions are mismatched and may have "
                    "compatibility issues."
                )

    def request(self, *args: Any, **kwargs: Any) -> httpx.Response:
        response = super().request(*args, **kwargs)
        self._check_version(response)
        return response


class VersionedAsyncClient(httpx.AsyncClient):
    """
    A httpx.Client wrapper that warns if there is a server/client version mismatch.
    """

    def __init__(self, *args: Any, **kwargs: Any):
        from butterpaper.version import __version__ as ButterPaper_version

        super().__init__(*args, **kwargs)

        # Preserve headers set via instantiation, since
        # they were explicitly entered by the user.
        for k, v in get_env_client_headers().items():
            if k not in self.headers:
                self.headers[k] = v

        self._client_ButterPaper_version = ButterPaper_version
        self._warned_on_minor_version_mismatch = False

    def _check_version(self, response: httpx.Response) -> None:
        server_version = response.headers.get(ButterPaper_SERVER_VERSION_HEADER)

        if server_version is None:
            return

        try:
            client_major, client_minor, client_patch = map(
                int, self._client_ButterPaper_version.split(".")
            )
            server_major, server_minor, server_patch = map(int, server_version.split("."))
            if abs(server_major - client_major) >= 1:
                warnings.warn(
                    f"⚠️⚠️ The ButterPaper Analytics Engine ({server_version}) and client "
                    f"({self._client_ButterPaper_version}) versions are severely mismatched. Upgrade "
                    " either the client or server to ensure API compatibility ⚠️⚠️"
                )
            elif (
                abs(server_minor - client_minor) >= 1 and not self._warned_on_minor_version_mismatch
            ):
                self._warned_on_minor_version_mismatch = True
                warnings.warn(
                    f"The ButterPaper Analytics Engine ({server_version}) and client "
                    f"({self._client_ButterPaper_version}) versions are mismatched and may have "
                    "compatibility issues."
                )
        except ValueError:
            # if the version includes a suffix e.g. "rc1", check for an exact version match
            if self._client_ButterPaper_version != server_version:
                warnings.warn(
                    f"The ButterPaper Analytics Engine ({server_version}) and client "
                    f"({self._client_ButterPaper_version}) versions are mismatched and may have "
                    "compatibility issues."
                )

    async def request(self, *args: Any, **kwargs: Any) -> httpx.Response:
        response = await super().request(*args, **kwargs)
        self._check_version(response)
        return response
