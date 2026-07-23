import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/industries/railways-metro/railway-application',
)({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/industries/railways-metro/railway-application"!</div>
}
