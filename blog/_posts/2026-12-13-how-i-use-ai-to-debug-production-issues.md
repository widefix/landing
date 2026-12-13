---
layout: post
title: "How I use AI to debug production issues"
description: "How I use GitHub Copilot CLI to speed up routine production debugging, and what I still check myself before trusting a fix."
tags: [ai, ruby-on-rails, debugging, technical-ownership]
featured_post: false
image: how-i-use-ai-to-debug-production-issues.svg
image_svg: how-i-use-ai-to-debug-production-issues.svg
modified: 2026-12-13 14:47:00 +0100
---

I've been a member of the Toptal freelance network since 2013. Being part of that network gives me a lot, and I truly appreciate it. Being part of that community lets me see where the whole IT industry stands. A lot of internal news becomes public sooner or later. But in the private community, I'm on the cutting edge. That's valuable. By this article I wanted to reveal how is that as it lead me to see better things around me from the different perspective.

## Toptal introduces an AI assessment

Recently, Toptal asked me to take their internal AI assessment. Because they rarely send emails, I see this message as a sign that AI is an important and emerging trend. To me, it suggests that the trend is here to stay. Something important is breaking through. You can find more information on [Toptal's AI fluency assessment page](https://sites.google.com/toptal.com/aifluency-assistedexpert-dev/home).

I answered all the questions in the assessment, and I must admit it was not easy at all. There were 20 questions, and I could spend only one minute answering each one. Any time I saved wouldn't carry over to the next question. So it was a bit stressful. To summarize, the questions were about using AI tools securely and efficiently. They were all meaningful and profound to me. That's why I love Toptal so much: depth at every level of the company. It was like that when I was part of Toptal's core team, and it seems that's still true. Some questions were unclear, and one or two puzzled me. So right now, I'm not sure whether I've passed this part of the assessment. I'm still waiting for feedback.

## AI experience

As part of the assessment, there were two ways to show that I use AI in practice. One was to provide certificates. The other was to provide practical examples.

Shame on me, but as of December 11, 2026, I don't have a certificate that directly relates to AI. I've learned about AI through practical use in my daily work and life, or by watching how people around me use it. I also read social media feeds that have recently been full of AI-related content. I take them with some mistrust, though, and choose only what matters to me and my job. Lifelong learning is my main course and my certificate.

> Mastery of reading and writing requires a master. Still, more so life.
>
> — Marcus Aurelius, *Meditations* 11.29

Not long before that, on a call with a potential client, I was asked a very similar question: "How do you use AI in your daily job?" Clearly, I was unprepared and hadn't done my homework. The hard part was explaining the decisions I make almost automatically. They seemed too obvious to mention. But they were exactly what the client wanted to understand.

Many questions that are important to a client are already part of how I think and work. So I keep them to myself and often forget to say them aloud. Sharing all that "insignificant" information is a significant challenge for me. Curse of knowledge.

## A practical example

In this post, I want to share a practical example from my daily work. I follow this mantra:

* AI is there to speed up routine tasks.
* I'm responsible for its decisions, the results, and the impact of those solutions on the business.

I mainly maintain applications that run in production and serve real customers. Making mistakes in this environment is not acceptable. Introducing a new workflow to promote AI trends, such as software factories, can be risky. Plus, these solutions can sometimes cost more than labor. That raises another question: what happens next when you fully switch to a software factory and fire everyone around you? I'll leave that question to business owners. As for me, I have an answer: don't let your business fall into a trap.

Given this context, production debugging is a strong example. AI adds value to an existing workflow while leaving little room for further automation. That's why this might last for some time.

## Contemporary infrastructure

Production applications often include application performance monitoring (APM), logging, and error tracking tools. These tools monitor performance and track errors. Developers use them to investigate issues in production. These often involve performance problems or workflow defects.

The challenge is that doing this manually takes a lot of time. Before AI, when a bug showed up, I often had to check several systems. I needed to see what was happening and how the bug affected everything.

Here's how a typical bug fix looked. First, I would urgently open the error stack trace in the tracking tool. Then, I'd go to the source code and locate the relevant files using the stack trace. Next, I'd read the code to understand the impact. If that didn't clarify things, I would check the logs. I'd also look at the database to see what data was affected. If the issue involved performance problems, I'd examine the APM. Then I'd plan what to do, prioritize the tasks, and finally implement them.

This work is true craftsmanship. A project manager I worked with once said it's like detective work. And I agree. It gives me a deep sense of satisfaction.

While looking for a fix, there were routine steps that, deep down, I felt would be great to automate. But I also knew that automating them correctly would take time. And the results weren't guaranteed. It felt like a classic NP problem. That's why I didn't even try to make it better for myself.

However, when AI showed up, it was clear what to do.

## My AI setup for debugging production issues

Recently, I've noticed that I spend less and less time in a code editor. Instead, I spend almost all my time working from the CLI. I use GitHub Copilot CLI, but the same idea works with other AI tools, including Codex, Claude, and chat tools in text editors. It doesn't matter which one you use for this workflow; the idea is the same.

AI excels at gathering data from many sources. The solution is clear: give AI access to the data sources relevant to your problem, then start prompting.

So this is what I did:

* Issued access tokens for APM, logging, and error tracking systems.
* Saved these tokens securely on my machine. I used the macOS Keychain by running the `security` command in a terminal.
* Gave AI access to a read-only database replica.
* Gave it access to the code locally.
* Configured the GitHub CLI (`gh`) so Copilot CLI can manage pull requests directly.
* Added global skills so that AI knows how to use these tools.

You don't need to install a CLI for each monitoring system. AI can write one-off API requests for all of them. However, a dedicated CLI makes more economic sense to me. It generates less code and saves tokens. I already had the GitHub CLI installed, so I kept it.

## Results

Now, a simple prompt like this can replace hours of routine work:

* `Why do we have this exception <error tracking URL>?`
* `Fix the exception <error tracking URL>.`

It can check these data sources and debug issues. As a result, I get either an evidence-backed explanation of what's happening or a quick fix, such as a pull request on GitHub.

A fair question is: does this work? It depends. Sometimes, AI creates a detailed plan for fixing the issue. Other times, the solution is more complex than it needs to be. Because of this, I still review the code and the suggestions that AI generates.

I don't track how many fixes work out of the box and pass review right away. I also don't track how many need changes afterward. It wouldn't change anything for me. I'm satisfied with the result, and I don't need to do the routine part of the detective work.

## A real example

For this demo, I took one exception we recently received in production. After a quick look at Rollbar, I already knew it wasn't important and wasn't a blocker.

I receive Rollbar notifications by email. That's where I got the Rollbar item URL.

Then I went to my terminal (I use iTerm), opened the app folder, and switched to the `master` branch to work from up-to-date code. Then I ran Copilot CLI and entered this prompt:

```text
Fix <Rollbar item URL>
```

Here's what that session looked like. Copilot Fusion picked MAI Code 2 Flash for the initial fix and found the project's Ruby and RSpec instructions. When I asked it to open a pull request, it switched to GPT-6 Luna. The session showed 3.23 AI credits used. I also found the Pull requests tab handy for seeing what was already open for the project.

![Annotated screenshot of my Copilot session showing the Rollbar prompt, project instructions, model switch, and 3.23 AI credits used.]({{ site.url }}/images/production-debugging-copilot-session.jpg)

After a few minutes, I got the result: there was a fix and an open pull request. I went to GitHub and spent about one to two minutes looking over the changes to see if they made sense. They looked OK to me. But I asked Copilot to review them to make sure I hadn't missed anything. AI sometimes helps me see the problem from another angle. I didn't want to miss that opportunity.

After three minutes, I received feedback that made sense to me.

![Copilot points out that a duplicate user ID could hide an unrelated API error and suggests checking that all errors are duplicates.]({{ site.url }}/images/production-debugging-copilot-review.png)

The changes made sense to me. They might be too defensive, and that scenario will probably never arise. Still, in this situation, better safe than sorry.

I committed the changes right from GitHub and requested another review from the bot. Another three minutes passed. This time, the bot flagged that the test could pass without making a Drip request.

![Copilot flags that the duplicate-response test can pass without making a Drip request.]({{ site.url }}/images/production-debugging-copilot-test-review.png)

Rhetorical question: why not suggest it in the first run? Anyway, I committed the suggestions from the GitHub UI right away. Then I asked the bot to review again. Another three minutes passed, and I finally got approval from the bot. By then, CI was already green (yes, we have such fast unit tests).

In the end, here's how I counted the time:

* 8 minutes for analysis and the preliminary fix.
* 3 rounds of Copilot review at 3 minutes each: 9 minutes.
* 5 minutes of human review: 2 minutes for the initial review, then 1 minute for each piece of feedback from the bot.

Total: 22 minutes spent using AI on the fix. Whether that's a false victory or not is up to you. For me, the process became more relaxed. That means less brain activity. In my opinion, that may harm "the brain" in the long run. I feel like I need to do more exercises for my brain to stay afloat.

Here's the redacted summary I asked the AI to export in Markdown. It covers the initial fix, before the review rounds above.

<details markdown="1">
<summary>Redacted session summary</summary>

**Time and model**

- Estimated elapsed time from investigation start through pull request creation: about 8 minutes. This is wall-clock time, not a measurement of active work time.
- Model mode: Auto. It selects the underlying model dynamically, so specific model names are not listed.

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

This is part of what taking technical ownership of an existing Ruby on Rails application looks like at WideFix. We take over apps that already serve customers and maintain them over time. If you're handing over a Rails app, pick a recent production error and walk through where the alert came from, what evidence you checked, and how you knew the fix worked. It's a practical starting point for a [Rails application takeover](/ruby-on-rails-application-takeover).

## A cheat sheet

This section might be of interest only to those who want to know more about "How?" rather than "What?" and "Why?"

1. GitHub Copilot CLI

To run Copilot CLI, I use this command:

```sh
copilot --allow-all --model fusion
```

`--allow-all` means it doesn't ask me to approve commands, which can number in the tens or even hundreds per session. Yes, I understand that it's not safe. But I take that risk to stay productive.

`--model fusion` is a recent Copilot mode that chooses which model to use based on the prompt. It also saves tokens. My first impression? It's not perfect, but it works well enough. Sometimes, it makes surprising choices, like using MAI Code or older GPT models that fit the tasks. In the session above, I saw it choose MAI Code for analysis and the preliminary fix, then GPT-6 Luna to make a PR. Who knows why, but it worked. I'm also satisfied with the quality of the code that MAI Code initially produced.

2. Keychain for managing secrets

To add an API key, secret, or password locally and securely:

```sh
security add-generic-password -a "$USER" -s "token/secret name" -w
```

To delete it:

```sh
security delete-generic-password -a "$USER" -s "token/secret name"
```

To view it:

```sh
security find-generic-password -s "token/secret name" -w
```

I prefer to prefix token and secret names with the project name and use that project name in the skill description for the context. This helps prevent mixing up skills across projects.


3. Harness

I also keep a set of global skills in `~/.copilot/skills`. I ask AI to generate them for me. I do that whenever I see how to help AI improve my workflow and become more efficient and knowledgeable. So far, I haven't needed to change anything after adding a skill. So I continue to rely on AI to maintain and expand this set of skills as needed.

4. Local development environment setup

I use iTerm2 as my terminal emulator for local development. It provides a lot of customization options and integrates well with my workflow, including managing multiple sessions, split panes, and keyboard shortcuts.

I use `z` ([zoxide](https://github.com/ajeetdsouza/zoxide)), which allows me to jump to frequently used directories with minimal typing. This significantly speeds up navigation within my projects, especially when working with multiple repositories or deep directory structures.

5. Blogging

For blogging, I also use AI ([Hemingway](https://hemingwayapp.com/)) to help me with grammar and text simplification. Locally, Copilot generates these neat images you see next to each post. It helps me with taking the text content I prepare in Hemingway and turning it into a polished blog post.

You can observe the results of this process in [this pull request](https://github.com/widefix/landing/pull/83). This is a pull request for this blog post you are currently reading. Funny situation, hah? - The article describes how I use AI to debug production issues, and the pull request shows how AI helps me polish, format, and publish the blog post itself.

## Conclusion

When I began this blog post, I wanted to share an example of how I use AI. The Toptal AI assessment changed how I think. It helped me spot simple ways to improve other people’s workflows. This led to a discussion about how I use AI in my work. I use it to debug issues, manage secrets, set up my local development environment, and write blog posts.

Today, AI agents are everywhere. They support software development, content creation, personal productivity, and decision-making. Using these tools can boost efficiency and spark innovation. As AI develops, professionals in many fields may find it useful to add AI to their workflows.

From my experience, effectively using AI means understanding its strengths and limits. It also involves creating workflows that blend human skills with AI capabilities. This approach helps us unlock AI's potential while keeping control and ensuring quality.

A key question is what role humans should play in an AI-driven world. While AI enhances our abilities, human judgment, creativity, and ethics are irreplaceable. The challenge is to use AI’s strengths while keeping human oversight. This helps ensure responsible outcomes.

I choose to see AI as a powerful tool that complements my skills rather than replaces them. I use AI for repetitive tasks, insights and productivity. I keep critical decisions and creative work in my hands. This balance lets me enjoy AI's benefits. I can still uphold my standards and values.

To put it simply, we build IT products and content for people. Only people can understand other people. Hence, be more human to better understand what you do.
