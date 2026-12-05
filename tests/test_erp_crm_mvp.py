import re
import subprocess
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

class ErpCrmMvpTests(unittest.TestCase):
    def read_page(self, name):
        return (ROOT / "saas_mvp" / name).read_text(encoding="utf-8")

    def check_inline_js(self, source):
        scripts = re.findall(r"<script>(.*?)</script>", source, re.S)
        self.assertTrue(scripts, "page must contain an application script")
        for script in scripts:
            with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8") as f:
                f.write(script)
                f.flush()
                result = subprocess.run(["node", "--check", f.name], capture_output=True, text=True)
                self.assertEqual(result.returncode, 0, result.stderr)

    def test_crm_features_and_safe_rendering(self):
        page = self.read_page("trtt_crm.html")
        for feature in ("contacts", "leads", "tasks", "audit", "exportCsv", "importFile", "localStorage"):
            self.assertIn(feature, page)
        self.assertNotIn(".innerHTML", page)
        self.check_inline_js(page)

    def test_erp_inventory_and_order_controls(self):
        page = self.read_page("trtt_erp.html")
        for feature in ("products", "movements", "orders", "addMovement", "recordSale", "recordPurchase", "export", "importFile"):
            self.assertIn(feature, page)
        self.assertIn("negative inventory is blocked", page)
        self.assertNotIn(".innerHTML", page)
        self.check_inline_js(page)

if __name__ == "__main__":
    unittest.main()
