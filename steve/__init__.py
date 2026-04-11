"""steve package."""

__all__ = ["build_greeting"]


def build_greeting(name: str) -> str:
    """Return a deterministic greeting message."""
    normalized = name.strip() or "world"
    return f"Hello, {normalized}!"
