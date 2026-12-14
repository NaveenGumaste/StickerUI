# AWS Agent Toolkit and Amplify Gen 3

## Development usage

The project maintainer reports using the AWS Amplify skill during StickerUI development to assist with provisioning AWS Amplify resources, understanding Basic/free-tier allowances and usage, and selecting deployment configuration. This retrospective note was added on December 14, 2026. The original installation and agent session records have not yet been recovered or independently verified.

## Project implementation

The repository contains concrete Amplify Gen 3 implementation artifacts:

- [`amplify.jsonc`](../amplify.jsonc): Next.js deployment adapter and managed email/password authentication configuration.
- [`package.json`](../package.json): Amplify Gen 3 backend client dependency and application build scripts.
- [`migrations/`](../migrations/): PostgreSQL schema and authorization migrations.
- [`README.md`](../README.md): deployment architecture, local development instructions and estimated Basic-tier operating costs.

These files demonstrate the application's Amplify implementation, but are not by themselves proof of historical Agent Toolkit installation or use.

## Verify or restore the official skill

Run these commands on the development machine where the coding agent is installed:

```sh
aws --version
aws agent-toolkit list-installed-skills
# If the Amplify skill is absent, reinstall it using the official toolkit.
aws agent-toolkit add-skill --skill-name aws-amplify
aws agent-toolkit list-installed-skills
```

Restart the coding agent after installation. The toolkit installs skills into detected agents' configuration directories; the skill need not be tracked by this repository. A new installation establishes current availability, not a historical installation date.

## Ongoing read-only deployment review

Use the Amplify skill to review the existing application configuration, authentication, database migrations, and free-tier usage. From the project directory, check the configured account and existing apps with `aws amplifygen3 app list`. Review deployed environment status and actual usage in the AWS console. Do not redeploy production or modify billable resources solely to collect evidence.

## Evidence for competition submission

Preserve genuine original agent conversations, CLI history, installation output, or other contemporaneous records if available. Record subsequent skill-assisted development with its actual date. Redact credentials, account identifiers where appropriate, tokens and personal information before sharing. Do not present a newly created record as evidence of an earlier event.

## Official references

- [Deploy with AI coding agents](https://docs.aws.amazon.com/amplify/latest/userguide/deploy-with-ai-agents.html)
- [Agent Toolkit AWS CLI](https://docs.aws.amazon.com/agent-toolkit/latest/userguide/aws-cli.html)
- [Amplify Your Ideas competition](https://builder.aws.com/build/hackathons/f6996585-e410-3e91-911c-cffaf779e7ae/amplify-your-ideas)
