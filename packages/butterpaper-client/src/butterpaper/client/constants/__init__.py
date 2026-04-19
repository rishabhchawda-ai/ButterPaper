import httpx

DEFAULT_TIMEOUT = httpx.Timeout(timeout=600.0, connect=5.0)
DEFAULT_MAX_RETRIES = 2
DEFAULT_CONNECTION_LIMITS = httpx.Limits(max_connections=1000, max_keepalive_connections=100)

ENV_OTEL_EXPORTER_OTLP_ENDPOINT = "OTEL_EXPORTER_OTLP_ENDPOINT"

# ButterPaper environment variables
ENV_ButterPaper_PORT = "ButterPaper_PORT"
ENV_ButterPaper_GRPC_PORT = "ButterPaper_GRPC_PORT"
ENV_ButterPaper_HOST = "ButterPaper_HOST"
ENV_ButterPaper_HOST_ROOT_PATH = "ButterPaper_HOST_ROOT_PATH"
ENV_ButterPaper_COLLECTOR_ENDPOINT = "ButterPaper_COLLECTOR_ENDPOINT"
ENV_ButterPaper_CLIENT_HEADERS = "ButterPaper_CLIENT_HEADERS"
ENV_ButterPaper_API_KEY = "ButterPaper_API_KEY"

HOST = "0.0.0.0"
PORT = 6006
