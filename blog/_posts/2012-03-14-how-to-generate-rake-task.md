---
layout: post
title: "How to Generate a Rake Task in Ruby on Rails"
headline: "How to Generate a Rake Task in Ruby on Rails"
description: "Learn what Rake is in Ruby, how to generate a Rails task from the command line, and how to define, run, and list custom tasks."
tags: [ruby, rails, rake]
share: true
featured_post: false
comments: true
image: rake-task.jpg
redirect_from:
  - /blog/2012/03/14/how-to-generate-rake-task/
modified: 2026-12-15 00:00:27 +0100
tested_with: "Rails 8.1.0 and Ruby 3.4.9"
related_posts:
  - /do-you-test-your-rake-tasks/
  - /do-not-generate-trash-with-rails/
---

TL;DR: from your Rails application's root, run `bin/rails generate task my_namespace my_task`. Edit the generated file in `lib/tasks/`, then run the task with `bin/rails my_namespace:my_task`.

I’m [Andrei Kaleshka]({{ site.url }}/about-author/), a Rails developer and the author of the [Rake Task Management Essentials](https://www.packtpub.com/product/rake-task-management-essentials/9781783280773){:rel="nofollow" target="_blank"} book. I first wrote this article in 2012 after finding Rails' task generator. This updated guide explains what Rake does and walks through a complete example.

## What is Rake in Ruby?

Rake is a Ruby program for defining and running named tasks. A project can define tasks in a Ruby `Rakefile`; Rails apps usually keep custom tasks in `.rake` files under `lib/tasks/`. Tasks can run Ruby code and depend on other tasks, so they are useful for repeatable work such as imports, reports, and maintenance jobs. Rails rake tasks use the same syntax, with a generator to create them and an `:environment` prerequisite for loading the application.

In Rails, the task generator creates a starter file for you. From the root of your application, run:

```shell
bin/rails generate task greetings hello goodbye
```

> **Note:** Rails' built-in task generator was introduced in Rails 3.2. In Rails 3.1 and earlier, create the `.rake` file in `lib/tasks/` yourself and define its namespace and tasks manually. You can see the generator in the [Rails 3.2 source](https://github.com/rails/rails/blob/v3.2.0/railties/lib/rails/generators/rails/task/task_generator.rb).

The shorter command, `bin/rails g task greetings hello goodbye`, does the same thing. Here, `greetings` is the namespace, and `hello` and `goodbye` are task names. Rails creates `lib/tasks/greetings.rake`:

```ruby
namespace :greetings do
  desc "TODO"
  task hello: :environment do
  end

  desc "TODO"
  task goodbye: :environment do
  end
end
```

You can also create a `.rake` file yourself, but the generator gives you the namespace and task declarations without needing to remember the syntax.

## Define and run a Rails task

Replace the placeholder descriptions and add the work each task should do:

```ruby
namespace :greetings do
  desc "Print a greeting"
  task hello: :environment do
    puts "Hello from #{Rails.application.class.module_parent_name}!"
  end

  desc "Print a farewell"
  task goodbye: :environment do
    puts "Goodbye!"
  end
end
```

Run a task from the application root with its full namespace and name:

```shell
bin/rails greetings:hello
```

In an app named `TaskDemo`, this prints:

```text
Hello from TaskDemo!
```

Run `bin/rails greetings:goodbye` to print `Goodbye!`. You can run the same commands through Rake: `bundle exec rake greetings:hello`. In a Rails app, `bin/rails` is usually the clearest choice because it uses the app's configured Rails environment and dependencies.

### What does `:environment` do?

In `task hello: :environment`, `:environment` is a prerequisite. Rails loads the application before the task body runs, so the task can use application classes, models, and database queries. The greeting needs it to access `Rails.application`.

For work that only uses plain Ruby, you can omit the prerequisite. Keep task bodies small: when the work grows, put the logic in an application class and call it from the task. This makes the logic easier to test and reuse.

## List tasks and set a default

To see the descriptions for tasks in this namespace, run:

```shell
bin/rails -T greetings
```

The list includes the descriptions you supplied:

```text
bin/rails greetings:goodbye  # Print a farewell
bin/rails greetings:hello    # Print a greeting
```

The `-T` option lists tasks with a `desc`. To include tasks without descriptions, use `bundle exec rake -T -A greetings`. Listing tasks does not execute them; run the full `namespace:task` name to do that.

Rake also supports a default task. For example, add this outside the namespace:

```ruby
desc "Run the default greeting"
task default: "greetings:hello"
```

Now `bundle exec rake` runs `greetings:hello` when no task name is provided. A default is useful when a project has one obvious routine action; otherwise, explicit task names make command-line use clearer.

## Keep custom tasks safe to maintain

Before running a task against important data, understand its prerequisites and side effects. Add a description so teammates can find it in the task list, and test the application code that performs the work. For a task that changes records, make the operation safe to run again where possible and test it before using it on production data.

When taking ownership of an existing Rails application, custom tasks can reveal important operational work that is otherwise easy to miss. WideFix helps teams [take over existing Ruby on Rails applications](/ruby-on-rails-application-takeover) and [maintain Rails applications](/ruby-on-rails-maintenance), including understanding and documenting how these command-line tasks affect the application.

See the [Rails command-line guide](https://guides.rubyonrails.org/v8.1/command_line.html#custom-rake-tasks) and [Rake command-line reference](https://ruby.github.io/rake/doc/command_line_usage_rdoc.html) for more details.

## Learning more

{% picture /images/rake_book.jpg alt="Rake Task Management Essentials" align="left" vspace="5" hspace="5" width="100" style="margin-right: 24px;" %}

Ready to put Rake to work in your own project? Try the greeting task above, then explore more practical examples in my [Rake Task Management Essentials](https://www.packtpub.com/product/rake-task-management-essentials/9781783280773){:rel="nofollow" target="_blank"} book. [Get your copy from Packt](https://www.packtpub.com/product/rake-task-management-essentials/9781783280773){:rel="nofollow" target="_blank"} and use the examples as a starting point for your next automation.
