---
layout: post
title: "How I use AI to debug production issues"
description: "How I use GitHub Copilot CLI to speed up routine production debugging, and what I still check myself before trusting a fix."
tags: [ai, ruby-on-rails, debugging, technical-ownership]
featured_post: false
image: how-i-use-ai-to-debug-production-issues.svg
image_svg: how-i-use-ai-to-debug-production-issues.svg
modified: 2026-12-13 17:16:20 +0100
---

A background job in one of the Rails apps I maintain kept retrying after Drip, an email marketing service, returned an error saying the user ID was already in use. I pasted the Rollbar alert into GitHub Copilot CLI. About eight minutes later, I had a pull request. The first patch looked reasonable, but it could swallow an unrelated API error, and its regression test could pass without making a Drip request.

A potential client once asked me, “How do you use AI in your daily job?” I hadn't thought much about how to answer. A lot of the decisions I make when maintaining an app feel so obvious to me that I forget to say them out loud. Curse of knowledge. When Toptal, a freelance network I've been part of since 2013, asked me to take its AI fluency assessment and share a practical example, I thought of this kind of debugging. The Drip incident is a good illustration of where I save time and where I still pay close attention.

## From Rollbar alert to pull request

Production debugging has always felt like detective work to me. I'd start with a stack trace and follow it into the source code. Depending on the issue, I'd check the logs, look at application performance monitoring (APM), or query the database. Sometimes the most important question came after finding the bug. Which records did it affect, and would we need to repair that data after deploying a fix?

I still like that work. What I enjoy less is jumping between systems to collect the evidence. Now I can give Copilot the error URL and have it start gathering the context.

I got the Rollbar link by email and took a quick look. It was a low-priority error, so it was a good candidate for this workflow. I opened the app's local checkout, switched to an up-to-date `master` branch, and gave Copilot CLI one prompt.

```text
Fix <Rollbar item URL>
```

Copilot found the project's Ruby and RSpec instructions. Fusion chose MAI Code 2 Flash for the initial fix and GPT-6 Luna when I asked it to open the PR. The session showed 3.23 AI credits used.

![Annotated screenshot of my Copilot session showing the Rollbar prompt, project instructions, model switch, and 3.23 AI credits used.]({{ site.url }}/images/production-debugging-copilot-session.jpg)

## What changed in review

I spent about two minutes reading the initial diff in GitHub. The approach looked reasonable. If Drip already had the subscriber, the job could treat that specific response as success and stop retrying. I asked Copilot for a second look because it's good at finding cases I might miss on a quick pass.

The first review pointed out that Drip could return a duplicate-user-ID error alongside another error. The initial patch would treat the whole response as success. I accepted the suggestion to require every reported error to match the duplicate-user-ID case. An unrelated error should still raise so that the job can retry.

![Copilot points out that a duplicate user ID could hide an unrelated API error and suggests checking that all errors are duplicates.]({{ site.url }}/images/production-debugging-copilot-review.png)

The second review found a gap in the new spec. It asserted that the worker finished without raising, which could also happen if the worker skipped the Drip request altogether. I accepted the suggestion to assert that the request was made. That makes the spec check that the worker actually reached the path we meant to fix.

![Copilot flags that the duplicate-response test can pass without making a Drip request.]({{ site.url }}/images/production-debugging-copilot-test-review.png)

I committed both changes through GitHub. The third Copilot review approved the PR, and CI was already green.

The initial investigation and patch took about eight minutes of elapsed time through PR creation. Each Copilot review took about three minutes. My own review started with about two minutes on the initial diff, followed by short checks of the suggested changes. I didn't time a manual run of this incident. What I noticed was how little time I spent hunting for context and how much of my attention I could give to the behavior of the job and the spec.

Here's the redacted summary from the initial session. It describes the patch before the two review changes above.

<details markdown="1">
<summary>Redacted session summary</summary>

**Time to open the PR**

- Estimated elapsed time from investigation start through pull request creation: about 8 minutes. This is wall-clock time, not a measurement of active work time.

**Issue**

Investigated a production background-job error: the email-marketing API returned HTTP 422 with a `uniqueness_error` for `user_id` because that identifier was already in use. The job retried despite the response indicating an already-existing subscriber.

**Change**

- Treated that specific duplicate-`user_id` response as an idempotent success.
- Kept other API failures retryable.
- Added a worker spec for the duplicate response; retained coverage that other subscriber errors raise.

**Diff details**

- `app/workers/drip_api.rb`: `raise_on_failure!` now returns without raising when the response is HTTP 422 and contains an error with code `uniqueness_error` and attribute `user_id`. The helper supports both parsed Hash bodies and JSON strings, including string or symbol keys. Invalid JSON or an unexpected body type does not count as a duplicate, so the existing failure path still raises.
- `spec/workers/drip_api_spec.rb`: added a WebMock case for Drip's duplicate-`user_id` response and asserted the worker completes without raising. The existing invalid-email case continues to verify that other 422 responses raise for retry.

**Verification**

- `bundle exec rspec spec/workers/drip_api_spec.rb` — 8 examples, 0 failures.
- `bundle exec rubocop app/workers/drip_api.rb spec/workers/drip_api_spec.rb` — no offenses.

**Pull request**

Opened a pull request for the fix. The direct link and repository/account identifiers are omitted from this redacted summary.

</details>

## What Copilot can access

I give Copilot access to the code in my local checkout and to the systems I normally consult during an investigation. Depending on the project, that includes error tracking, logs, APM, and a read-only database replica. I store the monitoring tokens in macOS Keychain. In the workflow above, Copilot could edit the local checkout and open a PR through the GitHub CLI. I read the diff, chose which review suggestions to apply, and decide whether a fix is ready to ship.

That last part matters when you're taking over an existing Rails app. At WideFix, we take technical ownership of apps that already serve customers and maintain them over time. If you're handing over a Rails app, pick a recent production error and ask the incoming team to trace it from the alert through the affected code and data. Ask how they'd tell whether the fix worked and whether any existing records still need repair. That's a practical starting point for a [Rails application takeover](/ruby-on-rails-application-takeover).

## Setup details

I use GitHub Copilot CLI with Fusion model selection and `gh` for opening pull requests. In the session above I ran Copilot with `--allow-all`, which skipped its interactive tool approvals. I still reviewed the resulting PR in GitHub. The read-only database credential and Copilot's tool approvals are separate controls.

I keep project credentials in macOS Keychain and prefix each entry with the project name. I use the same name in my Copilot skills under `~/.copilot/skills` so the agent knows which tools belong to which project. For a monitoring tool I query occasionally, a one-off API request is usually enough. For GitHub operations I use all the time, I use the CLI I already have installed.
