---
layout: post
title: "Start with one server, even if you plan to take over the world"
description: "A lesson from maintaining legacy Ruby on Rails apps: start with simple infrastructure and let real usage tell you when to scale."
tags: [rails, infrastructure, startups, maintenance]
modified: 2026-11-28 20:00:00 +0100
featured_post: false
toc: true
image: start-with-one-server.svg
image_svg: start-with-one-server.svg
---

## It all starts with a question: How many servers do we need?

Fifteen years ago, I was at the starting point of my software development career. I had about 2 years of experience when an ambitious startup asked me a tricky question. This startup aimed to dominate the global market and attract millions of users. It was like eBay but focused on a specific niche and targeted artisans. I didn't even have experience maintaining an app in production. The question was, "**How many servers would we need?**" That question shocked me. I felt my mind blanking, as if a power failure had shut down my thoughts. I couldn't find an answer. I thought, "I need to find a precise number. If I don’t, I'm doomed." I tried to solve this puzzle mathematically. I read articles online about the topic. Still, I couldn't escape that trap. How wrong I was! I wasted hours and days on useless work.

## Be simple

I see my mistake clearly now — after 16 years of school and university, I still **struggled to think outside the box**.

Over the years, I’ve learned that a startup is about more than technical details. It’s also not about immediately implementing the idea exactly as initially described. The success depends more on understanding the people we serve and the value we offer.

Now, over a decade later, that question makes me smile. I would simply say, "**You need one small, cheap server.**" Why? Let’s explore.

## Focus on business problems

Today, I maintain legacy Ruby on Rails applications. We often joked about the challenges of maintaining such applications. We used to associate "legacy" with code that is poorly written and hard to understand and maintain. People viewed "legacy" as a negative term, almost a curse for IT projects. We owe all that to popular, authoritative authors. We also owe it to our interpretation of their standards.

The apps I manage are definitely legacy. When I inherit apps, they usually have security, performance, SEO, and infrastructure problems. Still, they generate revenue. Their product code and infrastructure might be a bit too basic. But it gets the job done! These apps serve both the business and the customers well. With some tuning, I fix all the issues above. This gives the business another boost to its growth potential.

I notice a pattern in these applications. The people behind these applications focused on business problems, not tech issues. They didn’t aim to create perfect software architecture. They also didn’t aim to build flawless infrastructure. I see why these products succeed. They prioritized serving their customers above all.

I'm not saying that investing in solid infrastructure and architecture is useless. It's an important consideration. But it shouldn't be the focus at the start when the product generates no revenue and lacks proof of success. The earlier startups I inherited seem to have understood this principle. They did so from the start. That's why they are not startups now, but successful businesses. This insight comes from effective product management and savvy executives. Sometimes, luck plays a part too.

## One example that illustrates this principle

Let's look at the following numbers that support my thoughts above. I picked one IT product to show how this works in practice. It has been in production since 2015 and is built on **Ruby on Rails**. This example will help me explain why I think that having one small server is enough.

### Active users

In the last 30 days, 9,506 users accessed the iOS or Android app. Combined web and mobile had 14,763 active unique users.

Login-session activity through Nov 24, 2026

| Timeframe | Mobile App | Web and Mobile |
| --- | ---: | ---: |
| Last 24 hours | 1,011 | 1,703 |
| Last 7 days | 4,629 | 7,186 |
| Last 30 days | 9,506 | 14,763 |

11,137 subscriptions were active in the latest Stripe snapshot, dated Nov 21, 2026.

### The server

Daily averages from the server’s logs, Nov 16–24, 2026:

| Date | CPU busy | RAM used |
| --- | ---: | ---: |
| Nov 16 | 5.8% | 43.4% |
| Nov 17 | 6.4% | 55.2% |
| Nov 18 | 6.7% | 64.8% |
| Nov 19 | 6.6% | 66.0% |
| Nov 20 | 7.9% | 63.4% |
| Nov 21 | 9.8% | 61.4% |
| Nov 22 | 10.4% | 46.8% |
| Nov 23 | 8.0% | 65.5% |
| Nov 24 | 5.8% | 52.8% |

The Ruby on Rails app runs on a single virtual machine with 4 vCPUs and 8 GB of RAM. The database is hosted on its own virtual machine. We also have web, iOS, and Android front-end apps that connect to the back end via an API.

#### Production monitoring

These production dashboards cover a longer period than the daily averages above.

<figure>
  <img src="../images/start-with-one-server/cpu.png" alt="CPU utilization chart from August to November 2026, with all three plotted lines below 12%." width="2022" height="604" loading="lazy">
  <figcaption>CPU utilization stayed below 12% in the chart.</figcaption>
</figure>

<figure>
  <img src="../images/start-with-one-server/memory-used.png" alt="Memory utilization chart from August to November 2026, with the three plotted lines ranging from roughly 45% to 70% used." width="2022" height="604" loading="lazy">
  <figcaption>Memory use ranged from roughly 45% to 70% in the chart.</figcaption>
</figure>

<figure>
  <img src="../images/start-with-one-server/web-throughput.png" alt="Web throughput chart showing mostly steady traffic before a late spike and an overall average of 143.91 requests per minute." width="1308" height="502" loading="lazy">
  <figcaption>Web throughput averaged 143.91 requests per minute.</figcaption>
</figure>

<figure>
  <img src="../images/start-with-one-server/web-transaction-time.png" alt="Web transaction time chart with a breakdown by application component, showing 140.77 ms for the app server and 1.10 seconds for browser page load." width="1308" height="718" loading="lazy">
  <figcaption>The dashboard shows 140.77 ms for app-server response time and 1.10 seconds for browser page load.</figcaption>
</figure>

<figure>
  <img src="../images/start-with-one-server/apdex.png" alt="Apdex chart with both lines near 1 for most of the period. The dashboard shows 0.98 for the app server and 1.00 for the browser." width="1308" height="718" loading="lazy">
  <figcaption>Apdex, a measure of response-time satisfaction, was 0.98 for the app server and 1.00 for the browser.</figcaption>
</figure>

This setup is much simpler than the alternative with a load balancer. It reduces complexity and operational overhead and simplifies maintenance and troubleshooting. Hence, it is **cost-effective**. The trade-off is that there is no redundancy, which I cover [below](#what-about-redundancy).

The numbers suggest that increasing RAM should be our first infrastructure priority. With more users in the future, we can add more RAM to the server. But the app is safe for now. We may never need to add more servers or introduce a load balancer, which would be a more expensive solution. Keeping the infrastructure simple saves the client a decent amount of money each month. They can invest that money in higher-priority areas such as marketing, branding, and business and data analysis.

These numbers support this potential growth:

| Month   | Active users | MoM    | Logins |
|---------|-------------:|-------:|-------:|
| 2025-01 | 10,356 |      — | 37,161 |
| 2025-02 | 10,544 |  +1.8% | 35,308 |
| 2025-03 | 11,613 | +10.1% | 40,646 |
| 2025-04 | 11,962 |  +3.0% | 38,480 |
| 2025-05 | 11,348 |  −5.1% | 32,516 |
| 2025-06 | 11,086 |  −2.3% | 31,330 |
| 2025-07 | 11,442 |  +3.2% | 32,755 |
| 2025-08 | 12,127 |  +6.0% | 34,671 |
| 2025-09 | 12,422 |  +2.4% | 34,966 |
| 2025-10 | 12,553 |  +1.1% | 35,737 |
| 2025-11 | 12,049 |  −4.0% | 33,099 |
| 2025-12 | 11,202 |  −7.0% | 28,214 |
| 2026-01 | 13,340 | +19.1% | 36,848 |
| 2026-02 | 13,212 |  −1.0% | 35,258 |
| 2026-03 | 14,783 | +11.9% | 42,074 |
| 2026-04 | 14,607 |  −1.2% | 39,629 |
| 2026-05 | 13,890 |  −4.9% | 36,572 |
| 2026-06 | 13,589 |  −2.2% | 35,040 |
| 2026-07 | 13,679 |  +0.7% | 36,626 |
| 2026-08 | 14,622 |  +6.9% | 39,580 |
| 2026-09 | 14,840 |  +1.5% | 38,550 |
| 2026-10 | 14,666 |  −1.2% | 37,468 |

Monthly active users were about 22% higher on average in January–October 2026 than in the same months of 2025.

For this product, the simple architecture is the key to sustainable growth.

## What about redundancy?

A fair objection is that one server is a single point of failure. If it dies, the app is down until someone replaces it. That is true, and "cheaper than two servers and a load balancer" is only half of the comparison. The other half is what downtime costs this particular business.

Redundancy comes in levels, and each level costs more and adds more to maintain:

- **Backups and a rehearsed restore.** Cheap, and the minimum for any production app. A backup you have never restored is only a hope.
- **A second server behind a load balancer.** It protects you from a single machine failing. You pay for more infrastructure, and you now have to keep both servers identical, deploy to both, and watch the load balancer itself.
- **A standby or failover at another provider.** It protects you from a provider-wide outage. It is a much bigger step than the previous one, because you also have to replicate data, keep the environments in sync, and decide how traffic switches over. Most of the cost is in testing that the failover really works.

For the app in this article, I chose the first level plus the ability to rebuild quickly. Over the last five years, this single Linode server has been more reliable for us than the apps we have run on AWS and Heroku. That is one example, not a guarantee. A single server will fail someday, and an hour of downtime is a realistic outcome. For this product, users can tolerate that. For a payment-critical or life-critical system, they might not, and the answer would be different.

The same trade-off showed up when Heroku had a multi-day outage last year. Leadership discussed a parallel environment at another provider and decided the cost and complexity were not worth it. Redundancy is a business decision, not a technical default. So ask:

- How much does an hour of downtime cost, in revenue and in trust?
- How long would it take us to restore from backups on a new server?
- Has anyone actually tried it?

If the answers show that downtime is too expensive, add redundancy at that point, one level at a time. Starting simple does not mean ignoring failure. It means paying for protection in proportion to the risk.

## What about AI vibe-coded projects?

I once inherited a commercial vibe-coded project. Unfortunately, it never gained traction due to market fit issues and low sales. Choosing the right product and timing is crucial. Even without real users, I noticed several technical problems in the code:

- Overcomplicated architecture
- Excessive lines of code
- Bloated, overly complex UI

These issues stood out when I compared this app against apps with real users. AI often makes things complicated from the start. This makes it hard to launch a product built solely through vibe coding, which lacks proper QA and checks on market fit.

We create vibe-coded products internally for our team, and I see these same issues. While we can manage them internally, paying customers won't tolerate them.

It doesn't matter who or what complicates things from the start, though. The overcomplication can be made by both humans and AI. The crucial part is that once a product is too complicated from the start, it is very hard to move forward later. It's a lost opportunity for growth.

## Conclusion

Keeping tech simple is an important part of unlocking a business's growth potential. Start with simple flat tech. **Ruby on Rails** is a perfect fit for building an MVP. It has been that way since its early rise, and it is still relevant in 2026, in the AI era. I'm pretty sure it will be in 2027, too. And yes, start with one server, know what downtime would cost you, and adjust when necessary. Even if you are going to take over the world.

While AI accelerates software development, it won't replace people. IT products serve human needs. So human insight remains essential to building useful products.

At WideFix, we [take over existing Ruby on Rails applications](/ruby-on-rails-application-takeover), take technical ownership, and provide [ongoing Rails maintenance](/ruby-on-rails-maintenance). If you've inherited an app and aren't sure what to change first, start with how customers use it today and where the current setup is actually causing problems.
