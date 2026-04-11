"""Command-line interface for steve."""

from __future__ import annotations

import argparse

from steve import build_greeting


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Print a friendly greeting.")
    parser.add_argument("name", nargs="?", default="world", help="Name to greet")
    args = parser.parse_args(argv)
    print(build_greeting(args.name))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
