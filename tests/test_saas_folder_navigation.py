import pathlib
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
INDEX = (ROOT / "index.html").read_text(encoding="utf-8")
SCRIPT = (ROOT / "navigation" / "saas-folder-navigation.js").read_text(encoding="utf-8")

class SaaSFolderNavigationTests(unittest.TestCase):
    def test_index_loads_supplemental_navigation(self):
        self.assertIn('<script src="./navigation/saas-folder-navigation.js" defer></script>', INDEX)

    def test_all_nested_saas_mvp_pages_are_linked(self):
        expected = [
            "ai_channel_adapter.html","ai_content_engine.html","ai_context_chunker.html",
            "ai_cost_estimator.html","ai_fact_verifier.html","ai_json_formatter.html",
            "ai_meeting_summarizer.html","ai_prompt_studio.html","ai_roi_calculator.html",
            "bd_cafe_bill_saas.html","case_study_builder.html","demo_proposal_builder.html",
            "lead_outreach_tracker.html","offer_page_builder.html","quote_invoice_tool.html",
            "scope_checklist_builder.html","seo_snippet_builder.html","social_hook_studio.html",
            "sovereign_ai_os.html","travel_budget_planner.html","index.html"
        ]
        for page in expected:
            with self.subTest(page=page):
                self.assertIn(page, SCRIPT)

    def test_every_repository_folder_has_a_direct_link(self):
        for folder in [".github","docs","navigation","saas","saas_mvp","scripts","tests"]:
            with self.subTest(folder=folder):
                self.assertIn('["' + folder + '"', SCRIPT)
        self.assertIn("DR-DK-SAAS-NEW/tree/main/", SCRIPT)

    def test_menu_uses_accessible_controls_and_safe_dom_apis(self):
        self.assertIn('aria-expanded', SCRIPT)
        self.assertIn("document.createElement", SCRIPT)
        self.assertIn('a.rel="noopener noreferrer"', SCRIPT)

if __name__ == "__main__":
    unittest.main()
