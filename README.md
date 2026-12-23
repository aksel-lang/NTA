# Nordisk Teologisk Akademi

## NTA Campus

AI-powered learning management system for biblical
studies and Evangelical Lutheran theology.

Version: 0.2.0

## Institution

Nordisk Teologisk Akademi is a fictional,
private and non-accredited self-study institution.

## Programme

- Biblical studies and Christian theology.
- 365 planned lessons.
- 66 biblical books.
- 1,189 biblical chapters.
- Approximately 274 hours of study.

## Technology

- Next.js
- React
- TypeScript
- PostgreSQL / Supabase (planned integration)
- OpenAI API (planned integration)
- GitHub Actions
- Vercel (planned deployment)

## Local development

Requires Node.js 22.

    npm install
    npm run dev

## Validation

    npm run typecheck
    npm run build

## Configuration

Copy .env.example to .env.local.

Never commit real credentials.

## Database

The initial database schema is available in:

    database/initial-schema.sql

The schema must be reviewed and tested before
being applied to a Supabase project.

## Documentation

See docs/IMPLEMENTATION_STATUS.md for the
current implementation and verification status.

## Privacy

Personal student records, grades, religious
reflections and API credentials must not be
committed to this repository.

## Disclaimer

NTA Campus is a private educational software
project. It does not award officially recognised
academic qualifications.
