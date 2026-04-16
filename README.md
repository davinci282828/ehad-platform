# ehad.ai Platform

Internal dashboards and tools for Manhattan Mental Health Counseling operations.

## Structure

Each subdirectory corresponds to a `*.ehad.ai` subdomain:

| Subdomain | Directory | Description |
|-----------|-----------|-------------|
| home/www/ehad.ai | portal/ | Main portal |
| mc.ehad.ai | mc/ | Mission Control (mobile) |
| content.ehad.ai | content/ | Content Factory |
| status.ehad.ai | status/ | System Status |
| bio.ehad.ai | bio/ | Therapist Bios |
| quiz.ehad.ai | quiz/ | Therapist Match Quiz |
| triage.ehad.ai | triage/ | Intake Triage |
| vkg.ehad.ai | vkg/ | Video Knowledge Graph |
| dashboard.ehad.ai | dashboard/ | Operations Dashboard |
| fleet.ehad.ai | fleet/ | Cron Fleet Monitor |
| skills.ehad.ai | skills/ | Skills Registry |
| prep.ehad.ai | prep/ | Session Prep |
| optimize.ehad.ai | optimize/ | Optimization Tools |
| abtest.ehad.ai | abtest/ | A/B Testing |
| brief.ehad.ai | brief/ | Briefing Dashboard |
| habits.ehad.ai | habits/ | Habits Tracker |
| metaphor.ehad.ai | metaphor/ | Metaphor Engine |
| capsule.ehad.ai | capsule/ | Time Capsule |
| atf.ehad.ai | atf/ | Ad Testing Framework |
| voice.ehad.ai | voice/ | Voice Interface |

## Deployment

Deployed via Cloudflare Pages. Each subdomain routes through Cloudflare DNS to this project.
