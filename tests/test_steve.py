import unittest

from steve import build_greeting
from steve.cli import main


class GreetingTests(unittest.TestCase):
    def test_build_greeting_with_name(self) -> None:
        self.assertEqual(build_greeting("Steve"), "Hello, Steve!")

    def test_build_greeting_fallback(self) -> None:
        self.assertEqual(build_greeting("   "), "Hello, world!")

    def test_cli_main_returns_success(self) -> None:
        rc = main(["Ada"])
        self.assertEqual(rc, 0)


if __name__ == "__main__":
    unittest.main()
