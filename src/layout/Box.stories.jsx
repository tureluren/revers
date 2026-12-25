import { Box, Button, Text } from "../index.js";

export default { title: "Layout/Box", component: Box, parameters: { span: 4 } };

export const Row = {
  render: () => <Box align="center" gap={3} justify="between" wrap><Text bold>FC Noordhaven</Text><Button>Follow</Button></Box>
};

export const Column = {
  render: () => <Box direction="column" gap={2}><Text>One</Text><Text>Two</Text><Text>Three</Text></Box>
};
