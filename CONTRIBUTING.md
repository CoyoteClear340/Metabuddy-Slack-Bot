# Contributing to MetaBuddy

Thank you for your interest in contributing to MetaBuddy! This project is built to help data teams interact with OpenMetadata through Slack.

## Getting Started

1. Fork the repository.
2. Clone your fork.
3. Copy `.env.example` to `.env` and update values.
4. Run `npm install`.
5. Start local services:
   ```bash
   docker compose up -d
   ```
6. Start the app:
   ```bash
   npm start
   ```

## Development Guidelines

- Use `npm test` to run unit and integration tests.
- Keep Slack blocks accessible and actionable.
- Write clear feature descriptions.
- Avoid hardcoded secrets.

## Pull Request Checklist

- [ ] Code follows the existing style.
- [ ] Tests added or updated.
- [ ] Documentation updated if needed.
- [ ] No secrets committed.
- [ ] All features are functional.
