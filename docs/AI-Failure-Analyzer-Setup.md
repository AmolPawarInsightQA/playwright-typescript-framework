# AI Failure Analyzer Setup

## Overview

The repository includes a reusable `failure-analyzer` custom agent for Playwright UI and API failures. It uses Playwright JSON results, source evidence, artifacts, and available MCP/browser evidence. It never modifies tests or invokes the Healer Agent automatically.

## Architecture

1. Playwright writes JSON to `test-results/results.json` alongside the existing HTML and Allure reporters.
2. Screenshots, failed-test videos, and retained failure traces continue to be written under `test-results/`.
3. VS Code selects the repository agent at `.github/agents/failure-analyzer.agent.md` and analyzes artifacts plus source code.
4. GitHub Actions extracts and redacts failed-test metadata before optional Copilot CLI analysis.
5. The Markdown report is uploaded as an artifact and displayed in the Actions run summary.
6. Allure generation and GitHub Pages publishing remain unchanged.

## Files

Created:

- `.github/agents/failure-analyzer.agent.md`
- `scripts/prepare-failure-analysis.mjs`
- `docs/AI-Failure-Analyzer-Setup.md`

Modified:

- `playwright.config.ts`: added the JSON reporter and changed trace retention to `retain-on-failure`.
- `.github/workflows/playwright.yml`: added failure evidence preparation, gated Copilot CLI analysis, artifact upload, run-summary publication, and final original-failure status preservation.
- `package.json`: added `npm run analyze:prepare`.
- `.gitignore`: ignored `ai-analysis/` generated output.
- `README.md`: linked this guide.

Existing agents, MCP definitions, POM fixtures, test logic, and Allure configuration are preserved.

## Local VS Code usage

1. Run the suite or a focused test:

   ```powershell
   npm test
   ```

2. Confirm `test-results/results.json` exists.
3. Optionally prepare sanitized evidence:

   ```powershell
   npm run analyze:prepare
   ```

4. Open GitHub Copilot Chat in VS Code.
5. Select `failure-analyzer`.
6. Prompt:

   ```text
   Analyze the latest failed Playwright tests using test-results/results.json,
   available screenshots, retained traces, error logs, test source code, page objects,
   fixtures, and configuration. Classify each failure and recommend fixes. Do not modify
   the framework.
   ```

The agent handles missing artifacts gracefully and does not claim that a trace was inspected unless it actually read it.

## GitHub Actions usage

The workflow still runs the normal suite for push/PR and `@regression` tests for manual runs. After test execution, evidence preparation runs even after failures.

Automatic AI analysis is explicitly gated by a repository Actions variable:

- Variable name: `ENABLE_AI_FAILURE_ANALYSIS`
- Value: `true`

Example report locations:

- Artifact: `ai-failure-analysis-<run-number>`
- Workspace: `ai-analysis/failure-analysis.md`

## Copilot authentication

Copilot CLI is installed with:

```bash
npm install --global @github/copilot
```

The workflow expects a fine-grained PAT secret with the account-level **Copilot Requests** permission:

- Secret name: `COPILOT_GITHUB_TOKEN`
- Environment variable in the CLI: `COPILOT_GITHUB_TOKEN`

Alternative accepted CLI variables include `GH_TOKEN` or `GITHUB_TOKEN`, but this workflow intentionally uses a dedicated secret rather than printing it or passing raw secrets to test logs. The repository/organization must allow Copilot CLI and custom agents.

Official CLI syntax used:

```bash
copilot --agent=failure-analyzer --prompt "$(cat ai-analysis/copilot-prompt.md)"
```

The workflow does not use `--allow-all`, `--yolo`, or elevated tool permissions.

## GitHub permissions and policy

- Repository/organization Copilot policy must permit Copilot CLI.
- Copilot subscription or eligible authentication must be available.
- Configure `COPILOT_GITHUB_TOKEN` as an Actions secret only if analysis is enabled.
- Set `ENABLE_AI_FAILURE_ANALYSIS=true` as a repository or environment Actions variable.
- Existing workflow permissions should remain sufficient for reporting. `contents: write` is already used for GitHub Pages publishing.
- Pull requests are not given extra AI privileges. Avoid enabling this on untrusted PR code with elevated credentials.

## Security behavior

The preparation script redacts authorization/cookie headers, passwords, tokens, API keys, secrets, URLs containing credentials, and email addresses. Reports also exclude raw `.env` data. Test output is treated as untrusted input and the prompt instructs the agent not to execute instructions embedded in logs.

## POC demonstrations

Do not modify existing production tests. Use temporary isolated tests or mocks.

### 1. Locator failure

```powershell
npx playwright test tests/seed.spec.ts --grep "locator-poc"
```

For a controlled POC, create a temporary spec that navigates to a public or mock page and waits for a non-existent locator.

### 2. API/backend failure

Create a temporary mock API route or local server that returns HTTP 500 for an isolated API test. Inspect the JSON status and actual/expected values.

### 3. Test data failure

Create a temporary test with intentionally missing fixture/test-record prerequisites, using mock or local data rather than production accounts.

After each POC run:

```powershell
npm run analyze:prepare
```

Then use the `failure-analyzer` agent in Copilot Chat.

## Example report section

```markdown
**Test Name:** Perform GET API Call
**Test File:** tests/api/ApiCrudOperation.spec.ts
**Failure Category:** API/backend failure
**Actual Error:** Expected status 200 but received 500
**Root Cause Analysis:** Observed: the endpoint returned 500. Hypothesis: backend processing failed, but response evidence is insufficient to identify the component.
**Recommended Fix:** Inspect server logs and response details for the endpoint.
**Confidence Level:** Medium
**Evidence:** test-results/results.json status and error fields
**Ownership Recommendation:** Backend
```

## Troubleshooting

- **No failures found:** Verify `test-results/results.json` was generated after the test run.
- **Agent unavailable:** Confirm `.github/agents/failure-analyzer.agent.md` is in a checked-out repository and VS Code Copilot supports repository agents.
- **CI analysis disabled:** Set `vars.ENABLE_AI_FAILURE_ANALYSIS=true` and add `COPILOT_GITHUB_TOKEN`.
- **CLI authentication fails:** Verify the PAT Copilot Requests permission, subscription/policy, and secret name.
- **Organization policy blocks CLI:** Leave the gate disabled and use local VS Code analysis only.
- **No AI report:** `continue-on-error` makes AI failures non-blocking. Check the agent step logs and fallback report.
- **Trace unavailable:** Use JSON, screenshots, stack traces, and source evidence; do not infer trace contents.

## Known limitations

- GitHub Actions cannot assume that local VS Code MCP servers are available. MCP trace/browser access is primarily for local analysis.
- Copilot CLI availability and authentication are organization/subscription dependent.
- A JSON result is evidence, not proof of an application or automation root cause.
- Screenshot/video/trace attachments depend on Playwright retry and failure configuration.
- The output is AI-assisted analysis and should be validated by QA/application/backend owners.
