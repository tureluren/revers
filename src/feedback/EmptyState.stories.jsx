import { Button, EmptyState, LoadState } from "../index.js";

export default { title: "Feedback/EmptyState", component: EmptyState, parameters: { span: 4, tone: "range", also: ["LoadState"] } };

export const NoClubs = {
  render: () => <EmptyState actions={<Button icon="plus" variant="primary">Add a club</Button>} description="Add a club and you see its results and form here." title="No clubs in your list yet" />
};

export const Failed = {
  render: () => <LoadState errorDescription="The server does not answer." onRetry={() => undefined} status="error" />
};

export const Busy = {
  render: () => <EmptyState busy description="This takes a few minutes. The page refreshes by itself." title="Still counting" />
};
