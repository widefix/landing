---
layout: post
title: "How I use AI to debug production issues"
description: "A practical look at using AI to investigate production bugs, gather evidence from monitoring and code, and prepare fixes with human review."
tags: [ai, software-development, production-support, rails, technical-ownership]
featured_post: false
toc: true
image: ai-production-debugging.svg
image_svg: ai-production-debugging.svg
author:
  name: Andrei Kaleshka
  linkedin: ka8725
---

I've been a Toptal freelance network member since 2013. Being a part of that network gives me a lot, and I truly appreciate it. Being part of that community lets me see where the whole IT industry stands. A lot of internal news becomes public sooner or later. But in the private community, I'm on the cutting edge. That's valuable.

## Toptal introduces AI assessment

Recently, Toptal has asked me to pass their internal AI assessment. Because they rarely send emails, I see this message as a sign that AI is an important and emerging trend. That signals to me that the trend confirms and remains sustainable. Meaning there is something going on that is crucial and breaking through. More info around that assessment can be found [here](https://sites.google.com/toptal.com/aifluency-assistedexpert-dev/home).

I've answered all questions in the assessment, and I must admit it was not easy at all. There were 20 questions, and I could spend only 1 minute answering each question. The saved time would not carry over to the next question. So it was a bit stressful. To summarize, the questions were related to secure and efficient use of AI tools. They were all meaningful and profound to me. That's why I love Toptal so much: depth at every level of the company. It was like that when I was part of Toptal's core team, and it seems that this is still true. Some questions were unclear, and one or two puzzled me. So right now, I'm not sure whether I've passed this part of the assessment. I'm still waiting for the feedback.

## AI experience

During this assessment, there were two options to practically prove that I use AI. One option is to provide certificates. The second option is to provide practical examples.

Shame on me, but as of 11 Dec 2026, I lack a certificate that directly relates to AI. I've learned about AI through practical use in my daily work and life or by watching how people around me use it. I also read social media feeds that have recently been full of AI-related content. I take them with some mistrust, though, and choose only what matters to me and my job. Lifelong learning is my main course and the certificate.

> Mastery of reading and writing requires a master. Still, more so life.

> Marcus Aurelius, Meditations 11.29

Not long before that, on a call with a potential client, I was asked a very similar question: "How do you use AI in your daily job?". Clearly, I was unprepared and didn't do my homework. The hard part was explaining the decisions I make almost automatically. They seemed too obvious to mention. But they were exactly what the client wanted to understand.

Many important questions for a client are ingrained in my usual way of thinking and working. So I keep them to myself and often forget to say them aloud. Revealing all that "insignificant" info is a significant challenge to me. Curse of knowledge.

## A practical example

In this post, I want to share a practical example from my daily work. I follow this mantra:

* AI is there to speed up routine tasks.
* I'm responsible for its decisions, the results, and the impact of these solutions on the business.

I mainly maintain applications that run in production and serve real customers. Making mistakes in this environment is not acceptable. Introducing a new workflow to promote AI trends, such as software factories, can be risky. Plus, these solutions can sometimes cost more than labor costs. This also raises the following question. What happens next when you fully switch to a software factory and fire everyone around you? That question I will leave to the business owners. As for me, I have an answer — don't let your business fall into a trap.

Given this context, production debugging is a strong example. It adds AI value to existing workflows and leaves little room for further automation. That's why this might last for some time.

## Contemporary infrastructure

Production applications often include Application Performance Monitoring (APM), logging, and error tracking tools. These tools monitor performance and track errors. Developers use them to investigate issues in production. These often involve performance problems or workflow defects.

The challenge is that doing this manually takes a lot of time. Before AI, when a bug showed up, I often had to check several systems. I needed to see what was happening and how the bug affected everything.

Here's how a typical bug fix process looked. First, I would urgently open the error stack trace in the tracking tool. Then I'd go to the source code and locate the relevant files using the stack trace. Next, I'd read the code to understand the impact. If that didn't clarify things, I would check the logs. I'd also look at the database to see what data was affected. If the issue involved performance problems, I'd examine the APM. Then I would plan actions, prioritize tasks, and finally implement them.

This work is true craftsmanship. A project manager I worked with once said it's like detective work. And I agree. It gives me a deep sense of satisfaction.

During the long process of finding a fix, there were routine steps that I felt deep down would be great to automate. But I also knew that automating them correctly would take time. Moreover, the results weren't guaranteed. It felt like a classical NP problem. That's why I didn't even try to make it better for myself.

However, when AI showed up, it was clear what to do.

## My AI setup for debugging production issues

Recently, I've noticed that I spend less and less time in a code editor. Instead, I spend almost all my time working from the CLI. I use GitHub Copilot CLI, but the same idea works with other AI tools. These include Codex, Claude, and chat tools in text editors. It doesn't matter which one you use; they all work the same.

AI excels at gathering data from many sources. The solution is clear. Give AI access to all data sources relevant to your problem, then start prompting.

So this is what I did:

* Issued access tokens for APM, logging, and error tracking systems.
* Saved these tokens securely on my machine. I used the internal OS X keychain tool by running the `security` command in a terminal.
* Gave AI access to a read-only replica DB.
* Gave access to the code locally.
* Configured the GitHub CLI (`gh` tool) so Copilot CLI can manage pull requests directly.
* Added global skills so that AI understands it can use these tools.

You don't need to install a CLI for each monitoring system. AI can easily write one-off API requests for all of them. However, a dedicated CLI makes more economic sense. It generates less code and saves you tokens. I have GitHub CLI installed already, so I haven't removed it.

## A concrete production fix

I recently used this setup for a production background-job error. The email-marketing API returned HTTP 422 with a `uniqueness_error` for `user_id` because that identifier was already in use. The job retried despite the response indicating an already-existing subscriber.

The change treated that specific duplicate-`user_id` response as an idempotent success. It kept other API failures retryable. I also added a worker spec for the duplicate response and retained coverage that other subscriber errors raise.

In `raise_on_failure!`, the worker now checks the response body for a duplicate-user-ID error. The helper supports both parsed Hash bodies and JSON strings, including string or symbol keys. Invalid JSON or an unexpected body type does not count as a duplicate, so the existing failure path still raises.

I also ran the focused worker specs and RuboCop:

* `bundle exec rspec spec/workers/drip_api_spec.rb` — 8 examples, 0 failures.
* `bundle exec rubocop app/workers/drip_api.rb spec/workers/drip_api_spec.rb` — no offenses.

![Copilot review suggesting duplicate-user-ID handling]({{ site.baseurl }}/images/ai-production-debugging-copilot-review.png)

*A separate review identified the need to handle duplicate-user-ID responses without accepting unrelated failures.*

![Copilot review summary with no open issues and one resolved item]({{ site.baseurl }}/images/ai-production-debugging-review-summary.png)

*The review also showed the result of the remaining human assessment.*

## Results

Now, a simple prompt like this can replace hours of routine work:

* Why do we have this exception <url to error tracking system>?
* Fix the exception <url to error tracking system>.

It can check all data sources and debug issues. As a result, I either get an evidence-backed explanation of what's happening or a quick fix, such as a pull request on GitHub.

A fair question is: does this work? It depends. Sometimes, AI creates a detailed plan for fixing the issue. Other times, the solution is more complex than it needs to be. Because of this, I still review the code and the suggestions that AI generates.

I don't track how many fixes work out of the box and pass review right away. I also don't track how many need changes afterward. It would not change anything for me. I'm satisfied with the result, and I don't need to do the routine part of the detective work.

At WideFix, we take technical ownership of existing Ruby on Rails applications and maintain them over time. Production debugging is one of the routines we remove from the team's day while keeping the human review that protects the business. If your team inherits or maintains a Rails app with recurring production failures, [see our Ruby on Rails maintenance approach](/ruby-on-rails-maintenance).
