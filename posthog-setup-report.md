# PostHog post-wizard report

The wizard has completed a deep integration of your DevEvent Next.js application with PostHog analytics. The integration includes client-side event tracking using the `instrumentation-client.ts` approach (recommended for Next.js 15.3+), a reverse proxy configuration for improved tracking reliability, and custom events for key user interactions across the application.

## Integration Summary

- **PostHog SDK**: `posthog-js` installed and initialized via `instrumentation-client.ts`
- **Reverse Proxy**: Configured in `next.config.ts` to route PostHog requests through `/ingest` for better tracking reliability
- **Environment Variables**: Set up in `.env` with `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`
- **Error Tracking**: Enabled via `capture_exceptions: true` for automatic error capture

## Events Implemented

| Event Name | Description | File |
|------------|-------------|------|
| `explore_events_clicked` | User clicked the 'Explore Events' button on the homepage to navigate to the events section | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicked on an event card to view event details, includes event title, slug, location, and date as properties | `components/EventCard.tsx` |
| `nav_link_clicked` | User clicked a navigation link, includes link destination as a property | `components/Navbar.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

### Dashboard
- **Analytics basics**: [https://eu.posthog.com/project/124699/dashboard/517175](https://eu.posthog.com/project/124699/dashboard/517175)

### Insights
- **Explore Events Click Trend**: [https://eu.posthog.com/project/124699/insights/O46eDroo](https://eu.posthog.com/project/124699/insights/O46eDroo) - Daily trend of users clicking the Explore Events button
- **Event Card Clicks by Event**: [https://eu.posthog.com/project/124699/insights/eX680xfE](https://eu.posthog.com/project/124699/insights/eX680xfE) - Breakdown of event card clicks by event title
- **Navigation Link Clicks**: [https://eu.posthog.com/project/124699/insights/gObyNjAK](https://eu.posthog.com/project/124699/insights/gObyNjAK) - Breakdown of navigation link clicks by link name
- **Explore to Event Card Funnel**: [https://eu.posthog.com/project/124699/insights/eC7mgQFi](https://eu.posthog.com/project/124699/insights/eC7mgQFi) - Conversion funnel from Explore Events click to Event Card click
- **User Engagement Overview**: [https://eu.posthog.com/project/124699/insights/KYsKsZlP](https://eu.posthog.com/project/124699/insights/KYsKsZlP) - Total unique users engaging with key events over time

### Agent skill

We've left an agent skill folder in your project at `.claude/skills/posthog-nextjs-app-router/`. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.
