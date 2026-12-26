"""Real browser integration test for Universal CSV Course Importer.

Loads the real repo scripts inside headless Google Chrome via Playwright with
genuine top-level `const` lexical globals (NOT attached to `window`) — the exact
condition that caused PR #31's silent mount failure.

Run with: python3 tests/courses/csv-importer-browser.py
"""
import functools
import http.server
import json
import os
import pathlib
import tempfile
import threading
import time
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parents[2]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server, port


def run_tests():
    server, port = start_server()
    base_url = f"http://127.0.0.1:{port}"

    # Real HTML harness loading the EXACT repo CSS and JS files, with top-level
    # `const` declarations matching js/account.js, data/subjects/index.js,
    # data/schedule.js, js/courses/registry.js, and js/app.js.
    harness_html = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <link rel="stylesheet" href="{base_url}/css/base.css">
  <link rel="stylesheet" href="{base_url}/css/student.css">
  <link rel="stylesheet" href="{base_url}/css/course.css">
</head>
<body>
  <main id="main"></main>
  <dialog id="dlg"></dialog>
  <div id="toast" role="status"></div>

  <script>
    // Authentic top-level lexical `const` bindings (NOT properties on window!)
    const $ = s => document.querySelector(s);
    const esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
    const tag = c => '<span class="tag">' + esc(c) + '</span>';
    const head = (t, s) => '<h1>' + esc(t) + '</h1><p>' + esc(s) + '</p>';
    const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
    function ask(html, label, fn) {{
      const d = $('#dlg');
      d.innerHTML = html + '<div class="row"><button data-x>Cancel</button><button class="cta" data-ok>' + label + '</button></div>';
      d.querySelector('[data-x]').onclick = () => d.close();
      d.querySelector('[data-ok]').onclick = () => {{ if (fn(d) !== false) d.close(); }};
      d.showModal();
    }}
    const _draftStore = {{}};
    const _publishedStore = {{}};
    const _mockClient = {{
      from(table) {{
        return {{
          select() {{ return this; }},
          eq(col, val) {{
            this._eqVal = val;
            return this;
          }},
          async maybeSingle() {{
            if (table === 'curriculum_drafts') {{
              const row = _draftStore[this._eqVal] || null;
              return {{ data: row, error: null }};
            }}
            if (table === 'curriculum_published') {{
              const row = _publishedStore[this._eqVal] || null;
              return {{ data: row, error: null }};
            }}
            return {{ data: null, error: null }};
          }}
        }};
      }},
      async rpc(name, params) {{
        if (name === 'curriculum_save_draft') {{
          if (!account.isOwner) return {{ data: null, error: {{ message: 'Owner access required', code: '42501' }} }};
          const subj = params.p_subject;
          const prev = _draftStore[subj];
          const rev = (prev ? prev.revision : 0) + 1;
          _draftStore[subj] = {{ payload: JSON.parse(JSON.stringify(params.p_payload)), revision: rev }};
          return {{ data: rev, error: null }};
        }}
        if (name === 'curriculum_publish') {{
          if (!account.isOwner) return {{ data: null, error: {{ message: 'Owner access required', code: '42501' }} }};
          const subj = params.p_subject;
          const d = _draftStore[subj];
          if (!d) return {{ data: null, error: {{ message: 'No draft' }} }};
          const ver = (_publishedStore[subj]?.version || 0) + 1;
          _publishedStore[subj] = {{
            payload: JSON.parse(JSON.stringify(d.payload)),
            version: ver,
            published_at: new Date().toISOString()
          }};
          return {{ data: {{ subject: subj, version: ver, published_at: _publishedStore[subj].published_at }}, error: null }};
        }}
        return {{ data: null, error: {{ message: 'Unknown RPC: ' + name }} }};
      }}
    }};
    const account = {{ isOwner: true, client: _mockClient, roster: async () => [] }};
    const safeUrl = u => u;
    const mapObj = x => (x && typeof x === 'object' ? x : {{}});
  </script>
  <script src="{base_url}/data/schedule.js"></script>
  <script src="{base_url}/data/subjects/index.js"></script>
  <script src="{base_url}/data/courses/registry.js"></script>
  <script src="{base_url}/js/courses/registry.js"></script>
  <script src="{base_url}/data/courses/CN.js"></script>
  <script src="{base_url}/data/courses/DB.js"></script>
  <script src="{base_url}/data/courses/SE.js"></script>
  <script src="{base_url}/data/courses/ML.js"></script>
  <script src="{base_url}/data/courses/BS.js"></script>
  <script src="{base_url}/data/courses/ERP.js"></script>
  <script src="{base_url}/data/courses/CO.js"></script>
  <script src="{base_url}/js/courses/media.js"></script>
  <script src="{base_url}/js/creator/console.js"></script>
  <script src="{base_url}/js/creator/csv-importer.js"></script>
</body>
</html>"""

    with tempfile.TemporaryDirectory() as tmpdir:
        harness_path = pathlib.Path(tmpdir) / "harness.html"
        harness_path.write_text(harness_html, encoding="utf-8")

        valid_csv = (
            "lesson_number,lesson_title,learning_objective,video_url,start_time,end_time\n"
            '1.1,Fundamentals of Learning,"Understand learning, experience, and performance.",https://youtu.be/2oGsCHlfBUg,00:01:43,00:11:36\n'
            "1.2,Learning Paradigms,Differentiate supervised and unsupervised learning.,https://youtu.be/2oGsCHlfBUg,00:11:36,00:18:41\n"
            "1.6,Hypothesis Learning and Generalization,Understand concept learning and inductive bias.,https://youtu.be/2oGsCHlfBUg,01:42:53,01:51:05\n"
            "1.6,Hypothesis Learning and Generalization,Understand concept learning and inductive bias.,https://www.youtube.com/watch?v=dQw4w9WgXcQ,03:14:20,03:19:38\n"
        )
        valid_csv_path = pathlib.Path(tmpdir) / "ml-sample.csv"
        valid_csv_path.write_text(valid_csv, encoding="utf-8")

        invalid_csv_path = pathlib.Path(tmpdir) / "bad.csv"
        invalid_csv_path.write_text(
            "lesson_number,lesson_title,learning_objective,video_url,start_time,end_time\n"
            "9.1,Invalid Chapter,Obj,https://youtu.be/2oGsCHlfBUg,00:10:00,00:05:00\n",
            encoding="utf-8",
        )

        bad_ext_path = pathlib.Path(tmpdir) / "notes.png"
        bad_ext_path.write_bytes(b"\x89PNG\r\n\x1a\n")

        with sync_playwright() as p:
            browser = p.chromium.launch(
                executable_path="/usr/bin/google-chrome",
                headless=True,
                args=["--no-sandbox", "--disable-setuid-sandbox"],
            )
            context = browser.new_context(
                accept_downloads=True,
                viewport={"width": 1280, "height": 900},
            )
            page = context.new_page()
            console_errors = []
            page.on("pageerror", lambda err: console_errors.append(str(err)))
            page.goto(harness_path.as_uri(), wait_until="networkidle")

            # 1. Verify lexical globals are genuinely NOT on window (regression check!)
            scope_check = page.evaluate("""() => ({
                windowAccount: typeof window.account,
                windowTHEORY: typeof window.THEORY,
                windowS: typeof window.S,
                windowCourseView: typeof window.courseView,
                windowLoadedCourses: typeof window.loadedCourses,
                lexicalAccount: typeof account,
                lexicalTHEORY: typeof THEORY,
                lexicalIsOwner: account.isOwner
            })""")
            assert scope_check["windowAccount"] == "undefined", scope_check
            assert scope_check["windowTHEORY"] == "undefined", scope_check
            assert scope_check["windowS"] == "undefined", scope_check
            assert scope_check["windowCourseView"] == "undefined", scope_check
            assert scope_check["windowLoadedCourses"] == "undefined", scope_check
            assert scope_check["lexicalAccount"] == "object", scope_check
            assert scope_check["lexicalIsOwner"] is True, scope_check

            # 2. Render & mount Creator Console Import CSV tab
            page.evaluate("""() => {
                document.querySelector('#main').innerHTML = renderConsole('import', 'ML');
                mountConsole('import', 'ML');
            }""")
            assert page.locator("#csv-importer").is_visible()
            assert page.locator("#csv-browse-btn").is_visible()
            assert page.locator("#csv-browse-btn").inner_text().strip() == "Browse Files"
            assert page.evaluate("() => document.querySelector('#csv-importer').dataset.csvMounted") == "1"
            # Verify subject options populated from lexical THEORY & S
            opt_count = page.locator("#csv-subject option").count()
            assert opt_count == 7, f"Expected 7 subjects, got {opt_count}"
            assert "Machine Learning" in page.locator("#csv-subject option[value='ML']").inner_text()
            assert "Machine Learning (" in page.locator("#csv-subject-info").inner_text()

            # 3. Verify Download CSV Template works in real browser
            with page.expect_download() as dl_info:
                page.locator("#csv-download-template").click()
            dl = dl_info.value
            assert dl.suggested_filename == "course-import-template.csv"
            dl_text = pathlib.Path(dl.path()).read_text(encoding="utf-8")
            assert dl_text.startswith("lesson_number,lesson_title,learning_objective,video_url,start_time,end_time")

            # 4. Native file picker via Browse Files / file input (valid multi-clip ML CSV)
            page.locator("#csv-file-input").set_input_files(str(valid_csv_path))
            page.wait_for_function("() => document.querySelector('#csv-drop-title').textContent.includes('ml-sample.csv')")
            page.wait_for_function("() => !document.querySelector('#csv-import-btn').disabled")
            assert "ml-sample.csv" in page.locator("#csv-drop-title").inner_text()
            preview_text = page.locator("#csv-preview").inner_text()
            assert "Rows: 4" in preview_text, preview_text
            assert "Lessons: 3" in preview_text, preview_text  # 1.6 grouped into 1 lesson!
            assert "2 clips" in preview_text, preview_text
            assert "Ready to import" in page.locator("#csv-status").inner_text()

            # 5. Commit Import to Draft (confirm dialog -> Supabase RPC)
            page.locator("#csv-import-btn").click()
            page.locator("#dlg [data-ok]").click()
            page.wait_for_function("() => document.querySelector('#csv-status').textContent.includes('Imported to ML draft')")
            assert "Open in Course Studio to review & publish" in page.locator("#csv-result").inner_text()
            draft_state = page.evaluate("() => _draftStore.ML")
            assert draft_state["revision"] == 1
            ch1_lessons = draft_state["payload"]["units"][0]["lessons"]
            l16 = next(l for l in ch1_lessons if l["title"].startswith("1.6 "))
            assert len(l16["clips"]) == 2, f"Expected 2 clips under 1.6, got {len(l16['clips'])}"

            # 6. Clear & test Drag-and-Drop from local filesystem simulation
            page.locator("#csv-clear").click()
            assert page.locator("#csv-import-btn").is_disabled()
            page.evaluate("""(csvContent) => {
                const dt = new DataTransfer();
                dt.items.add(new File([csvContent], 'dropped-ml.csv', { type: 'text/csv' }));
                const dz = document.querySelector('#csv-dropzone');
                dz.dispatchEvent(new DragEvent('dragenter', { bubbles: true, cancelable: true, dataTransfer: dt }));
                dz.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt }));
                dz.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt }));
            }""", valid_csv)
            page.wait_for_function("() => document.querySelector('#csv-drop-title').textContent.includes('dropped-ml.csv')")
            page.wait_for_function("() => !document.querySelector('#csv-import-btn').disabled")

            # 7. Test invalid CSV shows blocking errors and disables Import to Draft
            page.locator("#csv-file-input").set_input_files(str(invalid_csv_path))
            page.wait_for_function("() => document.querySelector('#csv-drop-title').textContent.includes('bad.csv')")
            assert page.locator("#csv-import-btn").is_disabled()
            bad_preview = page.locator("#csv-preview").inner_text()
            assert "Chapter 9 does not exist" in bad_preview, bad_preview
            assert "End timestamp must be greater than start timestamp" in bad_preview, bad_preview

            # 8. Test unsupported file type shows visible error (never silently ignored)
            page.locator("#csv-file-input").set_input_files(str(bad_ext_path))
            page.wait_for_function("() => document.querySelector('#csv-status').textContent.includes('Please upload a .csv file')")
            assert page.locator("#csv-import-btn").is_disabled()

            # 9. Test all 7 subjects selectable & CN displays private-stream note
            page.locator("#csv-clear").click()
            for subj in ["DB", "CN", "SE", "ML", "BS", "ERP", "CO"]:
                page.locator("#csv-subject").select_option(subj)
                info = page.locator("#csv-subject-info").inner_text()
                assert "chapters" in info and "existing lessons" in info, f"{subj}: {info}"
                if subj == "CN":
                    assert "private-stream" in info, info

            # 10. Verify Course Studio sees the saved ML draft & publishing works
            pub_res = page.evaluate("""async () => {
                const { data, error } = await account.client.rpc('curriculum_publish', {
                    p_subject: 'ML', p_expected_revision: 1, p_note: 'Browser test publish'
                });
                return { data, error, pub: _publishedStore.ML };
            }""")
            assert pub_res["error"] is None
            assert pub_res["data"]["version"] == 1
            assert any(l["title"].startswith("1.6 ") for l in pub_res["pub"]["payload"]["units"][0]["lessons"])

            # 11. Verify mobile viewport has no horizontal overflow
            page.set_viewport_size({"width": 390, "height": 844})
            overflow = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1")
            assert not overflow, "Mobile viewport overflow detected"

            # 12. Verify student/non-owner guard
            denied = page.evaluate("""() => {
                account.isOwner = false;
                const html = renderConsole('import', 'ML');
                const mounted = csvImporter.mountPanel('ML');
                account.isOwner = true;
                return { html, mounted };
            }""")
            assert denied["html"] == "", denied
            assert denied["mounted"] is False, denied

            assert not console_errors, f"Unexpected page errors: {console_errors}"
            browser.close()

    server.shutdown()
    print("PASS: Real Chrome browser integration test (lexical globals, Browse Files, native file picker, drag-and-drop, template download, invalid/unsupported file errors, multi-clip 1.6 grouping, draft save, publish, all 7 subjects, CN private-stream note, mobile viewport, owner-only guard)")


if __name__ == "__main__":
    run_tests()
