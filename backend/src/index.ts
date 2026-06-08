import "dotenv/config";
import app from "./app";

const port = Number(process.env.BACKEND_PORT ?? 3000);

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
