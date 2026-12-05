import pathlib
import re
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
INDEX = (ROOT / "index.html").read_text(encoding="utf-8")
MENU = (ROOT / "navigation" / "showroom-category-menu.js").read_text(encoding="utf-8")

class ShowroomCategoryMenuTests(unittest.TestCase):
    def test_index_loads_category_menu_before_shared_navigation(self):
        menu = '<script src="./navigation/showroom-category-menu.js" defer></script>'
        shared = '<script src="./trtt-owned-navigation.js" defer></script>'
        self.assertIn(menu, INDEX)
        self.assertLess(INDEX.index(menu), INDEX.index(shared))

    def test_menu_discovers_all_existing_category_cards(self):
        self.assertIn('document.querySelectorAll(".tool-card")', MENU)
        self.assertIn('card.dataset.category', MENU)
        self.assertIn('card.querySelector(".launch-link")', MENU)

    def test_menu_links_all_saas_mvp_pages_and_folder_destinations(self):
        expected_pages = [
            "ai_channel_adapter.html", "ai_content_engine.html", "ai_context_chunker.html",
            "ai_cost_estimator.html", "ai_fact_verifier.html", "ai_json_formatter.html",
            "ai_meeting_summarizer.html", "ai_prompt_studio.html", "ai_roi_calculator.html",
            "bd_cafe_bill_saas.html", "case_study_builder.html", "demo_proposal_builder.html",
            "lead_outreach_tracker.html", "offer_page_builder.html", "quote_invoice_tool.html",
            "scope_checklist_builder.html", "seo_snippet_builder.html", "social_hook_studio.html",
            "sovereign_ai_os.html", "travel_budget_planner.html", "index.html"
        ]
        for page in expected_pages:
            with self.subTest(page=page):
                self.assertIn(page, MENU)
        for folder in [".github", "docs", "navigation", "saas", "saas_mvp", "scripts", "tests"]:
            with self.subTest(folder=folder):
                self.assertRegex(MENU, rf'path: "{re.escape(folder)}"')

    def test_menu_uses_safe_dom_text_and_external_folder_link_attributes(self):
        self.assertIn("textContent", MENU)
        self.assertIn('a.rel = "noopener noreferrer"', MENU)
        self.assertIn('a.target = "_blank"', MENU)
        self.assertIn("document.createElement", MENU)

if __name__ == "__main__":
    unittest.main()
