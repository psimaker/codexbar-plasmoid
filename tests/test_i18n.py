import pathlib
import subprocess
import tempfile
import unittest


REPOSITORY = pathlib.Path(__file__).resolve().parents[1]
POT = REPOSITORY / "po" / "codexbar.pot"
RU = REPOSITORY / "po" / "ru.po"


def run_command(*command, check=True):
    return subprocess.run(
        command,
        cwd=REPOSITORY,
        check=check,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )


def msgids_from_pot(path):
    result = run_command(
        "msgattrib",
        "--no-obsolete",
        "--no-wrap",
        str(path),
    )
    return {
        line[7:-1]
        for line in result.stdout.splitlines()
        if line.startswith("msgid ") and line != 'msgid ""'
    }


class LocalizationTests(unittest.TestCase):
    def setUp(self):
        for tool in ("msgattrib", "msgfmt", "msgunfmt", "xgettext"):
            if subprocess.run(
                ["sh", "-c", f"command -v {tool}"],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
            ).returncode != 0:
                self.skipTest(f"{tool} is not installed")

    def test_russian_catalog_compiles_without_fuzzy_or_untranslated_entries(self):
        with tempfile.TemporaryDirectory() as temporary:
            catalog = pathlib.Path(temporary) / "ru.mo"
            run_command(
                "msgfmt",
                "--check",
                "--check-format",
                "-o",
                str(catalog),
                str(RU),
            )
            self.assertTrue(catalog.read_bytes().startswith(b"\xde\x12\x04\x95"))

        fuzzy = run_command("msgattrib", "--only-fuzzy", str(RU)).stdout
        self.assertNotIn("\nmsgid ", fuzzy)
        untranslated = run_command("msgattrib", "--untranslated", str(RU)).stdout
        self.assertNotIn("\nmsgid ", untranslated)

    def test_pot_matches_current_qml_sources(self):
        with tempfile.TemporaryDirectory() as temporary:
            generated = pathlib.Path(temporary) / "codexbar.pot"
            run_command(
                "xgettext",
                "--language=JavaScript",
                "--from-code=UTF-8",
                "--add-comments=TRANSLATORS",
                "--keyword=i18n:1",
                "--keyword=i18np:1,2",
                "--keyword=i18nc:1c,2",
                "--keyword=i18ncp:1c,2,3",
                "--keyword=xi18n:1",
                "--keyword=xi18np:1,2",
                "--keyword=xi18nc:1c,2",
                "--keyword=xi18ncp:1c,2,3",
                "--no-wrap",
                "-o",
                str(generated),
                *map(str, sorted((REPOSITORY / "contents").glob("ui/*.qml"))),
                *map(str, sorted((REPOSITORY / "contents").glob("config/*.qml"))),
            )
            self.assertEqual(msgids_from_pot(POT), msgids_from_pot(generated))

    def test_key_russian_translations_are_present(self):
        with tempfile.TemporaryDirectory() as temporary:
            catalog = pathlib.Path(temporary) / "ru.mo"
            run_command("msgfmt", "-o", str(catalog), str(RU))
            source = run_command("msgunfmt", str(catalog)).stdout
        for text in (
            'msgstr "Сессия"',
            'msgstr "Сброс через %1"',
            'msgstr "По графику"',
            'msgstr "Продержится до сброса"',
            'msgstr "Темп: %1 · %2"',
            'msgstr "д"',
            'msgstr "ч"',
            'msgstr "м"',
            'msgstr "Провайдеры"',
            'msgstr "Настройки…"',
            'msgstr "Обновить"',
        ):
            self.assertIn(text, source)


if __name__ == "__main__":
    unittest.main()
