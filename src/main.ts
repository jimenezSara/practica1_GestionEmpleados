import { buildApp } from "./app";

const PORT = 3000;
const app = buildApp();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
