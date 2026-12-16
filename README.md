# FRIDAY Security Assistant

A small offline tool for reviewing suspicious messages, website addresses and Windows Defender status. Version 0.1.0 is an initial prototype.

## Start

Download and extract the project. Open index.html in a modern browser. Choose a tab and select **Try example**, then **Clear** to inspect your own input. No server, packages or API key required.

- **Link** parses the destination locally and displays the normalized host. Check the host even when no warnings appear. The tool never follows a link, resolves redirects or checks reputation.
- **Email** checks English wording and up to 20 distinct explicit HTTP(S) links in pasted plain text. It cannot authenticate senders, recover hidden links or scan attachments.
- **Windows** shows a read-only PowerShell command using [Get-MpComputerStatus](https://learn.microsoft.com/en-us/powershell/module/defender/get-mpcomputerstatus). Paste the resulting JSON. Repeat for fresh data. The 72-hour reminder is a project heuristic. Other antivirus products can affect Defender status.

## Privacy and limits

The page uses no analytics or persistent storage. Remove private details before pasting. Browser extensions, clipboard history and session restore are outside the page's control. Clear inputs after use.

The optional explanation button requires an already available browser LanguageModel API. It passes only predefined warning sentences to the local model. Availability depends on browser, hardware and page context. Model output may be inaccurate. Rule-based checks remain available offline.

False positives and missed threats are possible. Use independent verification before taking action. This tool does not replace endpoint protection.

## Contributing

Run `node --test test.mjs` with Node 22 or newer. Tests exercise the embedded rules and simulated UI interactions. For a manual smoke test, use each example, confirm the warnings, clear the result and check that no requests appear in the network panel. Submit rule changes with synthetic examples, including a benign counterexample. Never post private emails, real suspicious links or device logs in issues.

Released under the MIT License.
