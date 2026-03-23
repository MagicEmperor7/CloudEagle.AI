const app = require("./server");
const config = require("./config");

app.listen(config.port, () => {
  console.log(`Server running on http://localhost:${config.port}`);
  console.log(`Organization: ${config.githubOrg}`);
  console.log(
    `Access report endpoint: http://localhost:${config.port}/api/access-report`
  );
});
